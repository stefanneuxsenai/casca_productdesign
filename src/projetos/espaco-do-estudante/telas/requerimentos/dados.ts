import { useSyncExternalStore } from 'react'
import type { StatusEtapa } from '../../design-system/componentes/etapas'
// Requerimentos (Figma ↳ Requerimento - NOVO, nó 96862:51230), fase 1: lista e detalhes. O estado fica num store de módulo
// enquanto o protótipo está aberto (cancelar, ler mensagens e enviar mensagens persistem entre as telas).
export type SituacaoRequerimento = 'Aguardando Retorno Cliente' | 'Aguardando Retorno' | 'Em Análise' | 'Aprovado' | 'Reprovado' | 'Cancelado'
export type MensagemRequerimento = { id: string; dia: string; de: 'eu' | 'outro'; nome?: string; setor?: string; hora: string; texto?: string; arquivo?: { nome: string; tamanho: string } }
export type Requerimento = {
  id: string
  titulo: string
  situacao: SituacaoRequerimento
  contato: string
  /** Data curta da lista (18/09/2024). */
  solicitadoEm: string
  /** Linha "Solicitado em" do detalhe (18/04 às 16:30). */
  solicitadoEmDetalhe: string
  matricula: string
  curso: string
  historico: StatusEtapa[]
  valor?: string
  /** Sem valor não há boleto. "vencido" mostra o aviso laranja; "indisponivel" mostra "Boleto indisponível". */
  boleto?: 'disponivel' | 'vencido' | 'indisponivel'
  /** Linha "Resultado da Solicitação" do cartão da lista: botão do boleto e/ou do documento emitido. */
  resultado?: { boleto?: boolean; documento?: string }
  naoLidas: number
  periodos: { periodo: string; ucs: { nome: string; horas: string }[] }[]
  observacao?: string
  anexos: { nome: string; tamanho: string }[]
  /** Linhas extras de "Detalhes da Solicitação" (motivo, período, polo…). */
  detalhes?: [string, string][]
  mensagens: MensagemRequerimento[]
}
export const emailContato = 'emailescolhidocompleto@gmail.com'
export const emailDetalhe = 'exemplo@gmail.com'
const curso = 'Técnico em Desenvolvimento de Sistemas'
const ucs = (nomes: string[]) => nomes.map((nome) => ({ nome, horas: '300 horas' }))
const basicas = ['Lógica de Programação', 'Desenvolvimento Web', 'Banco de Dados']
const z = (n: number) => String(n).padStart(2, '0')
const agora = () => { const d = new Date(); return `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()} às ${z(d.getHours())}:${z(d.getMinutes())}` }
const horaAgora = () => { const d = new Date(); return `${z(d.getHours())}:${z(d.getMinutes())}` }
let requerimentos: Requerimento[] = [
  {
    id: '382456', titulo: 'Plano de Curso (Ementa)', situacao: 'Aguardando Retorno Cliente', contato: emailContato, solicitadoEm: '18/09/2024', solicitadoEmDetalhe: '18/04 às 16:30',
    matricula: '1809590', curso, naoLidas: 3, anexos: [], resultado: { boleto: true },
    historico: [{ titulo: 'Aguardando Retorno Cliente', data: '18/09/2024 às 18:30', situacao: 'atual' }, { titulo: 'Aguardando Retorno', data: '18/09/2024 às 18:30', situacao: 'concluida' }],
    periodos: [{ periodo: 'Período 1', ucs: ucs(basicas) }, { periodo: 'Período 2', ucs: ucs(['Programação Orientada a Objetos (POO)', 'Desenvolvimento Mobile', 'Segurança da Informação']) }],
    observacao: 'Quero um plano de curso com ementa para ter uma visão clara dos conteúdos abordados, objetivos de aprendizagem e a estrutura do curso.',
    mensagens: [
      { id: 'm1', dia: 'Ontem', de: 'eu', hora: '12:00', texto: 'Ok, já estou enviando novamente' },
      { id: 'm2', dia: 'Hoje', de: 'outro', nome: 'Luiza Moura', setor: 'Colaborador(a)', hora: '15:00', texto: 'Ok, fico no aguardo' },
    ],
  },
  {
    id: '618542', titulo: 'Validação de Competências', situacao: 'Aguardando Retorno', contato: emailContato, solicitadoEm: '18/09/2024', solicitadoEmDetalhe: '18/09 às 18:30',
    matricula: '1809590', curso, naoLidas: 0, valor: 'R$ 45,00', boleto: 'indisponivel', periodos: [], anexos: [{ nome: 'Atestado', tamanho: '100 KB' }], mensagens: [],
    historico: [{ titulo: 'Aguardando Retorno', data: '18/09/2024 às 18:30', situacao: 'atual' }],
  },
  {
    id: '846811', titulo: 'Prova em 2ª chamada', situacao: 'Aprovado', contato: emailContato, solicitadoEm: '18/09/2024', solicitadoEmDetalhe: '18/04 às 16:30',
    matricula: '1809590', curso, naoLidas: 0, valor: 'R$ 37,00', boleto: 'disponivel', resultado: { boleto: true, documento: 'prova-em-2a-chamada' },
    periodos: [{ periodo: 'Período 1', ucs: ucs(basicas) }], anexos: [{ nome: 'Atestado', tamanho: '100 KB' }],
    historico: [{ titulo: 'Aprovado', data: '18/09/2024 às 18:30', situacao: 'atual' }, { titulo: 'Aguardando Retorno', data: '18/09/2024 às 10:12', situacao: 'concluida' }],
    mensagens: [
      { id: 'm1', dia: 'Ontem', de: 'eu', hora: '12:00', arquivo: { nome: 'boleto.pdf', tamanho: '100 KB' } },
      { id: 'm2', dia: 'Hoje', de: 'outro', nome: 'Luiza Moura', setor: 'Colaborador(a)', hora: '15:00', texto: 'Ok, fico no aguardo' },
    ],
  },
  {
    id: '392710', titulo: 'Plano de Curso (Ementa)', situacao: 'Aprovado', contato: emailContato, solicitadoEm: '18/09/2024', solicitadoEmDetalhe: '18/04 às 16:30',
    matricula: '1809590', curso, naoLidas: 0, valor: 'R$ 37,00', boleto: 'vencido', resultado: { boleto: true }, periodos: [{ periodo: 'Período 1', ucs: ucs(basicas) }], anexos: [{ nome: 'Atestado', tamanho: '100 KB' }], mensagens: [],
    historico: [{ titulo: 'Aprovado', data: '18/09/2024 às 18:30', situacao: 'atual' }, { titulo: 'Aguardando Retorno', data: '18/09/2024 às 10:12', situacao: 'concluida' }],
  },
]
export const requerimentosAtuais = () => requerimentos
const ouvintes = new Set<() => void>()
const atualizar = (fn: (l: Requerimento[]) => Requerimento[]) => { requerimentos = fn(requerimentos); ouvintes.forEach((o) => o()) }
export const useRequerimentos = () => useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => requerimentos)

