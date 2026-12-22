export const scale = ['Quase nunca', 'Raramente', 'Às vezes', 'Geralmente', 'Quase sempre'];
export const acceptance = ['Inaceitável', 'Tolerável', 'Aceitável'];

export const dimensions = [
  { id: 'trust', name: 'Confiança', color: '#7471d5', description: 'Pedir ajuda, reconhecer erros e falar com franqueza.', action: 'Abra a próxima reunião com cinco minutos para cada pessoa compartilhar algo em que precisa de ajuda. Registre os apoios combinados e confira na reunião seguinte.', prompt: 'O que ajudaria a aumentar a confiança entre nós?', options: ['Reconhecer enganos mais cedo', 'Reparar atritos após conversas difíceis', 'Compartilhar aprendizados de tentativas que falharam', 'Ter mais oportunidades de trabalhar em dupla', 'Conhecer as preferências de trabalho de cada pessoa', 'Compartilhar mudanças de contexto com antecedência', 'Tratar as tensões diretamente com quem está envolvido', 'Criar oportunidades para conversas informais', 'Retomar acordos depois de um desentendimento', 'Dar crédito pelas contribuições recebidas'] },
  { id: 'conflict', name: 'Conflito produtivo', color: '#6385d1', description: 'Debater diferenças e testar ideias antes de decidir.', action: 'Escolha uma decisão em aberto. Antes de votar, peça a cada pessoa que indique um risco e uma alternativa. Registre quais argumentos mudaram a decisão.', prompt: 'Como lidamos com comportamentos durante divergências?', options: ['Adiar uma conversa com quem nos irritou', 'Restringir uma conversa difícil a parte da equipe', 'Expressar emoções de forma visível', 'Aumentar o tom de voz ao defender uma ideia', 'Usar palavras duras num momento de irritação', 'Estender a reunião para resolver um impasse', 'Sinalizar insatisfação por indiretas'] },
  { id: 'commitment', name: 'Compromisso', color: '#3c9f9b', description: 'Sair das conversas com decisões claras e apoio do grupo.', action: 'Encerre cada decisão com um registro de uma linha que inclua o que foi decidido, quem fará o próximo passo e até quando. Confirme o entendimento com o grupo.', prompt: 'O que dificulta seu apoio às decisões da equipe?', options: ['Prioridades concorrentes sem ordem definida', 'Dúvidas sobre a execução do que foi decidido', 'Contexto insuficiente para decidir', 'Pouco tempo para considerar alternativas', 'Metas individuais em tensão com o acordo'] },
  { id: 'accountability', name: 'Responsabilidade mútua', color: '#cc9250', description: 'Acompanhar acordos e dar retorno direto entre colegas.', action: 'Defina um acordo observável para a semana. No encontro seguinte, revisem em pares o que foi entregue, o que travou e qual ajuste será feito.', prompt: 'O que ajudaria a acompanhar melhor os acordos entre colegas?', options: ['Conversar cedo sobre atrasos', 'Trabalhar com expectativas mais específicas', 'Melhorar o acompanhamento nas reuniões', 'Trocar retornos regulares entre colegas', 'Criar mais oportunidades de colaboração direta', 'Deixar metas e responsáveis visíveis', 'Falar de forma mais direta sobre problemas', 'Revisar os compromissos que cada pessoa assumiu', 'Abordar atitudes que prejudicam o trabalho coletivo', 'Revisar indicadores de progresso com o grupo'] },
  { id: 'results', name: 'Resultados coletivos', color: '#b577a6', description: 'Priorizar objetivos comuns e acompanhar os resultados da equipe.', action: 'Escolham uma métrica coletiva para as próximas quatro semanas. Façam uma revisão breve toda semana e anotem uma mudança que possa melhorar o resultado.', prompt: 'O que mais tira o foco dos resultados coletivos?', options: ['Metas vagas ou que mudam com frequência', 'Mais atenção a metas individuais do que às coletivas', 'Pouco reconhecimento pelo trabalho conjunto', 'Falta de ritmo para concluir prioridades', 'Processos que dificultam a execução', 'Pressão por visibilidade ou progressão individual'] },
];

