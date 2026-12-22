import { acceptance, demoReport, dimensions, items, scale } from '/model.mjs';

const root = document.querySelector('#app');
const sample = { id: 'demo', team: 'Equipe Horizonte', organization: 'Estúdio Aurora', invited: 8, completed: 8, closed: '2026-12-17T12:00:00Z', report: demoReport() };
const number = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' });
const score = value => number.format(value);
const dim = id => dimensions.find(dimension => dimension.id === id);
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const formatDate = value => date.format(new Date(value));
const status = record => record.id === 'demo' ? 'Dados de exemplo' : record.closed ? 'Coleta concluída' : 'Coleta em andamento';
const statusPill = record => `<span class="pill ${record.closed ? 'complete' : 'pending'}"><i></i>${status(record)}</span>`;
const percent = (dividend, divisor) => Math.round(dividend / divisor * 100);
const tone = band => ({ Alto: 'high', Médio: 'mid', Baixo: 'low' })[band];
const glyph = name => `<span class="glyph" aria-hidden="true">${({ dashboard: '▦', report: '▤', guide: '◈', add: '+', arrow: '→', back: '←', copy: '▣', check: '✓', print: '↧', refresh: '↻' })[name]}</span>`;
const brand = `<span class="brandmark" aria-hidden="true"><i></i><i></i><i></i></span><span>Pulso<span class="brand-detail">da equipe</span></span>`;
let routeVersion = 0;
let toastTimer;

function storage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* The current page still works without browser storage. */ }
}
function toast(message) {
  const node = document.querySelector('#toast');
  node.textContent = message;
  node.classList.add('shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('shown'), 3800);
}
function showError(form, message) {
  form.querySelector('.form-error').textContent = message;
}
async function api(path, { key, data, method = 'GET' } = {}) {
  const headers = {};
  if (key) headers.Authorization = `Bearer ${key}`;
  if (data !== undefined) headers['Content-Type'] = 'application/json';
  const response = await fetch(`/api${path}`, { method, headers, body: data === undefined ? undefined : JSON.stringify(data) });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Serviço indisponível.');
  return result;
}
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    toast('Link copiado.');
  } catch {
    window.prompt('Copie o link abaixo.', value);
  }
}
function shell(main, { active = 'home', title = 'Visão geral', context = '#', reportLink = '#exemplo/relatorio', wide = false } = {}) {
  const sessions = storage('pulso-sessions', []);
  root.innerHTML = `<div class="workspace"><aside class="sidebar"><a class="brand" href="#" aria-label="Pulso da Equipe, início">${brand}</a>
    <div class="nav-wrap"><div class="nav-caption">ESPAÇO DE TRABALHO</div><nav aria-label="Menu principal">
    <a class="nav-link ${active === 'home' ? 'active' : ''}" ${active === 'home' ? 'aria-current="page"' : ''} href="${context}">${glyph('dashboard')}Visão geral</a>
    ${reportLink ? `<a class="nav-link ${active === 'report' ? 'active' : ''}" ${active === 'report' ? 'aria-current="page"' : ''} href="${reportLink}">${glyph('report')}Relatório</a>` : `<span class="nav-link unavailable" aria-disabled="true" title="Disponível após o encerramento da coleta">${glyph('report')}Relatório</span>`}
    <a class="nav-link ${active === 'guide' ? 'active' : ''}" ${active === 'guide' ? 'aria-current="page"' : ''} href="#metodo">${glyph('guide')}Metodologia</a></nav>
    <div class="nav-caption session-caption">AVALIAÇÕES</div><nav aria-label="Avaliações">
    <a class="nav-link" href="#nova">${glyph('add')}Nova avaliação</a>
    ${sessions.map(entry => `<a class="nav-link saved" href="#gestao/${entry.id}/${entry.key}"><span class="session-dot"></span><span>${safe(entry.team)}</span></a>`).join('')}
    <a class="nav-link saved" href="#exemplo"><span class="session-dot demo-dot"></span>Equipe Horizonte</a></nav></div>
    <div class="side-foot"><span class="foot-avatar">P</span><span><strong>Pulso da Equipe</strong><small>Espaço local</small></span></div></aside>
    <div class="workspace-main"><header class="topbar"><span><a href="#">Avaliações</a><span class="separator">/</span><strong>${safe(title)}</strong></span><a class="button primary small" href="#nova">${glyph('add')} Nova avaliação</a></header>
    <main class="page ${wide ? 'report-page' : ''}">${main}</main></div></div>`;
}

