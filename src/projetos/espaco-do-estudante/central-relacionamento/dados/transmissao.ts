// Grupos de transmissão (avisos em massa) mockados, com nomes fictícios (app real: CentralAtendimentoGrupoAvisoDto, CategoriaGrupo e as telas de
// coordenador/grupos_transmissao e criar/editar/visualizar_grupo_transmissao). No homolog só "Seus grupos" tinha dados; Turmas, Diários e
// Agrupados SGN também recebem grupos mockados (decisão da usuária).
import { useSyncExternalStore } from 'react'

export type CategoriaGrupo = 'personalizado' | 'turma' | 'diario' | 'agrupado'
export const categoriasGrupo: { id: CategoriaGrupo; rotulo: string }[] = [
  { id: 'personalizado', rotulo: 'Seus grupos' }, { id: 'turma', rotulo: 'Turmas' }, { id: 'diario', rotulo: 'Diários' }, { id: 'agrupado', rotulo: 'Agrupados SGN' },
]

export type ParticipanteGrupo = { nome: string; turma?: string }
export type GrupoTransmissao = {
  id: string
  nome: string
  descricao?: string
  categoria: CategoriaGrupo
  participantes: ParticipanteGrupo[]
  entidade?: string
  unidade?: string
  modalidade?: string
  modalidadeDN?: string
  enviarResponsaveis?: boolean
  /** Turmas escolhidas na criação/edição (Seus grupos). */
  turmas?: string[]
}

/** Turmas da etapa 2 (destinatários), com os estudantes e os dados que a etapa 1 filtra (Entidade, Unidade, Modalidade e Modalidade DN). */
export type TurmaGrupo = { id: string; nome: string; estudantes: string[]; entidade: string; unidade: string; modalidade: string; modalidadeDN: string }
export const turmasGrupo: TurmaGrupo[] = [
  { id: 't1', nome: 'Técnico em Eletromecânica 2026/1 INT1', estudantes: ['Bruna Carvalho Lima', 'Igor Fontes Barbosa', 'Rafael Nunes Almeida', 'Thiago Rocha Lima'], entidade: 'SENAI', unidade: 'Florianópolis - Centro', modalidade: 'Técnico', modalidadeDN: 'Presencial' },
  { id: 't2', nome: 'Técnico em Desenvolvimento de Sistemas 2026/1', estudantes: ['Sofía Martínez García', 'Mateus Ferreira Gomes', 'Larissa Campos Silveira'], entidade: 'SENAI', unidade: 'Florianópolis - Centro', modalidade: 'Técnico', modalidadeDN: 'Presencial' },
  { id: 't3', nome: 'Ensino Médio 2026 - 2ª série A', estudantes: ['Eduardo Silva Ramos', 'Amanda Ribeiro Costa', 'Beatriz Lopes Fagundes', 'Juliana Prado Moreira', 'Gabriel Henrique Pereira'], entidade: 'SESI', unidade: 'Joinville', modalidade: 'Ensino Médio', modalidadeDN: 'Presencial' },
  { id: 't4', nome: 'Aprendizagem Industrial - Mecânica 2026', estudantes: ['Diego Martins Valente', 'Vanessa Duarte de Souza'], entidade: 'SENAI', unidade: 'Joinville', modalidade: 'Aprendizagem Industrial', modalidadeDN: 'Presencial' },
  { id: 't5', nome: 'Técnico em Automação Industrial 2026/1 EAD', estudantes: ['Caio Henrique Teles', 'Patrícia Moura Leal', 'Renan Souza Brito'], entidade: 'SENAI', unidade: 'Blumenau', modalidade: 'Técnico', modalidadeDN: 'EAD' },
  { id: 't6', nome: 'Técnico em Logística 2026/2', estudantes: ['Aline Becker Schmitt', 'Lucas Prado Neves'], entidade: 'SENAI', unidade: 'Joinville', modalidade: 'Técnico', modalidadeDN: 'Semipresencial' },
  { id: 't7', nome: 'Ensino Médio 2026 - 1ª série B', estudantes: ['Marina Costa Vieira', 'Otávio Lins Pacheco', 'Helena Duarte Reis', 'Pedro Antunes Lopes'], entidade: 'SESI', unidade: 'Florianópolis - Centro', modalidade: 'Ensino Médio', modalidadeDN: 'Presencial' },
  { id: 't8', nome: 'EJA Ensino Médio 2026', estudantes: ['Rosana Freitas Mello', 'Jorge Amaral Kuhn'], entidade: 'SESI', unidade: 'Blumenau', modalidade: 'Ensino Médio', modalidadeDN: 'EAD' },
  { id: 't9', nome: 'Aprendizagem Industrial - Eletricista 2026', estudantes: ['Vitor Hugo Ramos', 'Camila Rocha Dias', 'Felipe Andrade Silva'], entidade: 'SENAI', unidade: 'Florianópolis - Centro', modalidade: 'Aprendizagem Industrial', modalidadeDN: 'Presencial' },
  { id: 't10', nome: 'Ensino Médio 2026 - 3ª série A', estudantes: ['Bianca Torres Lima', 'Arthur Melo Cunha', 'Luana Ferraz Dias'], entidade: 'SESI', unidade: 'Joinville', modalidade: 'Ensino Médio', modalidadeDN: 'Semipresencial' },
]
/** Filtros da etapa 1 do "Criar novo grupo de transmissão", liberados em sequência como no app: cada campo só oferece os valores das turmas
 *  que batem com os campos anteriores, e a etapa 2 lista só as turmas que batem com todos os campos escolhidos. */
