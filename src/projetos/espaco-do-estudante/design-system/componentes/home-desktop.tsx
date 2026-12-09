import { useRef, type ReactNode } from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import IconAviso from '~icons/material-symbols/campaign-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconRadio from '~icons/material-symbols/radio-button-unchecked'
import IconRadioMarcado from '~icons/material-symbols/radio-button-checked'
import IconProximo from '~icons/material-symbols/chevron-right-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import IconAvancar from '~icons/material-symbols/arrow-forward-rounded'
import IconAtualizar from '~icons/material-symbols/refresh-rounded'
import IconCasa from '~icons/material-symbols/home-outline-rounded'
import IconCadeado from '~icons/material-symbols/lock-rounded'
import IconEstrela from '~icons/material-symbols/star-outline-rounded'
import IconMais from '~icons/material-symbols/more-vert'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconAbrir from '~icons/material-symbols/keyboard-arrow-down-rounded'
import IconMinimizar from '~icons/material-symbols/minimize-rounded'
import IconQuadrado from '~icons/material-symbols/crop-square-outline-rounded'
import { AvatarEdu } from './avatar'
import { PontosSlide } from './carrossel'
import { CartaoDisciplinaNota } from './home'
import ofertasQuadrados from '../ilustracoes/img/descubra/ofertas-quadrados.svg'
import ofertasCupons from '../ilustracoes/img/descubra/ofertas-cupons.svg'
// Home Desktop do Estudante (Figma Espaço do Estudante - EducaUI, seção Home, quadro "Home Padrão - Main" 96934:130053, 1440 px).
// Cores só por tokens (--edu-p-*, --edu-realce, --edu-ava, --edu-pal-*), para acompanhar o perfil no desktop e no mobile.
//   NavegadorSimulado       = moldura do Chrome do quadro (abas 42 px + barra de endereço 38 px), só para dar contexto de desktop.
//   CabecalhoHomeEE         = Headers_Home_Desktop: boas-vindas, perfil com "Minhas Matrículas", "Acessar" e "Últimos avisos".
//   WidgetCalendarioEventos = CardDesktop_Calendar_Widget_Date_Event: mini calendário do mês + eventos do dia (604 px).
//   CartaoNotasDesktop      = Card_Widget_Grades_Chart (desktop): título "Notas" e cartões de disciplina com seta de rolagem.
//   BannerOfertasCursos     = OfertasCursos: degradê azul com cupons, 90 px de altura.
//   AreaBanners             = Banners: área do carrossel (ainda sem imagem) e pontos.
//   TituloSecaoDesktop, CartaoNoticiaData, ItemBlogDesktop = colunas "Notícias" e "Blog SESI SENAI".
export function NavegadorSimulado({ url = 'espacodoestudante.com', titulo = 'Google' }: { url?: string; titulo?: string }) {
  return <div aria-hidden className="pointer-events-none select-none">
    <div className="relative h-[42px] bg-[#DEE1E6]">
      <div className="absolute top-2 left-1 flex h-[34px] w-[160px] items-center gap-2 rounded-t-lg bg-white px-3 text-xs text-[#3C4043]">
        <span className="text-sm font-bold text-[#4285F4]">G</span><span className="flex-1">{titulo}</span><IconFechar className="size-4" />
      </div>
      <IconAdicionar className="absolute top-[11px] left-[176px] size-5 text-[#3C4043]" />
      <div className="absolute top-[11px] right-4 flex items-center gap-5 text-[#5F6368] [&_svg]:size-5"><IconAbrir /><IconMinimizar /><IconQuadrado /><IconFechar /></div>
    </div>
    <div className="flex h-[38px] items-center gap-3 border-b border-[#DADCE0] bg-white px-3 text-[#5F6368] [&_svg]:size-5">
      <IconVoltar /><IconAvancar className="opacity-40" /><IconAtualizar /><IconCasa />
      <span className="ml-3 flex h-7 flex-1 items-center gap-2 rounded-2xl bg-[#F1F3F4] px-[10px] text-sm text-[#202124]"><IconCadeado className="!size-4" /><span className="flex-1">{url}</span><IconEstrela /></span>
      <IconMais />
    </div>
  </div>
}
export type AtalhoAcesso = { id: string; rotulo: string; icone: ReactNode; onClick?: () => void }
export type AvisoHome = { id: string; titulo: string; tempo: string }
export type MatriculaHome = { id: string; curso: string }
export function CabecalhoHomeEE({ nome, foto, matriculas, matricula, onMatricula, atalhos, avisos, onVerTudo, className }: {
  nome: string; foto?: string; matriculas: MatriculaHome[]; matricula: string; onMatricula: (id: string) => void
  atalhos: AtalhoAcesso[]; avisos: AvisoHome[]; onVerTudo?: () => void; className?: string
}) {
  return <header className={cn('rounded-b-2xl bg-[var(--edu-p-600)] text-white', className)}>
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-6 py-8 lg:flex-row lg:justify-center lg:gap-12">
      <div className="flex w-full flex-col gap-6 lg:w-[604px]">
        <h1 className="text-4xl leading-[44px] !font-bold !text-white">Bem-vindo(a) ao<br />Espaço do Estudante</h1>
        <div className="flex items-center gap-4">
          <AvatarEdu tamanho="bg" tipo={foto ? 'imagem' : 'usuario'} src={foto} borda />
          <div className="flex flex-col">
            <p className="text-2xl leading-8 font-bold">{nome}</p>
            <DropdownMenu>
              <DropdownMenuTrigger render={<button type="button" className="inline-flex w-fit items-center text-xs leading-4 text-white" />}>Minhas Matrículas<IconSeta className="size-4" aria-hidden /></DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[276px] rounded-xl bg-white p-0 py-2 shadow-[0_1px_3px_1px_rgba(0,0,0,0.15),0_1px_2px_rgba(0,0,0,0.3)] ring-0">
                {matriculas.map((m) => {
                  const sel = m.id === matricula
                  return <DropdownMenuItem key={m.id} onClick={() => onMatricula(m.id)} className="items-center gap-4 rounded-none px-4 py-2">
                    <span className="min-w-0 flex-1"><span className="block text-xs leading-4 font-medium text-[#444655]">{m.id}</span><span className="block text-sm leading-5 text-[#15161F]">{m.curso}</span></span>
                    {sel ? <IconRadioMarcado className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-label="Selecionada" /> : <IconRadio className="size-6 shrink-0 text-[#444655]" aria-hidden />}
                  </DropdownMenuItem>
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <section aria-label="Acessar" className="flex flex-col gap-3">
          <h2 className="text-sm leading-5 font-bold !text-white">Acessar</h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {atalhos.map((a) => <li key={a.id}><button type="button" onClick={a.onClick} className="flex items-center gap-3 text-left text-xs leading-4 tracking-[0.4px] text-white">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/15 [&_svg]:size-6">{a.icone}</span>
              <span className="max-w-[130px]">{a.rotulo}</span>
            </button></li>)}
          </ul>
        </section>
      </div>
      <section aria-label="Últimos avisos" className="flex w-full flex-col gap-3 lg:w-[371px]">
        <div className="flex items-center justify-between"><h2 className="text-base leading-6 font-bold !text-white">Últimos avisos</h2><button type="button" onClick={onVerTudo} className="text-sm leading-5 font-bold text-white">Ver tudo</button></div>
        <ul className="flex flex-col gap-2">
          {avisos.map((a) => <li key={a.id} className="flex items-start gap-3 rounded-xl bg-white/15 p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--edu-pal-pink-400)] text-white"><IconAviso className="size-6" aria-hidden /></span>
            <span className="min-w-0 flex-1 text-sm leading-5 font-bold tracking-[0.1px]">{a.titulo}</span>
            <span className="shrink-0 text-xs leading-4">{a.tempo}</span>
          </li>)}
        </ul>
      </section>
    </div>
  </header>
}
export type EventoDia = { titulo: string; horario: string; sala: string; cor: string }
const diasSemana = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const nomesMes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
/** Mini calendário (10/12, células de 24,5 px, dia selecionado em círculo na cor do perfil) com os eventos do dia ao lado. */
export function WidgetCalendarioEventos({ mes, selecionado, eventos, extras = 0, className }: { mes: Date; selecionado: number; eventos: EventoDia[]; extras?: number; className?: string }) {
  const ano = mes.getFullYear(), m = mes.getMonth()
  const vazios = new Date(ano, m, 1).getDay()
  const total = new Date(ano, m + 1, 0).getDate()
  const celulas = Array.from({ length: Math.ceil((vazios + total) / 7) * 7 }, (_, i) => { const n = i - vazios + 1; return n >= 1 && n <= total ? n : 0 })
  return <section aria-label="Calendário e eventos" className={cn('flex items-center gap-6 rounded-xl bg-white px-4 py-3', className)}>
    <div className="shrink-0">
      <p className="text-sm leading-6 font-bold text-[#15161F]">{nomesMes[m]}</p>
      <div className="mt-1 grid w-[172px] grid-cols-7 text-center text-[10px] leading-3 tracking-[0.4px]">
        {diasSemana.map((d, i) => <span key={i} className="grid h-[22px] place-items-center text-[#8B8B97]">{d}</span>)}
        {celulas.map((n, i) => {
          const fimDeSemana = i % 7 === 0 || i % 7 === 6
          return <span key={i} className="grid h-6 place-items-center">{n > 0 && <span className={cn('grid place-items-center', n === selecionado ? 'size-[22px] rounded-full bg-[var(--edu-p-600)] font-medium text-white' : fimDeSemana ? 'text-[#8B8B97]' : 'text-[#15161F]')}>{n}</span>}</span>
        })}
      </div>
    </div>
    <div className="flex min-w-0 flex-1 flex-col gap-1.5 self-stretch">
      {eventos.map((e) => <article key={e.titulo} className="flex min-h-10 flex-1 py-0.5">
        <span aria-hidden className="w-[5px] shrink-0 rounded-l" style={{ background: e.cor }} />
        <div className="min-w-0 flex-1 rounded-r-lg border border-l-0 border-[#E1E7F8] bg-[#F8FAFC] py-1 pr-2 pl-1.5 text-[10px] leading-3 tracking-[0.4px]">
          <p className="truncate font-bold text-[#15161F]">{e.titulo}</p>
          <p className="truncate text-[#8B8B97]">{e.horario} {e.sala}</p>
        </div>
      </article>)}
      {extras > 0 && <p className="text-right text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">+{extras} eventos</p>}
    </div>
  </section>
}
export function CartaoNotasDesktop({ titulo = 'Notas', disciplinas, className }: { titulo?: string; disciplinas: { disciplina: string; cor: string; media: string; faltas: string }[]; className?: string }) {
  const trilho = useRef<HTMLDivElement>(null)
  return <section className={cn('rounded-xl bg-white p-4', className)}>
    <h2 className="mb-2 text-sm leading-5 font-bold !text-[#15161F]">{titulo}</h2>
    <div className="flex items-center gap-2">
      <div ref={trilho} className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto [scrollbar-width:none]">{disciplinas.map((d) => <CartaoDisciplinaNota key={d.disciplina} {...d} />)}</div>
      <button type="button" aria-label="Ver mais notas" onClick={() => trilho.current?.scrollBy({ left: 200, behavior: 'smooth' })} className="grid size-6 shrink-0 place-items-center rounded-full text-[#444655] hover:bg-[var(--edu-p-100)]"><IconProximo className="size-6" /></button>
    </div>
  </section>
}
/** OfertasCursos: 90 px, raio 12, degradê Blue Baby (cupons passam da borda de cima). */
export function BannerOfertasCursos({ onClick, className }: { onClick?: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={cn('relative block h-[90px] w-full rounded-xl text-left', className)} style={{ background: 'linear-gradient(to left, var(--edu-pal-blue-baby-300), var(--edu-pal-blue-baby-700))' }}>
    <img src={ofertasQuadrados} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-0 right-0 h-[89px] w-[150px] max-w-none mix-blend-overlay" />
    <span className="absolute top-1/2 left-6 w-[340px] -translate-y-1/2 text-base leading-6 font-bold tracking-[0.2px] text-white">Descubra as possibilidades do seu futuro, e ganhe até 30% de desconto</span>
    <img src={ofertasCupons} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[-18px] right-[24px] h-[108px] w-[131px] max-w-none" />
  </button>
}
/** Banners: área do carrossel (sem imagem por enquanto) com os pontos de página. */
export function AreaBanners({ total = 4, atual = 0, className }: { total?: number; atual?: number; className?: string }) {
  return <div className={cn('flex flex-col items-center gap-2', className)}>
    <div aria-label="Destaques" role="region" className="h-[244px] w-full rounded-xl border border-[#E1E7F8] bg-white" />
    <PontosSlide total={total} atual={atual} primaria />
  </div>
}
export function TituloSecaoDesktop({ titulo, onVerMais, children }: { titulo: string; onVerMais?: () => void; children: ReactNode }) {
  return <section className="flex flex-col gap-3">
    <div className="flex items-center justify-between"><h2 className="text-base leading-6 font-bold !text-[#15161F]">{titulo}</h2><button type="button" onClick={onVerMais} className="text-sm leading-5 font-medium text-[var(--edu-p-600)]">Ver mais</button></div>
    {children}
  </section>
}
/** Notícia: bloco de data (mês e dia em rosa) e título com o tempo de publicação. */
export function CartaoNoticiaData({ mes, dia, titulo, tempo, onClick }: { mes: string; dia: string; titulo: string; tempo: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-1 text-left hover:bg-[#F8FAFC]">
    <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-[var(--edu-pal-pink-100)] text-[var(--edu-pal-pink-400)]"><span className="text-sm leading-5 font-medium">{mes}</span><span className="text-xl leading-6">{dia}</span></span>
    <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{titulo}</span><span className="text-xs leading-4 text-[#8B8B97]">{tempo}</span></span>
  </button>
}
export function ItemBlogDesktop({ categoria, tempo, titulo, imagem, onClick }: { categoria: string; tempo: string; titulo: string; imagem: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-start gap-4 text-left hover:opacity-80">
    <img src={imagem} alt="" className="h-[67px] w-[90px] shrink-0 rounded object-cover" />
    <span className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="flex justify-between gap-2 text-sm leading-5"><span className="font-bold text-[var(--edu-realce)]">{categoria}</span><span className="text-[#8B8B97]">{tempo}</span></span>
      <span className="line-clamp-2 text-sm leading-5 tracking-[0.1px] text-[#15161F]">{titulo}</span>
    </span>
  </button>
}