/** Filtros em pílula da lista (Figma 51405): "Em análise" reúne tudo que ainda está em andamento. */
export const filtrosRequerimentos: { id: string; rotulo: string; situacoes?: SituacaoRequerimento[] }[] = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'analise', rotulo: 'Em análise', situacoes: ['Em Análise', 'Aguardando Retorno', 'Aguardando Retorno Cliente'] },
  { id: 'concluidos', rotulo: 'Concluídos', situacoes: ['Aprovado'] },
  { id: 'reprovado', rotulo: 'Reprovado', situacoes: ['Reprovado'] },
  { id: 'cancelado', rotulo: 'Cancelado', situacoes: ['Cancelado'] },
]
export const podeCancelarRequerimento = (r: Requerimento) => r.situacao === 'Aguardando Retorno' || r.situacao === 'Aguardando Retorno Cliente'

/** Novo requerimento enviado (fluxo "Novo requerimento"): entra no topo da lista como "Aguardando Secretaria". */
export function adicionarRequerimento(p: { titulo: string; contato: string; matricula: string; curso: string; valor?: string; periodos?: Requerimento['periodos']; observacao?: string; anexos?: Requerimento['anexos']; detalhes?: Requerimento['detalhes']; /** Documento digital emitido na hora (Figma "Tudo certo por aqui!"). */ emitido?: boolean }): Requerimento {
  const d = new Date()
  const novo: Requerimento = {
    id: String(100000 + Math.floor(Math.random() * 900000)), titulo: p.titulo, situacao: 'Aguardando Retorno', contato: p.contato,
    solicitadoEm: `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()}`, solicitadoEmDetalhe: `${z(d.getDate())}/${z(d.getMonth() + 1)} às ${horaAgora()}`,
    matricula: p.matricula, curso: p.curso, naoLidas: 0, periodos: p.periodos ?? [], anexos: p.anexos ?? [], mensagens: [], observacao: p.observacao, detalhes: p.detalhes, valor: p.valor, boleto: p.valor ? 'indisponivel' : undefined,
    historico: [{ titulo: 'Aguardando Retorno', data: agora(), situacao: 'atual' }],
  }
  if (p.emitido) {
    novo.situacao = 'Aprovado'
    novo.resultado = { documento: 'documento-emitido' }
    novo.historico = [{ titulo: 'Aprovado', data: agora(), situacao: 'atual' }, { titulo: 'Aguardando Retorno', data: agora(), situacao: 'concluida' }]
  }
  atualizar((l) => [novo, ...l])
  return novo
}
/** Abrir a aba Mensagens zera as mensagens novas. */
export function marcarLidas(id: string) { if (requerimentos.find((r) => r.id === id)?.naoLidas) atualizar((l) => l.map((r) => (r.id === id ? { ...r, naoLidas: 0 } : r))) }
export function cancelarRequerimento(id: string, motivo: string) {
  atualizar((l) => l.map((r) => (r.id === id ? {
    ...r, situacao: 'Cancelado' as const, naoLidas: 0, observacao: r.observacao, resultado: undefined,
    historico: [{ titulo: 'Cancelado', data: agora(), situacao: 'atual' as const }, ...r.historico.map((h) => ({ ...h, situacao: 'concluida' as const }))],
    mensagens: [...r.mensagens, { id: `c${r.mensagens.length}`, dia: 'Hoje', de: 'eu' as const, hora: horaAgora(), texto: `Motivo do cancelamento: ${motivo.trim()}` }],
  } : r)))
}
let contador = 0
/** Envia uma mensagem (texto ou arquivo) e agenda a resposta automática da secretaria. */
export function enviarMensagemRequerimento(id: string, m: { texto?: string; arquivo?: { nome: string; tamanho: string } }) {
  contador += 1
  atualizar((l) => l.map((r) => (r.id === id ? { ...r, mensagens: [...r.mensagens, { id: `e${contador}`, dia: 'Hoje', de: 'eu' as const, hora: horaAgora(), ...m }] } : r)))
  setTimeout(() => {
    contador += 1
    atualizar((l) => l.map((r) => (r.id === id ? { ...r, mensagens: [...r.mensagens, { id: `r${contador}`, dia: 'Hoje', de: 'outro' as const, nome: 'Luiza Moura', setor: 'Colaborador(a)', hora: horaAgora(), texto: 'Recebemos sua mensagem. Aguarde a resposta da secretaria.' }] } : r)))
  }, 2500)
}
