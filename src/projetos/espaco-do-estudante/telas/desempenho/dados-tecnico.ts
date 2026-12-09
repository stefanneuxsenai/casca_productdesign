import type { EsquemaEtiqueta, TipoRegistro } from '../../design-system/componentes/desempenho-conteudo'
// Dados fictícios do cenário Técnico (Figma ↳ Estudante › Desempenho: boletim 1/2, notas, frequência, Plano de Ensino).
export const lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque at pulvinar justo. Nulla facilisi. Integer varius massa a tincidunt vehicula.'
export const loremLongo = `${lorem} ${lorem}`
export type Disciplina = { id: string; nome: string; situacao: string; esquema: EsquemaEtiqueta; professor: string }
export const disciplinas: Disciplina[] = [
  { id: 'mundo-do-trabalho', nome: 'Mundo do Trabalho', situacao: 'Cursando', esquema: 'info', professor: 'Carlos Roberto da Silva Filho' },
  { id: 'fundamentos-de-sistemas', nome: 'Fundamentos de Sistemas', situacao: 'Concluído', esquema: 'positivo', professor: 'Tatiani Mara Martello' },
  { id: 'sistemas-operacionais', nome: 'Sistemas Operacionais', situacao: 'Concluído', esquema: 'positivo', professor: 'Rubens Neri Portella Filho' },
  { id: 'engenharia-de-software', nome: 'Engenharia de Software', situacao: 'Concluído', esquema: 'positivo', professor: 'Luis Fernando Schwartz' },
]
// Modal sheet - Detalhamento disciplina (10198): critérios e valores (Tag md: Brand com valor, Neutral com "-")
export const criterios = [
  { rotulo: 'Média parcial', valor: '5,00' },
  { rotulo: 'Quantidade de faltas', valor: '-' },
  { rotulo: 'Média de unidade curricular sem exame', valor: '5,00' },
  { rotulo: 'Exame', valor: '8,60' },
  { rotulo: 'Média final', valor: '6,44' },
]
// Boletim (Especificações Boletim, 11273): índices do semestre
export const indices = [{ rotulo: 'Índice de Aproveitamento Semestral (IA)', valor: '9,20' }, { rotulo: 'Índice Acadêmico Acumulado (IAA)', valor: '8,86' }]
// Modal sheet - notas (10214): avaliações de Mundo do Trabalho
export const avaliacoes: { titulo: string; professor: string; data: string; nota: string; esquema: EsquemaEtiqueta; observacao?: string }[] = [
  { titulo: 'RP - Desafio de raciocínio Lógico Blockly', professor: 'Carlos Roberto da Silva Filho', data: '14/09/2024', nota: 'A', esquema: 'positivo', observacao: lorem },
  { titulo: 'RP - Avaliação dissertativa', professor: 'Tatiani Mara Martello', data: '03/09/2024', nota: 'A', esquema: 'positivo' },
  { titulo: 'RP - Avaliação ', professor: 'Tatiani Mara Martello', data: '05/09/2024', nota: '-', esquema: 'neutro' },
  { titulo: 'Mascote, Valores e Crenças - Fama, Brasão e Curtigrama', professor: 'Rubens Neri Portella Filho', data: '27/08/2024', nota: 'B', esquema: 'info', observacao: lorem },
  { titulo: 'RP - Portfólio (1° trimestre)', professor: 'Tatiani Mara Martello', data: '18/08/2024', nota: 'Falta', esquema: 'perigo' },
  { titulo: 'Código de Convivência cidadã', professor: 'Rubens Neri Portella Filho', data: '10/08/2024', nota: 'C', esquema: 'aviso', observacao: lorem },
  { titulo: 'Profissões do futuro e extintas (ABNT)', professor: 'Carlos Roberto da Silva Filho', data: '28/07/2024', nota: 'D', esquema: 'perigo', observacao: lorem },
]
// Notas (10123): "Fundamentos de Sistemas" sem registros (linha desativada)
export const semNotas = new Set(['fundamentos-de-sistemas'])
// Frequência (10136 / 10176 filtrada por Mundo do Trabalho)
export type Registro = { id: string; dia: string; semana: string; uc: string; horario: string; tipo: TipoRegistro; prova?: boolean; mes: string }
export const registros: Registro[] = [
  { id: 'r1', dia: '1', semana: 'Qua', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Falta', prova: true, mes: 'Janeiro/2025' },
  { id: 'r2', dia: '1', semana: 'Seg', uc: 'Fundamentos de Sistemas', horario: '09h30 - 10h30', tipo: 'Falta', mes: 'Janeiro/2025' },
  { id: 'r3', dia: '2', semana: 'Ter', uc: 'Sistemas Operacionais', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Janeiro/2025' },
  { id: 'r4', dia: '2', semana: 'Ter', uc: 'Sistemas Operacionais', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Fevereiro/2025' },
]
export const registrosMundo: Registro[] = [
  { id: 'm1', dia: '3', semana: 'Qua', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Janeiro/2025' },
  { id: 'm2', dia: '2', semana: 'Ter', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Janeiro/2025' },
  { id: 'm3', dia: '1', semana: 'Seg', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Falta', prova: true, mes: 'Janeiro/2025' },
]
export const mesesFiltro = ['Todos', 'Janeiro/2025', 'Fevereiro/2025', 'Março/2025', 'Abril/2025', 'Maio/2025', 'Junho/2025', 'Julho/2025']
// Frequência - UC (65562): faltas registradas de Mundo do Trabalho em outubro, em páginas (no Figma todas são Falta)
export const faltasUc = ['21', '16', '2', '30', '28', '23', '14', '8', '2'].map((dia, i) => ({ id: `f${i}`, dia, tipo: 'Falta' as TipoRegistro }))
// Plano de Ensino (10704): itens da UC e páginas de detalhe
export const itensPlano = [
  { id: 'competencias', titulo: 'Competências Gerais do Curso' },
  { id: 'funcoes', titulo: 'Funções' },
  { id: 'objetivos', titulo: 'Objetivos Gerais da Unidade Curricular' },
] as const

// Aluno conceito (folha 11200): as avaliações abrem "Avaliação e habilidades" (10901), sem o conceito na folha
export const avaliacoesConceito = avaliacoes.map((a) => ({ titulo: a.titulo, professor: a.professor, data: a.data, observacao: a.titulo.startsWith('Código') || a.titulo.startsWith('Profissões') ? lorem : undefined }))
export const capacidades: { titulo: string; situacao: string; esquema: EsquemaEtiqueta; texto: string }[] = [
  { titulo: 'Atitude', situacao: 'Evidenciado', esquema: 'info', texto: lorem },
  { titulo: 'Atitude', situacao: 'Não Evidenciado', esquema: 'perigo', texto: lorem },
  { titulo: 'Atitude', situacao: 'Em processo', esquema: 'aviso', texto: lorem },
]
// Índice Acadêmico (11217 → Índice - 1º semestre 10929; folhas 11238 aprovado e 11255 reprovado)
export type UcIndice = { id: string; nome: string; situacao: 'Aprovado' | 'Reprovado'; validacao: string }
export const semestresIndice: { id: string; nome: string; ia: string; iaa: string; ucs: UcIndice[] }[] = [
  { id: '1', nome: '1º Semestre', ia: '7,47', iaa: '7,47', ucs: [
    { id: 'ambiente', nome: 'Ciências do Ambiente e Sustentabilidade', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'desenho', nome: 'Desenho Técnico I', situacao: 'Reprovado', validacao: 'Aproveitamento de estudos' },
    { id: 'introducao', nome: 'Introdução à Engenharia', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'metodologia', nome: 'Metodologia Científica e Tecnológica', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'metrologia', nome: 'Metrologia I', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'pre-calculo', nome: 'Pré-Cálculo', situacao: 'Aprovado', validacao: 'Validação de competências' },
  ] },
  { id: '2', nome: '2º Semestre', ia: '8,02', iaa: '7,75', ucs: [
    { id: 'calculo-1', nome: 'Cálculo I', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'desenho-2', nome: 'Desenho Técnico I', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'fisica-1', nome: 'Física I', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'quimica', nome: 'Química Geral', situacao: 'Aprovado', validacao: 'Validação de competências' },
  ] },
  { id: '3', nome: '3º Semestre', ia: '8,40', iaa: '7,96', ucs: [
    { id: 'calculo-2', nome: 'Cálculo II', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'algebra', nome: 'Álgebra Linear', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'fisica-2', nome: 'Física II', situacao: 'Reprovado', validacao: 'Aproveitamento de estudos' },
    { id: 'materiais', nome: 'Ciência dos Materiais', situacao: 'Aprovado', validacao: 'Validação de competências' },
  ] },
  { id: '4', nome: '4º Semestre', ia: '8,90', iaa: '8,15', ucs: [
    { id: 'mecanica', nome: 'Mecânica Geral', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'resistencia', nome: 'Resistência dos Materiais', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'fisica-2b', nome: 'Física II', situacao: 'Aprovado', validacao: 'Validação de competências' },
    { id: 'termodinamica', nome: 'Termodinâmica', situacao: 'Aprovado', validacao: 'Validação de competências' },
  ] },
]
export const iaaGeral = '8,15'
/** Critérios da folha Detalhamento disciplina do índice (11238 / 11255). */
export const criteriosIndice = (uc: UcIndice) => [
  { rotulo: 'Média da unidade curricular sem exame', valor: '7,47' },
  { rotulo: 'Exame', valor: '-' },
  { rotulo: 'Média Final', valor: '7,47', apoio: uc.validacao },
  { rotulo: 'Média Parcial 1', valor: '7,47' },
  { rotulo: 'Quantidade de faltas', valor: '-' },
  { rotulo: 'Frequência', valor: '100,00 %' },
]

// Avaliação por competência (boletim 3 92977, Nível de desempenho 96807 → Níveis de desempenho da UC 97018, folha
// 93611, Registros Pedagógicos 98687). Níveis com as cores das tags do Figma (Tag Efetivo … Tag Não realizado).
export const niveisDesempenho: Record<string, EsquemaEtiqueta> = { Efetivo: 'positivo', 'Em consolidação': 'info', 'Em desenvolvimento': 'aviso', Insuficiente: 'perigo', 'Não realizado': 'neutro', 'Com pendência': 'aviso', Aprovado: 'positivo', 'Em acompanhamento': 'aviso' }
export const ucsCompetencia: { id: string; nome: string; desempenho?: string; docentes: string }[] = [
  { id: 'logistica', nome: 'Introdução à Logística e Gestão de Estoques', desempenho: 'Com pendência', docentes: 'Luiz Henrique de Souza' },
  { id: 'armazenagem', nome: 'Armazenagem e Movimentação de Materiais', docentes: 'Richard Figueiredo Preto' },
  { id: 'inventario', nome: 'Controle de Inventário e Prevenção de Perdas', desempenho: 'Com pendência', docentes: 'Richard Figueiredo Preto' },
  { id: 'erp', nome: 'Sistemas Integrados de Gestão (ERP)', desempenho: 'Aprovado', docentes: 'Richard Figueiredo Preto' },
]
export type Instrumento = { id: string; titulo: string; tipo: string; nivel: string; data: string; capacidades: { titulo: string; nivel: string }[] }
export const instrumentos: Instrumento[] = [
  { id: 'i1', titulo: 'Prova objetiva - Fundamentos Teóricos', tipo: 'Avaliação Objetiva', nivel: 'Em consolidação', data: '20/08/2026', capacidades: ['Efetivo', 'Em consolidação', 'Em desenvolvimento', 'Insuficiente', 'Não realizado', 'Efetivo', 'Em consolidação', 'Em desenvolvimento', 'Efetivo', 'Em consolidação'].map((nivel, i) => ({ titulo: `Capacidade ${i + 1}`, nivel })) },
  { id: 'i2', titulo: 'Projeto integrador - Gestão de estoques', tipo: 'Projeto', nivel: 'Em consolidação', data: '13/08/2026', capacidades: [{ titulo: 'Capacidade 1', nivel: 'Em consolidação' }, { titulo: 'Capacidade 2', nivel: 'Efetivo' }, { titulo: 'Capacidade 3', nivel: 'Em consolidação' }] },
  { id: 'i3', titulo: 'Estudo de caso - Inventário rotativo', tipo: 'Estudo de caso', nivel: 'Em consolidação', data: '27/07/2026', capacidades: [{ titulo: 'Capacidade 1', nivel: 'Insuficiente' }, { titulo: 'Capacidade 2', nivel: 'Em desenvolvimento' }, { titulo: 'Capacidade 3', nivel: 'Não realizado' }] },
]
export const complementares: Instrumento[] = [
  { id: 'c1', titulo: 'Atitudes em Oficina', tipo: 'Seminário', nivel: 'Em consolidação', data: '25/08/2026', capacidades: [{ titulo: 'Capacidade 1', nivel: 'Efetivo' }, { titulo: 'Capacidade 2', nivel: 'Em consolidação' }, { titulo: 'Capacidade 3', nivel: 'Em desenvolvimento' }] },
]
// Histórico de status da UC (Figma Níveis de desempenho 97018): do mais recente ao mais antigo.
export const historicoStatusUc: { titulo: string; destaque?: { texto: string; nivel: string }; data: string; situacao: 'atual' | 'concluida' }[] = [
  { titulo: 'C3 - Prova objetiva - Fundamentos Teóricos', destaque: { texto: 'Efetivo', nivel: 'Efetivo' }, data: '20/08/2026 às 18:30', situacao: 'atual' },
  { titulo: 'C2 - Prova objetiva - Fundamentos Teóricos', destaque: { texto: 'Em consolidação', nivel: 'Em consolidação' }, data: '20/08/2026 às 18:30', situacao: 'concluida' },
  { titulo: 'C2 - Projeto integrador - Gestão de estoques', destaque: { texto: 'Em consolidação', nivel: 'Em consolidação' }, data: '20/09/2026 às 09:40', situacao: 'concluida' },
  { titulo: 'C1 - Projeto integrador - Gestão de estoques', destaque: { texto: 'Em desenvolvimento', nivel: 'Em desenvolvimento' }, data: '19/09/2026 às 08:20', situacao: 'concluida' },
  { titulo: 'C1 - Estudo de caso - Inventário rotativo', destaque: { texto: 'Insuficiente', nivel: 'Insuficiente' }, data: '18/08/2026 às 13:00', situacao: 'concluida' },
]
// Folha "Informações importantes" (Figma Modal sheet - Informação 98610:206140): significado de cada nível.
export const significadoNiveis: { nivel: string; texto: string; cor: string }[] = [
  { nivel: 'Efetivo', texto: 'Você demonstrou a capacidade de forma plena.', cor: '#27862C' },
  { nivel: 'Em consolidação', texto: 'Você demonstrou a capacidade, e ainda há pontos a consolidar.', cor: 'var(--edu-pal-blue-baby-700)' },
  { nivel: 'Em desenvolvimento', texto: 'Você está construindo a capacidade, e ela ainda não atende ao esperado.', cor: '#773F00' },
  { nivel: 'Insuficiente', texto: 'As evidências apresentadas ainda não atendem ao esperado. Ainda não aprovado. Avaliação Complementar obrigatória.', cor: '#900303' },
  { nivel: 'Não realizado', texto: 'A avaliação não foi realizada ou entregue.', cor: '#444655' },
]
export const descricaoCapacidade = 'Descrição da capacidade avaliada neste instrumento.'
export const registrosPedagogicos = [
  { id: 'r1', titulo: 'Atitude / Capacidade social, organizativa e metodológica', situacao: 'Em acompanhamento', periodo: '21/10/2024' },
  { id: 'r2', titulo: 'Frequência', situacao: 'Em acompanhamento', periodo: '18/10/2024' },
]
/** Histórico de status de um instrumento: a última alteração de cada capacidade, da mais recente à mais antiga (dados fictícios). */
export function historicoDoInstrumento(i: Instrumento) {
  const horas = ['18:30', '18:30', '09:40', '08:20', '13:00']
  return i.capacidades.slice(0, 5).map((c, n, todas) => ({
    titulo: `C${todas.length - n} - ${i.titulo}`,
    destaque: { texto: c.nivel, cor: significadoNiveis.find((s) => s.nivel === c.nivel)?.cor ?? '#15161F' },
    data: `${i.data} às ${horas[n]}`,
    situacao: (n === 0 ? 'atual' : 'concluida') as 'atual' | 'concluida',
  }))
}
