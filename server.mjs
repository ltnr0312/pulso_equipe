import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { addResponse, blankTotals, compileReport, validAnswers } from './model.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const folder = process.env.PULSO_DATA_DIR || join(root, 'dados');
const file = join(folder, 'avaliacoes.json');
const host = process.argv.includes('--rede') ? '0.0.0.0' : '127.0.0.1';
const port = Number(process.env.PULSO_PORT || 4317);
const addresses = Object.values(networkInterfaces()).flat().filter(ip => ip.family === 'IPv4' && !ip.internal).map(ip => `http://${ip.address}:${port}`);
const token = size => randomBytes(size).toString('hex');
const secretHeader = req => req.headers.authorization?.replace(/^Bearer /, '');
const threshold = assessment => Math.max(2, Math.ceil(assessment.invites.length * 0.75));

mkdirSync(folder, { recursive: true });
let records = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
function save(id, value) {
  const next = { ...records, [id]: value };
  writeFileSync(`${file}.tmp`, JSON.stringify(next), { mode: 0o600 });
  renameSync(`${file}.tmp`, file);
  records = next;
}

function reply(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

async function readBody(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) fail(415, 'Envie os dados como JSON.');
  req.setEncoding('utf8');
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 16_384) fail(413, 'Os dados enviados são muito grandes.');
  }
  try { return JSON.parse(body); } catch { fail(400, 'Dados inválidos.'); }
}

function summary(id, record) {
  return {
    id, team: record.team, organization: record.organization, created: record.created, closed: record.closed,
    invited: record.invites.length, completed: record.totals.n, threshold: threshold(record),
    availableInvites: record.closed ? [] : record.invites.filter(invite => !invite.used).map(invite => ({ label: invite.label, code: invite.code })),
    report: record.closed ? compileReport(record.totals) : null,
  };
}

const assets = new Map([
  ['/', ['public/index.html', 'text/html']], ['/app.mjs', ['public/app.mjs', 'text/javascript']],
  ['/styles.css', ['public/styles.css', 'text/css']], ['/model.mjs', ['model.mjs', 'text/javascript']],
]);

const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    const method = req.method;
    const asset = assets.get(path);
    if (asset && method === 'GET') {
      res.writeHead(200, { 'Content-Type': `${asset[1]}; charset=utf-8` });
      res.end(readFileSync(join(root, asset[0])));
      return;
    }
    if (method === 'GET' && path === '/api/network') {
      return reply(res, 200, { addresses: host === '0.0.0.0' ? addresses : [] });
    }
    if (method === 'POST' && path === '/api/assessments') {
      const input = await readBody(req);
      const team = typeof input?.team === 'string' ? input.team.trim() : '';
      const organization = typeof input?.organization === 'string' ? input.organization.trim() : '';
      const count = input?.count;
      if (!team || team.length > 100 || organization.length > 100 || !Number.isInteger(count) || count < 2 || count > 100) {
        fail(400, 'Informe o nome da equipe e um total de 2 a 100 participantes.');
      }
      const id = token(8);
      const record = {
        team, organization, admin: token(24), created: new Date().toISOString(), closed: null,
        invites: Array.from({ length: count }, (_, index) => ({ label: index + 1, code: token(18), used: false })), totals: blankTotals(),
      };
      save(id, record);
      return reply(res, 201, { ...summary(id, record), admin: record.admin });
    }

    const match = /^\/api\/assessments\/([a-f0-9]{16})(?:\/(response|close))?$/.exec(path);
    if (!match || !records[match[1]]) fail(404, 'Avaliação ou link indisponível.');
    const [, id, action] = match;
    const credential = secretHeader(req);
    if (!credential) fail(404, 'Avaliação ou link indisponível.');
    if (action === 'response') {
      const payload = method === 'POST' ? await readBody(req) : null;
      const record = records[id];
      const invite = record.invites.find(candidate => candidate.code === credential);
      if (!invite) fail(404, 'Link de participação inválido.');
      if (method === 'GET') return reply(res, 200, { team: record.team, organization: record.organization, submitted: invite.used, closed: Boolean(record.closed) });
      if (method !== 'POST') fail(405, 'Método indisponível.');
      if (invite.used) return reply(res, 200, { submitted: true });
      if (record.closed) fail(409, 'A coleta desta avaliação já foi encerrada.');
      if (!validAnswers(payload)) fail(400, 'Confira se todas as afirmações e a matriz de conflito foram respondidas.');
      const totals = addResponse(record.totals, payload);
      const invites = record.invites.map(candidate => candidate === invite ? { ...candidate, used: true } : candidate);
      const closed = totals.n === invites.length ? new Date().toISOString() : null;
      save(id, { ...record, totals, invites, closed });
      return reply(res, 200, { submitted: true });
    }

    const record = records[id];
    if (credential !== record.admin) fail(404, 'Link de gestão inválido.');
    if (!action && method === 'GET') return reply(res, 200, summary(id, record));
    if (action === 'close' && method === 'POST') {
      if (!record.closed && record.totals.n < threshold(record)) fail(409, 'A coleta ainda não atingiu o quórum de 75%.');
      if (!record.closed) save(id, { ...record, closed: new Date().toISOString() });
      return reply(res, 200, summary(id, records[id]));
    }
    fail(405, 'Método indisponível.');
  } catch (error) {
    if (!error.status) console.error(error);
    if (!res.headersSent) reply(res, error.status || 500, { error: error.status ? error.message : 'O servidor não conseguiu concluir a operação.' });
  }
});

server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? `A porta ${port} está em uso. Abra a instância existente ou escolha outra com PULSO_PORT.` : error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => {
  console.log(`Pulso da Equipe em http://localhost:${port}`);
  if (host === '0.0.0.0') console.log(`Endereços na rede:\n${addresses.join('\n') || 'Nenhum IPv4 encontrado.'}`);
  if (process.platform === 'win32' && process.argv.includes('--abrir')) {
    const browser = spawn('explorer.exe', [`http://localhost:${port}`], { stdio: 'ignore', detached: true, windowsHide: true });
    browser.on('error', () => console.log(`Abra http://localhost:${port} no navegador.`));
    browser.unref();
  }
});
