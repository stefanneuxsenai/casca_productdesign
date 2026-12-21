import { useSyncExternalStore } from 'react'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { DialogoAviso } from '../../design-system/componentes/financeiro'
// Feedback das ações da Central de Relacionamento no modelo do Design System (Figma Central de Relacionamento, "Modal - confirmação"
// 100795:176049: Feedback_Positive 72px, título 22/28 Bold e botão OK), no lugar dos toasts:
//   positivo = DialogoConfirmacao (ex.: "Setores salvos!"); negativo = DialogoConfirmacao tipo negativo (erro ao salvar);
//   info     = DialogoAviso (ícone de informação; ex.: "em construção no protótipo").
// avisarCentral() pode ser chamado de qualquer tela; o FeedbackCentral fica uma vez só, no TelaCentral.
export type FeedbackCentral = { tipo: 'positivo' | 'negativo' | 'info'; titulo: string; texto?: string }
let atual: FeedbackCentral | null = null
const ouvintes = new Set<() => void>()
const avisar = () => ouvintes.forEach((o) => o())
export function avisarCentral(f: FeedbackCentral) { atual = f; avisar() }
const fechar = () => { atual = null; avisar() }
const assinar = (o: () => void) => { ouvintes.add(o); return () => { ouvintes.delete(o) } }
export function FeedbackCentral() {
  const f = useSyncExternalStore(assinar, () => atual)
  if (f?.tipo === 'info') return <DialogoAviso aberto onFechar={fechar} titulo={f.titulo} texto={f.texto} />
  return <DialogoConfirmacao aberto={!!f} onFechar={fechar} tipo={f?.tipo === 'negativo' ? 'negativo' : 'positivo'} titulo={f?.titulo ?? ''} texto={f?.texto} />
}