function hero(record, reportHref) {
  return `<section class="hero"><div class="hero-content"><div class="hero-overline">${record.id === 'demo' ? 'AVALIAÇÃO DEMONSTRATIVA' : 'AVALIAÇÃO DA EQUIPE'}</div><h1>${safe(record.team)}</h1><p>${record.id === 'demo' ? 'Veja como as respostas se transformam em um diagnóstico da equipe.' : safe(record.organization || 'Diagnóstico de colaboração e trabalho em equipe.')}</p>
    ${record.report ? `<a class="button hero-button" href="${reportHref}">Abrir relatório ${glyph('arrow')}</a>` : `<a class="button hero-button" href="#convites" data-scroll="convites">Ver convites ${glyph('arrow')}</a>`}</div>
    <div class="hero-graphic" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></section>`;
}

function bars(report) {
  return `<div class="bar-chart"><div class="axis" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>
    ${report.scores.map(row => `<div class="bar-row"><span>${safe(dim(row.id).name)}</span><div class="track" aria-hidden="true"><i class="${tone(row.band)}" style="width:${(row.score - 1) / 4 * 100}%"></i></div><strong>${score(row.score)}</strong></div>`).join('')}</div>
    <div class="legend"><span><i class="low"></i>Baixo &lt; 3</span><span><i class="mid"></i>Médio 3–3,99</span><span><i class="high"></i>Alto ≥ 4</span></div>`;
}

function participation(record) {
  const completion = percent(record.completed, record.invited);
  return `<section class="panel participation"><div class="panel-head"><h2>Participação</h2>${statusPill(record)}</div><div class="progress-ring" style="--complete:${completion}%"><div><strong>${completion}%</strong><small>de participação</small></div></div><div class="participation-detail"><span><strong>${record.completed}</strong> respondidos</span><span><strong>${record.invited}</strong> convites</span></div></section>`;
}

function dashboard(record = sample, key) {
  const context = key ? `#gestao/${record.id}/${key}` : '#exemplo';
  const reportHref = `${context}/relatorio`;
  const top = record.report?.scores.slice().sort((a, b) => b.score - a.score)[0];
  const low = record.report?.scores.slice().sort((a, b) => a.score - b.score)[0];
  const reportLink = record.report ? reportHref : null;
  const analysis = record.report ? `<section class="panel scores"><div class="panel-head"><div><h2>As cinco dimensões</h2><p>Média das respostas por dimensão · escala de 1 a 5</p></div></div>${bars(record.report)}</section>` : `<section class="panel panel-empty"><h2>Coleta em andamento</h2><p>O relatório fica disponível quando todos responderem ou se você encerrar a coleta após atingir ${record.threshold} respostas.</p><button class="button outline" id="refresh">${glyph('refresh')} Atualizar participação</button>${record.completed >= record.threshold ? ' <button class="button primary" id="close">Encerrar e gerar relatório</button>' : ''}<div class="form-error" id="management-error" role="alert"></div></section>`;
  shell(`<div class="page-heading"><div><h2>Visão geral</h2><p>Acompanhe a coleta e entenda como sua equipe trabalha.</p></div></div>${hero(record, reportHref)}
    <div class="dashboard-grid">${analysis}${participation(record)}</div>
    ${record.report && top.score !== low.score ? `<div class="highlight-grid">${spotlight(record.report, top.score, 'MAIOR PONTUAÇÃO', '↑', 'up')}${spotlight(record.report, low.score, 'MENOR PONTUAÇÃO', '◎', 'down')}</div>` : ''}
    ${key ? `<section id="convites" class="panel invite-panel"><div class="panel-head"><div><h2>${record.closed ? 'Link de gestão' : 'Convites e acesso'}</h2><p>${record.closed ? 'Guarde o link para abrir esta avaliação em outro navegador.' : 'Envie um link diferente para cada pessoa. Cada convite aceita uma resposta.'}</p></div><button class="button outline" id="copy-admin">${glyph('copy')} Copiar link de gestão</button></div>${record.closed ? '' : '<div id="invite-area"></div>'}</section>` : ''}`, { context, reportLink, title: record.team });
  if (!key) return;
  document.querySelector('#copy-admin').onclick = () => copy(`${location.origin}/${context}`);
  document.querySelector('[data-scroll]')?.addEventListener('click', event => {
    event.preventDefault();
    document.querySelector('#convites').scrollIntoView({ behavior: 'smooth' });
  });
  const refresh = document.querySelector('#refresh');
  if (!refresh) return;
  refresh.onclick = async () => {
    refresh.disabled = true;
    try {
      const result = await api(`/assessments/${record.id}`, { key });
      if (refresh.isConnected) dashboard(result, key);
    } catch (error) { if (refresh.isConnected) document.querySelector('#management-error').textContent = error.message; }
    finally { refresh.disabled = false; }
  };
  const close = document.querySelector('#close');
  if (close) close.onclick = async () => {
    if (!window.confirm(`Encerrar a coleta com ${record.completed} de ${record.invited} respostas? Os convites restantes serão desativados.`)) return;
    close.disabled = true;
    try {
      await api(`/assessments/${record.id}/close`, { key, method: 'POST' });
      if (close.isConnected) location.hash = reportHref;
    } catch (error) {
      if (close.isConnected) document.querySelector('#management-error').textContent = error.message;
      close.disabled = false;
    }
  };
  renderInvites(record);
}

