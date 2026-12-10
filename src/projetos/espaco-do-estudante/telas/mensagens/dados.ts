import { useSyncExternalStore } from 'react'
import type { AnexoMensagem } from '../../design-system/componentes/mensagens-desktop'
import { dependentes } from '../dependentes/dados'
// Dados fictícios de Mensagens do Responsável (Figma ↳ Responsável › Mensagens, seção 96950:108500). As conversas são
// com docentes e coordenação dos três dependentes da Home (Luiza M., Marcos A., Mateus A.). O estado fica em módulo,
// como nos dependentes: abrir uma conversa zera as não lidas, enviar mensagem coloca a conversa no topo e o docente
// responde sozinho depois de um instante (a mensagem enviada passa de "enviada" a "lida").
export type Docente = { id: string; nome: string; cargo: string; dependentes: string[]; foraExpediente?: boolean }
export type Conversa = { id: string; docenteId: string; hora: string; naoLidas: number }
// `dia` agrupa as mensagens sob "Hoje", "Ontem" etc.; `visto` vale só para as enviadas (check simples → check duplo)
export type Mensagem = { id: string; de: 'eu' | 'outro'; texto: string; hora: string; dia: string; visto?: boolean; editada?: boolean; oculta?: boolean; reacao?: string; anexo?: AnexoMensagem }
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
let mensagens: Record<string, Mensagem[]> = {
  pedro: [
    { id: 'p1', de: 'outro', texto: 'Bom dia! A Luiza participou muito bem da atividade em grupo de ontem.', hora: '13:10', dia: 'Hoje' },
    { id: 'p2', de: 'outro', texto: 'Poderia confirmar se ela vai à visita técnica de sexta?', hora: '13:12', dia: 'Hoje' },
    { id: 'p3', de: 'outro', texto: 'Preciso da autorização assinada até quarta.', hora: '13:13', dia: 'Hoje' },
  ],
  maria: [
    { id: 'm1', de: 'eu', texto: 'Olá, Maria! O Mateus vai faltar amanhã por causa de uma consulta médica.', hora: '15:20', dia: 'Ontem', visto: true },
    { id: 'm2', de: 'outro', texto: 'Tudo bem, obrigada por avisar! Envio o conteúdo da aula pelo AVA.', hora: '15:42', dia: 'Ontem' },
    { id: 'm2a', de: 'outro', texto: 'Segue o material da aula de amanhã.', hora: '15:43', dia: 'Ontem', anexo: { tipo: 'arquivo', nome: 'Material-aula-12.pdf', tamanho: '1,2 MB' } },
    { id: 'm2b', de: 'outro', texto: '', hora: '15:44', dia: 'Ontem', anexo: { tipo: 'audio', duracao: '0:42' } },
    { id: 'm3', de: 'eu', texto: 'Obrigada!', hora: '15:45', dia: 'Ontem', visto: true },
  ],
  ana: [
    { id: 'a1', de: 'outro', texto: 'Prezada Thays, o boletim do bimestre já está disponível no Espaço do Estudante.', hora: '09:00', dia: 'Segunda' },
    { id: 'a2', de: 'eu', texto: 'Recebi, obrigada!', hora: '09:30', dia: 'Segunda', visto: true },
  ],
}
const SEM_MENSAGENS: Mensagem[] = []
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
const notificar = () => ouvintes.forEach((f) => f())
const mudarConversas = (novas: Conversa[]) => { conversas = novas; notificar() }
const mudarMensagens = (docenteId: string, lista: Mensagem[]) => { mensagens = { ...mensagens, [docenteId]: lista }; notificar() }
export const useConversas = () => useSyncExternalStore(assinar, () => conversas)
export const useMensagens = (docenteId?: string) => useSyncExternalStore(assinar, () => (docenteId ? mensagens[docenteId] ?? SEM_MENSAGENS : SEM_MENSAGENS))
export const marcarLida = (id: string) => { if (conversas.some((c) => c.id === id && c.naoLidas)) mudarConversas(conversas.map((c) => (c.id === id ? { ...c, naoLidas: 0 } : c))) }
// Conversa aberta na tela: a resposta automática só vira "não lida" quando a conversa não está aberta
let docenteAberto: string | null = null
export const definirDocenteAberto = (id: string | null) => { docenteAberto = id }
const agora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
let contador = 0
const novoId = () => `n${++contador}`
// Atualiza a linha da lista (hora e posição) e, se pedido, soma uma não lida
function tocarConversa(docenteId: string, hora: string, naoLida: boolean) {
  const atual = conversas.find((c) => c.docenteId === docenteId)
  const nova: Conversa = { id: atual?.id ?? `c-${docenteId}`, docenteId, hora, naoLidas: (atual?.naoLidas ?? 0) + (naoLida ? 1 : 0) }
  mudarConversas([nova, ...conversas.filter((c) => c.docenteId !== docenteId)])
}
const respostas = ['Olá! Recebi sua mensagem e já retorno.', 'Obrigado pelo contato. Vou verificar e respondo em breve.', 'Combinado! Qualquer dúvida é só chamar.']
let proximaResposta = 0
export function enviarMensagem(docenteId: string, texto: string) {
  const limpo = texto.trim()
  if (!limpo) return
  const hora = agora()
  mudarMensagens(docenteId, [...(mensagens[docenteId] ?? []), { id: novoId(), de: 'eu', texto: limpo, hora, dia: 'Hoje' }])
  tocarConversa(docenteId, hora, false)
  const d = docentePorId(docenteId)
  const resposta = d?.foraExpediente ? 'Estou fora do expediente. Respondo no próximo dia útil.' : respostas[proximaResposta++ % respostas.length]
  window.setTimeout(() => {
    const h = agora()
    const lista = (mensagens[docenteId] ?? []).map((m) => (m.de === 'eu' ? { ...m, visto: true } : m))
    mudarMensagens(docenteId, [...lista, { id: novoId(), de: 'outro', texto: resposta, hora: h, dia: 'Hoje' }])
    tocarConversa(docenteId, h, docenteAberto !== docenteId)
  }, 1500)
}
const atualizar = (docenteId: string, id: string, mudar: (m: Mensagem) => Mensagem) => mudarMensagens(docenteId, (mensagens[docenteId] ?? []).map((m) => (m.id === id ? mudar(m) : m)))
export const editarMensagem = (docenteId: string, id: string, texto: string) => { const t = texto.trim(); if (t) atualizar(docenteId, id, (m) => (m.texto === t ? m : { ...m, texto: t, editada: true })) }
export const ocultarMensagem = (docenteId: string, id: string) => atualizar(docenteId, id, (m) => ({ ...m, oculta: true, reacao: undefined }))
// Tocar na mesma reação de novo a remove
export const reagirMensagem = (docenteId: string, id: string, emoji: string) => atualizar(docenteId, id, (m) => ({ ...m, reacao: m.reacao === emoji ? undefined : emoji }))
