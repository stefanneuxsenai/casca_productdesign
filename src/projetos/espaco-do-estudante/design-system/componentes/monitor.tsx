import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconAviso from '~icons/material-symbols/school-rounded'
import { LinhaEstudanteCotista } from './cotistas'
// Peças da Home do Monitor (Figma ↳ Monitor, seção Home, mobile 96800:108729 e desktop 96799:20224):
//   AvisosMonitor        = Group_Slider_Alert: cartão de 12px de raio em preto a 20% com o ícone de destaque (Icon_Highlight), o texto 14 branco e
//                          os pontos do slide (Dots_Slide, 6px, o ativo branco). Vai dentro do cabeçalho azul.
//   BlocoAcompanhamento  = Group_Home_Acompanhamento: título 16 Bold, "Ver mais" e um cartão branco (raio 12, 12/16) com uma linha por estudante
//                          (Body_Title_Tag_Cotista: avatar, nome e situação colorida). Serve ao mobile e ao desktop.
export type AvisoMonitor = { id: string; texto: string }
export function AvisosMonitor({ avisos, atual, onSelecionar, className }: { avisos: AvisoMonitor[]; atual: number; onSelecionar: (i: number) => void; className?: string }) {
  const aviso = avisos[atual]
  if (!aviso) return null
  return <div className={cn('flex flex-col items-center gap-1', className)}>
    <p role="status" className="flex w-full items-center gap-3 rounded-xl bg-black/20 p-2 text-sm leading-5 text-white">
      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/20 [&_svg]:size-6"><IconAviso /></span>
      <span className="min-w-0 flex-1">{aviso.texto}</span>
    </p>
    <div role="tablist" aria-label="Avisos" className="flex items-center gap-1 py-1">
      {avisos.map((a, i) => <button key={a.id} type="button" role="tab" aria-selected={i === atual} aria-label={`Aviso ${i + 1} de ${avisos.length}`} onClick={() => onSelecionar(i)} className={cn('size-1.5 rounded-full', i === atual ? 'bg-white' : 'bg-[#8B8B97]')} />)}
    </div>
  </div>
}
export type EstudanteAcompanhado = { id: string; nome: string; situacao: string; cor: string }
export function BlocoAcompanhamento({ titulo = 'Acompanhamento', estudantes, onVerMais, onAbrir, className }: { titulo?: string; estudantes: EstudanteAcompanhado[]; onVerMais?: () => void; onAbrir?: (id: string) => void; className?: string }): ReactNode {
  return <section aria-label={titulo} className={cn('flex flex-col gap-3', className)}>
    <div className="flex items-center gap-4">
      <h2 className="min-w-0 flex-1 text-base leading-6 font-bold !text-[#15161F]">{titulo}</h2>
      {onVerMais && <button type="button" onClick={onVerMais} className="rounded px-2 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Ver mais</button>}
    </div>
    <ul className="flex flex-col rounded-xl bg-white px-4 py-3">
      {estudantes.map((e) => <li key={e.id}><button type="button" onClick={() => onAbrir?.(e.id)} className="block w-full rounded text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><LinhaEstudanteCotista nome={e.nome} situacao={e.situacao} corSituacao={e.cor} /></button></li>)}
    </ul>
  </section>
}
