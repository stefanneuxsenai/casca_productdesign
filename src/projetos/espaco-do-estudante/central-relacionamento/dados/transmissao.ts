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

/** Filtros da etapa 1 do "Criar novo grupo de transmissão" (liberados em sequência, como o app). */
export const opcoesFiltroGrupo = {
  entidade: ['SENAI', 'SESI'],
  unidade: ['Florianópolis - Centro', 'Joinville', 'Blumenau'],
  modalidade: ['Técnico', 'Aprendizagem Industrial', 'Ensino Médio'],
  modalidadeDN: ['Presencial', 'Semipresencial', 'EAD'],
}

/** Turmas da etapa 2 (destinatários), com os estudantes de cada uma. */
export const turmasGrupo: { id: string; nome: string; estudantes: string[] }[] = [
  { id: 't1', nome: 'Técnico em Eletromecânica 2026/1 INT1', estudantes: ['Bruna Carvalho Lima', 'Igor Fontes Barbosa', 'Rafael Nunes Almeida', 'Thiago Rocha Lima'] },
  { id: 't2', nome: 'Técnico em Desenvolvimento de Sistemas 2026/1', estudantes: ['Sofía Martínez García', 'Mateus Ferreira Gomes', 'Larissa Campos Silveira'] },
  { id: 't3', nome: 'Ensino Médio 2026 - 2ª série A', estudantes: ['Eduardo Silva Ramos', 'Amanda Ribeiro Costa', 'Beatriz Lopes Fagundes', 'Juliana Prado Moreira', 'Gabriel Henrique Pereira'] },
  { id: 't4', nome: 'Aprendizagem Industrial - Mecânica 2026', estudantes: ['Diego Martins Valente', 'Vanessa Duarte de Souza'] },
]

const daTurma = (id: string) => { const t = turmasGrupo.find((x) => x.id === id); return t ? t.estudantes.map((nome) => ({ nome, turma: t.nome })) : [] }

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
