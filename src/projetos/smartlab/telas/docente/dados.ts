// Dados fictícios do perfil Docente, em memória. Estrutura observada na homologação
// (docs/smartlab-hml/docente); todos os valores são fictícios. Nenhum nome ou código real de estudante, turma
// ou laboratório é usado. Coerência com o Estudante: mesmas práticas, máquinas, unidades e turmas fictícias; a
// persona do Estudante (Ana Beatriz Lima) é aluna da turma T1 e aparece com o mesmo estado da visão dela.
import { maquinasPorTipo, praticas as praticasEstudante, type Pratica, type TipoMaquina } from '../estudante/dados'
import { persona } from '../estudante/layout'

export type Turma = { id: string; codigo: string; curso: string; periodo: string; unidade: string }
export type Aluno = { id: string; nome: string; turma: string }
export type StatusBloco = 'Não iniciada' | 'Pausado' // os dois status de bloco observados
export type Ocorrencia = { id: string; titulo: string; valor: string; faixa: string; nivel: 'erro' | 'alerta'; quando: string; aluno: string; peca: string; passo: string }
export type Bloco = { id: string; aluno: Aluno; tipo: TipoMaquina; pratica: Pratica; etapa: number; passo: string; tempo: string | null; status: StatusBloco; tempos: string[]; ocorrencias: Ocorrencia[] }
export type Laboratorio = { id: string; nome: string; status: 'Em andamento' | 'Não iniciado'; progresso: number; turmas: string[] }
export type ItemGabarito = { item: string; esperado: string; unidade?: string }

export const turmas: Turma[] = [
  { id: 't1', codigo: '530112 - T MECA 2026/1 V1', curso: 'Técnico em Mecânica', periodo: '2026/1', unidade: 'VALE_LAB03' },
  { id: 't2', codigo: '548230 - T USIN 2026/1 V2', curso: 'Técnico em Usinagem', periodo: '2026/1', unidade: 'CENTRO_A07' },
  { id: 't3', codigo: '561904 - T MECA 2026/2 V1', curso: 'Técnico em Mecânica', periodo: '2026/2', unidade: 'VALE_LAB05' },
  { id: 't4', codigo: '572011 - T ELME 2026/1 V1', curso: 'Técnico em Eletromecânica', periodo: '2026/1', unidade: 'PORTO_B12' },
]
export const turmaPorId = (id: string) => turmas.find((t) => t.id === id)!
export const rotuloTurma = (t: Turma) => `${t.curso} - ${t.codigo.split(' - ')[1]} • ${t.periodo}`

// Laboratórios: 2 em andamento e 3 não iniciados (como na conta investigada); um sem turma vinculada.
export const laboratorios: Laboratorio[] = [
  { id: '11', nome: 'Oficina - VL3', status: 'Em andamento', progresso: 6, turmas: ['t1', 't3'] },
  { id: '12', nome: 'Oficina - CT7', status: 'Em andamento', progresso: 18.5, turmas: ['t2'] },
  { id: '13', nome: 'Oficina - VL5', status: 'Não iniciado', progresso: 0, turmas: ['t3'] },
  { id: '14', nome: 'Oficina - PB2', status: 'Não iniciado', progresso: 0, turmas: ['t4'] },
  { id: '15', nome: 'Oficina - CT9', status: 'Não iniciado', progresso: 0, turmas: [] },
]

// Práticas do Docente: as do Estudante e as três observadas só no Docente ("Projeto Morsa" e "PoC Dados"),
// com conteúdo fictício.
const LET = 'ABCDEFG'
const passosGen = (n: number, base: string): Pratica['pecas'][number]['passos'] => Array.from({ length: n }, (_, i) => ({ letra: LET[i], titulo: `${base} - etapa ${i + 1}`, instrucao: `Executar a operação ${i + 1} conforme o desenho técnico, conferindo as medidas antes do passe final.` }))
const nova = (id: string, titulo: string, tipo: TipoMaquina, pecas: [string, number][]): Pratica => ({ id, unidade: '', turma: '', titulo, tipoMaquina: tipo, passosConcluidos: 0, descricao: `${titulo}: prática fictícia para o protótipo.`, pecas: pecas.map(([nome, n]) => ({ nome, atividade: `Atividade principal - Usinagem de ${nome}.`, passos: passosGen(n, nome) })) })
export const praticasDocente: Pratica[] = [
  ...praticasEstudante,
  nova('201', 'Projeto Morsa - Torno', 'torno', [['Fuso', 6], ['Manípulo', 4], ['Pino', 3]]),
  nova('202', 'Projeto Morsa - Fresa', 'fresa', [['Corpo', 7], ['Mordente Fixo', 5], ['Mordente Móvel', 5], ['Base', 4]]),
  nova('203', 'PoC Dados - Fresadora', 'fresa', [['Bloco', 4], ['Tampa', 3]]),
  nova('204', 'PoC Dados - Torno', 'torno', [['Eixo', 5], ['Bucha', 3]]),
]
export const praticaPorId = (id: string) => praticasDocente.find((p) => p.id === id)!

