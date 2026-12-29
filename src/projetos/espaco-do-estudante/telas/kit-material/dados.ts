import type { SituacaoKit } from '../../design-system/componentes/kit-material'
// Dados fictícios do Kit Material / Comprar Material do Responsável (Figma ↳ Kit Material, 98911:126905): as 4 pendências e as 2 compras
// dos quadros "Pendências" e "Suas compras" (desktop 98911:128076 e 98911:128094, mobile 98941:201389 e 98941:201733), com os textos de
// modelo ({titulo do material}, {valor}, {xx/xx}, {Responsável}) trocados por dados plausíveis.
export type ItemKit = {
  id: string
  dependente: string
  titulo: string
  /** Valor em reais; o formato "R$ 1.000,00" vem de `moeda`. */
  valor: number
  ate: string
  situacao: SituacaoKit
  /** Responsável que comprou o material (aguardando pagamento de outro responsável). */
  responsavel?: string
  descricao: string
}
const descricao = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque at pulvinar justo. Nulla facilisi. Integer varius massa a tincidunt vehila. Duis tristique, nunc ut interdum suscipit, elit ligula scelerisque risus, nec tincidunt nisi justo id ligula. Nam auctor ipsum at magna interdum.'
export const moeda = (v: number) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
export const pendenciasKit: ItemKit[] = [
  { id: 'marco', dependente: 'Marco A.', titulo: 'Kit Educação Infantil 2026', valor: 1000, ate: '31/02', situacao: 'disponivel', descricao },
  { id: 'matheus-artes', dependente: 'Matheus A.', titulo: 'Material Artes 2026/03 (individual)', valor: 450, ate: '27/01', situacao: 'disponivel', descricao },
  { id: 'luisa', dependente: 'Luisa M.', titulo: 'Material Ciências 2026/01 (individual)', valor: 380, ate: '15/02', situacao: 'aguardando', descricao },
  { id: 'matheus-pago', dependente: 'Matheus A.', titulo: 'Material 2026/03 (individual)', valor: 450, ate: '27/01', situacao: 'pago', descricao },
]
/** Material fora das listas do Figma: só se chega a ele pela notificação "Pagamento não aprovado" (Visualizar compra com o pagamento recusado). */
export const ocultosKit: ItemKit[] = [
  { id: 'matheus-recusado', dependente: 'Matheus A.', titulo: 'Material Matemática 2026/02 (individual)', valor: 450, ate: '27/01', situacao: 'recusado', descricao },
]
export const comprasKit: ItemKit[] = [
  { id: 'alexandra', dependente: 'Alexandra M.', titulo: 'Kit Ensino Fundamental 116796 - EF EF 2020/1 M1 (produtos: Ensino) Kit Escolar', valor: 580, ate: '30/06', situacao: 'entregue', descricao },
  { id: 'luisa-outro', dependente: 'Luisa M.', titulo: 'Material Ciências 2026/01 (individual)', valor: 380, ate: '15/02', situacao: 'aguardando-outro', responsavel: 'André L.', descricao },
]
/** Pedido dos materiais que já foram comprados nos quadros do Figma (Visualizar Compra: desktop 98911:128426 e 98941:192429, mobile 98941:196931 e 98941:197034). */
export type PedidoFixoKit = {
  pedido: number; data: string
  forma?: 'pix' | 'recorrente' | 'avista' | 'parcelado'; parcelas?: number; final?: string
  /** Outro responsável que comprou o material (Pagamento com nome e CPF dele). */
  pagador?: { nome: string; cpf: string }
  matricula: string; turma: string
}
const turmaJoinville = 'EM EMIN 2026/1 M1 (SESI/SC - Joinville Moinho)'
export const pedidosFixosKit: Record<string, PedidoFixoKit> = {
  luisa: { pedido: 1038, data: '10/06/2026', forma: 'pix', parcelas: 1, matricula: '117025', turma: turmaJoinville },
  'matheus-pago': { pedido: 1039, data: '12/06/2026', forma: 'avista', parcelas: 1, final: '1234', matricula: '117025', turma: turmaJoinville },
  'matheus-recusado': { pedido: 1041, data: '22/06/2026', forma: 'parcelado', parcelas: 3, final: '1234', matricula: '117025', turma: turmaJoinville },
  alexandra: { pedido: 1021, data: '02/05/2026', forma: 'recorrente', parcelas: 4, final: '5678', matricula: '116796', turma: 'EF EF 2020/1 M1 (SESI/SC - Florianópolis Centro)' },
  'luisa-outro': { pedido: 1040, data: '15/06/2026', forma: 'avista', parcelas: 1, pagador: { nome: 'André Luiz', cpf: '123.456.789-00' }, matricula: '117025', turma: turmaJoinville },
}
