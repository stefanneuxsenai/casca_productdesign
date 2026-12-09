import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import IconMic from '~icons/material-symbols/mic-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconConfirmar from '~icons/material-symbols/check-rounded'
import IconLixeira from '~icons/material-symbols/delete-outline-rounded'
import IconEnviar from '~icons/material-symbols/send-rounded'
import IconParar from '~icons/material-symbols/stop-rounded'
import IconPlay from '~icons/material-symbols/play-arrow-rounded'
import IconPausa from '~icons/material-symbols/pause-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
import IconImagem from '~icons/material-symbols/image-rounded'
// BarraMensagem (Figma Input_Message_Types): campo de mensagem do chat nos estados do Figma. O texto livre da pílula é
// controlado por `valor`/`onChange`; áudio, gravação e anexo são só visuais (sem captura real).
//   padrao      = [+] pílula [microfone] (desktop: [+] [microfone] pílula)
//   edicao      = [x] pílula [confirmar]
//   foco        = como padrao, com cursor
//   so-escrita  = só a pílula · sem-audio = [+] pílula
//   completo    = cartão do anexo ({name}, {size}) e cartão com o texto e o botão enviar
//   gravando    = lixeira, tempo 02:00 em #E6136E, "Deslize para excluir" e parar
//   audio-pronto / audio-play / gravando-play / gravando-fim / apagando = cartão com barra de progresso rosa, tempo -2:00, lixeira e enviar
export type TipoBarraMensagem = 'padrao' | 'edicao' | 'foco' | 'so-escrita' | 'sem-audio' | 'completo' | 'gravando' | 'audio-pronto' | 'audio-play' | 'gravando-play' | 'gravando-fim' | 'apagando'
const azul = 'text-[var(--edu-p-600)]'
function BotaoAzul({ icone, rotulo, onClick }: { icone: ReactNode; rotulo: string; onClick?: () => void }) {
  return <button type="button" aria-label={rotulo} onClick={onClick} className={cn('grid size-9 shrink-0 place-items-center rounded-full active:bg-[var(--edu-p-600)]/[0.12] [&_svg]:size-6', azul)}>{icone}</button>
}
function BotaoRedondo({ icone, rotulo, onClick, apagado }: { icone: ReactNode; rotulo: string; onClick?: () => void; apagado?: boolean }) {
  return <button type="button" aria-label={rotulo} onClick={onClick} disabled={apagado} className={cn('grid size-9 shrink-0 place-items-center rounded-full bg-[var(--edu-p-600)] text-white [&_svg]:size-5', apagado && 'opacity-20')}>{icone}</button>
}
function Pilula({ valor, onChange, foco, className }: { valor?: string; onChange?: (v: string) => void; foco?: boolean; className?: string }) {
  const id = useId()
  return <label htmlFor={id} className={cn('flex h-9 min-w-0 flex-1 items-center rounded-[28px] border border-[#E1E7F8] bg-white px-4', className)}>
    <input id={id} value={valor ?? ''} onChange={(e) => onChange?.(e.target.value)} readOnly={!onChange} placeholder="Escrever mensagem" aria-label="Escrever mensagem" autoFocus={foco}
      className="min-w-0 flex-1 bg-transparent text-sm leading-5 text-[#15161F] caret-[var(--edu-p-600)] outline-none placeholder:text-[#757687]" />
  </label>
}
function Progresso({ valor, ativo }: { valor: number; ativo?: boolean }) {
  return <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(valor * 100)} className="relative h-1 min-w-0 flex-1 rounded-full bg-[#D9DBDC]">
    <span className={cn('absolute inset-y-0 left-0 rounded-full', ativo ? 'bg-[#F86EAB]' : 'bg-transparent')} style={{ width: `${valor * 100}%` }} />
    <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F86EAB]" style={{ left: `${valor * 100}%` }} />
  </div>
}
const Deslize = ({ apagado }: { apagado?: boolean }) => <span className={cn('flex items-center gap-1 text-sm leading-5 text-[#8B8B97]', apagado && 'opacity-40')}><IconVoltar className="size-3.5" />Deslize para excluir</span>
const Cartao = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cn('flex flex-col gap-1 rounded-2xl border border-[#E1E7F8] bg-white p-1', className)}>{children}</div>
export function BarraMensagem({ tipo = 'padrao', dispositivo = 'mobile', valor, onChange, onEnviar, anexo, className }: {
  tipo?: TipoBarraMensagem
  dispositivo?: 'mobile' | 'desktop'
  valor?: string
  onChange?: (v: string) => void
  onEnviar?: () => void
  /** Anexo do tipo "completo". */
  anexo?: { nome: string; tamanho: string }
  className?: string
}) {
  const box = (c: ReactNode) => <div className={cn('w-[286px] max-w-full', className)}>{c}</div>
  if (tipo === 'so-escrita') return box(<Pilula valor={valor} onChange={onChange} />)
  if (tipo === 'sem-audio') return box(<div className="flex items-center gap-2"><BotaoAzul icone={<IconAdicionar />} rotulo="Anexar" /><Pilula valor={valor} onChange={onChange} /></div>)
  if (tipo === 'padrao' || tipo === 'foco') {
    const mais = <BotaoAzul icone={<IconAdicionar />} rotulo="Anexar" />
    const mic = <BotaoAzul icone={<IconMic />} rotulo="Gravar áudio" />
    return box(<div className="flex items-center gap-2">{mais}{dispositivo === 'desktop' && mic}<Pilula valor={valor} onChange={onChange} foco={tipo === 'foco'} />{dispositivo !== 'desktop' && mic}</div>)
  }
  if (tipo === 'edicao') {
    const x = <BotaoAzul icone={<IconFechar />} rotulo="Cancelar edição" />
    const ok = <BotaoAzul icone={<IconConfirmar />} rotulo="Confirmar edição" />
    return box(<div className="flex items-center gap-2">{x}{dispositivo === 'desktop' && ok}<Pilula valor={valor} onChange={onChange} />{dispositivo !== 'desktop' && ok}</div>)
  }
  if (tipo === 'completo') {
    return box(<div className="flex flex-col gap-1">
      <div className="flex items-center gap-4 rounded-lg border border-[#E1E7F8] bg-white p-1">
        <span className="grid size-8 shrink-0 place-items-center rounded bg-[#F2F4F6] text-[#27862C]"><IconImagem className="size-5" /></span>
        <span className="min-w-0 flex-1 text-xs leading-4"><span className="block truncate">{anexo?.nome ?? '{name}'}</span><span className="block text-[#8B8B97]">{anexo?.tamanho ?? '{size}'}</span></span>
        <IconLixeira aria-hidden className="mr-2 size-5 text-[#8B8B97]" />
      </div>
      <Cartao className="flex-row items-center gap-2 p-1 pl-2">
        <textarea value={valor ?? ''} onChange={(e) => onChange?.(e.target.value)} readOnly={!onChange} rows={2} aria-label="Escrever mensagem" placeholder="Escrever mensagem" className="min-w-0 flex-1 resize-none bg-transparent text-sm leading-5 text-[#15161F] outline-none placeholder:text-[#757687]" />
        <BotaoRedondo icone={<IconEnviar />} rotulo="Enviar" onClick={onEnviar} />
      </Cartao>
    </div>)
  }
  if (tipo === 'gravando') {
    return box(<Cartao className="flex-row items-center gap-3 p-2 pl-3"><IconLixeira aria-hidden className="size-6 text-[#8B8B97]" /><span className="text-base leading-6 font-bold text-[#E6136E]">02:00</span><span className="min-w-0 flex-1"><Deslize /></span><BotaoRedondo icone={<IconParar />} rotulo="Parar gravação" /></Cartao>)
  }
  if (tipo === 'audio-pronto') {
    return box(<div className="flex items-center gap-3"><IconLixeira aria-hidden className="size-6 shrink-0 text-[#8B8B97]" /><IconPlay aria-hidden className="size-6 shrink-0 text-[#F86EAB]" /><Progresso valor={1} ativo /><span className="text-xs leading-4">-2:00</span><BotaoRedondo icone={<IconEnviar />} rotulo="Enviar" onClick={onEnviar} /></div>)
  }
  const tocando = tipo === 'audio-play' || tipo === 'gravando-play'
  const apagando = tipo === 'apagando'
  const progresso = apagando ? 0 : tipo === 'gravando-fim' ? 0 : tipo === 'audio-play' ? 0.98 : tipo === 'gravando-play' ? 0.5 : 0.04
  return box(<Cartao className="gap-0 p-2 pt-3">
    <div className="flex items-center gap-3 px-1">
      {!apagando && (tocando ? <IconPausa aria-hidden className="size-6 shrink-0 text-[#F86EAB]" /> : <IconPlay aria-hidden className="size-6 shrink-0 text-[#F86EAB]" />)}
      <Progresso valor={progresso} ativo={tocando} />
      <span className="text-xs leading-4">-2:00</span>
    </div>
    <div className="mt-1 flex items-center gap-3 px-1">
      <IconLixeira aria-hidden className={cn('shrink-0', apagando ? 'size-7 text-[var(--edu-p-600)]' : 'size-6 text-[#8B8B97]')} />
      <span className="flex min-w-0 flex-1 justify-center"><Deslize apagado={apagando} /></span>
      {apagando ? <BotaoRedondo icone={<IconParar />} rotulo="Parar" apagado /> : <BotaoRedondo icone={<IconEnviar />} rotulo="Enviar" onClick={onEnviar} />}
    </div>
  </Cartao>)
}
