// Mensagens mockadas dos atendimentos (app real: MensagemAtendimentoData, TipoEventoEnum e os widgets de shared/chat).
// Tipos de item no chat: texto (balão), EducaIA (cartão com a resposta da IA), nota de transferência (cartão com quem transferiu),
// evento (etiqueta centralizada, cor pelo tipo) e avaliação (cartão "O seu problema foi resolvido?", só leitura para o operador).
import type { ConversaOperador } from './conversas'

export type TipoEvento =
  | 'atendimentoIniciado' | 'transferenciaHumano' | 'atendimentoAssumido' | 'transferencia' | 'transferenciaCoordenador'
  | 'atendimentoFinalizado' | 'atendimentoNaoResolvido' | 'atendimentoResolvido' | 'atendimentoEncerradoInatividade'

/** Texto padrão de cada evento (TipoEventoEnum.textoPadrao do app; "Coordenador" aparece como "Gestor" no homolog). */
export const textoEvento: Record<TipoEvento, string> = {
  atendimentoIniciado: 'Atendimento iniciado',
  transferenciaHumano: 'Transferência para operador',
  atendimentoAssumido: 'Atendimento assumido',
  transferencia: 'Transferência de setor',
  transferenciaCoordenador: 'Transferência de atendimento pelo Gestor - Acesse o histórico',
  atendimentoFinalizado: 'Formulário de Finalização enviado - Aguarde resposta',
  atendimentoNaoResolvido: 'O solicitante informou que o problema ainda não foi resolvido. O atendimento continua.',
  atendimentoResolvido: 'Atendimento Resolvido',
  atendimentoEncerradoInatividade: 'Chamado encerrado por inatividade. Caso precise, abra um novo chamado.',
}

/** Texto da tag de transferência (Figma Tag_Basic): "Transferência de setor - {setor}", igual no estudante, no Operador e no Gestor. */
export const transferenciaDeSetor = (setor: string) => `Transferência de setor - ${setor}`
type Base = { id: string; dia: string }
export type MensagemAtendimento = Base & (
  | { tipo: 'texto'; de: 'solicitante' | 'operador'; nome: string; setor?: string; texto: string; hora: string; /** Mensagem do operador logado (lado direito no chat). */ eu?: boolean }
  | { tipo: 'educaia'; texto: string }
  | { tipo: 'nota'; nome: string; setor: string; texto: string }
  | { tipo: 'evento'; evento: TipoEvento; texto?: string }
  | { tipo: 'avaliacao'; resposta?: 'sim' | 'nao' }
)

/** Mensagem nova, sem id e dia (preenchidos ao incluir na conversa). */
export type NovaMensagem = MensagemAtendimento extends infer M ? M extends unknown ? Omit<M, 'id' | 'dia'> : never : never

/** Operador logado no protótipo (o mesmo do perfil da casca). */
export const operadorAtual = { nome: 'Paulo Henrique Souza' }

export const assumiu = (nome: string, setor: string) => `${nome} do setor ${setor} assumiu o atendimento`

let seq = 0
const id = () => `m${++seq}`