export type FiltrosGrupo = { entidade?: string; unidade?: string; modalidade?: string; modalidadeDN?: string }
export const camposFiltroGrupo = ['entidade', 'unidade', 'modalidade', 'modalidadeDN'] as const
export const turmasDoFiltro = (f: FiltrosGrupo) => turmasGrupo.filter((t) => camposFiltroGrupo.every((c) => !f[c] || t[c] === f[c]))
export function opcoesFiltroGrupo(campo: (typeof camposFiltroGrupo)[number], f: FiltrosGrupo) {
  const anteriores = camposFiltroGrupo.slice(0, camposFiltroGrupo.indexOf(campo))
  const base = turmasGrupo.filter((t) => anteriores.every((c) => !f[c] || t[c] === f[c]))
  return [...new Set(base.map((t) => t[campo]))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}const daTurma = (id: string) => { const t = turmasGrupo.find((x) => x.id === id); return t ? t.estudantes.map((nome) => ({ nome, turma: t.nome })) : [] }

const gruposIniciais: GrupoTransmissao[] = [
  { id: 'g1', nome: 'Representantes de turma', categoria: 'personalizado', participantes: [{ nome: 'Bruna Carvalho Lima', turma: turmasGrupo[0].nome }], entidade: 'SENAI', unidade: 'Florianópolis - Centro', modalidade: 'Técnico', modalidadeDN: 'Presencial', enviarResponsaveis: false, turmas: ['t1'] },
  { id: 'g2', nome: 'Avisos do Técnico', descricao: 'Estudantes de diferentes turmas do técnico e uma turma completa', categoria: 'personalizado', participantes: [...daTurma('t1'), ...daTurma('t2')], entidade: 'SENAI', unidade: 'Florianópolis - Centro', modalidade: 'Técnico', modalidadeDN: 'Presencial', enviarResponsaveis: true, turmas: ['t1', 't2'] },
  { id: 'g3', nome: 'Reunião de pais', descricao: 'Responsáveis do Ensino Médio', categoria: 'personalizado', participantes: daTurma('t3').slice(0, 4), entidade: 'SESI', unidade: 'Joinville', modalidade: 'Ensino Médio', modalidadeDN: 'Presencial', enviarResponsaveis: true, turmas: ['t3'] },
  ...turmasGrupo.map((t): GrupoTransmissao => ({ id: `turma-${t.id}`, nome: t.nome, categoria: 'turma', participantes: daTurma(t.id) })),
  { id: 'd1', nome: 'Matemática - 2ª série A', descricao: 'Diário de classe', categoria: 'diario', participantes: daTurma('t3') },
  { id: 'd2', nome: 'Eletricidade Aplicada - INT1', descricao: 'Diário de classe', categoria: 'diario', participantes: daTurma('t1') },
  { id: 'a1', nome: 'Técnicos - Florianópolis', descricao: 'Agrupador do SGN', categoria: 'agrupado', participantes: [...daTurma('t1'), ...daTurma('t2')] },
]

// Estado em memória (compartilhado com a Lista de transmissão, que escolhe um grupo para cada transmissão).
let grupos = gruposIniciais
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
const mudar = (g: GrupoTransmissao[]) => { grupos = g; ouvintes.forEach((f) => f()) }
export const useGruposTransmissao = () => useSyncExternalStore(assinar, () => grupos)

export const participantesDasTurmas = (ids: string[]) => ids.flatMap(daTurma)
export function salvarGrupo(g: GrupoTransmissao) {
  mudar(grupos.some((x) => x.id === g.id) ? grupos.map((x) => x.id === g.id ? g : x) : [g, ...grupos])
}
export function excluirGrupo(id: string) { mudar(grupos.filter((g) => g.id !== id)) }
export const novoIdGrupo = () => `g${Date.now()}`

// Transmissões (avisos enviados a um grupo; app real: CentralAtendimentoAvisoListagemDto e StatusTransmissaoEnum). `autor` = operador que criou;
// o Gestor vê a lista de um operador. Programado pode ser editado ou deletado; enviado e deletado só visualizados.
export type StatusTransmissao = 'programado' | 'enviado' | 'deletado'
export const rotuloStatusTransmissao: Record<StatusTransmissao, string> = { programado: 'Programado', enviado: 'Enviado', deletado: 'Deletado' }
export type Transmissao = { id: number; grupoId: string; grupoNome: string; participantes: number; mensagem: string; /** aaaa-mm-dd */ data: string; hora: string; status: StatusTransmissao; autor: string; anexo?: string }

const gr = (id: string) => gruposIniciais.find((g) => g.id === id)!
const tr = (id: number, grupoId: string, mensagem: string, data: string, hora: string, status: StatusTransmissao, autor = 'Paulo Henrique Souza'): Transmissao =>
  ({ id, grupoId, grupoNome: gr(grupoId).nome, participantes: gr(grupoId).participantes.length, mensagem, data, hora, status, autor })
const transmissoesIniciais: Transmissao[] = [
  tr(214, 'g2', 'As aulas práticas de sexta-feira acontecerão no laboratório 3.', '2026-12-20', '08:00', 'programado'),
  tr(209, 'g3', 'Reunião de pais no dia 18/12, às 19h, no auditório.', '2026-12-18', '09:30', 'programado'),
  tr(201, 'turma-t1', 'Lembrete: entrega do projeto integrador até 12/12.', '2026-12-10', '14:00', 'enviado'),
  tr(198, 'd1', 'A avaliação de Matemática foi remarcada para quinta-feira.', '2026-12-05', '10:15', 'enviado'),
  tr(190, 'a1', 'Inscrições abertas para o hackathon dos cursos técnicos.', '2026-11-28', '16:40', 'deletado'),
  tr(186, 'g1', 'Representantes: enviem a lista de presença da semana.', '2026-11-25', '11:00', 'enviado', 'Karina Rossi Bastos'),
  tr(180, 'turma-t3', 'Feira de ciências na próxima segunda-feira.', '2026-11-20', '07:30', 'enviado', 'Karina Rossi Bastos'),
]
let transmissoes = transmissoesIniciais
const ouvintesT = new Set<() => void>()
const assinarT = (f: () => void) => { ouvintesT.add(f); return () => { ouvintesT.delete(f) } }
const mudarT = (t: Transmissao[]) => { transmissoes = t; ouvintesT.forEach((f) => f()) }
export const useTransmissoes = () => useSyncExternalStore(assinarT, () => transmissoes)
export function salvarTransmissao(t: Omit<Transmissao, 'id'> & { id?: number }) {
  const id = t.id ?? Math.max(...transmissoes.map((x) => x.id)) + 1
  mudarT(transmissoes.some((x) => x.id === id) ? transmissoes.map((x) => x.id === id ? { ...t, id } : x) : [{ ...t, id }, ...transmissoes])
}
export function deletarTransmissao(id: number) { mudarT(transmissoes.map((t) => t.id === id ? { ...t, status: 'deletado' } : t)) }
export const dataBr = (iso: string) => iso.split('-').reverse().join('/')