// Práticas por turma (pares que aparecem na visão Desempenho). T1 tem as práticas da Ana.
const PRATICAS_TURMA: Record<string, string[]> = { t1: ['101', '102', '103', '104', '201', '202'], t2: ['105', '106', '107', '201', '203'], t3: ['108', '109', '110', '202', '204'], t4: ['111', '112', '203', '204'] }
export const praticasDaTurma = (t: string) => PRATICAS_TURMA[t].map(praticaPorId)

// Gerador determinístico (os mesmos dados a cada carga).
let semente = 7
const rnd = () => { semente = (semente * 9301 + 49297) % 233280; return semente / 233280 }
const pega = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)]

const NOMES = ['Bruno Carvalho', 'Camila Rocha', 'Diego Martins', 'Eduarda Nunes', 'Felipe Teixeira', 'Gabriela Pires', 'Henrique Lopes', 'Isabela Freitas', 'João Vitor Cardoso', 'Larissa Mendes', 'Lucas Barros', 'Mariana Duarte', 'Mateus Ribeiro', 'Natália Campos', 'Otávio Moreira', 'Paula Fernandes', 'Rafael Gomes', 'Sabrina Costa', 'Thiago Almeida', 'Vitória Araújo', 'Yuri Santana', 'Alice Monteiro', 'Caio Batista', 'Daniela Prado', 'Enzo Queiroz', 'Fernanda Lima', 'Gustavo Rezende', 'Heloísa Dias', 'Igor Farias', 'Júlia Correia', 'Kevin Moura', 'Lívia Azevedo', 'Marcelo Viana', 'Nicole Castro', 'Pedro Henrique Souto', 'Renata Siqueira', 'Samuel Torres', 'Tainá Borges', 'Vinícius Pacheco', 'Wesley Brandão']
const TAMANHO = { t1: 12, t2: 10, t3: 9, t4: 8 } as Record<string, number>
let n = 0
export const alunos: Aluno[] = turmas.flatMap((t) => Array.from({ length: TAMANHO[t.id] }, (_, i) => ({ id: `a${++n}`, nome: t.id === 't1' && i === 0 ? persona.nome : NOMES[(n * 7 + i) % NOMES.length], turma: t.id })))
export const alunosDaTurma = (t: string) => alunos.filter((a) => a.turma === t)
export const iniciais = (nome: string) => nome.split(' ').filter((p) => p.length > 2).map((p) => p[0]).slice(0, 2).join('').toUpperCase()

// Gabarito: itens por tipo de máquina. O primeiro conjunto de torno reproduz a tabela observada.
export const gabarito: Record<TipoMaquina, ItemGabarito[]> = {
  torno: [
    { item: 'Ferramenta a ser utilizada', esperado: 'Metal Duro' },
    { item: 'RPM Calculado (Teórico para Vc=150)', esperado: '700 - 800 (ideal: 750)', unidade: 'RPM' },
    { item: 'RPM Limite (Definido pelo Docente)', esperado: '600 - 677 (ideal: 600)', unidade: 'RPM' },
    { item: 'Face está perfeitamente plana (sem bico no centro)?', esperado: 'Sim' },
  ],
  fresa: [
    { item: 'Ferramenta a ser utilizada', esperado: 'Fresa de topo Ø16' },
    { item: 'RPM Limite (Definido pelo Docente)', esperado: '540 - 660 (ideal: 600)', unidade: 'RPM' },
    { item: 'Comprimento total da Base (135,0 ±0,1)', esperado: '134.9 - 135.1 (ideal: 135.0)', unidade: 'mm' },
    { item: 'Seção conferida com paquímetro?', esperado: 'Sim' },
  ],
}