function spotlight(report, value, title, icon, className) {
  const names = report.scores.filter(row => row.score === value).map(row => dim(row.id).name);
  return `<section class="panel insight"><span class="insight-icon ${className}" aria-hidden="true">${icon}</span><div><small>${title}</small><h3>${safe(new Intl.ListFormat('pt-BR').format(names))}</h3></div><strong>${score(value)}</strong></section>`;
}

async function renderInvites(record) {
  const target = document.querySelector('#invite-area');
  try {
    const network = await api('/network');
    if (!target.isConnected) return;
    const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const origins = isLocal && network.addresses.length ? network.addresses : [location.origin];
    target.innerHTML = `${isLocal && !network.addresses.length ? '<p class="notice">Os links atuais abrem neste computador. Para recebê-los de outros dispositivos, inicie o servidor em modo rede.</p>' : ''}
      ${origins.length > 1 ? `<label class="field address">Endereço dos convites<select id="origin">${origins.map(origin => `<option>${safe(origin)}</option>`).join('')}</select></label>` : ''}
      <div class="invite-list">${record.availableInvites.map(invite => `<div><span><span class="session-dot"></span>Convite ${String(invite.label).padStart(2, '0')}</span><button class="button subtle" data-code="${invite.code}">Copiar link ${glyph('copy')}</button></div>`).join('')}</div>`;
    target.querySelectorAll('[data-code]').forEach(button => button.onclick = () => copy(`${target.querySelector('#origin')?.value || origins[0]}/#responder/${record.id}/${button.dataset.code}`));
  } catch (error) { if (target.isConnected) target.textContent = error.message; }
}

function newAssessment() {
  shell(`<a href="#" class="back-link">${glyph('back')} Visão geral</a><div class="page-heading"><div><h1>Nova avaliação</h1><p>Crie os convites e compartilhe um link por participante.</p></div></div>
    <form class="panel create-form" id="new-form"><label class="field">Nome da equipe<input name="team" placeholder="Ex. Equipe de Produto" maxlength="100" required></label><label class="field">Organização <small>Opcional</small><input name="organization" placeholder="Ex. Nome da empresa" maxlength="100"></label><label class="field">Número de participantes<input type="number" name="count" min="2" max="100" value="8" required></label><p class="notice">O relatório reúne as respostas da equipe. O sistema guarda contagens agregadas e o uso de cada convite.</p><div class="form-error" role="alert"></div><button class="button primary" type="submit">Criar avaliação ${glyph('arrow')}</button></form>`, { title: 'Nova avaliação' });
  const form = document.querySelector('#new-form');
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    showError(form, '');
    const data = Object.fromEntries(new FormData(form));
    data.count = Number(data.count);
    try {
      const result = await api('/assessments', { method: 'POST', data });
      remember(result, result.admin);
      location.hash = `gestao/${result.id}/${result.admin}`;
    } catch (error) { showError(form, error.message); }
    finally { button.disabled = false; }
  };
}

function remember(record, key) {
  const all = storage('pulso-sessions', []).filter(entry => entry.id !== record.id);
  persist('pulso-sessions', [{ id: record.id, key, team: record.team }, ...all]);
}

function rankSection(title, list, low) {
  return `<section class="panel paper-section ${low ? '' : 'print-start'}"><h2>${title}</h2><p>${low ? 'As oito menores médias entre as afirmações.' : 'As seis maiores médias entre as afirmações.'}</p><ol class="rank-list">${list.map(item => `<li><span class="item-id">${String(item.id).padStart(2, '0')}</span><span>${safe(item.label)}<small>${safe(dim(item.dimension).name)}</small></span><strong>${score(item.score)}</strong></li>`).join('')}</ol></section>`;
}