const porConversa: Record<number, MensagemAtendimento[]> = {
  71: [
    { id: id(), dia: 'Hoje', tipo: 'texto', de: 'solicitante', nome: 'Amanda Ribeiro Costa', texto: 'Oi! Fiquei de recuperação em Matemática. Como funciona?', hora: '13:48' },
    { id: id(), dia: 'Hoje', tipo: 'educaia', texto: 'A solicitante quer conversar com um atendente sobre a recuperação de Matemática.' },
    { id: id(), dia: 'Hoje', tipo: 'evento', evento: 'transferenciaHumano', texto: transferenciaDeSetor('Pedagógico') },
    { id: id(), dia: 'Hoje', tipo: 'texto', de: 'solicitante', nome: 'Amanda Ribeiro Costa', texto: 'Olá, operador', hora: '13:52' },
    { id: id(), dia: 'Hoje', tipo: 'evento', evento: 'atendimentoAssumido', texto: assumiu(operadorAtual.nome, 'Pedagógico') },
    { id: id(), dia: 'Hoje', tipo: 'texto', de: 'operador', nome: operadorAtual.nome, setor: 'Pedagógico', eu: true, texto: 'Olá, Amanda! Vou verificar o calendário de recuperação da sua turma.', hora: '13:53' },
    { id: id(), dia: 'Hoje', tipo: 'texto', de: 'solicitante', nome: 'Amanda Ribeiro Costa', texto: 'Obrigada! A prova já tem data?', hora: '13:53' },
  ],
  40: [
    { id: id(), dia: '11/12/2026', tipo: 'nota', nome: 'Ricardo Alves Moura', setor: 'Financeiro', texto: 'O assunto é de troca de turma, encaminhando para o Pedagógico.' },
    { id: id(), dia: '11/12/2026', tipo: 'evento', evento: 'transferencia', texto: transferenciaDeSetor('Pedagógico') },
    { id: id(), dia: '11/12/2026', tipo: 'evento', evento: 'atendimentoAssumido', texto: assumiu(operadorAtual.nome, 'Pedagógico') },
  ],
  88: [
    { id: id(), dia: 'Hoje', tipo: 'texto', de: 'solicitante', nome: 'Rafael Nunes Almeida', texto: 'Como emitir o histórico escolar?', hora: '14:03' },
    { id: id(), dia: 'Hoje', tipo: 'educaia', texto: 'O solicitante quer conversar com um atendente.' },
    { id: id(), dia: 'Hoje', tipo: 'evento', evento: 'transferenciaHumano', texto: transferenciaDeSetor('Secretaria') },
  ],
  86: [
    { id: id(), dia: 'Ontem', tipo: 'evento', evento: 'atendimentoAssumido', texto: assumiu('Joana Martins Freitas', 'Financeiro') },
    { id: id(), dia: 'Ontem', tipo: 'evento', evento: 'transferenciaCoordenador' },
  ],
  12: [
    { id: id(), dia: '02/12/2026', tipo: 'texto', de: 'solicitante', nome: 'Patrícia Mendes Rocha', texto: 'Meu boleto venceu ontem, consigo pagar ainda?', hora: '10:40' },
    { id: id(), dia: '02/12/2026', tipo: 'evento', evento: 'atendimentoAssumido', texto: assumiu(operadorAtual.nome, 'Financeiro') },
    { id: id(), dia: '02/12/2026', tipo: 'texto', de: 'operador', nome: operadorAtual.nome, setor: 'Financeiro', eu: true, texto: 'Consegue sim. Gerei a segunda via com a nova data, está disponível no Financeiro do app.', hora: '10:52' },
    { id: id(), dia: '02/12/2026', tipo: 'evento', evento: 'atendimentoFinalizado' },
    { id: id(), dia: '02/12/2026', tipo: 'avaliacao', resposta: 'sim' },
    { id: id(), dia: '02/12/2026', tipo: 'evento', evento: 'atendimentoResolvido' },
  ],
}

/** Dia mostrado no separador a partir do "quando" da conversa (só hora = hoje). */
export const diaDe = (quando: string) => quando.includes('/') ? quando.split(' ')[0] : 'Hoje'

/** Mensagens iniciais da conversa: as do mock ou, sem mock, a mensagem do solicitante e o evento do status. */
export function mensagensIniciais(c: ConversaOperador): MensagemAtendimento[] {
  if (porConversa[c.id]) return porConversa[c.id]
  const dia = diaDe(c.quando)
  const hora = c.quando.split(' ').pop() ?? ''
  const base: MensagemAtendimento[] = [{ id: id(), dia, tipo: 'texto', de: 'solicitante', nome: c.solicitante, texto: c.mensagem, hora }]
  if (c.status === 'aberto') return [...base, { id: id(), dia, tipo: 'evento', evento: 'transferenciaHumano', texto: transferenciaDeSetor(c.setor) }]
  base.push({ id: id(), dia, tipo: 'evento', evento: 'atendimentoAssumido', texto: assumiu(operadorAtual.nome, c.setor) })
  if (c.status === 'encerramento_solicitado') base.push({ id: id(), dia, tipo: 'evento', evento: 'atendimentoFinalizado' })
  if (c.status === 'resolvido') base.push({ id: id(), dia, tipo: 'evento', evento: 'atendimentoFinalizado' }, { id: id(), dia, tipo: 'avaliacao', resposta: 'sim' }, { id: id(), dia, tipo: 'evento', evento: 'atendimentoResolvido' })
  if (c.status === 'fechado') base.push({ id: id(), dia, tipo: 'evento', evento: 'atendimentoEncerradoInatividade' })
  return base
}

export const novoId = id