const QUANDO = ['há 3 dias', 'há cerca de 2 meses', 'há 5 meses', 'há 1 semana']
function ocorrenciasDe(bloco: Omit<Bloco, 'ocorrencias'>): Ocorrencia[] {
  const qtd = 2 + Math.floor(rnd() * 4)
  return Array.from({ length: qtd }, (_, i) => {
    const alerta = rnd() < 0.4
    const peca = bloco.pratica.pecas[Math.min(bloco.etapa - 1, bloco.pratica.pecas.length - 1)].nome
    if (alerta) return { id: `${bloco.id}-o${i}`, titulo: 'RPM um pouco instável', valor: `Valor registrado: ${(690 + rnd() * 20).toFixed(1)}`, faixa: '(540 - 660 (ideal: 600))', nivel: 'alerta', quando: pega(QUANDO), aluno: bloco.aluno.nome, peca, passo: LET[i % 4] }
    const it = pega(gabarito[bloco.tipo].slice(1, 3))
    return { id: `${bloco.id}-o${i}`, titulo: it.item, valor: `Valor registrado: ${(it.unidade === 'mm' ? 133 + rnd() : 820 + rnd() * 60).toFixed(1)}`, faixa: `(${it.esperado})`, nivel: 'erro', quando: pega(QUANDO), aluno: bloco.aluno.nome, peca, passo: LET[i % 4] }
  })
}

// Blocos do mapa de supervisão: um por aluno e por tipo de máquina (como o equilíbrio torno/fresa observado).
// "Pausado" é atribuído a uma parte dos alunos de laboratórios em andamento; a Ana fica "Não iniciada".
const dois = (x: number) => String(x).padStart(2, '0')
export function blocosDaTurma(labId: string, turmaId: string): Bloco[] {
  semente = Number(labId) * 31 + turmaId.charCodeAt(1)
  const lab = laboratorios.find((l) => l.id === labId)!
  const pr = praticasDaTurma(turmaId)
  const porTipo = { torno: pr.find((p) => p.tipoMaquina === 'torno')!, fresa: pr.find((p) => p.tipoMaquina === 'fresa')! }
  return alunosDaTurma(turmaId).flatMap((aluno, i) => (['torno', 'fresa'] as const).map((tipo) => {
    const pausado = lab.status === 'Em andamento' && aluno.nome !== persona.nome && (i + (tipo === 'fresa' ? 1 : 0)) % 4 === 1
    const pratica = porTipo[tipo]
    const etapa = pausado ? 1 + Math.floor(rnd() * Math.min(2, pratica.pecas.length)) : 1
    const nPassos = pratica.pecas[etapa - 1].passos.length
    const passoIdx = pausado ? Math.min(nPassos - 1, 1 + Math.floor(rnd() * 3)) : 0
    const tempos = pausado ? Array.from({ length: passoIdx + 1 }, () => `00:${dois(Math.floor(rnd() * 3))}:${dois(Math.floor(rnd() * 59) + 1)}`) : []
    const base = { id: `${labId}-${turmaId}-${aluno.id}-${tipo}`, aluno, tipo, pratica, etapa, passo: LET[passoIdx], tempo: pausado ? tempos[tempos.length - 1] : null, status: (pausado ? 'Pausado' : 'Não iniciada') as StatusBloco, tempos }
    return { ...base, ocorrencias: pausado ? ocorrenciasDe(base) : [] }
  }))
}

// Histórico da Máquina: registros de uso (máquina, aluno, data), 100 por página.
export type RegistroHistorico = { id: string; tipo: TipoMaquina; maquina: string; aluno: Aluno; data: string; turma: string }
export function historicoDoLab(labId: string): RegistroHistorico[] {
  semente = Number(labId) * 17
  const lab = laboratorios.find((l) => l.id === labId)!
  const al = lab.turmas.flatMap(alunosDaTurma)
  if (!al.length) return []
  return Array.from({ length: lab.status === 'Em andamento' ? 260 : 0 }, (_, i) => {
    const tipo: TipoMaquina = rnd() < 0.5 ? 'torno' : 'fresa'
    const aluno = pega(al)
    return { id: `h${labId}-${i}`, tipo, maquina: pega(maquinasPorTipo[tipo].filter((m) => !m.endsWith('Teste'))), aluno, data: `${dois(1 + Math.floor(rnd() * 28))}/${dois(1 + Math.floor(rnd() * 10))}/2026`, turma: aluno.turma }
  })
}
// Todas as máquinas do laboratório (filtro do histórico, como observado: Torno 1 a 11, Fresa 1 a 9 e as de teste).
export const maquinasDoLab = [...Array.from({ length: 11 }, (_, i) => `Torno ${i + 1}`), ...Array.from({ length: 9 }, (_, i) => `Fresa ${i + 1}`), 'Torno Teste', 'Fresa Teste']