const statements = [
  ['trust', 'Quando algo dá errado por responsabilidade própria, a pessoa conta à equipe.'],
  ['conflict', 'As pessoas entram de verdade no debate quando uma questão importante está em jogo.'],
  ['results', 'A equipe acompanha indicadores que mostram seu progresso coletivo.'],
  ['conflict', 'Nas reuniões, as pessoas se envolvem nas conversas sobre trabalho.'],
  ['conflict', 'A equipe reserva espaço para discutir os assuntos mais difíceis.'],
  ['trust', 'As pessoas deixam claro em que tipo de trabalho têm dificuldade.'],
  ['conflict', 'As pessoas se posicionam mesmo quando esperam resistência do grupo.'],
  ['accountability', 'Colegas conversam entre si quando uma atitude atrapalha o trabalho da equipe.'],
  ['results', 'A equipe entrega os resultados que se propôs a alcançar de forma consistente.'],
  ['trust', 'Quem encontra um obstáculo pede apoio cedo.'],
  ['commitment', 'Ao fim de uma reunião, as pessoas sabem com quais decisões podem contar.'],
  ['conflict', 'Quando uma conclusão é contestada, o grupo examina os argumentos por trás dela.'],
  ['results', 'Quando uma meta coletiva fica em risco, a equipe redistribui esforços para protegê-la.'],
  ['trust', 'As pessoas pedem a opinião dos colegas sobre decisões sob sua responsabilidade.'],
  ['results', 'Em uma revisão de trabalho, a equipe avalia o impacto que entregou em conjunto.'],
  ['accountability', 'Quando aparece um problema de execução, os colegas o tratam diretamente com quem pode resolvê-lo.'],
  ['trust', 'As pessoas procuram os colegas que têm a experiência necessária para resolver um problema.'],
  ['conflict', 'Durante as reuniões, a equipe ouve quem ainda não deu sua opinião.'],
  ['commitment', 'As conversas sobre decisões terminam com um próximo passo e um responsável definidos.'],
  ['accountability', 'É comum que colegas questionem práticas que deixaram de funcionar.'],
  ['accountability', 'Os colegas acompanham a qualidade e o andamento do trabalho que assumiram juntos.'],
  ['trust', 'Quem causa um atrito dá o primeiro passo para reparar a relação.'],
  ['conflict', 'As pessoas trazem ao grupo opiniões que acreditam ser minoritárias.'],
  ['commitment', 'As pessoas conseguem dizer quais prioridades devem guiar o trabalho neste momento.'],
  ['results', 'As pessoas reconhecem a contribuição dos colegas ao apresentar uma conquista do grupo.'],
  ['accountability', 'A equipe aplica as mesmas expectativas de qualidade a todos.'],
  ['conflict', 'Quando surge um desacordo importante, a equipe o trata antes de encerrar a discussão.'],
  ['commitment', 'Os planos individuais convergem para os objetivos que a equipe combinou.'],
  ['commitment', 'A equipe consegue tomar decisões úteis com a informação disponível.'],
  ['results', 'Quando interesses individuais competem com uma meta comum, a equipe protege a meta comum.'],
  ['trust', 'As pessoas falam com sinceridade sobre como o trabalho está indo.'],
  ['trust', 'Há abertura para compartilhar aspectos da vida fora do trabalho quando a pessoa quer fazê-lo.'],
  ['commitment', 'Depois que a equipe toma uma decisão, o trabalho segue o acordo.'],
  ['accountability', 'As pessoas cumprem os acordos que fazem entre si.'],
  ['accountability', 'Os colegas oferecem retorno concreto que ajuda a melhorar o trabalho.'],
  ['results', 'As decisões sobre prioridades dão mais peso ao impacto coletivo do que ao status de quem propõe.'],
  ['commitment', 'Quem preferia outra opção ajuda a executar a decisão tomada pelo grupo.'],
];

