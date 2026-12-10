import { useMemo, useState } from 'react'
import { ElementProperties } from './element-properties'
import type { ElementStyles } from '@/annotations/element-styles'
import { matchPath } from 'react-router-dom'
import { Activity, ArrowDownLeft, ArrowUpRight, MousePointer2, Search, SlidersHorizontal, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { kindInfo, kinds, piorStatus, prioridadeInfo, relInfo, statusInfo, tipoLacunaInfo, type Lacuna, type Model, type Node, type NodeKind, type Status } from './model'
import { buscarElemento } from './analyze'
import { loadInspectionMetadata } from './adjustments'
import { RequirementsPanel } from './requirements-panel'
import { EmailTemplatesPanel } from './email-templates-panel'
import { TruthCorePanel } from './truth-core-panel'
import { PrintButton } from '@/journey/print-button'
import { PreviewAnnotations, PreviewAnnotateButton, AnnotatedPreviewFrame, PreviewAnnotationPanel } from '@/annotations/preview'
import { ScreenRequirementsPanel } from './screen-requirements-panel'
import type { InspectCard, TraceTargets } from '@/annotations/types'
import { screens } from '@/screens'
import { macroAlignmentItems } from './macro-alignment'
import { loadMacroReviews, type MacroReview } from './macro-alignment-reviews'
import { journeys } from '@/journeys'

export type TraceView = 'inspecionar' | 'mapa' | 'lacunas' | 'cobertura' | 'requisitos' | 'requisitos-tela' | 'regras' | 'nucleo' | 'emails' | 'aderencia-macro' | 'historia-processo'
const viewTitles: Record<TraceView, string> = { inspecionar: 'Inspecionar metadados', mapa: 'Mapa da solução', lacunas: 'Sugestões para análise', cobertura: 'Visão geral', requisitos: 'Documentação de requisitos', 'requisitos-tela': 'Requisitos', regras: 'Regras', nucleo: 'Mapa de processos', emails: 'Templates de e-mail', 'aderencia-macro': 'Aderência ao mapa macro', 'historia-processo': 'Entenda o processo' }
export type Inspected = { path: string; label: string; tag: string; text: string; selector: string; auto?: InspectCard; styles?: ElementStyles }

const StatusPill = ({ status }: { status: Status }) => <span className={cn('inline-flex items-center gap-1 text-[11px] font-medium', statusInfo[status].text)}><i className={cn('size-1.5 rounded-full', statusInfo[status].dot)} />{statusInfo[status].label}</span>
const KindPill = ({ kind }: { kind: NodeKind }) => <span className="rounded-full border px-2 py-0.5 text-[10px] text-muted-foreground">{kindInfo[kind].label}</span>

function RelationLine({ model, node, edge, onFocus }: { model: Model; node: Node; edge: Model['edges'][number]; onFocus: (id: string) => void }) {
  const other = edge.from === node.id ? model.nodes.get(edge.to) : model.nodes.get(edge.from)
  if (!other) return null
  const forward = edge.from === node.id
  return <button key={edge.id} onClick={() => onFocus(other.id)} className="group flex w-full items-center gap-2 rounded-lg border bg-card px-2.5 py-2 text-left hover:bg-muted/70">
    {forward ? <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" /> : <ArrowDownLeft className="size-3.5 shrink-0 text-muted-foreground" />}
    <span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium">{other.label}</span><span className="block truncate text-[10px] text-muted-foreground">{forward ? relInfo[edge.rel] : `← ${relInfo[edge.rel]}`}{edge.evid[0]?.ref ? ` · ${edge.evid[0].ref}` : ''}</span></span>
    <StatusPill status={edge.status} />
  </button>
}

function GraphSnapshot({ model, node, edges, onFocus }: { model: Model; node: Node; edges: Model['edges']; onFocus: (id: string) => void }) {
  const incoming = edges.filter((e) => e.to === node.id).slice(0, 5)
  const outgoing = edges.filter((e) => e.from === node.id).slice(0, 5)
  const y = (index: number, count: number) => `${((index + 1) / (count + 1)) * 100}%`
  const stroke = (status: Status) => statusInfo[status].cor
  return <div className="relative grid h-64 grid-cols-[minmax(0,1fr)_minmax(92px,0.8fr)_minmax(0,1fr)] items-center gap-2 overflow-hidden rounded-xl border bg-muted/20 p-2">
    <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {incoming.map((e, i) => <line key={e.id} x1="32" y1={y(i, incoming.length)} x2="42" y2="50" stroke={stroke(e.status)} strokeWidth="0.7" />)}
      {outgoing.map((e, i) => <line key={e.id} x1="58" y1="50" x2="68" y2={y(i, outgoing.length)} stroke={stroke(e.status)} strokeWidth="0.7" />)}
    </svg>
    <div className="relative z-10 flex h-full flex-col justify-around">{incoming.map((e) => { const other = model.nodes.get(e.from); return other ? <button key={e.id} onClick={() => onFocus(other.id)} className="rounded-lg border bg-background px-2 py-1.5 text-left shadow-sm"><span className="block truncate text-[10px] font-medium">{other.label}</span><span className={cn('block truncate text-[9px]', statusInfo[e.status].text)}>← {relInfo[e.rel]}</span></button> : null })}</div>
    <div className="relative z-10 rounded-xl border-2 border-foreground/20 bg-background p-2 text-center shadow-md"><span className="mx-auto mb-1 block size-2.5 rounded-full" style={{ background: kindInfo[node.kind].cor }} /><span className="line-clamp-3 block text-[10px] font-semibold">{node.label}</span><span className="mt-1 block text-[9px] text-muted-foreground">{kindInfo[node.kind].label}</span></div>
    <div className="relative z-10 flex h-full flex-col justify-around">{outgoing.map((e) => { const other = model.nodes.get(e.to); return other ? <button key={e.id} onClick={() => onFocus(other.id)} className="rounded-lg border bg-background px-2 py-1.5 text-left shadow-sm"><span className="block truncate text-[10px] font-medium">{other.label}</span><span className={cn('block truncate text-[9px]', statusInfo[e.status].text)}>{relInfo[e.rel]} →</span></button> : null })}</div>
  </div>
}

export function TraceExplorer({ model, requirementsSource, screenPath, framePath, onTraceHighlight, onOpenState, profile, inspected, inspectCards, onInspect, onOpenPath, onOpenElement, onOpenJourney, onClose, view, onViewChange, inspectActive }: { model: Model; requirementsSource: string; screenPath: string; framePath?: string; onTraceHighlight?: (targets: TraceTargets | null) => void; onOpenState?: (path: string) => void; profile: string; inspected: Inspected | null; inspectCards?: Record<string, InspectCard>; onInspect: (on: boolean) => void; onOpenPath: (path: string) => void; onOpenElement: (path: string, label: string) => void; onOpenJourney: (journey: string, step: number) => void; onClose: () => void; view: TraceView; onViewChange: (view: TraceView) => void; inspectActive: boolean }) {
  const [focusId, setFocusId] = useState<string | null>(() => model.nodes.keys().next().value ?? null)
  const [query, setQuery] = useState('')
  const [processToolbarTarget, setProcessToolbarTarget] = useState<HTMLDivElement | null>(null)
  const [emailToolbarTarget, setEmailToolbarTarget] = useState<HTMLDivElement | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [kindFilter, setKindFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [moduleFilter, setModuleFilter] = useState('all')
  const [screenFilter, setScreenFilter] = useState('all')
  const [journeyFilter, setJourneyFilter] = useState('all')
  const [relFilter, setRelFilter] = useState('all')
  const [onlyGaps, setOnlyGaps] = useState(false)
  const [inspectionPerspective, setInspectionPerspective] = useState<'Análise' | 'Design' | 'Desenvolvimento'>('Análise')
  const [macroReviews] = useState<Record<string, MacroReview>>(() => loadMacroReviews())
  const [macroPreview, setMacroPreview] = useState<{ title: string; path: string; profile: string; note?: string } | null>(null)
  const openMacroPreview = (item: typeof macroAlignmentItems[number], mode: 'journey' | 'route') => {
    const journey = item.journey ? journeys.find((candidate) => candidate.id === item.journey!.id) : undefined
    const step = journey && item.journey ? journey.steps[item.journey.step] : undefined
    setMacroPreview({
      title: mode === 'journey' ? `${journey?.title ?? item.jornada} · ${step?.title ?? 'Etapa da jornada'}` : item.title,
      path: mode === 'journey' ? step?.path ?? item.route ?? '/' : item.route ?? step?.path ?? '/',
      profile: step?.profile ?? journey?.profile ?? profile,
      note: step?.note,
    })
  }
  const matching = useMemo(() => inspected ? buscarElemento(model, inspected.path, inspected.label) : [], [model, inspected])
  const inspectedScreen = inspected ? screens.find((screen) => matchPath(screen.path, inspected.path)) : undefined
  const inspectionCard = inspected ? inspectCards?.[inspected.label] : undefined
  const savedInspection = inspected ? { ...(inspectedScreen?.path === inspected.path ? {} : loadInspectionMetadata(inspected.path, inspected.label)), ...loadInspectionMetadata(inspectedScreen?.path ?? inspected.path, inspected.label) } : undefined
  // ordem: ajuste salvo > ficha manual (inspectCards) > metadados automáticos do elemento
  const inspectionOrigin = savedInspection?.origin ?? inspectionCard?.origin ?? inspected?.auto?.origin
  const inspectionRule = savedInspection?.rule ?? inspectionCard?.rule ?? inspected?.auto?.rule
  const inspectionEvidence = savedInspection?.evidence ? [savedInspection.evidence] : inspectionCard?.evidence ?? inspected?.auto?.evidence ?? []
  const inspectionScreens = inspectionCard?.screens ?? (inspectedScreen && inspected ? [
    { title: inspectedScreen.title, path: inspected.path },
    ...screens.filter((screen) => !screen.hidden && screen.path !== inspectedScreen.path && inspectedScreen.data?.some((collection) => screen.data?.includes(collection))).map((screen) => ({ title: screen.title, path: screen.path })),
  ] : [])
  const selectionKey = inspected ? `${inspected.path}|${inspected.selector}|${inspected.label}` : ''
  const [focusContext, setFocusContext] = useState('')
  const currentNode = view === 'inspecionar'
    ? (focusContext === selectionKey ? model.nodes.get(focusId ?? '') : matching[0]) ?? (inspected ? null : model.nodes.get(focusId ?? '') ?? null)
    : model.nodes.get(focusId ?? '') ?? matching[0] ?? null
  const currentEdges = currentNode ? [...(model.out.get(currentNode.id) ?? []), ...(model.in.get(currentNode.id) ?? [])] : []
  const [criticalOnly, setCriticalOnly] = useState(false)
  const gaps = useMemo(() => model.lacunas.filter((g) => (!criticalOnly || g.prioridade === 'alta') && (!query || `${g.titulo} ${g.detalhe}`.toLowerCase().includes(query.toLowerCase()))).sort((a, b) => ['alta', 'media', 'baixa'].indexOf(a.prioridade) - ['alta', 'media', 'baixa'].indexOf(b.prioridade)), [model, query, criticalOnly])
  const modules = [...new Set([...model.nodes.values()].map((n) => n.modulo).filter((x): x is string => !!x))]
  const screenNodes = useMemo(() => [...model.nodes.values()].filter((n) => n.kind === 'tela'), [model])
  const journeyNodes = [...model.nodes.values()].filter((n) => n.kind === 'jornada')
  const ruleNodes = [...model.nodes.values()].filter((n) => n.kind === 'regra')
  const allNodes = useMemo(() => [...model.nodes.values()].filter((n) => {
    const links = [...(model.out.get(n.id) ?? []), ...(model.in.get(n.id) ?? [])]
    const onJourney = n.kind === 'jornada' ? n.id === journeyFilter : links.some((e) => { const other = model.nodes.get(e.from === n.id ? e.to : e.from); return other?.kind === 'jornada' && other.id === journeyFilter })
    return (!query || `${n.label} ${n.descricao ?? ''}`.toLowerCase().includes(query.toLowerCase())) && (kindFilter === 'all' || n.kind === kindFilter) && (statusFilter === 'all' || links.some((e) => e.status === statusFilter)) && (moduleFilter === 'all' || n.modulo === moduleFilter) && (screenFilter === 'all' || n.id === screenFilter || n.telas?.some((x) => screenNodes.find((s) => s.id === screenFilter)?.rota === x)) && (journeyFilter === 'all' || onJourney) && (relFilter === 'all' || links.some((e) => e.rel === relFilter)) && (!onlyGaps || model.lacunasDe.has(n.id))
  }), [model, query, kindFilter, statusFilter, moduleFilter, screenFilter, journeyFilter, relFilter, onlyGaps, screenNodes])
  const activeFilterCount = [kindFilter, statusFilter, moduleFilter, screenFilter, journeyFilter, relFilter].filter((filter) => filter !== 'all').length + Number(onlyGaps)
  const openGap = (g: Lacuna) => { if (g.jornada) onOpenJourney(g.jornada.id, g.jornada.step); if (g.tela) onOpenPath(g.tela); setQuery(g.titulo); onViewChange('lacunas') }
  const openNodeOnMap = (id: string) => { setFocusId(id); onViewChange('mapa') }

  return <>
  <section className="flex min-h-0 h-full w-full flex-col overflow-hidden bg-background">
    <header className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
      {view !== 'nucleo' && <div className="flex size-8 items-center justify-center rounded-lg bg-muted"><Activity className="size-4" /></div>}
      <div className={cn('min-w-0', view === 'nucleo' ? 'shrink-0' : 'flex-1')}><h2 className="text-sm font-semibold">{viewTitles[view]}</h2>{view !== 'nucleo' && <p className="text-[11px] text-muted-foreground">{view === 'mapa' ? 'Encontre um item, veja suas conexões e abra a tela relacionada.' : view === 'emails' ? 'Textos de referência para os envios previstos nas etapas do processo.' : `${model.resumo.arquivos} arquivos · ${model.nodes.size} nós · ${model.edges.length} relações`}</p>}</div>
      {view === 'emails' && <div ref={setEmailToolbarTarget} className="ml-auto flex shrink-0 items-center" aria-label="Tipo de e-mail" />}
      {view === 'nucleo' && <div ref={setProcessToolbarTarget} className="ml-auto flex min-w-0 flex-wrap justify-end" aria-label="Controles do mapa de processos" />}
      {view === 'requisitos-tela' && <Button type="button" size="icon-sm" variant="ghost" aria-label="Fechar painel de requisitos" tooltip="Fechar painel de requisitos" title="Fechar painel" onClick={onClose}><X /></Button>}
    </header>
    <div className="flex min-h-0 flex-1 flex-col">
      {view === 'requisitos' && <RequirementsPanel source={requirementsSource} />}
      {view === 'requisitos-tela' && <ScreenRequirementsPanel model={model} screenPath={screenPath} framePath={framePath ?? screenPath} requirementsSource={requirementsSource} onHighlight={onTraceHighlight} onOpenState={onOpenState} />}
      {view === 'emails' && <EmailTemplatesPanel toolbarTarget={emailToolbarTarget} />}
      {view === 'nucleo' && <TruthCorePanel profile={profile} toolbarTarget={processToolbarTarget} />}
      {(view === 'mapa' || view === 'lacunas' || view === 'cobertura' || view === 'regras') && <>
        <div className="flex flex-wrap items-center gap-2 border-b px-3 py-2">
          <div className="relative min-w-48 flex-1"><Search className="absolute top-2 left-2.5 size-3.5 text-muted-foreground" /><Input className="h-8 pl-8 text-xs" placeholder={view === 'mapa' ? 'Buscar tela, dado ou regra…' : 'Buscar nó ou lacuna…'} value={query} onChange={(e) => setQuery(e.target.value)} /></div>
          {view === 'mapa' && <>
            <Button type="button" size="sm" variant={filtersOpen ? 'secondary' : 'outline'} className="h-8 px-2.5 text-xs" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((open) => !open)}><SlidersHorizontal className="mr-1.5 size-3.5" />Filtros{activeFilterCount > 0 && <span className="ml-1 rounded-full bg-muted px-1.5 py-0.5 text-[10px]">{activeFilterCount}</span>}</Button>
            <button type="button" aria-pressed={onlyGaps} onClick={() => setOnlyGaps(!onlyGaps)} className={cn('rounded-md border px-2.5 py-1.5 text-xs', onlyGaps && 'border-red-300 bg-red-50 text-red-700')}>Só com pendências</button>
          </>}
          {view === 'lacunas' && <button type="button" onClick={() => setCriticalOnly(!criticalOnly)} className={cn('rounded-md border px-2.5 py-1.5 text-xs', criticalOnly && 'border-red-300 bg-red-50 text-red-700')}>{criticalOnly ? 'Prioridade alta' : 'Todas as prioridades'}</button>}
        </div>
        {view === 'mapa' && filtersOpen && <div className="grid grid-cols-2 gap-2 border-b bg-muted/20 px-3 py-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="space-y-1"><span className="text-[10px] font-medium text-muted-foreground">Tipo de item</span><Select value={kindFilter} onValueChange={(v) => v && setKindFilter(v)}><SelectTrigger aria-label="Tipo de item" className="h-8 w-full text-xs">{kindFilter === 'all' ? 'Todos os tipos' : kindInfo[kindFilter as NodeKind].plural}</SelectTrigger><SelectContent><SelectItem value="all">Todos os tipos</SelectItem>{kinds.map((k) => <SelectItem key={k} value={k}>{kindInfo[k].plural}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-1"><span className="text-[10px] font-medium text-muted-foreground">Status</span><Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}><SelectTrigger aria-label="Status" className="h-8 w-full text-xs">{statusFilter === 'all' ? 'Todos os status' : statusInfo[statusFilter as Status].label}</SelectTrigger><SelectContent><SelectItem value="all">Todos os status</SelectItem>{(['confirmado', 'inferido', 'indefinido'] as Status[]).map((x) => <SelectItem key={x} value={x}>{statusInfo[x].label}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-1"><span className="text-[10px] font-medium text-muted-foreground">Módulo</span><Select value={moduleFilter} onValueChange={(v) => v && setModuleFilter(v)}><SelectTrigger aria-label="Módulo" className="h-8 w-full text-xs">{moduleFilter === 'all' ? 'Todos os módulos' : moduleFilter}</SelectTrigger><SelectContent><SelectItem value="all">Todos os módulos</SelectItem>{modules.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-1"><span className="text-[10px] font-medium text-muted-foreground">Tela</span><Select value={screenFilter} onValueChange={(v) => v && setScreenFilter(v)}><SelectTrigger aria-label="Tela" className="h-8 w-full text-xs">{screenFilter === 'all' ? 'Todas as telas' : screenNodes.find((node) => node.id === screenFilter)?.label ?? 'Tela'}</SelectTrigger><SelectContent><SelectItem value="all">Todas as telas</SelectItem>{screenNodes.map((x) => <SelectItem key={x.id} value={x.id}>{x.label}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-1"><span className="text-[10px] font-medium text-muted-foreground">Jornada</span><Select value={journeyFilter} onValueChange={(v) => v && setJourneyFilter(v)}><SelectTrigger aria-label="Jornada" className="h-8 w-full text-xs">{journeyFilter === 'all' ? 'Todas as jornadas' : journeyNodes.find((node) => node.id === journeyFilter)?.label ?? 'Jornada'}</SelectTrigger><SelectContent><SelectItem value="all">Todas as jornadas</SelectItem>{journeyNodes.map((x) => <SelectItem key={x.id} value={x.id}>{x.label}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-1"><span className="text-[10px] font-medium text-muted-foreground">Relação</span><Select value={relFilter} onValueChange={(v) => v && setRelFilter(v)}><SelectTrigger aria-label="Relação" className="h-8 w-full text-xs">{relFilter === 'all' ? 'Todas as relações' : relInfo[relFilter as keyof typeof relInfo]}</SelectTrigger><SelectContent><SelectItem value="all">Todas as relações</SelectItem>{Object.entries(relInfo).map(([key, title]) => <SelectItem key={key} value={key}>{title}</SelectItem>)}</SelectContent></Select></div>
        </div>}
      </>}

      {view === 'inspecionar' && <div className="p-3">
        <div className={cn('flex items-center gap-3 rounded-xl border bg-muted/40 p-3', inspectActive && 'border-blue-500/50')}>
          <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground', inspectActive && 'text-blue-600')}><MousePointer2 className="size-6" /></div>
          <div className="min-w-0 flex-1"><p className="text-sm font-semibold">Inspecionar metadado</p><p className="mt-0.5 text-[10px] text-muted-foreground">Atalho <kbd className="rounded border px-1 font-mono">I</kbd></p></div>
          <Switch checked={inspectActive} onCheckedChange={onInspect} aria-label={inspectActive ? 'Desativar inspeção de metadados' : 'Ativar inspeção de metadados'} className={inspectActive ? 'animate-pulse ring-2 ring-blue-500/60 ring-offset-2' : undefined} />
        </div>
      </div>}
      {view === 'inspecionar' && <ScrollArea className="min-h-0 flex-1"><div className="space-y-3 px-3 pb-4">
        {inspected ? <>
          <section className="rounded-xl border bg-card p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Elemento selecionado</p>
            <h3 className="mt-1 break-words text-sm font-semibold">{inspected.label}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{inspectedScreen?.title ?? 'Tela'} · {inspected.path}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Elemento HTML: {inspected.tag}</p>
          </section>
          {inspected.styles && <ElementProperties key={inspected.selector} styles={inspected.styles} />}
          {!!inspectedScreen?.data?.length && <section className="rounded-xl border bg-card p-3"><h3 className="text-xs font-semibold">Dados usados no protótipo</h3><p className="mt-1 text-xs text-muted-foreground">{inspectedScreen.data.join(', ')}</p></section>}
          <section className="space-y-3 rounded-xl border bg-card p-3">
            <div><h3 className="text-xs font-semibold">Fonte real</h3><p className="mt-1 text-xs text-muted-foreground">{inspectionOrigin && inspectionOrigin !== 'A definir.' ? inspectionOrigin : 'Não mapeada'}</p></div>
            <div><h3 className="text-xs font-semibold">Regra</h3><p className="mt-1 text-xs text-muted-foreground">{inspectionRule || 'Não mapeada'}</p></div>
            <div><h3 className="text-xs font-semibold">Evidência no protótipo</h3>{inspectionEvidence.length ? <div className="mt-1 flex flex-wrap gap-1">{inspectionEvidence.map((item) => <code key={item} className="rounded bg-muted px-1.5 py-1 text-[10px] text-muted-foreground">{item}</code>)}</div> : <p className="mt-1 text-xs text-muted-foreground">Não localizada</p>}</div>
          </section>
          {!!inspectionScreens.length && <section className="rounded-xl border bg-card p-3"><h3 className="text-xs font-semibold">Telas relacionadas</h3><div className="mt-2 space-y-1">{inspectionScreens.map((screen) => <button key={screen.path} type="button" className="block w-full rounded-md px-2 py-1.5 text-left text-xs text-primary hover:bg-muted" onClick={() => onOpenPath(screen.path)}>{screen.title} <span className="text-[10px] text-muted-foreground">{screen.path}</span></button>)}</div></section>}
          {!!matching.length && <section className="rounded-xl border bg-card p-3"><h3 className="text-xs font-semibold">Vínculos no mapeamento</h3><div className="mt-2 space-y-1">{matching.slice(0, 5).map((node) => <button key={node.id} type="button" onClick={() => openNodeOnMap(node.id)} className="block w-full rounded-md px-2 py-1.5 text-left text-xs text-primary hover:bg-muted">{node.label} · {kindInfo[node.kind].label} <span className="text-muted-foreground">Ver no mapa</span></button>)}</div></section>}
          <section className="rounded-xl border bg-card p-3">
            <div className="mb-3 flex flex-wrap gap-1" role="tablist" aria-label="Perspectiva do inspetor">
              {(['Análise', 'Design', 'Desenvolvimento'] as const).map((item) => <button key={item} role="tab" aria-selected={inspectionPerspective === item} onClick={() => setInspectionPerspective(item)} className={cn('rounded-md px-2.5 py-1.5 text-[11px] font-medium', inspectionPerspective === item ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground')}>{item}</button>)}
            </div>
            {inspectionPerspective === 'Análise' && <div className="space-y-1 text-xs"><h3 className="font-semibold">Origem, usos e requisitos</h3><p className="text-muted-foreground">Origem e telas relacionadas aparecem acima quando há registro. Regras sem evidência ficam como não mapeadas.</p>{matching.length ? <Button size="xs" variant="outline" onClick={() => openNodeOnMap(matching[0].id)}>Explorar relações no mapa</Button> : <p className="text-amber-700">Vínculo ainda não encontrado; registre a associação após revisão.</p>}</div>}
            {inspectionPerspective === 'Design' && <div className="space-y-1 text-xs"><h3 className="font-semibold">Componente e estados</h3><p className="text-muted-foreground">Elemento HTML: {inspected.tag}. Estados visuais e variantes não foram inferidos automaticamente.</p><p className="text-amber-700">Componente específico: pendente de associação.</p></div>}
            {inspectionPerspective === 'Desenvolvimento' && <div className="space-y-1 text-xs"><h3 className="font-semibold">Implementação e integrações</h3><p className="text-muted-foreground">Rota: {inspected.path}. Fonte detectada: {matching.flatMap((node) => node.evid.map((item) => item.ref)).slice(0, 3).join(' · ') || 'não localizada'}.</p><p className="text-amber-700">Contrato de API e integração real não comprovados; os dados desta tela são mockados no navegador.</p></div>}
          </section>
          <p className="px-1 text-[11px] text-muted-foreground">Clique no elemento destacado no protótipo para fixar o balão e editar os metadados.</p>
        </> : <p className="rounded-xl border border-dashed px-3 py-4 text-xs text-muted-foreground">Ative a inspeção e clique em um elemento do protótipo para ver seus metadados.</p>}
      </div></ScrollArea>}

      {view === 'aderencia-macro' && <ScrollArea className="min-h-0 flex-1"><div className="space-y-4 p-3 sm:p-4">
        <section className="rounded-xl border bg-muted/20 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Relatório de mapeamento de processos · exemplo</p>
          <h3 className="mt-1 text-sm font-semibold">Pontos de alinhamento entre o mapa e o protótipo</h3>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-muted-foreground">Esta comparação documental mostra diferenças entre a visão macro validada e o que está representado nas jornadas, no mapa de processos e nas telas. Ela orienta a revisão; não altera regras nem comprova comportamento de produção.</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: 'Conflitos', count: macroAlignmentItems.filter((item) => item.status === 'Conflito').length, tone: 'text-foreground' },
              { label: 'Ausentes', count: macroAlignmentItems.filter((item) => item.status === 'Ausente').length, tone: 'text-foreground' },
              { label: 'Parciais', count: macroAlignmentItems.filter((item) => item.status === 'Parcial').length, tone: 'text-foreground' },
              { label: 'Com revisão registrada', count: Object.keys(macroReviews).length, tone: 'text-foreground' },
            ].map((stat) => <div key={stat.label} className="rounded-lg border bg-background px-3 py-2.5">
              <p className="text-[10px] text-muted-foreground">{stat.label}</p><p className={cn('mt-0.5 text-lg font-semibold tabular-nums', stat.tone)}>{stat.count}</p>
            </div>)}
          </div>
        </section>
        <div className="space-y-3">
          {macroAlignmentItems.map((item, index) => {
            const badge = item.status === 'Conflito' ? 'border-red-300 bg-red-50 text-red-800' : item.status === 'Ausente' ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-border bg-muted/50 text-muted-foreground'
            const review = macroReviews[item.id]
            const reviewLabel = review ? ({ alinhado: 'Confirmado como alinhado', 'ajustar-projeto': 'Ajustar o projeto', 'revisar-macro': 'Revisar o mapa macro', decidir: 'Decisão necessária' } as const)[review.result] : undefined
            return <article key={item.id} className="overflow-hidden rounded-xl border bg-card">
              <div className="flex flex-wrap items-start gap-3 border-b bg-muted/20 px-3 py-3 sm:px-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-background text-xs font-semibold text-muted-foreground">{index + 1}</span>
                <div className="min-w-0 flex-1"><p className="text-[10px] font-medium text-muted-foreground">{item.jornada}</p><h3 className="mt-0.5 text-sm font-semibold">{item.title}</h3></div>
                <span className={cn('shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium', badge)}>{item.status}</span>
              </div>
              <div className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4">
                <section className="rounded-lg border p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Visão macro</p><p className="mt-1.5 text-xs leading-relaxed">{item.macro}</p></section>
                <section className="rounded-lg border bg-muted/20 p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Representação atual</p><p className="mt-1.5 text-xs leading-relaxed">{item.projeto}</p></section>
              </div>
              <div className="space-y-3 px-3 pb-3 sm:px-4 sm:pb-4">
                <div><p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Fontes consultadas</p><ul className="mt-1 flex flex-wrap gap-1.5">{item.evidencia.map((source) => <li key={source} className="rounded-md bg-muted px-2 py-1 text-[10px] text-muted-foreground">{source}</li>)}</ul></div>
                {review && <section className="rounded-lg border bg-muted/20 p-3" aria-label={`Revisão registrada de ${item.title}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Revisão registrada</h4><span className="text-[10px] text-muted-foreground">{new Date(review.updatedAt).toLocaleString('pt-BR')}</span></div>
                  <p className="mt-1 text-xs font-medium">{reviewLabel}</p>
                  {review.note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{review.note}</p>}
                  <p className="mt-2 text-[10px] text-muted-foreground">Registro salvo neste navegador.</p>
                </section>}
                <div className="flex flex-wrap gap-2">
                  {item.journey && <Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => openMacroPreview(item, 'journey')}>Abrir etapa da jornada</Button>}
                  {item.route && <Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={() => openMacroPreview(item, 'route')}>Abrir tela relacionada</Button>}
                </div>
              </div>
            </article>
          })}
        </div>
      </div></ScrollArea>}

      {view === 'regras' && <ScrollArea className="min-h-0 flex-1"><div className="space-y-2 p-3">
        {ruleNodes.filter((rule) => !query || `${rule.label} ${rule.descricao ?? ''}`.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))).map((rule) => <article key={rule.id} className="rounded-lg border bg-card p-3">
          <h3 className="text-xs font-semibold">{rule.label}</h3>
          {rule.descricao && <p className="mt-1 text-xs text-muted-foreground">{rule.descricao}</p>}
          {rule.evid[0] && <p className="mt-2 text-[10px] text-muted-foreground">Fonte: {rule.evid[0].ref}</p>}
        </article>)}
        {!ruleNodes.length && <p className="p-4 text-center text-xs text-muted-foreground">Nenhuma regra encontrada nas fontes analisadas.</p>}
      </div></ScrollArea>}

      {view === 'mapa' && <div className="grid min-h-0 flex-1 grid-cols-[minmax(180px,0.8fr)_minmax(0,1.5fr)]">
        <section className="flex min-h-0 flex-col border-r" aria-label="Itens do mapa">
          <div className="flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2"><h3 className="text-xs font-semibold">Itens</h3><span className="text-[10px] text-muted-foreground">{Math.min(allNodes.length, 180)} de {allNodes.length}</span></div>
          <ScrollArea className="min-h-0 flex-1"><div className="space-y-1 p-2">
            {allNodes.slice(0, 180).map((n) => {
              const hasGaps = model.lacunasDe.has(n.id)
              return <button key={n.id} type="button" aria-pressed={currentNode?.id === n.id} aria-label={`${n.label}, ${kindInfo[n.kind].label}${hasGaps ? ', tem pendências' : ''}`} onClick={() => { setFocusId(n.id); setFocusContext(selectionKey) }} className={cn('flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left hover:bg-muted', currentNode?.id === n.id && 'bg-muted ring-1 ring-primary/15')}>
                <span aria-hidden="true" className={cn('mt-1 size-2 shrink-0 rounded-full', n.kind === 'tela' ? 'bg-sky-500' : n.kind === 'regra' ? 'bg-indigo-500' : n.kind === 'entidade' || n.kind === 'dado' ? 'bg-pink-500' : n.kind === 'ator' ? 'bg-neutral-400' : 'bg-violet-500')} />
                <span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium">{n.label}</span><span className="block truncate text-[10px] text-muted-foreground">{kindInfo[n.kind].label}</span></span>
                {hasGaps && <span aria-label="Com pendências" title="Com pendências" className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" />}
              </button>
            })}
            {allNodes.length > 180 && <p className="px-2 py-2 text-[10px] text-muted-foreground">Use a busca ou os filtros para refinar a lista.</p>}
            {!allNodes.length && <p className="px-3 py-5 text-center text-xs text-muted-foreground">Nenhum item encontrado. Ajuste a busca ou os filtros.</p>}
          </div></ScrollArea>
        </section>
        <ScrollArea className="min-h-0"><div className="space-y-3 p-4">{currentNode ? <>
          <section className="rounded-xl border bg-card p-3">
            <div className="flex items-start gap-2"><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{currentNode.label}</h3><p className="mt-1 text-xs text-muted-foreground">{currentNode.rota ?? currentNode.descricao ?? currentNode.sub}</p></div><KindPill kind={currentNode.kind} /></div>
            <div className="mt-2 flex flex-wrap items-center gap-2"><span className="text-[11px] text-muted-foreground">{currentEdges.length} conexões diretas</span><StatusPill status={model.lacunasDe.get(currentNode.id)?.length ? 'indefinido' : piorStatus(currentEdges.map((edge) => edge.status)) ?? 'indefinido'} />{model.lacunasDe.get(currentNode.id)?.length ? <span className="rounded bg-red-500/10 px-1.5 py-0.5 text-[10px] text-red-700">{model.lacunasDe.get(currentNode.id)!.length} pendências</span> : null}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="outline" disabled={!currentNode.rota && !currentNode.telas?.[0]} motivo="Este nó não tem uma tela associada" onClick={() => { const route = currentNode.rota ?? currentNode.telas?.[0]; if (route) onOpenPath(route) }}>Abrir tela</Button>
              {['acao', 'dado', 'padrao'].includes(currentNode.kind) && <Button size="sm" variant="outline" disabled={!currentNode.rota && !currentNode.telas?.[0]} motivo="Este nó não tem uma tela associada" onClick={() => { const route = currentNode.rota ?? currentNode.telas?.[0]; if (route) onOpenElement(route, currentNode.label) }}>Inspecionar no protótipo</Button>}
              {currentNode.jornada && <Button size="sm" variant="outline" onClick={() => onOpenJourney(currentNode.jornada!.id, currentNode.jornada!.step)}>Abrir jornada</Button>}
            </div>
            {!!currentNode.evid.length && <details className="mt-3 rounded-lg border px-2.5 py-2">
              <summary className="cursor-pointer text-[11px] font-medium">Fontes e identificação ({currentNode.evid.length})</summary>
              <code className="mt-2 block break-all text-[10px] text-muted-foreground">ID: {currentNode.id}</code>
              <div className="mt-2 space-y-1.5">{currentNode.evid.slice(0, 8).map((e, index) => <p key={`${e.ref}-${index}`} className="break-words text-[10px] text-muted-foreground"><span className="font-medium text-foreground">{e.fonte}</span> · {e.ref}{e.trecho ? ` — ${e.trecho}` : ''}</p>)}</div>
            </details>}
          </section>
          {!!model.lacunasDe.get(currentNode.id)?.length && <details className="rounded-xl border border-red-200 bg-red-50/60 p-3">
            <summary className="cursor-pointer text-xs font-semibold text-red-800">Pendências para revisar ({model.lacunasDe.get(currentNode.id)!.length})</summary>
            <div className="mt-2 space-y-1.5">{model.lacunasDe.get(currentNode.id)!.map((g) => <button key={g.id} type="button" onClick={() => { setQuery(g.titulo); onViewChange('lacunas') }} className="block w-full rounded-lg border border-red-200 bg-background p-2 text-left text-xs text-red-800">{g.titulo}</button>)}</div>
          </details>}
          <section className="space-y-2">
            <div className="flex items-baseline justify-between gap-2"><h4 className="text-xs font-semibold">Conexões diretas</h4><span className="text-[10px] text-muted-foreground">Selecione uma conexão para seguir</span></div>
            {currentEdges.length ? <><GraphSnapshot model={model} node={currentNode} edges={currentEdges} onFocus={setFocusId} /><div className="space-y-2">{currentEdges.map((e) => <RelationLine key={e.id} model={model} node={currentNode} edge={e} onFocus={setFocusId} />)}{currentEdges.length > 10 && <p className="text-[10px] text-muted-foreground">O diagrama destaca até cinco por direção; a lista reúne as {currentEdges.length} conexões.</p>}</div></> : <p className="rounded-lg border border-dashed p-3 text-xs text-muted-foreground">Este item ainda não tem conexões registradas.</p>}
          </section>
        </> : <p className="rounded-xl border border-dashed p-4 text-xs text-muted-foreground">Escolha um item à esquerda para ver suas conexões e referências.</p>}</div></ScrollArea>
      </div>}

      {view === 'lacunas' && <ScrollArea className="min-h-0 flex-1"><div className="space-y-2 p-3"><p className="text-[11px] text-muted-foreground">Pontos sugeridos automaticamente a partir das fontes do projeto para revisão.</p>{gaps.map((g) => <button key={g.id} onClick={() => openGap(g)} className="w-full rounded-xl border bg-card p-3 text-left hover:bg-muted/50"><div className="flex items-start gap-2"><span className={cn('mt-0.5 text-[10px] font-semibold uppercase', prioridadeInfo[g.prioridade].cor)}>{prioridadeInfo[g.prioridade].label}</span><span className="flex-1 text-xs font-semibold">{g.titulo}</span></div><p className="mt-1.5 text-xs text-muted-foreground">{g.detalhe}</p><div className="mt-2 flex flex-wrap gap-1.5"><span className="rounded bg-muted px-1.5 py-0.5 text-[10px]">{tipoLacunaInfo[g.tipo]}</span>{g.evid.slice(0, 2).map((e, i) => <span key={i} className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">{e.ref}</span>)}</div></button>)}{!gaps.length && <p className="p-4 text-center text-xs text-muted-foreground">Nenhuma lacuna corresponde à busca.</p>}</div></ScrollArea>}

      {view === 'cobertura' && <ScrollArea className="min-h-0 flex-1"><div className="grid grid-cols-2 gap-3 p-4">{model.cobertura.map((m) => <button key={m.id} disabled={!['lacunas-criticas', 'nao-definidas'].includes(m.id)} onClick={() => {
        setQuery('')
        if (m.id === 'lacunas-criticas' || m.id === 'nao-definidas') { onViewChange('lacunas'); setCriticalOnly(m.id === 'lacunas-criticas') }
      }} className="rounded-xl border bg-card p-3 text-left hover:bg-muted/40 disabled:cursor-not-allowed disabled:opacity-50"><p className="text-xs text-muted-foreground">{m.titulo}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{m.valor}</p>{m.detalhe && <p className="text-[10px] text-muted-foreground">{m.detalhe}</p>}<p className="mt-2 text-[10px] text-muted-foreground">{['lacunas-criticas', 'nao-definidas'].includes(m.id) ? 'Clique para explorar' : 'Mapa do Sistema desativado'}</p></button>)}<div className="col-span-2 rounded-xl border bg-muted/30 p-3 text-[11px] text-muted-foreground">Índice de rastreabilidade do mapeamento. Relações inferidas e não definidas estão identificadas para revisão; não mede qualidade do software.</div></div></ScrollArea>}
    </div>
  </section>
  <Dialog open={!!macroPreview} onOpenChange={(open) => { if (!open) setMacroPreview(null) }}>
    <DialogContent showCloseButton={false} size="fullscreen" className="grid-rows-[auto_minmax(0,1fr)] gap-0 p-0">
      <PreviewAnnotations key={macroPreview ? `${macroPreview.profile}:${macroPreview.path}` : "closed"} profile={macroPreview?.profile ?? profile}>
      <header className="flex min-w-0 flex-wrap items-center gap-3 border-b px-5 py-3">
        <div className="min-w-0 flex-1"><DialogTitle className="text-sm font-semibold">{macroPreview?.title ?? 'Tela relacionada'}</DialogTitle><DialogDescription className="text-xs">Pré-visualização da tela durante a validação do mapa macro{macroPreview?.note ? ` · ${macroPreview.note}` : ''}</DialogDescription></div>
        <PrintButton />
        <PreviewAnnotateButton />
        <Button type="button" variant="ghost" size="icon-sm" aria-label="Fechar pré-visualização" tooltip="Fechar pré-visualização" onClick={() => setMacroPreview(null)}><X /></Button>
      </header>
      {macroPreview && <div className="flex min-h-0 overflow-hidden"><AnnotatedPreviewFrame key={`${macroPreview.profile}:${macroPreview.path}`} src={`./?frame=1&perfil=${encodeURIComponent(macroPreview.profile)}#${macroPreview.path}`} title={`Pré-visualização: ${macroPreview.title}`} className="min-h-0 min-w-0 flex-1 border-0 bg-background" /><PreviewAnnotationPanel /></div>}
    </PreviewAnnotations>
      </DialogContent>
  </Dialog>
  </>
}