// Desempenho (prática x turma): última sessão, progresso e mapa de erros por etapa e passo.
export type Celula = { valor: number | null; nivel: 'critico' | 'medio' | 'baixo' | 'nao-iniciado' | 'sem-passo' }
export function nivelDe(v: number | null, existe: boolean): Celula['nivel'] { if (!existe) return 'sem-passo'; if (v === null) return 'nao-iniciado'; return v > 40 ? 'critico' : v >= 10 ? 'medio' : 'baixo' }
export function desempenho(praticaId: string, turmaId: string) {
  semente = Number(praticaId) * 13 + turmaId.charCodeAt(1)
  const p = praticaPorId(praticaId)
  const iniciada = !(turmaId === 't1' && ['101', '102'].includes(praticaId)) && rnd() > 0.2 // Ana: Carro de Boi não iniciado
  const maxPassos = Math.max(...p.pecas.map((x) => x.passos.length))
  const linhas = p.pecas.map((peca, ei) => Array.from({ length: maxPassos }, (_, pi) => {
    const existe = pi < peca.passos.length
    const v = existe && iniciada && ei === 0 ? Number((rnd() < 0.15 ? 40 + rnd() * 50 : rnd() * 12).toFixed(2)) : null
    return { valor: v, nivel: nivelDe(v, existe) } as Celula
  }))
  const progresso = iniciada ? Math.round(rnd() * 30) : 0
  const ultima = iniciada ? `${dois(1 + Math.floor(rnd() * 28))}/${dois(6 + Math.floor(rnd() * 5))}/2026` : null
  const erros = iniciada ? gabarito[p.tipoMaquina].map((g, i) => ({ texto: `(Pergunta) - ${g.item}`, qtd: 1 + Math.floor(rnd() * 9), peca: p.pecas[i % p.pecas.length].nome })) : []
  return { pratica: p, turma: turmaPorId(turmaId), linhas, maxPassos, progresso, ultima, erros, alunos: alunosDaTurma(turmaId) }
}
export const paresDesempenho = turmas.flatMap((t) => praticasDaTurma(t.id).map((p) => ({ pratica: p, turma: t, ...(() => { const d = desempenho(p.id, t.id); return { progresso: d.progresso, ultima: d.ultima } })() })))
// Desempenho de um aluno numa prática (id da rota: "<aluno>-<prática>").
export function desempenhoAluno(chave: string) {
  const [alunoId, praticaId] = chave.split('-')
  const aluno = alunos.find((a) => a.id === alunoId); if (!aluno) return null
  const p = praticaPorId(praticaId); if (!p) return null
  semente = Number(alunoId.slice(1)) * 11 + Number(praticaId)
  const iniciada = aluno.nome !== persona.nome && rnd() > 0.35
  const maxPassos = Math.max(...p.pecas.map((x) => x.passos.length))
  const linhas = p.pecas.map((peca, ei) => Array.from({ length: maxPassos }, (_, pi) => { const existe = pi < peca.passos.length; const v = existe && iniciada && ei === 0 && pi < 3 ? Number((rnd() < 0.2 ? 50 : rnd() * 9).toFixed(2)) : null; return { valor: v, nivel: nivelDe(v, existe) } as Celula }))
  const etapas = p.pecas.map((peca, ei) => ({ nome: peca.nome, passos: peca.passos.length, atual: iniciada && ei === 0 ? 'B' : '-', concluido: iniciada && ei === 0 ? Math.round((1 / peca.passos.length) * 10000) / 100 : 0 }))
  return { aluno, turma: turmaPorId(aluno.turma), pratica: p, linhas, maxPassos, etapas, progresso: iniciada ? Math.round(100 / p.pecas.reduce((s, x) => s + x.passos.length, 0)) : 0 }
}
