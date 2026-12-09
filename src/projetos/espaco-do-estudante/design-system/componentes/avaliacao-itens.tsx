import { useState } from 'react'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { TituloBlocoLista } from './listas-extras'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import IconLixeira from '~icons/material-symbols/delete-outline-rounded'
// Avaliação por item, da agenda digital (Figma Emoji_Rate_Food, List_RateItem_Food e Group_Variable_List_RateItem_Food).
//   EmojiRate         = cinco carinhas (1 a 5); a escolhida fica colorida e as outras claras. O rótulo da nota aparece abaixo quando `rotulos`.
//   ItemAvaliacao     = linha com avatar, nome e EmojiRate em pílula #F2F4F6; ao avaliar mostra "Comentário +"; aberto, o campo "Digite aqui..." e a lixeira.
//   GrupoAvaliacao    = "MARCAR PARA TODOS n" com o EmojiRate do grupo e a lista de itens.
export const carinhas = ['😖', '🙁', '😐', '🙂', '😋']
export const rotulosAlimentacao = ['Não comeu', 'Comeu pouco', 'Comeu parcialmente', 'Comeu bem', 'Comeu muito bem']
export function EmojiRate({ valor, onChange, rotulos, compacto, rotulo = 'Nota' }: { valor?: number; onChange?: (v: number) => void; rotulos?: string[]; compacto?: boolean; rotulo?: string }) {
  return <div className="flex flex-col items-start gap-1">
    <div role="radiogroup" aria-label={rotulo} className="flex items-center gap-2">
      {carinhas.map((c, i) => <button key={i} type="button" role="radio" aria-checked={valor === i + 1} aria-label={rotulos?.[i] ?? `Nota ${i + 1}`} onClick={() => onChange?.(i + 1)}
        className={cn('grid place-items-center leading-none transition-opacity', compacto ? 'size-6 text-xl' : 'size-8 text-2xl', valor === i + 1 ? 'opacity-100' : valor ? 'opacity-35 grayscale-[0.5]' : 'opacity-50 grayscale-[0.4]')}><span aria-hidden>{c}</span></button>)}
    </div>
    {rotulos && valor && <span className="text-xs leading-4 text-[#15161F]">{rotulos[valor - 1]}</span>}
  </div>
}
export function ItemAvaliacao({ nome, src, valor, onChange, comentario, onComentario, rotulos, semComentario }: {
  nome: string; src?: string; valor?: number; onChange: (v: number) => void; comentario?: string; onComentario?: (v: string | undefined) => void; rotulos?: string[]; semComentario?: boolean
}) {
  const [aberto, setAberto] = useState(false)
  const mostraComentario = !semComentario && !!valor
  return <div className="flex flex-col gap-2 rounded-[28px] bg-[#F2F4F6] px-3 py-2 data-[card=true]:rounded-2xl" data-card={mostraComentario}>
    <div className="flex items-center gap-3"><AvatarEdu tamanho="sm" tipo={src ? 'imagem' : 'usuario'} src={src} /><span className="min-w-0 flex-1 truncate text-base leading-6 text-[#15161F]">{nome}</span><EmojiRate valor={valor} onChange={onChange} rotulos={rotulos} compacto rotulo={`Avaliação de ${nome}`} /></div>
    {mostraComentario && <>
      <div className="flex items-center justify-between text-sm leading-5 text-[#15161F]">Comentário
        {aberto ? <button type="button" aria-label="Remover comentário" onClick={() => { setAberto(false); onComentario?.(undefined) }} className="text-[#D41F1F]"><IconLixeira className="size-6" /></button> : <button type="button" aria-label="Adicionar comentário" onClick={() => setAberto(true)} className="text-[var(--edu-p-600)]"><IconAdicionar className="size-6" /></button>}
      </div>
      {aberto && <textarea value={comentario ?? ''} onChange={(e) => onComentario?.(e.target.value)} placeholder="Digite aqui..." aria-label={`Comentário para ${nome}`} rows={4} className="w-full resize-none rounded-lg border border-[#E1E7F8] bg-[#F8FAFC] p-3 text-base leading-6 text-[#15161F] outline-none placeholder:text-[#8B8B97]" />}
    </>}
  </div>
}
export function GrupoAvaliacao({ itens, onChange, rotulos }: { itens: { id: string; nome: string; src?: string }[]; onChange?: (notas: Record<string, number>) => void; rotulos?: string[] }) {
  const [notas, setNotas] = useState<Record<string, number>>({})
  const [todos, setTodos] = useState<number | undefined>()
  const aplicar = (n: Record<string, number>) => { setNotas(n); onChange?.(n) }
  return <div className="flex flex-col gap-2">
    <div className="flex items-center justify-between gap-3 px-1"><TituloBlocoLista texto="MARCAR PARA TODOS" contagem={itens.length} />
      <EmojiRate valor={todos} compacto rotulo="Marcar para todos" onChange={(v) => { setTodos(v); aplicar(Object.fromEntries(itens.map((i) => [i.id, v]))) }} /></div>
    {itens.map((i) => <ItemAvaliacao key={i.id} nome={i.nome} src={i.src} valor={notas[i.id]} rotulos={rotulos} onChange={(v) => aplicar({ ...notas, [i.id]: v })} />)}
  </div>
}
