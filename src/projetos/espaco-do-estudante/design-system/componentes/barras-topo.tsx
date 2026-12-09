import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconMascara from '~icons/material-symbols/masks-rounded'
import IconPredio from '~icons/material-symbols/apartment-rounded'
import IconConversa from '~icons/material-symbols/forum-rounded'
import IconFinalizar from '~icons/material-symbols/done-all-rounded'
import IconTransferir from '~icons/material-symbols/forward-to-inbox-rounded'
import IconHistorico from '~icons/material-symbols/history-rounded'
import IconOlho from '~icons/material-symbols/visibility-rounded'
import IconChevron from '~icons/material-symbols/chevron-left-rounded'
// Barras de topo (Figma Nav/Top bars).
//   BarraTopo          = Header_Types: título central 14 Bold e, nas pontas, "Voltar", "Cancelar", "Salvar", "Publicar" (pílula azul), ícones (até 3), busca
//                        (com "Cancelar" quando ativa), subtítulo 10, avatar com situação ou o título à esquerda. Tudo opcional.
//   TopAppBar          = Top_App_Bar M3: `tamanho` pequena (64px), media (112px, título embaixo 24) ou grande (152px, título 28); `rolando` mostra o fundo em
//                        degradê (BG_gradient) com os textos brancos.
//   FundoGradiente     = BG_gradient: degradê cinza (#999) para transparente, 360x293.
//   BarraLoginDisfarce = Login_Disfarce_TopBar: faixa #000533 com "Login disfarce: {nome}" e "Sair"; `LoginDisfarceDesktop` põe a faixa acima do conteúdo.
//   BarraChatMobile / BarraChatDesktop = Top_Chat_*: voltar, avatar, nome e "Ver perfil" com horário (fora do expediente, manhã, tarde); no desktop,
//                        cargo, setor e a barra de atendimento com Assumir, Finalizar, Transferência, histórico e ver detalhes.
const lado = 'flex min-w-0 flex-1 items-center gap-3'
export function BarraTopo({ titulo, subtitulo, voltar, onVoltar, cancelar, onCancelar, salvar, onSalvar, publicar, onPublicar, icones, iconeInicio, tituloAEsquerda, busca, buscaAtiva, onBusca, avatar, rotuloAvatar, className }: {
  titulo?: string; subtitulo?: string; voltar?: boolean; onVoltar?: () => void; cancelar?: boolean; onCancelar?: () => void; salvar?: boolean; onSalvar?: () => void; publicar?: boolean; onPublicar?: () => void
  icones?: ReactNode[]; iconeInicio?: ReactNode; tituloAEsquerda?: boolean; busca?: string; buscaAtiva?: boolean; onBusca?: (v: string) => void; avatar?: ReactNode; rotuloAvatar?: string; className?: string
}) {
  const texto = 'text-xs leading-4 font-bold text-[var(--edu-p-600)]'
  const botaoIcone = (n: ReactNode, i: number) => <span key={i} className="grid size-6 place-items-center text-[var(--edu-p-600)] [&_svg]:size-6">{n}</span>
  if (busca !== undefined) return <div className={cn('flex h-12 items-center gap-3 bg-white px-4', className)}><IconBusca className="size-5 shrink-0 text-[var(--edu-p-600)]" />
    <input placeholder={busca} onChange={(e) => onBusca?.(e.target.value)} aria-label={busca} className="min-w-0 flex-1 bg-transparent text-base leading-6 text-[#15161F] outline-none placeholder:text-[#444655]" />
    {buscaAtiva && <button type="button" onClick={onCancelar} className={texto}>Cancelar</button>}</div>
  return <div className={cn('relative flex h-12 items-center gap-3 bg-white px-4', className)}>
    <div className={cn(lado, 'justify-start')}>
      {voltar && <button type="button" onClick={onVoltar} className={cn(texto, 'flex items-center gap-0.5')}><IconVoltar className="size-3.5" />Voltar</button>}
      {cancelar && <button type="button" onClick={onCancelar} className={texto}>Cancelar</button>}
      {iconeInicio && botaoIcone(iconeInicio, 0)}
      {avatar && <span className="relative">{avatar}</span>}
      {tituloAEsquerda && <h1 className="text-sm leading-5 !font-bold !text-[#15161F]">{titulo}</h1>}
      {avatar && <span className="min-w-0"><span className="block truncate text-sm leading-5 font-bold text-[#15161F]">{titulo}</span>{rotuloAvatar && <span className="block text-[10px] leading-3 text-[#444655]">{rotuloAvatar}</span>}</span>}
    </div>
    {!tituloAEsquerda && !avatar && titulo && <div className="pointer-events-none absolute inset-x-24 text-center"><h1 className="truncate text-sm leading-5 !font-bold !text-[#15161F]">{titulo}</h1>{subtitulo && <p className="text-[10px] leading-3 text-[#8B8B97]">{subtitulo}</p>}</div>}
    <div className={cn(lado, 'justify-end')}>
      {salvar && <button type="button" onClick={onSalvar} className={texto}>Salvar</button>}
      {publicar && <button type="button" onClick={onPublicar} className="h-8 rounded-full bg-[var(--edu-p-600)] px-4 text-xs leading-4 font-medium text-white">Publicar</button>}
      {icones?.map(botaoIcone)}
    </div>
  </div>
}
export function FundoGradiente({ altura = 293, className }: { altura?: number; className?: string }) {
  return <div aria-hidden className={cn('w-[360px] max-w-full', className)} style={{ height: altura, background: 'linear-gradient(180deg, rgba(153,153,153,1) 0%, rgba(153,153,153,0) 100%)' }} />
}
export function TopAppBar({ titulo, tamanho = 'pequena', inicio, fim, rolando, className }: { titulo: string; tamanho?: 'pequena' | 'media' | 'grande'; inicio?: ReactNode; fim?: ReactNode[]; rolando?: boolean; className?: string }) {
  const grande = tamanho !== 'pequena'
  return <header className={cn('relative flex w-[360px] max-w-full flex-col justify-between px-4 pt-3 pb-5', tamanho === 'pequena' ? 'h-16 justify-center py-0' : tamanho === 'media' ? 'h-28' : 'h-[152px]', className)}>
    {rolando && <FundoGradiente altura={tamanho === 'pequena' ? 64 : tamanho === 'media' ? 112 : 152} className="absolute inset-0 -z-10" />}
    <div className={cn('flex items-center justify-between', rolando ? 'text-white' : 'text-[var(--edu-p-600)]')}>
      <span className="grid size-10 place-items-center [&_svg]:size-6">{inicio}</span>
      {!grande && <h1 className={cn('text-base leading-6 !font-bold', rolando ? '!text-white' : '!text-[#15161F]')}>{titulo}</h1>}
      <span className="flex gap-1 [&_svg]:size-6">{fim?.map((n, i) => <span key={i} className="grid size-10 place-items-center">{n}</span>)}</span>
    </div>
    {grande && <h1 className={cn('leading-tight !font-normal', tamanho === 'media' ? 'text-2xl' : 'text-[28px]', rolando ? '!text-white/80' : '!text-[#15161F]')}>{titulo}</h1>}
  </header>
}
export function BarraLoginDisfarce({ nome, onSair, className }: { nome: string; onSair?: () => void; className?: string }) {
  return <div className={cn('flex items-center justify-between bg-[#000533] px-4 py-3 text-white', className)}>
    <span className="flex items-center gap-2 text-xs leading-4"><span className="grid size-8 place-items-center rounded bg-white text-[var(--edu-p-600)]"><IconMascara className="size-5" /></span>Login disfarce: {nome}</span>
    <button type="button" onClick={onSair} className="text-base leading-6">Sair</button>
  </div>
}
export function LoginDisfarceDesktop({ nome, onSair, children }: { nome: string; onSair?: () => void; children: ReactNode }) {
  return <div><BarraLoginDisfarce nome={nome} onSair={onSair} className="px-8 py-2" />{children}</div>
}
const aviso = 'inline-flex items-center gap-1.5 rounded bg-[#FFE8CD] px-2 py-1 text-xs leading-4 font-bold text-[#444655]'
export type ExpedienteChat = 'fora' | 'manha' | 'tarde'
const horario = { manha: 'Manhã: 07:30 as 12:00', tarde: 'Tarde: 13:30 as 17:00' } as const
function AvatarLetra({ letra, tamanho = 40 }: { letra: string; tamanho?: number }) {
  return <span className="grid shrink-0 place-items-center rounded-full bg-[#F9E0F1] text-[#F86EAB]" style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.45 }}>{letra}</span>
}
export function BarraChatMobile({ nome, expediente, onVoltar, onPerfil, className }: { nome: string; expediente?: ExpedienteChat; onVoltar?: () => void; onPerfil?: () => void; className?: string }) {
  return <header className={cn('w-[360px] max-w-full bg-white', className)}>
    <div className="flex items-center gap-2 px-3 py-2"><button type="button" aria-label="Voltar" onClick={onVoltar} className="grid size-8 place-items-center text-[#444655]"><IconChevron className="size-7" /></button>
      <AvatarLetra letra={nome[0]} /><div className="min-w-0 flex-1"><p className="truncate text-lg leading-6 text-[#15161F]">{nome}</p>{expediente && expediente !== 'fora' && <p className="text-[10px] leading-3 text-[#444655]">{horario[expediente]}</p>}</div>
      <button type="button" onClick={onPerfil} className="text-sm leading-5 font-bold text-[var(--edu-p-600)]">Ver perfil</button></div>
    {expediente === 'fora' && <p className="flex items-center gap-1.5 bg-[#FFE8CD] px-3 py-1.5 text-[11px] leading-4 font-bold text-[#444655]"><span className="text-[#D41F1F]">!</span>Fora do expediente</p>}
  </header>
}
export function BarraChatDesktop({ nome, cargo, src, expediente, setor, atendimento, onVerPerfil, onVoltar, onAssumir, onFinalizar, onTransferir, onHistorico, onDetalhes, className }: {
  nome: string; cargo?: string; src?: string; expediente?: ExpedienteChat; setor?: string; atendimento?: { codigo: string; assunto: string }
  onVerPerfil?: () => void; onVoltar?: () => void; onAssumir?: () => void; onFinalizar?: () => void; onTransferir?: () => void; onHistorico?: () => void; onDetalhes?: () => void; className?: string
}) {
  const circulo = 'grid size-10 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)]'
  const pilula = 'inline-flex h-10 items-center gap-2 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium text-[var(--edu-p-600)]'
  const avatar = src ? <img src={src} alt="" className="size-8 rounded-full object-cover" /> : <AvatarLetra letra={nome[0]} tamanho={32} />
  return <header className={cn('flex flex-col gap-3 bg-white px-5 py-3', className)}>
    {setor && <p className="flex items-center gap-2 text-base leading-6 font-bold text-[#15161F]"><IconPredio className="size-6 text-[var(--edu-p-600)]" />{setor}</p>}
    {atendimento ? <div className="flex items-center gap-3">
      <button type="button" aria-label="Voltar" onClick={onVoltar} className="text-[var(--edu-p-600)]"><IconChevron className="size-7" /></button>{avatar}
      <div className="min-w-0 flex-1"><p className="flex items-center gap-2 text-base leading-6 font-bold text-[#15161F]">{nome}<span className="rounded-full bg-[#E1E7F8] px-2 text-xs leading-5 font-normal text-[var(--edu-p-600)]">Atendimento #{atendimento.codigo}</span></p><p className="text-xs leading-4 text-[#444655]">{atendimento.assunto}</p></div>
      <button type="button" onClick={onAssumir} className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-medium text-white"><IconConversa className="size-5" />Assumir</button>
      <button type="button" onClick={onFinalizar} className={pilula}><IconFinalizar className="size-5" />Finalizar</button>
      <button type="button" onClick={onTransferir} className={pilula}><IconTransferir className="size-5" />Transferência</button>
      <button type="button" aria-label="Histórico" onClick={onHistorico} className={circulo}><IconHistorico className="size-5" /></button>
      <button type="button" aria-label="Ver detalhes" onClick={onDetalhes} className={circulo}><IconOlho className="size-5" /></button>
    </div> : <div className="flex items-center gap-3">{avatar}
      <div className="min-w-0 flex-1"><p className="text-base leading-6 font-bold text-[#15161F]">{nome}</p>{cargo && <p className="text-xs leading-4 text-[#444655]">{cargo}</p>}</div>
      <button type="button" onClick={onVerPerfil} className="text-sm leading-5 font-medium text-[var(--edu-p-600)]">Ver perfil</button>
      {expediente === 'fora' && <span className={cn(aviso, 'px-4 py-2 text-sm')}><span className="text-[#D41F1F]">!</span>Fora do expediente</span>}
      {expediente && expediente !== 'fora' && <span className="text-sm leading-5 text-[#444655]">{horario[expediente]}</span>}</div>}
  </header>
}
