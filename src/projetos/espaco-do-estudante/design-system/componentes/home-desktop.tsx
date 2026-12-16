import { useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconRadio from '~icons/material-symbols/radio-button-unchecked'
import IconRadioMarcado from '~icons/material-symbols/radio-button-checked'
import IconProximo from '~icons/material-symbols/chevron-right-rounded'
import IconAnterior from '~icons/material-symbols/chevron-left-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconVazio from '~icons/material-symbols/inbox-outline-rounded'
import { AvatarEdu } from './avatar'
import { PontosSlide } from './carrossel'
import { CartaoDisciplinaNota } from './home'
import ofertasQuadrados from '../ilustracoes/img/descubra/ofertas-quadrados.svg'
import ofertasCupons from '../ilustracoes/img/descubra/ofertas-cupons.svg'
import imagemAviso from '../ilustracoes/img/home/aviso-notificacao.png'
import grafismoBasica from '../ilustracoes/img/home/grafismo-basica.svg'
import grafismoBasicaRecorte from '../ilustracoes/img/home/grafismo-basica-recorte.svg'
// Home Desktop do Estudante (Figma Espaço do Estudante - EducaUI, seção Home, quadro "Home Padrão - Main" 96934:130053, 1440 px; sem a
// moldura do Chrome, que o shell já mostra). Comportamentos, textos e estados seguem o app real (referencias/app-redesign-develop,
// home_screen e appbar). Cores só por tokens (--edu-p-*, --edu-m3-*, --edu-realce, --edu-pal-*), para acompanhar o perfil.
//   CabecalhoHomeEE         = Headers_Home_Desktop / AppBarHomeWebWidget: boas-vindas, avatar (Perfil), seletor "Matrícula: …",
//                             "Acessar" (só com matrícula) e "Últimos avisos" (vazio: "Você não possui avisos no momento").
//                             Matrícula de educação básica mostra os 2 grafismos do app.
//   WidgetCalendarioEventos = TimeTableHomeWidget: o card inteiro abre o Quadro de horários; mini calendário a partir de 1440 px
//                             (abaixo: dia da semana, dia e "N eventos"); até 3 eventos (UC, HH:MM e curso) e "N eventos";
//                             estados vazio, erro e carregando.
//   CartaoNotasDesktop      = GradesComponent: cartões de 192 px com a UC em até 2 linhas; vazio e erro.
//   BannerOfertasCursos     = OfertasCursos (Figma; não existe no app).
//   AreaBanners             = Banners do rodapé (ainda sem imagem) e pontos.
//   TituloSecaoDesktop, CartaoNoticiaData (NewsWidget), ItemBlogDesktop (BlogItem) = colunas "Notícias" e "Blog SESI SENAI".
//   PainelNotificacoesDesktop = painel lateral de 432 px (endDrawer do app) com o conteúdo de Notificações.
//   DialogoDetalheAviso     = NoticeDetailsDialog (570 px): "Aviso", título, data e texto.
//   DialogoNoticiasDesktop  = NotificationBottomSheetWeb (570×534): "Notícias", imagem, título, data, texto e setas "1/N".
export type AtalhoAcesso = { id: string; rotulo: string; icone: ReactNode; href?: string; onClick?: () => void }
export type AvisoHome = { id: string; titulo: string; tempo: string; data?: string; texto?: string; tipo?: 'rematricula' }
export type MatriculaHome = { id: string; curso: string; basica?: boolean }
export function CabecalhoHomeEE({ nome, foto, onPerfil, matriculas, matricula, onMatricula, carregandoMatriculas, atalhos, avisos, onVerTudo, onAviso, className }: {
  nome?: string; foto?: string; onPerfil?: () => void
  matriculas: MatriculaHome[]; matricula?: string; onMatricula: (id: string) => void; carregandoMatriculas?: boolean
  atalhos: AtalhoAcesso[]; avisos: AvisoHome[]; onVerTudo?: () => void; onAviso?: (a: AvisoHome) => void; className?: string
}) {
  const selecionada = matriculas.find((m) => m.id === matricula)
  return <header className={cn('relative overflow-hidden rounded-b-2xl bg-[var(--edu-p-600)] text-white', className)}>
    {selecionada?.basica && <>
      <img src={grafismoBasica} alt="" aria-hidden className="pointer-events-none absolute -top-[124px] left-0 w-[195px]" />
      <span aria-hidden className="pointer-events-none absolute right-0 bottom-9 h-[160px] w-[103px]"><img src={grafismoBasicaRecorte} alt="" className="absolute top-0 left-0 h-[103px] w-[160px] max-w-none origin-top-left translate-x-[103px] rotate-90" /></span>
    </>}
    <div className="relative mx-auto flex w-full max-w-[1296px] flex-col gap-8 px-6 py-8 lg:flex-row lg:gap-12">
      <div className="flex w-full min-w-0 flex-col lg:flex-1">
        <h1 className="text-4xl leading-[44px] !font-bold !text-white">Bem-vindo(a) ao<br />Espaço do Estudante</h1>
        <div className="mt-6 flex items-center gap-3">
          <button type="button" onClick={onPerfil} aria-label="Abrir perfil" className="shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"><AvatarEdu tamanho="md" tipo={foto ? 'imagem' : 'usuario'} src={foto} borda /></button>
          <div className="flex min-w-0 flex-col gap-1">
            <p className="truncate text-2xl leading-8 font-bold">{nome || 'Usuário'}</p>
            <SeletorMatricula matriculas={matriculas} matricula={matricula} onMatricula={onMatricula} carregando={carregandoMatriculas} />
          </div>
        </div>
        {selecionada && atalhos.length > 0 && <section aria-label="Acessar" className="mt-6 flex flex-col gap-4">
          <h2 className="text-body-md !font-normal !text-white">Acessar</h2>
          <ul className="flex flex-wrap gap-8">
            {atalhos.map((a) => {
              const corpo = <><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/15 [&_svg]:size-6">{a.icone}</span><span className="max-w-[130px]">{a.rotulo}</span></>
              const classe = 'flex items-center gap-3 text-left text-xs leading-4 tracking-[0.4px] text-white hover:opacity-90'
              return <li key={a.id}>{a.href ? <a href={a.href} target="_blank" rel="noreferrer" className={classe}>{corpo}</a> : <button type="button" onClick={a.onClick} className={classe}>{corpo}</button>}</li>
            })}
          </ul>
        </section>}
      </div>
      <section aria-label="Últimos avisos" className="flex w-full flex-col gap-3 lg:w-[475px] lg:shrink-0">
        <div className="flex items-center justify-between"><h2 className="text-body-lg !font-bold !text-white">Últimos avisos</h2>{avisos.length > 0 && <button type="button" onClick={onVerTudo} className="text-sm leading-5 font-medium text-white hover:underline">Ver tudo</button>}</div>
        {avisos.length === 0 ? <div className="flex items-center gap-3 rounded-2xl p-4" style={{ background: 'color-mix(in srgb, var(--edu-p-100) 12%, transparent)' }}>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-(--edu-m3-outline-variant) text-(--edu-m3-outline-variant)"><IconVazio className="size-6" aria-hidden /></span>
          <span className="text-body-md">Você não possui avisos no momento</span>
        </div> : <ul className="flex flex-col gap-2">
          {avisos.slice(0, 3).map((a) => <li key={a.id}><button type="button" onClick={() => onAviso?.(a)} className="flex w-full items-center gap-3 rounded-2xl p-4 text-left transition-[filter] hover:brightness-110" style={{ background: 'color-mix(in srgb, var(--edu-p-100) 12%, transparent)' }}>
            <span className="size-10 shrink-0 overflow-hidden rounded-full border border-(--edu-m3-outline-variant)"><img src={imagemAviso} alt="" className="size-full object-cover" /></span>
            <span className="min-w-0 flex-1 text-body-md">{a.titulo}</span>
            <span className="shrink-0 text-body-sm">{a.tempo}</span>
          </button></li>)}
        </ul>}
      </section>
    </div>
  </header>
}
/** EnrollmentDropdownWidget: pílula preta a 20% com "Matrícula: <número>"; a lista (280 px) mostra curso, número e rádio. */
function SeletorMatricula({ matriculas, matricula, onMatricula, carregando }: { matriculas: MatriculaHome[]; matricula?: string; onMatricula: (id: string) => void; carregando?: boolean }) {
  const pilula = 'inline-flex h-7 w-fit items-center gap-1 rounded-full bg-black/20 px-3 text-body-md text-white'
  if (carregando) return <span className={cn(pilula, 'animate-pulse font-bold')}>Carregando matrículas...</span>
  if (!matriculas.length) return <span className={pilula}>Nenhuma matrícula encontrada</span>
  return <DropdownMenu>
    <DropdownMenuTrigger render={<button type="button" className={pilula} />}>Matrícula: {matricula}<IconSeta className="size-5" aria-hidden /></DropdownMenuTrigger>
    <DropdownMenuContent align="start" className="w-[280px] rounded-xl bg-white p-0 py-2 shadow-(--edu-elevacao-2) ring-0">
      {matriculas.map((m) => {
        const sel = m.id === matricula
        return <DropdownMenuItem key={m.id} onClick={() => onMatricula(m.id)} className="items-center gap-2 rounded-none px-4 py-2">
          <span className="line-clamp-2 min-w-0 flex-1 text-body-sm text-[#15161F]">{m.curso}</span>
          <span className="shrink-0 text-body-sm text-[#15161F]">{m.id}</span>
          {sel ? <IconRadioMarcado className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-label="Selecionada" /> : <IconRadio className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden />}
        </DropdownMenuItem>
      })}
    </DropdownMenuContent>
  </DropdownMenu>
}
/** SenaiErrorWidget do app: mensagem e "Tente novamente". */
export function ErroCarregar({ onTentar, className }: { onTentar?: () => void; className?: string }) {
  return <div role="alert" className={cn('flex flex-1 flex-col items-center justify-center gap-1 text-center', className)}>
    <p className="text-title-sm text-[#15161F]">Ooops Algo deu errado...</p>
    <p className="text-body-sm text-[#8B8B97]">Parece que alguma coisa saiu do controle.</p>
    <button type="button" onClick={(e) => { e.stopPropagation(); onTentar?.() }} className="mt-1 text-sm leading-5 font-medium text-[var(--edu-p-600)] hover:underline">Tente novamente</button>
  </div>
}
export type EventoDia = { titulo: string; horario: string; curso: string; cor: string }
export type EstadoCarga = 'ok' | 'vazio' | 'erro' | 'carregando'
const diasSemana = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const diasCurtos = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const nomesMes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
export function WidgetCalendarioEventos({ dia, eventos, estado = 'ok', onAbrir, onTentar, className }: { dia: Date; eventos: EventoDia[]; estado?: EstadoCarga; onAbrir?: () => void; onTentar?: () => void; className?: string }) {
  const ano = dia.getFullYear(), m = dia.getMonth()
  const vazios = new Date(ano, m, 1).getDay()
  const total = new Date(ano, m + 1, 0).getDate()
  const celulas = Array.from({ length: Math.ceil((vazios + total) / 7) * 7 }, (_, i) => { const n = i - vazios + 1; return n >= 1 && n <= total ? n : 0 })
  const lista = estado === 'ok' ? eventos : []
  const carregando = estado === 'carregando'
  const contador = <p className="text-body-sm text-[#8B8B97]">{lista.length} eventos</p>
  return <div role="button" tabIndex={0} aria-label="Abrir quadro de horários" onClick={onAbrir} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onAbrir?.() } }}
    className={cn('flex min-h-[170px] cursor-pointer flex-col rounded-xl bg-white p-3 outline-none transition-shadow hover:shadow-(--edu-elevacao-1) focus-visible:ring-2 focus-visible:ring-[var(--edu-p-300)]', className)}>
    <div className="flex flex-1 items-start gap-6">
      {estado === 'erro' ? <ErroCarregar className="self-stretch" onTentar={onTentar} /> : <>
        {/* Mini calendário só em telas XL (≥ 1440 px), como no app; abaixo disso, dia da semana, dia e contador */}
        <div className="hidden shrink-0 px-1 min-[1440px]:block">
          <p className="text-sm leading-6 font-bold text-[#15161F]">{nomesMes[m]}</p>
          <div className="mt-1 grid w-[172px] grid-cols-7 text-center text-xsmall">
            {diasSemana.map((d, i) => <span key={i} className="grid h-[22px] place-items-center text-[#8B8B97]">{d}</span>)}
            {celulas.map((n, i) => {
              const fimDeSemana = i % 7 === 0 || i % 7 === 6
              return <span key={i} className="grid h-6 place-items-center">{n > 0 && <span className={cn('grid place-items-center', n === dia.getDate() ? 'size-[22px] rounded-full bg-[var(--edu-p-600)] font-medium text-white' : fimDeSemana ? 'text-[#8B8B97]' : 'text-[#15161F]')}>{n}</span>}</span>
            })}
          </div>
        </div>
        <div className={cn('flex shrink-0 flex-col self-stretch pr-4 min-[1440px]:hidden', carregando && 'animate-pulse')}>
          <p className="text-body-md !font-bold text-[#15161F]">{diasCurtos[dia.getDay()]}</p>
          <p className="flex-1 text-display-sm text-[#15161F]">{dia.getDate()}</p>
          {contador}
        </div>
        {estado === 'vazio' ? <p className="flex flex-1 items-center justify-center self-stretch text-center text-body-md !font-medium text-[#15161F]">Nenhum evento encontrado para este dia.</p>
          : <div className="flex min-w-0 flex-1 flex-col">
            {carregando ? [0, 1, 2].map((i) => <Skeleton key={i} className="mb-2 h-8 w-full rounded-lg" />)
              : lista.slice(0, 3).map((e) => <article key={e.titulo} className="mb-1.5 flex overflow-hidden rounded-lg border border-[#E1E7F8]">
                <span aria-hidden className="h-8 w-[5px] shrink-0" style={{ background: `color-mix(in srgb, ${e.cor} 50%, transparent)` }} />
                <div className="min-w-0 flex-1 py-0.5 pr-3 pl-[7px] text-xsmall">
                  <p className="truncate font-bold text-[#15161F]">{e.titulo}</p>
                  <p className="mt-0.5 flex gap-2 text-[#8B8B97]"><span className="shrink-0">{e.horario}</span><span className="min-w-0 flex-1 truncate text-right">{e.curso}</span></p>
                </div>
              </article>)}
          </div>}
      </>}
    </div>
    {estado === 'ok' && lista.length > 0 && <div className="flex justify-end">{contador}</div>}
  </div>
}
export function CartaoNotasDesktop({ titulo = 'Notas', disciplinas, estado = 'ok', conceito, onTentar, className }: {
  titulo?: string; disciplinas: { disciplina: string; cor: string; media: string; faltas: string }[]; estado?: EstadoCarga; conceito?: boolean; onTentar?: () => void; className?: string
}) {
  const trilho = useRef<HTMLDivElement>(null)
  return <section className={cn('rounded-xl bg-white p-4', className)}>
    <h2 className="mb-2 text-sm leading-5 font-bold !text-[#15161F]">{titulo}</h2>
    {estado === 'erro' ? <ErroCarregar className="py-4" onTentar={onTentar} />
      : estado === 'vazio' ? <p className="py-2 text-body-md text-[#15161F]">{conceito ? 'Nenhum conceito' : 'Nenhuma nota'} disponível para a matrícula selecionada.</p>
        : <div className="flex items-center gap-2">
          <div ref={trilho} className={cn('flex min-w-0 flex-1 gap-1.5 overflow-x-auto [scrollbar-width:none]', estado === 'carregando' && 'pointer-events-none')}>
            {estado === 'carregando' ? [0, 1, 2].map((i) => <Skeleton key={i} className="h-[124px] w-48 shrink-0 rounded-xl" />) : disciplinas.map((d) => <CartaoDisciplinaNota key={d.disciplina} {...d} duasLinhas />)}
          </div>
          <button type="button" aria-label="Ver mais notas" onClick={() => trilho.current?.scrollBy({ left: 200, behavior: 'smooth' })} className="grid size-6 shrink-0 place-items-center rounded-full text-[#444655] hover:bg-[var(--edu-p-100)]"><IconProximo className="size-6" /></button>
        </div>}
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
export function TituloSecaoDesktop({ titulo, onVerMais, hrefVerMais, children }: { titulo: string; onVerMais?: () => void; hrefVerMais?: string; children: ReactNode }) {
  const classe = 'text-sm leading-5 font-medium text-[var(--edu-p-600)] hover:underline'
  return <section className="flex flex-col gap-4">
    <div className="flex items-center justify-between"><h2 className="text-title-md !font-bold !text-[#15161F]">{titulo}</h2>
      {hrefVerMais ? <a href={hrefVerMais} target="_blank" rel="noreferrer" className={classe}>Ver mais</a> : <button type="button" onClick={onVerMais} className={classe}>Ver mais</button>}</div>
    {children}
  </section>
}
/** NewsWidget: bloco de data 49×58 (Secondary Fixed, mês e dia em Secondary), título Title Small e tempo Body Small. */
export function CartaoNoticiaData({ mes, dia, titulo, tempo, onClick }: { mes: string; dia: string; titulo: string; tempo: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-1 text-left hover:bg-[#F8FAFC]">
    <span className="flex h-[58px] w-[49px] shrink-0 flex-col items-center justify-center rounded-lg bg-(--edu-m3-secondary-fixed) text-(--edu-m3-secondary)"><span className="text-body-md">{mes}</span><span className="text-title-lg">{dia}</span></span>
    <span className="flex min-w-0 flex-1 flex-col gap-2 py-1"><span className="text-title-sm text-[#15161F]">{titulo}</span><span className="text-body-sm text-[#15161F]">{tempo}</span></span>
  </button>
}
/** BlogItem: imagem 89×67, categoria 12 Bold na cor do realce, tempo, descrição 14 em até 3 linhas; abre o post no navegador. */
export function ItemBlogDesktop({ categoria, tempo, titulo, imagem, href }: { categoria: string; tempo: string; titulo: string; imagem: string; href: string }) {
  return <a href={href} target="_blank" rel="noreferrer" className="flex w-full items-start gap-4 text-left hover:opacity-80">
    {imagem ? <img src={imagem} alt="" className="h-[67px] w-[89px] shrink-0 rounded-lg object-cover" /> : <span className="h-[67px] w-[89px] shrink-0 rounded-lg bg-white" />}
    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="flex justify-between gap-2 text-xs leading-4"><span className="truncate font-bold text-[var(--edu-realce)]">{categoria}</span><span className="shrink-0 text-[#8B8B97]">{tempo}</span></span>
      <span className="line-clamp-3 text-body-md text-[#15161F]">{titulo}</span>
    </span>
  </a>
}
// ── Painel e diálogos (Base UI Dialog, num portal acima da TelaCheiaDesktop) ──
const scrim = 'fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0'
/** Painel lateral de 432 px que entra pela direita (endDrawer do app), fecha ao clicar fora, com Esc ou no X. */
export function PainelNotificacoesDesktop({ aberto, onFechar, children }: { aberto: boolean; onFechar: () => void; children: ReactNode }) {
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={scrim} />
      <DialogPrimitive.Popup aria-label="Notificações" className="fixed inset-y-0 right-0 z-50 flex w-[432px] max-w-full flex-col overflow-y-auto bg-white pb-6 outline-none duration-300 data-open:animate-in data-open:slide-in-from-right data-closed:animate-out data-closed:slide-out-to-right">
        {/* SenaiHeaderModalSheet (desktop, homolog): título 16 Medium com linha embaixo e fechar redondo, sem a engrenagem do mobile */}
        <div className="flex items-center justify-between border-b border-[#E1E7F8] px-6 py-3">
          <DialogPrimitive.Title className="text-title-md !font-medium !text-[#15161F]">Notificações</DialogPrimitive.Title>
          <DialogPrimitive.Close aria-label="Fechar" className="grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#8B8B97] hover:brightness-95"><IconFechar className="size-[18px]" /></DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
/** Moldura de 570 px dos diálogos de aviso e notícias (NoticeDetailsDialog / NewsDetailsDialog): cabeçalho branco com título 16 Bold e
 *  fechar redondo; corpo em Background com uma linha em cima. */
function DialogoDesktop({ aberto, onFechar, titulo, altura, children, rodape }: { aberto: boolean; onFechar: () => void; titulo: string; altura?: string; children: ReactNode; rodape?: ReactNode }) {
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={scrim} />
      <DialogPrimitive.Popup className={cn('fixed top-1/2 left-1/2 z-50 flex w-[570px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0', altura)}>
        <div className="flex items-center justify-between px-4 py-3">
          <DialogPrimitive.Title className="text-title-md !font-bold !text-[#15161F]">{titulo}</DialogPrimitive.Title>
          <DialogPrimitive.Close aria-label="Fechar" className="grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#8B8B97] hover:brightness-95"><IconFechar className="size-[18px]" /></DialogPrimitive.Close>
        </div>
        <div className="flex min-h-0 flex-1 flex-col border-t border-[#E1E7F8] bg-(--edu-m3-background)">
          <div className="min-h-0 flex-1 overflow-y-auto p-4 pb-8">{children}</div>
          {rodape}
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
/** Texto com links clicáveis (NoticeDetailsDialog._buildTextWithLinks): endereços viram link azul sublinhado, abrindo em nova aba. */
const reUrl = /((?:https?:\/\/)?[\w-]+(?:\.[\w-]+)+\.?(?:\/[\w\-._~:/?#[\]@!$&()*+,;=%]*)?)/gi
export function TextoComLinks({ texto, className }: { texto: string; className?: string }) {
  const partes = texto.split(reUrl)
  return <p className={className}>{partes.map((p, i) => i % 2 === 1
    ? <a key={i} href={p.startsWith('http') ? p : `https://${p}`} target="_blank" rel="noreferrer" className="text-[#2196F3] underline">{p}</a>
    : p)}</p>
}
export function DialogoDetalheAviso({ aviso, onFechar }: { aviso: { titulo: string; quando: string; texto?: string } | null; onFechar: () => void }) {
  return <DialogoDesktop aberto={!!aviso} onFechar={onFechar} titulo="Avisos">
    {aviso && <div>
      <p className="text-title-lg">{aviso.titulo}</p>
      <p className="mt-1 text-body-md text-[#8B8B97]">{aviso.quando}</p>
      {aviso.texto && <TextoComLinks texto={aviso.texto} className="mt-6 text-body-md" />}
    </div>}
  </DialogoDesktop>
}
export type NoticiaDesktop = { id: string; titulo: string; data: string; texto?: string; imagem?: string }
/** Pop-up de Notícias: uma página por notícia, com setas e "atual/total" no canto de baixo. */
export function DialogoNoticiasDesktop({ noticias, inicial = 0, aberto, onFechar }: { noticias: NoticiaDesktop[]; inicial?: number; aberto: boolean; onFechar: () => void }) {
  const [atual, setAtual] = useState(inicial)
  const n = noticias[atual]
  const total = noticias.length
  return <DialogoDesktop aberto={aberto && !!n} onFechar={onFechar} titulo="Notícias" altura="h-[534px] max-h-[calc(100dvh-32px)]"
    rodape={total > 1 && <div className="flex items-center justify-end gap-1 px-4 py-2 text-body-md text-[#444655]">
      <button type="button" aria-label="Notícia anterior" disabled={atual === 0} onClick={() => setAtual(atual - 1)} className="grid size-8 place-items-center rounded-full hover:bg-black/5 disabled:opacity-40"><IconAnterior className="size-6" /></button>
      <span aria-live="polite">{atual + 1}/{total}</span>
      <button type="button" aria-label="Próxima notícia" disabled={atual === total - 1} onClick={() => setAtual(atual + 1)} className="grid size-8 place-items-center rounded-full hover:bg-black/5 disabled:opacity-40"><IconProximo className="size-6" /></button>
    </div>}>
    {n && <div>
      {n.imagem && <div className="mb-6 overflow-hidden rounded-xl border border-[#E1E7F8] bg-[#F2F4F6]"><img src={n.imagem} alt="" className="max-h-[220px] w-full object-cover" /></div>}
      <p className="text-title-lg">{n.titulo}</p>
      <p className="mt-1 text-body-md text-[#8B8B97]">{n.data}</p>
      {n.texto && <TextoComLinks texto={n.texto} className="mt-6 text-body-md" />}
    </div>}
  </DialogoDesktop>
}
