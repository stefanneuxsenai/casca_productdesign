import { useSyncExternalStore } from 'react'
import { dependentes } from '../dependentes/dados'
// Dados fictícios de Mensagens do Responsável (Figma ↳ Responsável › Mensagens, seção 96950:108500). As conversas são
// com docentes e coordenação dos três dependentes da Home (Luiza M., Marcos A., Mateus A.). O estado fica em módulo,
// como nos dependentes: abrir uma conversa zera as não lidas e criar uma nova conversa a coloca no topo da lista.
export type Docente = { id: string; nome: string; cargo: string; dependentes: string[]; foraExpediente?: boolean }
export type Conversa = { id: string; docenteId: string; hora: string; naoLidas: number }
export const docentes: Docente[] = [
  { id: 'pedro', nome: 'Pedro dos Santos', cargo: 'Docente', dependentes: ['luiza'] },
  { id: 'maria', nome: 'Maria Vicentina', cargo: 'Docente', dependentes: ['mateus', 'marcos'] },
  { id: 'jose', nome: 'José Carlos', cargo: 'Docente', dependentes: ['mateus'], foraExpediente: true },
  { id: 'ana', nome: 'Ana Paula Ribeiro', cargo: 'Coordenação', dependentes: ['luiza', 'marcos'] },
  { id: 'fernanda', nome: 'Fernanda Lima', cargo: 'Docente', dependentes: ['marcos'] },
  { id: 'roberto', nome: 'Roberto Alves', cargo: 'Coordenação', dependentes: ['luiza', 'mateus'] },
]
export const docentePorId = (id: string) => docentes.find((d) => d.id === id)
// Tag do dependente nas linhas (avatar de 18px + nome curto)
export const filhosDe = (d: Docente) => d.dependentes.map((id) => dependentes.find((x) => x.id === id)).filter((x): x is NonNullable<typeof x> => !!x).map((x) => ({ nome: x.curto, src: x.foto }))
let conversas: Conversa[] = [
  { id: 'c-pedro', docenteId: 'pedro', hora: '13:13', naoLidas: 3 },
  { id: 'c-maria', docenteId: 'maria', hora: 'Ontem', naoLidas: 0 },
  { id: 'c-ana', docenteId: 'ana', hora: 'Segunda', naoLidas: 0 },
]
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
const notificar = () => ouvintes.forEach((f) => f())
const mudar = (novas: Conversa[]) => { conversas = novas; notificar() }
export const useConversas = () => useSyncExternalStore(assinar, () => conversas)
export const marcarLida = (id: string) => { if (conversas.some((c) => c.id === id && c.naoLidas)) mudar(conversas.map((c) => (c.id === id ? { ...c, naoLidas: 0 } : c))) }
// Abre a conversa com o docente; se ainda não existe, cria uma (vazia) no topo da lista.
export function conversaCom(docenteId: string): Conversa {
  const existente = conversas.find((c) => c.docenteId === docenteId)
  if (existente) return existente
  const nova: Conversa = { id: `c-${docenteId}`, docenteId, hora: 'Agora', naoLidas: 0 }
  mudar([nova, ...conversas])
  return nova
}