export const items = statements.map(([dimension, label], index) => ({ id: index + 1, dimension, label }));
export const round = value => Math.round((value + Number.EPSILON) * 100) / 100;
export const band = score => score >= 4 ? 'Alto' : score >= 3 ? 'Médio' : 'Baixo';

export function blankTotals() {
  return {
    n: 0,
    frequency: items.map(() => [0, 0, 0, 0, 0]),
    culture: dimensions.map(dimension => dimension.options.map(() => dimension.id === 'conflict' ? [0, 0, 0, 0] : 0)),
  };
}

export function validAnswers(payload = {}) {
  const { frequency, culture } = payload ?? {};
  if (!Array.isArray(frequency) || frequency.length !== items.length || frequency.some(value => !Number.isInteger(value) || value < 1 || value > 5)) return false;
  if (!Array.isArray(culture) || culture.length !== dimensions.length) return false;
  return dimensions.every((dimension, index) => {
    const values = culture[index];
    if (!Array.isArray(values) || values.length !== dimension.options.length) return false;
    if (dimension.id !== 'conflict') return values.every(value => typeof value === 'boolean');
    return values.every(value => Array.isArray(value) && value.length === 2 && [0, 1, 2].includes(value[0]) && typeof value[1] === 'boolean');
  });
}

export function addResponse(oldTotals, { frequency, culture }) {
  const totals = structuredClone(oldTotals);
  totals.n++;
  frequency.forEach((answer, index) => totals.frequency[index][answer - 1]++);
  culture.forEach((answers, index) => answers.forEach((answer, option) => {
    if (dimensions[index].id === 'conflict') {
      totals.culture[index][option][answer[0]]++;
      totals.culture[index][option][3] += Number(answer[1]);
    } else {
      totals.culture[index][option] += Number(answer);
    }
  }));
  return totals;
}

export function compileReport(totals) {
  const n = totals.n;
  if (!n) return null;
  const questions = items.map((item, index) => {
    const counts = totals.frequency[index];
    const mean = counts.reduce((sum, count, i) => sum + count * (i + 1), 0) / n;
    const variation = Math.sqrt(counts.reduce((sum, count, i) => sum + count * (i + 1 - mean) ** 2, 0) / n);
    return { ...item, mean, variation, score: round(mean), counts };
  });
  const scores = dimensions.map((dimension, index) => {
    const rows = questions.filter(q => q.dimension === dimension.id);
    const score = round(rows.reduce((sum, row) => sum + row.mean, 0) / rows.length);
    return { id: dimension.id, score, band: band(score), items: rows, culture: totals.culture[index] };
  });
  const high = [...questions].sort((a, b) => b.mean - a.mean || a.id - b.id).slice(0, 6);
  const low = [...questions].sort((a, b) => a.mean - b.mean || b.id - a.id).slice(0, 8);
  const differences = questions.filter(q => q.variation >= 1 - Number.EPSILON)
    .sort((a, b) => b.variation - a.variation || a.id - b.id);
  return { n, scores, high, low, differences };
}

export function demoReport() {
  const offsets = { trust: 2, conflict: 1, commitment: 3, accountability: 1, results: 3 };
  let totals = blankTotals();
  for (let respondent = 0; respondent < 8; respondent++) {
    const frequency = items.map(({ id, dimension }) => {
      const drift = (id * 11 + respondent * (2 + id % 4)) % 8;
      const distribution = id % 7 === 0 ? [1, 2, 2, 3, 4, 4, 5, 5] : [2, 3, 3, 4, 4, 4, 5, 5];
      return Math.min(5, Math.max(1, distribution[drift] + offsets[dimension] - 2 + (id % 4 === 0 ? 1 : 0)));
    });
    const culture = dimensions.map(d => d.options.map((_, i) => {
      const x = (respondent * (i + 3) + i * 5) % 11;
      return d.id === 'conflict' ? [x % 3, x > 4] : x < 7 - (i % 5);
    }));
    totals = addResponse(totals, { frequency, culture });
  }
  return compileReport(totals);
}
