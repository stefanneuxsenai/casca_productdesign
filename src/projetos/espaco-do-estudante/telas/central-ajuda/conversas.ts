import { useSyncExternalStore } from 'react'
import reuniaoDePais from '../../design-system/ilustracoes/img/central-ajuda/reuniao-de-pais.svg'
// Conversas da Central de ajuda - Atendimento (Figma 96898:49320 e 49517 a 49749). Ficam guardadas enquanto o protótipo
// está aberto: contador de não lidas (botão de suporte da Home e ponto da aba), mensagens enviadas pelo estudante com
// resposta automática e as conversas criadas no "Entrar em contato".
export type TipoConversa = 'atendimento' | 'ia' | 'instituicao' | 'transmissao'
export type AvatarConversa = 'atendimento' | 'ia' | 'doc' | 'lupa' | 'capelo' | 'alerta' | 'carteira'
export type ItemChat =
  | { tipo: 'mensagem'; id: string; de: 'eu' | 'outro'; nome?: string; setor?: string; avatar?: 'pessoa' | 'ia' | 'sistema'; texto?: string; imagem?: string; hora: string }
  | { tipo: 'marca'; id: string; texto: string; cor: 'dia' | 'azul' | 'laranja' }
export type EtapaConversa = { titulo: string; data: string }
export type Conversa = {
  id: string
  tipo: TipoConversa
  assunto: string
  numero: number
  setor: string
  status: 'aberta' | 'resolvida'
  naoLidas: number
  quando: string
  avatarLista: AvatarConversa
  avatarCabecalho: AvatarConversa
  /** Título do cabeçalho da conversa (a instituição mostra o setor; a transmissão, "#nº Transmissão"). */
  titulo: string
  itens: ItemChat[]
  etapas: EtapaConversa[]
  mensagemInicial: string
  /** Quem responde no protótipo quando o estudante escreve. */
  atendente: { nome: string; avatar: 'pessoa' | 'ia' }
  /** Resposta a "O seu problema foi resolvido?" (resolvidas): sim leva ao feedback e marca o atendimento como resolvido. */
  resposta?: 'sim' | 'nao'
  feedback?: { nota: number; comentario: string }
}
const msg = (id: string, de: 'eu' | 'outro', hora: string, texto: string, extra: Partial<Extract<ItemChat, { tipo: 'mensagem' }>> = {}): ItemChat => ({ tipo: 'mensagem', id, de, hora, texto, ...extra })
const marca = (id: string, texto: string, cor: 'dia' | 'azul' | 'laranja'): ItemChat => ({ tipo: 'marca', id, texto, cor })
const laura = { nome: 'Laura Moura', avatar: 'pessoa' as const }
const iniciais: Conversa[] = [
  {
    id: 'acesso-conta', tipo: 'atendimento', assunto: 'Acesso a conta', numero: 123, setor: 'Secretaria', status: 'aberta', naoLidas: 3, quando: '13:13',
    avatarLista: 'doc', avatarCabecalho: 'atendimento', titulo: 'Acesso a conta', atendente: laura,
    mensagemInicial: 'Não consigo acessar a minha conta pelo aplicativo.',
    etapas: [{ titulo: 'Resposta por Laura Moura', data: '19/02/2026 às 15:20' }, { titulo: 'Transferência - Secretaria', data: '18/02/2026 às 10:05' }, { titulo: 'Contato iniciado', data: '18/02/2026 às 09:40' }],
    itens: [
      msg('a1', 'outro', '15:00', 'Olá! Localizamos o seu cadastro e precisamos confirmar algumas informações.', { nome: 'Laura Moura', setor: 'Secretaria', avatar: 'pessoa' }),
      msg('a2', 'eu', '14:00', 'Entendi, quais?'),
      msg('a3', 'outro', '15:00', 'Preciso do seu CPF e da data de nascimento cadastrados na matrícula.', { nome: 'Laura Moura', setor: 'Secretaria', avatar: 'pessoa' }),
      marca('a4', 'Ontem', 'dia'),
      msg('a5', 'outro', '15:20', 'Ainda está por aí? 😊 Estamos aguardando sua resposta. Para continuar, basta enviar uma mensagem', { nome: 'Espaço do Estudante', setor: 'Sistema', avatar: 'sistema' }),
      msg('a6', 'eu', '15:00', 'Aqui estão as informações: CPF final 4521 e nascimento em 12/03/2001.'),
    ],
  },
  {
    id: 'desempenho', tipo: 'instituicao', assunto: 'Desempenho', numero: 456, setor: 'Pedagógico', status: 'aberta', naoLidas: 1, quando: 'Ontem',
    avatarLista: 'capelo', avatarCabecalho: 'atendimento', titulo: 'Pedagógico', atendente: laura,
    mensagemInicial: 'Gostaria de entender como a minha média foi calculada.',
    etapas: [{ titulo: 'Resposta por Laura Moura', data: '19/02/2026 às 15:00' }, { titulo: 'Contato iniciado', data: '19/02/2026 às 14:30' }],
    itens: [
      marca('d1', 'Atendimento iniciado', 'azul'),
      msg('d2', 'outro', '15:00', 'Olá! Sou da equipe pedagógica e vou ajudar com a sua dúvida sobre o desempenho. Sobre qual unidade curricular você quer saber?', { nome: 'Laura Moura', setor: 'Pedagógico', avatar: 'pessoa' }),
    ],
  },
  {
    id: 'transmissao-secretaria', tipo: 'transmissao', assunto: 'Transmissão Secretaria', numero: 356, setor: 'Secretaria', status: 'aberta', naoLidas: 1, quando: 'Ontem',
    avatarLista: 'alerta', avatarCabecalho: 'alerta', titulo: '#356 Transmissão', atendente: laura,
    mensagemInicial: 'Aviso geral da Secretaria.',
    etapas: [{ titulo: 'Transmissão enviada', data: '19/02/2026 às 15:00' }],
    itens: [
      msg('t1', 'outro', '15:00', 'Atenção, famílias! A reunião de pais acontece na sexta-feira, às 19h, no auditório da unidade.', { nome: 'Laura Moura', setor: 'Secretaria', avatar: 'pessoa' }),
      msg('t2', 'outro', '15:00', '', { imagem: reuniaoDePais }),
    ],
  },
  {
    id: 'requerimentos', tipo: 'ia', assunto: 'Requerimentos', numero: 964, setor: 'Secretaria', status: 'aberta', naoLidas: 0, quando: '13:13',
    avatarLista: 'doc', avatarCabecalho: 'ia', titulo: 'Requerimentos', atendente: { nome: 'Jorge Carvalho', avatar: 'pessoa' },
    mensagemInicial: 'Quero abrir um requerimento de declaração de matrícula.',
    etapas: [{ titulo: 'Resposta por Jorge Carvalho', data: '20/02/2026 às 15:00' }, { titulo: 'Transferência - Secretaria', data: '20/02/2026 às 14:20' }, { titulo: 'Atendimento por IA', data: '20/02/2026 às 14:00' }],
    itens: [
      marca('r1', 'Atendimento iniciado', 'azul'),
      msg('r2', 'outro', '15:00', 'Olá! Sou a EducaIA. Como posso ajudar com o seu requerimento?', { nome: 'EducaIA', setor: 'Atendimento IA', avatar: 'ia' }),
      msg('r3', 'eu', '14:00', 'Preciso de uma declaração de matrícula.'),
      msg('r4', 'outro', '15:00', 'Vou encaminhar o seu pedido para um operador da Secretaria.', { nome: 'EducaIA', setor: 'Atendimento IA', avatar: 'ia' }),
      marca('r5', 'Transferência de setor - Secretaria', 'laranja'),
      msg('r6', 'outro', '15:00', 'Oi! Já recebi o seu pedido e vou emitir a declaração.', { nome: 'Jorge Carvalho', setor: 'Secretaria', avatar: 'pessoa' }),
      msg('r7', 'eu', '15:00', 'Obrigada!'),
    ],
  },
  {
    id: 'resolvida-boleto', tipo: 'atendimento', assunto: 'Segunda via de boleto', numero: 789, setor: 'Financeiro', status: 'resolvida', naoLidas: 0, quando: 'Ontem',
    avatarLista: 'carteira', avatarCabecalho: 'doc', titulo: 'Segunda via de boleto', atendente: { nome: 'Jorge Carvalho', avatar: 'pessoa' },
    mensagemInicial: 'Preciso da segunda via do boleto de fevereiro.',
    etapas: [{ titulo: 'Atendimento resolvido', data: '18/02/2026 às 16:10' }, { titulo: 'Resposta por Jorge Carvalho', data: '18/02/2026 às 15:00' }, { titulo: 'Transferência - Financeiro', data: '18/02/2026 às 14:30' }, { titulo: 'Contato iniciado', data: '18/02/2026 às 14:00' }],
    itens: [
      msg('b1', 'outro', '15:00', 'Oi! Encontrei o boleto de fevereiro. Posso enviar por aqui?', { nome: 'Jorge Carvalho', setor: 'Financeiro', avatar: 'pessoa' }),
      msg('b2', 'eu', '14:00', 'Entendi, quais?'),
      marca('b3', 'Transferência de setor - Financeiro', 'laranja'),
      msg('b4', 'outro', '15:00', 'Encaminhei para o Financeiro, que gera a segunda via.', { nome: 'Jorge Carvalho', setor: 'Financeiro', avatar: 'pessoa' }),
      marca('b5', 'Ontem', 'dia'),
      msg('b6', 'eu', '15:00', 'Aqui estão as informações: matrícula 1809590, vencimento em 10/02.'),
    ],
  },
]
let conversas: Conversa[] = iniciais
const ouvintes = new Set<() => void>()
const avisar = () => ouvintes.forEach((o) => o())
const atualizar = (fn: (c: Conversa[]) => Conversa[]) => { conversas = fn(conversas); avisar() }
const z = (n: number) => String(n).padStart(2, '0')
const horaAgora = () => { const d = new Date(); return `${z(d.getHours())}:${z(d.getMinutes())}` }
const dataAgora = () => { const d = new Date(); return `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()} às ${z(d.getHours())}:${z(d.getMinutes())}` }
export function useConversas() {
  return useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => conversas)
}
export const totalNaoLidas = (lista: Conversa[]) => lista.reduce((s, c) => s + c.naoLidas, 0)
/** Abrir a conversa zera as mensagens novas (contador do botão de suporte e ponto da aba). */
export function marcarLida(id: string) {
  if (conversas.some((c) => c.id === id && c.naoLidas > 0)) atualizar((l) => l.map((c) => (c.id === id ? { ...c, naoLidas: 0 } : c)))
}
/** Mensagem do estudante e uma resposta automática simples do atendente alguns segundos depois. */
export function enviarMensagem(id: string, texto: string) {
  const t = texto.trim()
  if (!t) return
  // Escrever depois de "Ainda não" reabre o atendimento (o cartão e o aviso somem).
  atualizar((l) => l.map((c) => (c.id === id ? { ...c, status: c.resposta === 'nao' ? 'aberta' : c.status, resposta: c.resposta === 'nao' ? undefined : c.resposta, itens: [...c.itens, msg(`eu-${Date.now()}`, 'eu', horaAgora(), t)] } : c)))
  setTimeout(() => {
    const c = conversas.find((x) => x.id === id)
    if (!c) return
    const resposta = msg(`resp-${Date.now()}`, 'outro', horaAgora(), 'Recebemos a sua mensagem. Em instantes continuamos o atendimento por aqui.', { nome: c.atendente.nome, setor: c.atendente.avatar === 'ia' ? 'Atendimento IA' : c.setor, avatar: c.atendente.avatar })
    atualizar((l) => l.map((x) => (x.id === id ? { ...x, itens: [...x.itens, resposta] } : x)))
  }, 2500)
}
/** "Ainda não": o cartão mostra o aviso vermelho; a conversa continua na lista. */
export function marcarNaoResolvido(id: string) {
  atualizar((l) => l.map((c) => (c.id === id ? { ...c, resposta: 'nao' as const } : c)))
}
/** "Sim, resolvido" + feedback (nota de 1 a 7 e comentário): o atendimento fica "Atendimento Resolvido". */
export function enviarFeedback(id: string, nota: number, comentario: string) {
  atualizar((l) => l.map((c) => (c.id === id ? { ...c, resposta: 'sim' as const, feedback: { nota, comentario: comentario.trim() } } : c)))
}
/** Avatar da lista pelo setor (Figma Icons 104025:169612): Financeiro carteira, Pedagógico capelo, Supervisão lupa e os demais documento. */
export const avatarDoSetor = (setor: string): AvatarConversa => setor === 'Financeiro' ? 'carteira' : setor.startsWith('Pedag') ? 'capelo' : setor.startsWith('Supervis') ? 'lupa' : 'doc'
/** Conversa criada em "Entrar em contato": entra no topo da lista com a mensagem do estudante. */
export function adicionarConversaNova(n: { id: string; numero: number; assunto: string; setor: string; mensagem: string }) {
  const c: Conversa = {
    id: n.id, tipo: 'atendimento', assunto: n.assunto, numero: n.numero, setor: n.setor, status: 'aberta', naoLidas: 0, quando: horaAgora(),
    avatarLista: avatarDoSetor(n.setor), avatarCabecalho: 'atendimento', titulo: n.assunto, atendente: laura, mensagemInicial: n.mensagem,
    etapas: [{ titulo: 'Contato iniciado', data: dataAgora() }],
    itens: [marca(`${n.id}-m`, 'Atendimento iniciado', 'azul'), msg(`${n.id}-1`, 'eu', horaAgora(), n.mensagem)],
  }
  atualizar((l) => [c, ...l])
}
const semAcento = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
export type FiltroLista = 'todas' | 'abertas' | 'resolvidas' | 'transmissao'
export const filtrosLista: { id: FiltroLista; rotulo: string }[] = [{ id: 'todas', rotulo: 'Todas conversas' }, { id: 'abertas', rotulo: 'Abertas' }, { id: 'resolvidas', rotulo: 'Resolvidas' }, { id: 'transmissao', rotulo: 'Transmissão' }]
export function filtrarConversas(lista: Conversa[], filtro: FiltroLista, naoLidas: boolean, busca: string) {
  const b = semAcento(busca.trim())
  return lista.filter((c) => {
    if (filtro === 'abertas' && c.status !== 'aberta') return false
    if (filtro === 'resolvidas' && c.status !== 'resolvida') return false
    if (filtro === 'transmissao' && c.tipo !== 'transmissao') return false
    if (naoLidas && c.naoLidas === 0) return false
    if (!b) return true
    const texto = [c.assunto, c.setor, `#${c.numero}`, ...c.itens.map((i) => (i.tipo === 'mensagem' ? (i.texto ?? '') : ''))].join(' ')
    return semAcento(texto).includes(b)
  })
}