function cultureSection(row, n) {
  const dimension = dim(row.id);
  if (row.id === 'conflict') {
    return `<section class="culture-block"><h3>${safe(dimension.name)}</h3><p>${safe(dimension.prompt)}</p><div class="table-scroll"><table><thead><tr><th scope="col">Comportamento</th>${acceptance.map(label => `<th scope="col">${label}</th>`).join('')}<th scope="col">Faço no trabalho</th></tr></thead><tbody>${dimension.options.map((option, index) => `<tr><th scope="row">${safe(option)}</th>${row.culture[index].map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  }
  return `<section class="culture-block"><h3>${safe(dimension.name)}</h3><p>${safe(dimension.prompt)} Várias opções por pessoa.</p><div class="culture-list">${dimension.options.map((label, i) => ({ label, value: row.culture[i] })).sort((a, b) => b.value - a.value).map(({ label, value }) => `<div><span>${safe(label)}</span><span class="culture-track" aria-hidden="true"><i style="width:${percent(value, n)}%"></i></span><strong>${value} / ${n}</strong></div>`).join('')}</div></section>`;
}

function renderReport(record, key) {
  const report = record.report;
  const context = key ? `#gestao/${record.id}/${key}` : '#exemplo';
  const sorted = [...report.scores].sort((a, b) => a.score - b.score);
  const weakest = sorted[0].score;
  const strongest = sorted.at(-1).score;
  const names = target => new Intl.ListFormat('pt-BR').format(sorted.filter(row => row.score === target).map(row => dim(row.id).name));
  const projection = sorted.map(row => `<li><strong>${safe(dim(row.id).name)} <small>${score(row.score)}</small></strong><p>${safe(dim(row.id).action)}</p></li>`).join('');
  shell(`<div class="report-toolbar"><a href="${context}" class="back-link">${glyph('back')} Visão geral</a><button class="button primary" id="print">${glyph('print')} Salvar em PDF</button></div>
    <article id="report"><header class="report-cover"><span class="report-kicker">PULSO DA EQUIPE ${record.id === 'demo' ? '· DADOS FICTÍCIOS' : ''}</span><h1>Relatório da equipe</h1><p class="report-team">${safe(record.team)}</p>${record.organization ? `<p>${safe(record.organization)}</p>` : ''}<p>${formatDate(record.closed)} · ${report.n} de ${record.invited} respostas</p></header>
    <section class="panel paper-section"><h2>Resumo executivo</h2><p>${weakest === strongest ? 'Todas as dimensões apresentaram a mesma média.' : `A maior média foi em ${safe(names(strongest))} (${score(strongest)}). A menor foi em ${safe(names(weakest))} (${score(weakest)}).`}</p>${bars(report)}
    <div class="report-dimensions">${report.scores.map(row => `<div><span class="pill ${tone(row.band)}">${row.band}</span><strong>${safe(dim(row.id).name)}</strong><p>${safe(dim(row.id).description)}</p></div>`).join('')}</div></section>
    ${rankSection('Pontos fortes', report.high, false)}${rankSection('Oportunidades de melhoria', report.low, true)}
    <section class="panel paper-section print-start"><h2>Diferenças de percepção</h2><p>Itens com desvio padrão de pelo menos 1 ponto na escala de 1 a 5. Cada célula mostra quantas pessoas escolheram aquela resposta.</p>${report.differences.length ? `<div class="differences">${report.differences.map(item => `<section><h3>${item.id}. ${safe(item.label)}</h3><p>${safe(dim(item.dimension).name)} · Média ${score(item.score)} · Desvio ${score(item.variation)}</p><div class="distribution">${item.counts.map((n, index) => `<div><strong>${n}</strong><span>${index + 1} · ${scale[index]}</span></div>`).join('')}</div></section>`).join('')}</div>` : '<p>Nenhum item atingiu o critério de dispersão.</p>'}</section>
    <section class="panel paper-section print-start"><h2>Cultura da equipe</h2><p>As respostas de cultura ajudam a interpretar as notas das cinco dimensões.</p>${report.scores.map(row => cultureSection(row, report.n)).join('')}</section>
    <section class="panel paper-section print-start"><h2>Resultados por dimensão</h2><p>Média de cada afirmação. A dimensão dá o mesmo peso a todos os seus itens.</p>${report.scores.map(row => `<section class="culture-block"><h3>${safe(dim(row.id).name)} <span class="pill ${tone(row.band)}">${score(row.score)} · ${row.band}</span></h3><ol class="rank-list detail-list">${row.items.map(item => `<li><span class="item-id">${String(item.id).padStart(2, '0')}</span><span>${safe(item.label)}</span><strong>${score(item.score)}</strong></li>`).join('')}</ol></section>`).join('')}</section>
    <section class="panel paper-section print-start"><h2>Exercícios para a conversa da equipe</h2><p>Comece pela menor pontuação e escolha uma prática para testar nas próximas semanas.</p><ol class="action-list">${projection}</ol></section>
    <section class="panel paper-section methodology"><h2>Como ler o relatório</h2>${methodology()}</section></article>`, { active: 'report', context, reportLink: `${context}/relatorio`, title: 'Relatório', wide: true });
  document.querySelector('#print').onclick = () => {
    if (!key) return window.print();
    const reportUrl = location.href;
    history.replaceState(history.state, '', location.pathname);
    window.addEventListener('afterprint', () => {
      if (!location.hash) history.replaceState(history.state, '', reportUrl);
    }, { once: true });
    window.print();
  };
}

function methodology() {
  return `<p>O questionário usa 37 afirmações com frequência de 1 (Quase nunca) a 5 (Quase sempre) e cinco blocos sobre cultura. Cada média de dimensão é a média dos seus itens, com o mesmo peso. As notas são exibidas com duas casas decimais. Baixo é abaixo de 3,00, Médio vai de 3,00 a 3,99 e Alto começa em 4,00.</p><p>Os rankings usam a média antes do arredondamento. Em empates, os itens de número menor aparecem primeiro no ranking de forças e por último no ranking de melhorias. A dispersão usa o desvio padrão da população de respondentes. Os blocos de cultura são contagens, sem efeito sobre as notas.</p><p>Instrumento independente em português inspirado no modelo de Patrick Lencioni e no relatório de amostra da The Table Group. Perguntas e exercícios foram redigidos para esta aplicação. Interprete as notas como percepções da própria equipe.</p>`;
}

function guide() {
  shell(`<div class="page-heading"><div><h1>Metodologia</h1><p>Como as respostas se tornam um relatório de equipe.</p></div></div><section class="panel paper-section methodology">${methodology()}<p>A coleta termina quando todos respondem ou por encerramento manual após 75% de participação, com pelo menos duas respostas.</p><p><a href="https://help.tablegroup.com/en/articles/1856321" target="_blank" rel="noopener noreferrer">Referência da The Table Group ${glyph('arrow')}</a></p></section>`, { active: 'guide', title: 'Metodologia' });
}

function individualPage(content) {
  root.innerHTML = `<div class="respondent"><header class="respondent-head"><div class="brand">${brand}</div></header><main class="respondent-content">${content}</main></div>`;
}

function questionnaire(record, id, key) {
  if (record.submitted || record.closed) {
    individualPage(`<div class="panel response-message"><span class="insight-icon up">${record.submitted ? '✓' : '○'}</span><h1>${record.submitted ? 'Resposta registrada' : 'Coleta encerrada'}</h1><p>${record.submitted ? 'Obrigado por contribuir com a avaliação da equipe.' : 'Este convite não está mais aceitando respostas.'}</p></div>`);
    return;
  }
  const chunks = Array.from({ length: 5 }, (_, i) => items.slice(i * 8, i * 8 + 8));
  const totalSteps = chunks.length + dimensions.length;
  const draftKey = `pulso-draft-${id}-${key}`;
  const blank = { frequency: items.map(() => null), culture: dimensions.map(d => d.options.map(() => d.id === 'conflict' ? [null, null] : false)) };
  const draft = storage(draftKey, null) || blank;
  let step = 0;

  function draw() {
    const group = dimensions[step - chunks.length];
    const frequency = !group;
    const inputs = frequency ? chunks[step].map(item => `<fieldset class="survey-item"><legend><span>${String(item.id).padStart(2, '0')}</span>${safe(item.label)}</legend><div class="scale-options">${scale.map((label, index) => `<label><input required type="radio" name="f-${item.id}" value="${index + 1}" ${draft.frequency[item.id - 1] === index + 1 ? 'checked' : ''}><span><strong>${index + 1}</strong>${label}</span></label>`).join('')}</div></fieldset>`).join('') : group.id === 'conflict' ? group.options.map((label, index) => {
      const previous = draft.culture[step - chunks.length][index];
      return `<fieldset class="survey-item"><legend>${safe(label)}</legend><div class="paired-inputs"><label class="field">Como você avalia?<select required name="a-${index}"><option value="">Selecione</option>${acceptance.map((value, i) => `<option value="${i}" ${previous[0] === i ? 'selected' : ''}>${value}</option>`).join('')}</select></label><label class="field">Você faz isso no trabalho?<select required name="b-${index}"><option value="">Selecione</option><option value="true" ${previous[1] === true ? 'selected' : ''}>Sim</option><option value="false" ${previous[1] === false ? 'selected' : ''}>Não</option></select></label></div></fieldset>`;
    }).join('') : `<fieldset class="check-options"><legend>Selecione todas as opções que se aplicam.</legend>${group.options.map((label, index) => `<label><input type="checkbox" name="c-${index}" ${draft.culture[step - chunks.length][index] ? 'checked' : ''}>${safe(label)}</label>`).join('')}</fieldset>`;
    individualPage(`<div class="survey-title"><span>${safe(record.team)}</span><h1>Avaliação da equipe</h1><p>Considere o comportamento habitual da equipe nas últimas quatro semanas.</p></div><div class="survey-progress"><span>Etapa ${step + 1} de ${totalSteps}</span><progress value="${step + 1}" max="${totalSteps}"></progress></div>
      <form class="panel survey-form"><h2 tabindex="-1" id="step-title">${frequency ? 'Comportamentos no dia a dia' : safe(group.prompt)}</h2><p>${frequency ? 'Indique com que frequência você observa cada comportamento.' : 'Agora, considere como a equipe lida com este tema.'}</p>${inputs}<div class="form-error" role="alert"></div><div class="survey-nav">${step ? `<button class="button outline" type="button" id="previous">${glyph('back')} Voltar</button>` : '<span></span>'}<button type="submit" class="button primary">${step === totalSteps - 1 ? 'Enviar respostas' : 'Continuar'} ${glyph('arrow')}</button></div></form>`);
    const form = document.querySelector('.survey-form');
    function savePage() {
      const values = new FormData(form);
      if (frequency) {
        chunks[step].forEach(item => { draft.frequency[item.id - 1] = Number(values.get(`f-${item.id}`)) || null; });
      } else {
        draft.culture[step - chunks.length] = group.options.map((_, index) => group.id === 'conflict' ? [values.get(`a-${index}`) ? Number(values.get(`a-${index}`)) : null, { true: true, false: false }[values.get(`b-${index}`)] ?? null] : values.has(`c-${index}`));
      }
      persist(draftKey, draft);
    }
    function go(destination) {
      step = destination;
      draw();
      document.querySelector('#step-title').focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    form.onchange = savePage;
    form.querySelector('#previous')?.addEventListener('click', () => { savePage(); go(step - 1); });
    form.onsubmit = async event => {
      event.preventDefault();
      savePage();
      if (step < totalSteps - 1) { go(step + 1); return; }
      const button = form.querySelector('[type=submit]');
      button.disabled = true;
      showError(form, '');
      try {
        await api(`/assessments/${id}/response`, { method: 'POST', key, data: draft });
        persist(draftKey, null);
        questionnaire({ submitted: true }, id, key);
        window.scrollTo(0, 0);
      } catch (error) { showError(form, error.message); button.disabled = false; }
    };
  }
  draw();
}

async function navigate() {
  const version = ++routeVersion;
  const [page, id, key, section] = location.hash.slice(1).split('/');
  window.scrollTo(0, 0);
  if (page === 'nova') return newAssessment();
  if (page === 'metodo') return guide();
  if (page === 'exemplo' && id === 'relatorio') return renderReport(sample);
  if (page !== 'gestao' && page !== 'responder') return dashboard();
  const answering = page === 'responder';
  individualPage('<div class="loading">Abrindo avaliação…</div>');
  try {
    const record = await api(`/assessments/${encodeURIComponent(id)}${answering ? '/response' : ''}`, { key });
    if (version !== routeVersion) return;
    if (answering) return questionnaire(record, id, key);
    remember(record, key);
    if (section === 'relatorio' && record.report) return renderReport(record, key);
    dashboard(record, key);
  } catch (error) {
    if (version !== routeVersion) return;
    individualPage(`<div class="panel response-message"><h1>Avaliação indisponível</h1><p>${safe(error.message)}</p>${answering ? '' : '<a class="button outline" href="#">Voltar ao início</a>'}</div>`);
  }
}

window.addEventListener('hashchange', navigate);
navigate();
