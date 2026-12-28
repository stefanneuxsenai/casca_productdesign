import { perfilPode } from '@/journey/profiles'
import type React from 'react'
import { useEffect, useRef, useState } from 'react'
import { Boxes, BookOpenCheck, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Mail, MessageSquarePlus, MessageSquareText, Sparkles, RotateCcw, Lock, X, ChevronUp, Monitor, Smartphone, FileSearch, FileText, Palette, ListChecks, Play, Square, PanelLeftClose, ShieldCheck, Network, Presentation, Workflow, Check, CircleDashed, Tablet, ClipboardCheck, LogOut } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { TourMsg } from '@/journey/spotlight'
import { cn } from '@/lib/utils'
import { resetDb } from '@/lib/db'
import { journeys, type Journey, type Profile } from '@/journeys'
import { profileOf, profiles } from './profiles'
import { caminhosDaCasca, screens } from '@/screens'
import { AnnotationPanel } from '@/annotations/panel'
import { canEdit, usePins } from '@/annotations/store'
import type { InspectCard, Mode, Pin, PinKind, PinScope, ToFrame, ToShell } from '@/annotations/types'
import { carregarFontes } from '@/trace/sources'
import { analisar } from '@/trace/analyze'
import { TraceExplorer, type Inspected, type TraceView } from '@/trace/explorer'
import { ProcessStory } from '@/trace/process-story'
import type { Model } from '@/trace/model'
import { loadScreenInventory, type ScreenComponent, type ScreenInventory } from '@/lib/screen-component-inventory'
import { ScreenComponentsPanel } from './screen-components-panel'
import { PrintButton } from './print-button'
import { SystemCorePanel } from './system-core-panel'
import { ProjectMarkdownPanel } from './project-markdown-panel'
import { ActorPermissionsPanel } from './actor-permissions-panel'
import { MvpPresentation } from './mvp-presentation'
import { addressPath, appHost, appProduct, apresentacao, projetoAtivo } from '@/projeto'
import { dispositivoDoLink, encerrarAcesso, linkApresentacao, modoApresentacao } from './presentation-mode'
import { StepDetail } from './journey-step-detail'
import IndicadoresTelas from '@/pages/indicadores-telas'
import { PreviewAnnotations, PreviewAnnotateButton, AnnotatedPreviewFrame, PreviewAnnotationPanel } from '@/annotations/preview'
import { PreviewStateSelect } from './preview-state-select'
import { ProjectSelect } from './project-select'
import { ScreenStateSelect } from '@/components/wf/screen-state-select'
import { storageKey } from '@/lib/storage-key'

// Jornadas de um perfil: as da jornada dele ou com alguma etapa dele.
// Todas as jornadas aparecem para todos; o perfil vem de cada etapa.
const journeysOf = (_profile: Profile) => journeys

// Perfil sem jornadas: navega livre a partir da tela inicial.
const FREE: Journey = { id: '', title: 'Sem jornada', profile: '', steps: [{ title: 'Início', path: '/produtos' }] }

// Perfis agrupados (grupo/caixa em profiles.ts): ex. Perfil Exemplo B → Caixa 1, Caixa 2.
const grupoDe = (nome: string) => profileOf(nome).grupo ?? nome
const subDe = (nome: string) => profileOf(nome).caixa ?? null
const grupos = [...new Set(profiles.map((p) => grupoDe(p.name)))]
const membros = (g: string) => profiles.filter((p) => grupoDe(p.name) === g)

// Exemplo genérico do inspetor de metadados (tela "Inspecionar metadados"): origem, regra e evidência de cada
// campo visível. Substitua pelos campos reais do seu protótipo conforme o inspetor é usado.
function inspectionCardsFor(route: string, _profile: string): ToFrame['inspectCards'] {
  const collectionScreens = (key: string) => [...new Map(screens
    .filter((s) => s.path === route || s.data?.includes(key))
    .map((s) => [s.path, { title: s.title, path: s.path.replace(/:[^/]+/g, '1') }] as const)).values()]
  const inspectionCard = (rule: string, evidence: string[], collection: string, unknown?: string[]): InspectCard => ({
    origin: 'A definir.',
    rule,
    screens: collectionScreens(collection),
    evidence,
    unknown,
  })
  if (route !== '/produtos') return undefined
  return {
    Nome: inspectionCard('Campo editável no formulário de detalhes do item.', ['produtos.tsx · CartaoItem', 'produtos.tsx · campo Nome'], 'itens-exemplo'),
    Categoria: inspectionCard('Campo livre, só para ilustrar o inspetor.', ['produtos.tsx · campo Categoria'], 'itens-exemplo', ['Sem regra de negócio real: é dado de exemplo.']),
    Status: inspectionCard('Lista fixa definida em src/lib/mock.ts (statusItemExemplo).', ['mock.ts · statusItemExemplo'], 'itens-exemplo'),
  }
}

// Estado da casca vive no hash (#p=<perfil>&j=<id>&s=<n>) para o link poder ser compartilhado já numa etapa.
function readHash(hash = location.hash) {
  const p = new URLSearchParams(hash.slice(1))
  const pid = profiles.find((x) => x.name === p.get('p'))?.name ?? journeys[0]?.profile ?? profiles[0].name
  const list = journeysOf(pid)
  const j = list.find((x) => x.id === p.get('j')) ?? list[0] ?? FREE
  const s = Math.min(Math.max(Number(p.get('s')) || 0, 0), j.steps.length - 1)
  return { pid, jid: j.id, step: s }
}

function readSavedFramePath(): string | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey('casca-tela')) ?? 'null')
    if (typeof saved?.h !== 'string' || typeof saved.path !== 'string' || !saved.path.startsWith('/') || saved.path.startsWith('//')) return null
    return JSON.stringify(readHash(saved.h)) === JSON.stringify(readHash()) ? saved.path : null
  } catch { return null }
}

function saveFramePath(path: string) {
  try { sessionStorage.setItem(storageKey('casca-tela'), JSON.stringify({ h: location.hash, path })) } catch { /* sem armazenamento */ }
}

// Domínio fictício exibido na barra do navegador simulada.
const APP_HOST = appHost

// Desktop é renderizado numa largura fixa (padrão de tela) e reduzido por inteiro para caber, mantendo as proporções.
// Em telas maiores, a moldura para nessa largura (centralizada) em vez de esticar.
// A largura (resolução) pode ser trocada na barra Design; fica lembrada no navegador.
const RESOLUCOES = [1280, 1366, 1440, 1600, 1920, 2560]
const RESOLUCAO_PADRAO = 1600

function ScaledFrame({ ref, src, scaled, largura, designOpen, designAnchor }: { ref: React.Ref<HTMLIFrameElement>; src: string; scaled: boolean; largura: number; designOpen: boolean; designAnchor: string | null }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = box.current!
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const k = scaled && size.w ? Math.min(1, size.w / largura) : 1
  const frameStyle = k < 1
    ? { width: largura, height: size.h / k, transform: `scale(${k})` }
    : { width: '100%', height: '100%' }
  return (
    <div ref={box} className="relative min-h-0 flex-1 overflow-hidden">
      <iframe
        ref={ref}
        src={src}
        title="Protótipo"
        allow="fullscreen" // telas do protótipo podem pedir tela cheia (ex.: Mapa do processo)
        className="absolute top-0 left-0 origin-top-left border-0 bg-transparent"
        style={{ ...frameStyle, visibility: designOpen ? 'hidden' : 'visible' }}
      />
      {designOpen && <iframe src={`./?frame=1&design=1${designAnchor ? `#${designAnchor}` : ''}`} title="Design System do projeto" className="absolute top-0 left-0 origin-top-left border-0" style={frameStyle} />}
    </div>
  )
}

// Desktop: largura fixa, reduzida para caber. Mobile (?mobile=1): tela do aparelho escolhida no dropdown de resolução
// (nome do aparelho + largura × altura, padrão Figma; padrão: Android Large, 360 × 800); a moldura tem 10px de borda e a barra de perfil e ferramentas
// mantém a largura normal. A troca de resolução redimensiona a tela suavemente, sem recarregar o protótipo.
const RESOLUCOES_MOBILE = [
  { id: 'android-small', nome: 'Android Small', largura: 360, altura: 640 },
  { id: 'android-large', nome: 'Android Large', largura: 360, altura: 800 },
  { id: 'iphone-se', nome: 'iPhone SE', largura: 375, altura: 667 },
  { id: 'iphone-13-14', nome: 'iPhone 13 & 14', largura: 390, altura: 844 },
  { id: 'iphone-14-15-pro-max', nome: 'iPhone 14 & 15 Pro Max', largura: 430, altura: 932 },
] as const
type PresetMobile = (typeof RESOLUCOES_MOBILE)[number]
const RESOLUCAO_MOBILE_PADRAO: PresetMobile['id'] = 'android-large'
// Tablet: mesmo comportamento de toque do Mobile (?mobile=1), com telas de tablet em retrato.
const RESOLUCOES_TABLET = [
  { id: 'ipad-mini', nome: 'iPad mini', largura: 768, altura: 1024 },
  { id: 'galaxy-tab', nome: 'Galaxy Tab S9', largura: 800, altura: 1280 },
  { id: 'ipad-air', nome: 'iPad Air', largura: 820, altura: 1180 },
  { id: 'ipad-pro-11', nome: 'iPad Pro 11"', largura: 834, altura: 1194 },
  { id: 'ipad-pro-13', nome: 'iPad Pro 12.9"', largura: 1024, altura: 1366 },
] as const
type PresetTablet = (typeof RESOLUCOES_TABLET)[number]
const RESOLUCAO_TABLET_PADRAO: PresetTablet['id'] = 'ipad-mini'
const devices = [{ id: 'desktop', width: '100%' }, { id: 'tablet', width: '100%' }, { id: 'mobile', width: '100%' }] as const
type Dispositivo = (typeof devices)[number]['id']
const lerDispositivo = (): Dispositivo => { if (modoApresentacao && dispositivoDoLink) return dispositivoDoLink; try { const v = localStorage.getItem(storageKey('dispositivo-prototipo')); return v === 'mobile' || v === 'tablet' ? v : 'desktop' } catch { return 'desktop' } }

export function JourneyShell() {
  const [{ pid, jid, step }, setState] = useState(readHash)
  const [device, setDeviceState] = useState<Dispositivo>(lerDispositivo)
  const [framePath, setFramePath] = useState<string | null>(null)
  // Destaque da lateral de Requisitos: elementos (data-ref) ligados à HU selecionada.
  const [traceHighlight, setTraceHighlight] = useState<ToFrame['traceTargets']>(null)
  const frame = useRef<HTMLIFrameElement>(null)

  // Anotações (pinos) ancoradas em elementos do protótipo.
  const [pins, addPin, removePin, movePin, updatePin] = usePins()
  const [screen, setScreen] = useState('/produtos')
  const [mode, setMode] = useState<Mode>('view')
  const [panel, setPanel] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [draft, setDraft] = useState<Pick<Pin, 'selector' | 'x' | 'y' | 'px' | 'py'> | null>(null)
  const [orphans, setOrphans] = useState<string[]>([])
  const [traceOpen, setTraceOpen] = useState(false)
  const [traceTab, setTraceTab] = useState<TraceView>('inspecionar')
  const [inspected, setInspected] = useState<Inspected | null>(null)
  const [inspectTarget, setInspectTarget] = useState<{ path: string; label: string } | null>(null)
  const [traceModel, setTraceModel] = useState<Model | null>(null)
  const [traceLoading, setTraceLoading] = useState(false)
  const [traceError, setTraceError] = useState(false)
  const [traceRetryCount, setTraceRetryCount] = useState(0)
  const traceAttempted = useRef(false)
  const sourceCache = useRef<Awaited<ReturnType<typeof carregarFontes>> | null>(null)
  const pinsRef = useRef(pins)
  pinsRef.current = pins
  // Perfil escolhido no topo do menu filtra as jornadas; uma etapa pode forçar outro perfil.
  const visibleJourneys = journeysOf(pid)
  // Numeração por perfil que inicia a jornada (1ª etapa): 1, 2, 3… dentro de cada perfil, na ordem de src/journeys.ts.
  const inicio = (j: Journey) => j.steps[0]?.profile ?? j.profile
  const numero = (id: string) => {
    const j = journeys.find((x) => x.id === id)
    return j ? journeys.filter((x) => grupoDe(inicio(x)) === grupoDe(inicio(j))).indexOf(j) + 1 : 0
  }
  // Sem jornada: abre a 1ª tela do menu do perfil.
  const inicial = screens.find((x) => !x.hidden && perfilPode(x.profiles, pid))?.path ?? '/produtos'
  const journey = visibleJourneys.find((j) => j.id === jid) ?? { ...FREE, steps: [{ title: 'Início', path: inicial }] }
  const current = journey.steps[step] ?? journey.steps[0]
  // Etapas da jornada atual, lidas no listener de mensagens; e marcação de que a troca de etapa veio da navegação no protótipo.
  const stepsRef = useRef(journey.steps)
  stepsRef.current = journey.steps
  const doFrame = useRef(false)
  const navegouAte = useRef(0)
  const profile = current.profile ?? pid
  const profileDef = profileOf(profile)
  const subperfis = membros(grupoDe(profile)).filter((membro, indice, todos) => {
    const mesmaCaixa = todos.filter((item) => (item.caixa ?? item.name) === (membro.caixa ?? membro.name))
    return (mesmaCaixa.find((item) => item.name === profile) ?? mesmaCaixa[0]) === todos[indice]
  })
  const frameRef = useRef<HTMLDivElement>(null)
  // Topo mostra só o nome da área; a URL completa vai na barra do navegador simulada.
  const shownPath = framePath ?? current.path
  const visibleInspected = inspected?.path === shownPath.split('?')[0] ? inspected : null
  const areaName = screens.find((s) => s.path === screen)?.title ?? current.title
  const telaData = screens.find((s) => s.path === screen)?.data
  const route = screens.find((s) => s.path === screen)?.path ?? screen
  const inspectCards = inspectionCardsFor(route, profile)
  // src fixo: trocar de etapa muda só o hash do iframe, sem recarregar.
  // Ao recarregar a página, volta para a tela em que o usuário estava no protótipo (se a etapa da casca é a mesma).
  const [telaInicial] = useState(readSavedFramePath)
  const restaurada = useRef(telaInicial)
  const [src, setSrc] = useState(() => `./?frame=1${device !== 'desktop' ? '&mobile=1' : ''}#${restaurada.current ?? current.path}`)
  // Trocar Desktop/Mobile recarrega o iframe na mesma tela, com ou sem ?mobile=1.
  const setDevice = (d: Dispositivo, path: string) => { setDeviceState(d); setSrc(`./?frame=1${d !== 'desktop' ? '&mobile=1' : ''}#${path}`); try { localStorage.setItem(storageKey('dispositivo-prototipo'), d) } catch { /* sem armazenamento */ } }
  // Jornada só Desktop (ex.: Central de Relacionamento): Tablet e Mobile ficam desativados e, se o protótipo estiver neles, volta para Desktop.
  const somenteDesktop = journey.somenteDesktop === true
  useEffect(() => { if (somenteDesktop && device !== 'desktop') setDevice('desktop', shownPath) // eslint-disable-line react-hooks/exhaustive-deps
  }, [somenteDesktop, device])
  const navegacaoAplicada = useRef<string | null>(null)

  // Tela cheia: esconde topo e mapa da jornada (fica só perfil, Anterior/Próxima e o protótipo) e pede tela cheia ao navegador.
  const [cheia, setCheia] = useState(false)
  const alternarTelaCheia = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else if (cheia) setCheia(false)
    // Sem permissão para tela cheia do navegador (ex.: embutido), só esconde a casca.
    else document.documentElement.requestFullscreen().then(() => setCheia(true), () => setCheia(true))
  }
  useEffect(() => {
    const onChange = () => setCheia(!!document.fullscreenElement)
    addEventListener('fullscreenchange', onChange)
    return () => removeEventListener('fullscreenchange', onChange)
  }, [])

  const [indicadoresOpen, setIndicadoresOpen] = useState(false)
  const go = (id: string, s: number) => { setIndicadoresOpen(false); setState({ pid, jid: id, step: s }) }
  const [mapa, setMapa] = useState(false)
  const [mapaSolucao, setMapaSolucao] = useState(false)
  const [coreOpen, setCoreOpen] = useState(false)
  const [markdownOpen, setMarkdownOpen] = useState(false)
  const [actorPermissionsOpen, setActorPermissionsOpen] = useState(false)
  const [presentationOpen, setPresentationOpen] = useState(false)
  const [componentsOpen, setComponentsOpen] = useState(false)
  const [knowledgeOpen, setKnowledgeOpen] = useState(false)
  useEffect(() => {
    const target = frame.current
    const send = () => target?.contentWindow?.postMessage({ src: 'protoshell-malha-shell', active: knowledgeOpen }, location.origin)
    send()
    target?.addEventListener('load', send)
    return () => target?.removeEventListener('load', send)
  }, [knowledgeOpen, framePath])
  const [inventory, setInventory] = useState<ScreenInventory | null>(null)
  const [inventoryLoading, setInventoryLoading] = useState(false)
  const [inventoryError, setInventoryError] = useState(false)
  const [inventoryAttempt, setInventoryAttempt] = useState(0)
  const [selectedComponent, setSelectedComponent] = useState<{ kind: 'library' | 'project'; id: string } | null>(null)
  const analysisActive = traceOpen || mapa || mapaSolucao || coreOpen || markdownOpen || actorPermissionsOpen || presentationOpen
  const sideWorkspace = componentsOpen || (traceOpen && (traceTab === 'inspecionar' || traceTab === 'requisitos-tela'))
  const [jornadaAberta, setJornadaAberta] = useState(false)
  const [designSystemOpen, setDesignSystemOpen] = useState(false)
  const [designAnchor, setDesignAnchor] = useState<string | null>(null)
  useEffect(() => {
    if (!componentsOpen) return
    let active = true
    setInventory(null)
    setSelectedComponent(null)
    setInventoryError(false)
    setInventoryLoading(true)
    loadScreenInventory(route).then((result) => { if (active) setInventory(result) }).catch((error) => {
      console.error('Falha ao consultar os componentes da tela', error)
      if (active) setInventoryError(true)
    }).finally(() => { if (active) setInventoryLoading(false) })
    return () => { active = false }
  }, [componentsOpen, route, inventoryAttempt])
  const openComponents = () => {
    setIndicadoresOpen(false)
    setPresentationOpen(false)
    setComponentsOpen(true)
    setTraceOpen(false)
    setMapa(false)
    setMapaSolucao(false)
    setCoreOpen(false)
    setMarkdownOpen(false)
    setActorPermissionsOpen(false)
    setDesignSystemOpen(false)
    setPanel(false)
    setMode('components')
    setPainelMin(false)
  }
  const selectComponent = (item: ScreenComponent) => {
    setSelectedComponent({ kind: item.kind, id: item.id })
  }
  const openAnalysis = (view: TraceView) => {
    setIndicadoresOpen(false)
    setPresentationOpen(false)
    setTraceTab(view)
    setTraceOpen(true)
    if (view === 'inspecionar') setInspected(null)
    setDesignSystemOpen(false)
    setMapa(false)
    setMapaSolucao(false)
    setCoreOpen(false)
    setMarkdownOpen(false)
    setActorPermissionsOpen(false)
    setComponentsOpen(false)
    setPanel(false)
    setMode('view')
    setPainelMin(false)
  }
  const closeAnalysis = () => {
    setTraceOpen(false)
    setMapa(false)
    setMapaSolucao(false)
    setCoreOpen(false)
    setMarkdownOpen(false)
    setActorPermissionsOpen(false)
    setPresentationOpen(false)
    setComponentsOpen(false)
    setInspectTarget(null)
    setMode('view')
  }
  const openCore = () => {
    closeAnalysis()
    setIndicadoresOpen(false)
    setDesignSystemOpen(false)
    setPanel(false)
    setCoreOpen(true)
    setPainelMin(false)
  }
  const openMarkdown = () => {
    closeAnalysis()
    setIndicadoresOpen(false)
    setDesignSystemOpen(false)
    setPanel(false)
    setMarkdownOpen(true)
    setPainelMin(false)
  }
  const openActorPermissions = () => {
    closeAnalysis()
    setIndicadoresOpen(false)
    setDesignSystemOpen(false)
    setPanel(false)
    setActorPermissionsOpen(true)
    setPainelMin(false)
  }
  const openPresentation = () => {
    closeAnalysis()
    setIndicadoresOpen(false)
    setDesignSystemOpen(false)
    setJornadaAberta(false)
    setPanel(false)
    setPresentationOpen(true)
    setPainelMin(false)
  }
  const showPrototype = () => {
    setIndicadoresOpen(false)
    setDesignSystemOpen(false)
    setDesignAnchor(null)
    setJornadaAberta(false)
    setPanel(false)
    closeAnalysis()
  }
  const openIndicators = () => {
    showPrototype()
    setIndicadoresOpen(true)
  }
  useEffect(() => {
    const onDesignMessage = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.data?.src !== 'protoshell-design-system') return
      if (event.data?.type === 'close') setDesignSystemOpen(false)
    }
    addEventListener('message', onDesignMessage)
    return () => removeEventListener('message', onDesignMessage)
  }, [])
  useEffect(() => {
    if (!traceOpen || traceTab === 'historia-processo' || traceAttempted.current) return
    traceAttempted.current = true
    setTraceLoading(true)
    carregarFontes().then((f) => { sourceCache.current = f; setTraceModel(analisar(f, pinsRef.current)) }).catch((e) => { console.error('Falha ao analisar o projeto', e); setTraceError(true) }).finally(() => setTraceLoading(false))
  }, [traceOpen, traceTab, traceRetryCount])
  useEffect(() => {
    if (sourceCache.current) setTraceModel(analisar(sourceCache.current, pins))
  }, [pins])
  // Painel de perfil/jornada minimizável (lembrado no navegador).
  const [largura, setLarguraState] = useState(() => { try { return Number(localStorage.getItem(storageKey('resolucao-prototipo'))) || RESOLUCAO_PADRAO } catch { return RESOLUCAO_PADRAO } })
  const setLargura = (v: number) => { setLarguraState(v); try { localStorage.setItem(storageKey('resolucao-prototipo'), String(v)) } catch { /* sem armazenamento */ } }
  // Resolução do modo Mobile (largura do aparelho); lembrada no navegador.
  const [aparelhoMobile, setAparelhoMobileState] = useState<PresetMobile['id']>(() => { try { const v = localStorage.getItem(storageKey('aparelho-mobile')); return RESOLUCOES_MOBILE.find((r) => r.id === v)?.id ?? RESOLUCAO_MOBILE_PADRAO } catch { return RESOLUCAO_MOBILE_PADRAO } })
  const setAparelhoMobile = (v: PresetMobile['id']) => { setAparelhoMobileState(v); try { localStorage.setItem(storageKey('aparelho-mobile'), v) } catch { /* sem armazenamento */ } }
  const telaMobile = RESOLUCOES_MOBILE.find((r) => r.id === aparelhoMobile) ?? RESOLUCOES_MOBILE[1]
  const [aparelhoTablet, setAparelhoTabletState] = useState<PresetTablet['id']>(() => { try { const v = localStorage.getItem(storageKey('aparelho-tablet')); return RESOLUCOES_TABLET.find((r) => r.id === v)?.id ?? RESOLUCAO_TABLET_PADRAO } catch { return RESOLUCAO_TABLET_PADRAO } })
  const setAparelhoTablet = (v: PresetTablet['id']) => { setAparelhoTabletState(v); try { localStorage.setItem(storageKey('aparelho-tablet'), v) } catch { /* sem armazenamento */ } }
  const telaTablet = RESOLUCOES_TABLET.find((r) => r.id === aparelhoTablet) ?? RESOLUCOES_TABLET[0]
  // Aparelho exibido (Tablet ou Mobile): tela lógica e moldura; a moldura encolhe para caber na área disponível.
  const aparelho = device === 'desktop' ? null : device === 'tablet' ? telaTablet : telaMobile
  const areaAparelhoRef = useRef<HTMLDivElement>(null)
  const [areaAparelho, setAreaAparelho] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = areaAparelhoRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setAreaAparelho({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [device])
  const escalaAparelho = aparelho && areaAparelho.w && areaAparelho.h ? Math.min(1, areaAparelho.w / (aparelho.largura + 20), areaAparelho.h / (aparelho.altura + 20)) : 1
  // Dropdown de resolução: abre pelo botão de resolução ou ao clicar de novo na opção já ativa (Desktop ou Mobile).
  const [resolucaoAberta, setResolucaoAberta] = useState(false)
  // Largura da coluna lateral: dá para arrastar a borda, só para diminuir (mín. 200px, máx. = padrão 256px); lembrada no navegador.
  const LARG_PAINEL = 256, LARG_PAINEL_MIN = 200
  const [largPainel, setLargPainel] = useState(() => { try { return Math.min(LARG_PAINEL, Math.max(LARG_PAINEL_MIN, Number(localStorage.getItem(storageKey('casca-largura-painel'))) || LARG_PAINEL)) } catch { return LARG_PAINEL } })
  const arrastarPainel = (e: React.PointerEvent) => {
    e.preventDefault()
    const x0 = e.clientX, w0 = largPainel
    let w = w0
    const mover = (ev: PointerEvent) => { w = Math.min(LARG_PAINEL, Math.max(LARG_PAINEL_MIN, w0 + ev.clientX - x0)); setLargPainel(w) }
    const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); try { localStorage.setItem(storageKey('casca-largura-painel'), String(w)) } catch { /* sem armazenamento */ } }
    addEventListener('pointermove', mover)
    addEventListener('pointerup', soltar)
  }
  const [painelMin, setPainelMinState] = useState(() => { try { return localStorage.getItem(storageKey('painel-jornada-min')) !== '0' } catch { return true } })
  const setPainelMin = (v: boolean) => { setPainelMinState(v); try { localStorage.setItem(storageKey('painel-jornada-min'), v ? '1' : '0') } catch { /* sem armazenamento */ } }
  // O tour começa apenas quando a pessoa clica em Play numa jornada.
  const [guia, setGuia] = useState(false)
  const [tourNonce, setTourNonce] = useState(0)
  const estadoInicialPerfil = (p: Profile) => ({ pid: p, jid: (journeys.find((j) => inicio(j) === p) ?? journeys.find((j) => grupoDe(inicio(j)) === grupoDe(p)) ?? FREE).id, step: 0 })
  // Trocar perfil ou subperfil muda a jornada, mas não o dispositivo escolhido (Desktop/Mobile): só abrir uma jornada pede o dela.
  const manterDispositivo = useRef(false)
  // Trocar só o subperfil também não tira o protótipo da tela em que está (a casca só avisa o novo perfil).
  const manterTela = useRef(false)
  const trocarPerfil = (p: Profile) => { setIndicadoresOpen(false); if (p !== pid) manterDispositivo.current = true; setState(estadoInicialPerfil(p)) }
  const linkPerfil = (p: Profile) => {
    const { pid: perfil, jid: jornada } = estadoInicialPerfil(p)
    return `#p=${encodeURIComponent(perfil)}&j=${encodeURIComponent(jornada)}&s=0`
  }
  // Subperfil (ex.: Perfil Exemplo B: Caixa 1): abre a jornada equivalente dele (mesmo título), na mesma etapa; senão, a 1ª dele.
  const trocarSubperfil = (p: Profile) => {
    setIndicadoresOpen(false)
    if (p === pid) return
    manterDispositivo.current = true
    manterTela.current = true
    const eq = journeys.find((j) => inicio(j) === p && j.title === journey.title)
    if (eq) setState({ pid: p, jid: eq.id, step: Math.min(step, eq.steps.length - 1) })
    else trocarPerfil(p)
  }
  const grupo = grupoDe(pid)
  const jornadasDoGrupo = visibleJourneys.filter((j) => grupoDe(inicio(j)) === grupo)
  const iniciarTour = (j: Journey) => {
    setIndicadoresOpen(false)
    doFrame.current = false
    restaurada.current = null
    setState({ pid: inicio(j), jid: j.id, step: 0 })
    setGuia(true)
    setTourNonce((n) => n + 1)
    setJornadaAberta(false)
  }

  // Restaurar dados: confirma num diálogo próprio (confirm() nativo pode ser bloqueado), apaga o que o usuário
  // criou/alterou e recarrega a tela do protótipo, desfazendo também o estado da tela (modais abertas etc.).
  const [restaurar, setRestaurar] = useState<null | 'tela' | 'tudo'>(null)
  const [mapPreview, setMapPreview] = useState<null | { title: string; scenarios: { label: string; path: string; profile?: string }[]; active: number; profile: string; selectedPath?: string }>(null)
  const confirmarRestauracao = () => {
    resetDb(restaurar === 'tela' ? telaData : undefined)
    frame.current?.contentWindow?.location.reload()
    setRestaurar(null)
  }

  // Atalhos: ← etapa anterior, → próxima, F tela cheia (ignora quando o foco está num campo de texto).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (designSystemOpen) {
        if (e.key === 'Escape') { setDesignSystemOpen(false); e.preventDefault() }
        return
      }
      if (analysisActive || componentsOpen || indicadoresOpen) {
        if (e.key === 'Escape') { if (indicadoresOpen) showPrototype(); else closeAnalysis(); e.preventDefault() }
        else if ((e.key === 'i' || e.key === 'I') && traceOpen && traceTab === 'inspecionar') { setMode((current) => current === 'inspect' ? 'view' : 'inspect'); e.preventDefault() }
        return
      }
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const el = e.target as HTMLElement | null
      if (el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))) return
      if (e.key === 'ArrowLeft' && step > 0) go(jid, step - 1)
      else if (e.key === 'ArrowRight' && step < journey.steps.length - 1) go(jid, step + 1)
      else if (e.key === 'f' || e.key === 'F') alternarTelaCheia()
      else if (e.key === 'Escape' && cheia && !document.fullscreenElement) setCheia(false)
      else return
      e.preventDefault()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    // O Fast Refresh reexecuta efeitos. Só uma nova intenção de navegação pode trocar a tela.
    const chave = JSON.stringify([pid, jid, step, guia, tourNonce])
    if (navegacaoAplicada.current === chave) return
    navegacaoAplicada.current = chave
    // Marcas de uma troca de perfil/subperfil: valem só para esta navegação.
    const manterDisp = manterDispositivo.current
    const manterTelaAgora = manterTela.current
    manterDispositivo.current = false
    manterTela.current = false
    history.replaceState(null, '', `#p=${encodeURIComponent(pid)}&j=${jid}&s=${step}`)
    const win = frame.current?.contentWindow
    // Se a etapa mudou porque o usuário navegou dentro do protótipo, não reposiciona a tela.
    if (doFrame.current) {
      doFrame.current = false
      // O hash da casca mudou após a mensagem de rota: mantém o registro sincronizado.
      saveFramePath(win?.location.hash.slice(1) || framePath || current.path)
    } else if (restaurada.current) {
      saveFramePath(restaurada.current)
      restaurada.current = null // recarregou: o protótipo já abre na tela salva
    } else if (journey.dispositivo && journey.dispositivo !== device && (!manterDisp || journey.somenteDesktop)) {
      // A jornada pede outro dispositivo: recarrega o protótipo nele, já na tela da etapa.
      saveFramePath(current.path)
      setDevice(journey.dispositivo, current.path)
    } else if (manterTelaAgora) {
      // Troca de subperfil: o protótipo continua na tela atual, só o registro da tela é atualizado.
      const atual = win?.location.hash.slice(1)
      if (atual) saveFramePath(atual)
    } else if (win) {
      // A casca mandou o protótipo para esta rota: ignora os ecos de rota por um instante (evita pular de etapa
      // quando a mesma rota aparece em mais de uma etapa ou quando uma modal fecha sozinha).
      navegouAte.current = Date.now() + 1500
      saveFramePath(current.path)
      win.location.hash = current.path
      // Guia: ao navegar pelo fluxograma, destaca o foco da etapa e explica o passo (overlay no protótipo).
      if (guia && journey.id) {
        const tour: TourMsg = { focus: current.focus, title: current.title, note: current.note, action: current.action, result: current.result, availability: current.availability, index: step, total: journey.steps.length, profile, color: profileDef.color, last: step === journey.steps.length - 1 }
        const t = setTimeout(() => win.postMessage({ src: 'protoshell-guia', type: 'tour', tour }, location.origin), 450)
        return () => clearTimeout(t)
      }
      win.postMessage({ src: 'protoshell-guia', type: 'tour', tour: null }, location.origin)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pid, jid, step, current.path, guia, tourNonce])

  // "Próxima etapa" clicada no cartão do guia (dentro do protótipo).
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.data?.src !== 'protoshell-tour') return
      if (e.data.type === 'next') setState((st) => ({ ...st, step: Math.min(st.step + 1, stepsRef.current.length - 1) }))
      if (e.data.type === 'stop') setGuia(false)
    }
    addEventListener('message', on)
    return () => removeEventListener('message', on)
  }, [])

  useEffect(() => {
    const onHash = () => setState(readHash())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const screenPins = pins
    .filter((p) => p.screen === screen)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((p, i) => ({ ...p, n: i + 1 }))
  const comentariosTela = screenPins.filter((p) => p.text.trim().length > 0).length
  const framePins = screenPins.filter((p) => !p.scope || p.scope === 'elemento')

  // Recebe do protótipo: rota atual, ponto clicado no modo anotar, pino selecionado.
  useEffect(() => {
    const onMsg = (e: MessageEvent<ToShell>) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow || e.data?.src !== 'protoshell-frame') return
      const m = e.data
      if (m.type === 'route') {
        setFramePath(m.path)
        setInspected((current) => current?.path === m.path.split('?')[0] ? current : null)
        saveFramePath(m.path)
        setScreen(m.screen)
        if (Date.now() < navegouAte.current) return
        // Destaque do fluxograma acompanha a tela vista: rota exata da etapa; senão, a mesma tela (padrão da rota).
        const steps = stepsRef.current
        // A rota completa preserva seções e filtros; o padrão da tela considera só o caminho.
        const caminho = (p: string) => p.split('?')[0]
        const padrao = new RegExp(`^${m.screen.replace(/:[^/]+/g, '[^/]+')}$`)
        // A mesma rota pode aparecer em mais de uma etapa (ex.: a lista no início e, no fim, com o item criado; ou
        // várias etapas na mesma tela com ?aba=): escolhe a ocorrência mais próxima da etapa atual, preferindo as seguintes.
        const exatas = steps.map((x, k) => (x.path === m.path ? k : -1)).filter((k) => k >= 0)
        const candidatas = exatas.length ? exatas : steps.map((x, k) => (padrao.test(caminho(x.path)) ? k : -1)).filter((k) => k >= 0)
        if (candidatas.length)
          setState((st) => {
            if (candidatas.includes(st.step)) return st
            const i = candidatas.find((k) => k > st.step) ?? candidatas[candidatas.length - 1]
            doFrame.current = true
            return { ...st, step: i }
          })
        setDraft(null)
        setActive(null)
      } else if (m.type === 'pick') {
        setDraft({ selector: m.selector, x: m.x, y: m.y, px: m.px, py: m.py })
        setMode('view')
        setPanel(true)
      } else if (m.type === 'pin-move') {
        const source = e.source as Window | null
        void movePin(m.id, m.screen, m.anchor).then((pin) => {
          setActive(pin.id)
          source?.postMessage({ src: 'protoshell-shell', type: 'pin-move-result', id: m.id }, location.origin)
        }).catch((error: unknown) => {
          source?.postMessage({ src: 'protoshell-shell', type: 'pin-move-result', id: m.id, error: error instanceof Error ? error.message : 'Não foi possível salvar a posição. Tente novamente.' }, location.origin)
        })
      } else if (m.type === 'select') {
        setActive(m.id)
        setPanel(true)
      } else if (m.type === 'dismiss-pin') {
        setActive(null)
      } else if (m.type === 'inspect') {
        setInspected({ path: m.path, label: m.label, tag: m.tag, text: m.text, selector: m.selector, auto: m.auto, styles: m.styles })
        setInspectTarget(null)
        setTraceTab('inspecionar')
        setTraceOpen(true)
        setPainelMin(false)
      } else if (m.type === 'inspect-open-screen') {
        setInspectTarget({ path: m.path, label: m.label })
        if (frame.current?.contentWindow) frame.current.contentWindow.location.hash = m.path
      } else if (m.type === 'inspect-toggle') {
        setMode((current) => current === 'inspect' ? 'view' : 'inspect')
      } else if (m.type === 'component-select') {
        setSelectedComponent({ kind: m.kind, id: m.id })
      } else if (m.type === 'orphans') setOrphans(m.ids)
      else if (m.type === 'cancel') setMode('view')
    }
    addEventListener('message', onMsg)
    return () => removeEventListener('message', onMsg)
  }, [])

  // Envia ao protótipo o que desenhar.
  useEffect(() => {
    const draftPin = draft && { id: 'draft', screen, kind: 'requisito' as PinKind, text: '', createdAt: '', n: 0, ...draft }
    // Pinos só na visão desktop: nas outras o layout muda e as posições não batem.
    const frameMode = mode === 'add' ? 'add' : componentsOpen ? 'components' : traceOpen && traceTab === 'inspecionar' && mode === 'inspect' ? 'inspect' : mode === 'off' ? 'off' : 'view'
    const msg: ToFrame = { src: 'protoshell-shell', profile, mode: !modoApresentacao && device === 'desktop' ? frameMode : 'off', pins: draftPin ? [...framePins, draftPin] : framePins, active, inspectCards, inspectTarget, inspectShortcutEnabled: traceOpen && traceTab === 'inspecionar', componentTarget: componentsOpen ? selectedComponent : null, traceTargets: traceOpen && traceTab === 'requisitos-tela' ? traceHighlight : null }
    frame.current?.contentWindow?.postMessage(msg, location.origin)
  })

  const createPin = (kind: PinKind, text: string, author?: string, scope: PinScope = 'elemento', context?: string) => {
    const anchor = scope === 'elemento' ? draft : null
    const pin: Pin = { id: crypto.randomUUID(), screen, selector: anchor?.selector ?? (scope === 'modal' ? `modal:${context ?? ''}` : 'tela'), x: anchor?.x ?? 0, y: anchor?.y ?? 0, ...(anchor?.px !== undefined ? { px: anchor.px } : {}), ...(anchor?.py !== undefined ? { py: anchor.py } : {}), scope, ...(context ? { context } : {}), kind, text, author, createdAt: new Date().toISOString() }
    addPin(pin)
    setDraft(null)
    setActive(pin.id)
  }



  // ===== Modo de apresentação (link para o cliente) =====
  // Topo com o nome do projeto e pílulas de Perfil, Tela e Versão e situação; protótipo ao centro (moldura de navegador
  // ou do aparelho); Jornadas num painel lateral; barra de etapas com Anterior, Próxima e Explicar na tela.
  // Sem nenhuma ferramenta interna da casca. A Documentação por HU da Casca do Optimiz.ai não foi trazida
  // (depende da rastreabilidade por HU).
  if (modoApresentacao) {
    const abrirTela = (path: string) => { if (frame.current?.contentWindow) frame.current.contentWindow.location.hash = path }
    // Link do cliente: só as telas do produto; fora as da casca (exemplos), o índice interno do projeto (grupo Sistema) e as ocultas.
    const visiveis = screens.filter((tela) => !tela.hidden && perfilPode(tela.profiles, profile))
    const doProduto = visiveis.filter((tela) => !caminhosDaCasca.has(tela.path) && tela.group !== 'Sistema')
    const telasDoPerfil = doProduto.length > 0 ? doProduto : visiveis
    const pilula = 'inline-flex h-8 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 text-[13px] font-medium text-white hover:bg-white/10 aria-pressed:border-white/40 aria-pressed:bg-white/15'
    const comAparelho = !!aparelho
    return (
      <div className="dark flex h-svh flex-col bg-[#0b0c0e] text-foreground" data-presentation>
        <header className="flex shrink-0 flex-wrap items-center gap-2 px-3 py-2">
          <span className="mr-1 flex items-center gap-2 text-sm font-semibold text-white"><Presentation className="size-4 opacity-70" aria-hidden />{appProduct}</span>
          <DropdownMenu>
            <DropdownMenuTrigger render={<button type="button" className={pilula} aria-label={`Perfil: ${grupoDe(profile)}`} />}>
              <span className="size-2 rounded-full" style={{ background: profileDef.color }} aria-hidden />{grupoDe(profile)}<ChevronDown className="size-3.5 opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="dark w-48">
              {grupos.map((g) => <DropdownMenuItem key={g} onClick={() => trocarPerfil(membros(g)[0].name)}><span className="size-2 rounded-full" style={{ background: membros(g)[0]?.color }} />{g}</DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
          {subperfis.length > 1 && <DropdownMenu>
            <DropdownMenuTrigger render={<button type="button" className={pilula} aria-label={`Subperfil: ${subDe(profile) ?? profile}`} />}>
              <span className="size-2 rounded-full" style={{ background: profileDef.color }} aria-hidden /><span className="max-w-48 truncate">{subDe(profile) ?? profile}</span><ChevronDown className="size-3.5 opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="dark min-w-56">
              {subperfis.map((m) => <DropdownMenuItem key={m.name} className={cn(m.name === profile && 'font-semibold')} onClick={() => trocarSubperfil(m.name)}><span className="size-2 rounded-full" style={{ background: m.color }} />{subDe(m.name) ?? m.name}</DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>}
          <DropdownMenu>
            <DropdownMenuTrigger render={<button type="button" className={pilula} aria-label={`Tela: ${areaName}`} />}>
              <span className="max-w-48 truncate">{areaName}</span><ChevronDown className="size-3.5 opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="dark w-60">
              {telasDoPerfil.map((tela) => <DropdownMenuItem key={tela.path} className={cn(tela.path === screen && 'font-semibold')} onClick={() => abrirTela(tela.path)}>{tela.title}</DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
          {(apresentacao.versao || apresentacao.situacao) && <DropdownMenu>
            <DropdownMenuTrigger render={<button type="button" className={pilula} aria-label="Versão e situação do protótipo" />}>
              {apresentacao.versao && <span>Versão {apresentacao.versao}</span>}
              {apresentacao.situacao && <span className="flex items-center gap-1 text-sky-300"><ClipboardCheck className="size-3.5" aria-hidden />{apresentacao.situacao}</span>}
              <ChevronDown className="size-3.5 opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="dark w-72 p-3 text-xs">
              <p className="font-semibold text-foreground">{appProduct}{apresentacao.versao ? ` · versão ${apresentacao.versao}` : ''}</p>
              {apresentacao.situacao && <p className="mt-1 text-muted-foreground">Situação: {apresentacao.situacao}</p>}
              <p className="mt-2 leading-relaxed text-muted-foreground">Protótipo navegável com dados fictícios e interações simuladas. Nada do que for feito aqui é gravado.</p>
              {apresentacao.senhaHash && <DropdownMenuItem className="mt-2" onClick={() => { encerrarAcesso(); location.reload() }}><LogOut /> Encerrar acesso</DropdownMenuItem>}
            </DropdownMenuContent>
          </DropdownMenu>}
          <div className="ml-auto flex items-center gap-2">
            {/* Dispositivo: o cliente escolhe como ver o protótipo (o link já abre no dispositivo definido na casca) */}
            <div role="radiogroup" aria-label="Dispositivo" className="flex h-8 shrink-0 items-center rounded-md border border-white/15 bg-white/5 p-0.5">
              {([{ id: 'desktop', rotulo: 'Desktop', Icone: Monitor }, { id: 'tablet', rotulo: 'Tablet', Icone: Tablet }, { id: 'mobile', rotulo: 'Mobile', Icone: Smartphone }] as const).map(({ id, rotulo, Icone }) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={device === id}
                  disabled={somenteDesktop && id !== 'desktop'}
                  title={somenteDesktop && id !== 'desktop' ? `${rotulo} indisponível: esta área só tem versão Desktop` : `Ver em ${rotulo.toLowerCase()}`}
                  onClick={() => { if (device !== id) setDevice(id, shownPath) }}
                  className={cn('flex h-full items-center gap-1.5 rounded-[5px] px-2 text-xs font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-40', device === id ? 'bg-white text-black' : 'text-white/70 hover:bg-white/10 hover:text-white')}
                >
                  <Icone className="size-3.5" /><span className="max-sm:sr-only">{rotulo}</span>
                </button>
              ))}
            </div>
            <button type="button" className={pilula} aria-pressed={jornadaAberta} onClick={() => setJornadaAberta((v) => !v)}><ListChecks className="size-4" /> Jornadas<span className="rounded bg-white/15 px-1.5 text-[11px] tabular-nums">{jornadasDoGrupo.length}</span></button>
          </div>
        </header>
        <div className="relative flex min-h-0 flex-1">
          <main className="flex min-w-0 flex-1 flex-col gap-2 px-2 pb-2 sm:px-3">
            {comAparelho && aparelho ? (
              <div ref={areaAparelhoRef} className="flex min-h-0 flex-1 justify-center overflow-hidden">
                <div className="shrink-0 transition-all duration-300 ease-out" style={{ width: (aparelho.largura + 20) * escalaAparelho, height: (aparelho.altura + 20) * escalaAparelho }}>
                  <div ref={frameRef} className={cn('flex flex-col bg-[#5b5f66] p-2.5 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)]', device === 'tablet' ? 'rounded-[1.75rem]' : 'rounded-[2.5rem]')} style={{ width: aparelho.largura + 20, height: aparelho.altura + 20, transform: escalaAparelho < 1 ? `scale(${escalaAparelho})` : undefined, transformOrigin: 'top left' }}>
                    <div className={cn('relative flex min-h-0 flex-1 flex-col overflow-hidden bg-background ring-1 ring-black/60', device === 'tablet' ? 'rounded-[1.25rem]' : 'rounded-[2rem]')}>
                      <ScaledFrame ref={frame} src={src} scaled={false} largura={largura} designOpen={false} designAnchor={null} />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Moldura de navegador: o protótipo ocupa a área principal.
              <div ref={frameRef} className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl bg-[#5b5f66] p-1.5 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)]">
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-background">
                  <div className="flex shrink-0 items-center gap-3 border-b border-neutral-200 bg-neutral-100 px-3 py-1.5">
                    <div className="flex gap-1.5" aria-hidden><span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" /></div>
                    <div className="flex gap-2 text-neutral-400" aria-hidden><ChevronLeft className="size-4" /><ChevronRight className="size-4" /></div>
                    <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs text-neutral-500"><Lock className="size-3 shrink-0" /><span className="truncate">{APP_HOST}<span className="text-neutral-900">{addressPath(shownPath)}</span></span></div>
                  </div>
                  <div className="relative flex min-h-0 flex-1 flex-col bg-white">
                    <ScaledFrame ref={frame} src={src} scaled largura={largura} designOpen={false} designAnchor={null} />
                  </div>
                </div>
              </div>
            )}
            {/* Barra de etapas da jornada */}
            {journey.id !== FREE.id && <div className="flex shrink-0 flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#16181c] px-3 py-2">
              <span className="min-w-0 flex-1 truncate text-sm"><span className="text-muted-foreground">Etapa {step + 1} de {journey.steps.length} · </span><span className="font-medium text-white">{current.title}</span></span>
              <Button size="sm" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" disabled={step === 0} motivo="Esta é a primeira etapa" onClick={() => go(jid, step - 1)}><ChevronLeft /> Anterior</Button>
              <Button size="sm" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" onClick={() => { setGuia(true); setTourNonce((n) => n + 1) }}><Sparkles /> Explicar na tela</Button>
              <Button size="sm" className="text-white hover:opacity-90" style={{ background: profileDef.color }} disabled={step === journey.steps.length - 1} motivo="Esta é a última etapa" onClick={() => go(jid, step + 1)}>Próxima <ChevronRight /></Button>
            </div>}
          </main>
          {jornadaAberta && <aside aria-label="Jornadas" className="mr-2 mb-2 flex min-h-0 w-[380px] max-w-full shrink-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#16181c] sm:mr-3 max-lg:absolute max-lg:inset-y-0 max-lg:right-0 max-lg:z-20 max-lg:m-0 max-lg:rounded-none max-lg:shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-2.5">
              <h2 className="text-sm font-semibold">Jornadas</h2>
              <Button size="icon-sm" variant="ghost" aria-label="Fechar jornadas" tooltip="Fechar" onClick={() => setJornadaAberta(false)}><X /></Button>
            </div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
              <p className="text-xs leading-relaxed text-muted-foreground">Cada jornada mostra um uso do produto, etapa por etapa. Escolha uma etapa para abrir a tela, ou use o botão de play para ver o tour com o destaque no protótipo.</p>
              {jornadasDoGrupo.length === 0 && <p className="text-xs text-muted-foreground">Sem jornadas para este perfil.</p>}
              {jornadasDoGrupo.map((j) => <div key={j.id} className={cn('rounded-lg border border-white/10 p-1', jid === j.id && 'bg-white/10')}>
                <div className="flex items-center gap-1">
                  <button type="button" className="min-w-0 flex-1 rounded-md px-1.5 py-1 text-left text-xs hover:bg-white/10" onClick={() => { setGuia(false); go(j.id, 0) }}>
                    <span className="block truncate font-medium">{numero(j.id)}. {j.title}</span>
                    <span className="block truncate text-[10px] text-muted-foreground">{j.steps.length} {j.steps.length === 1 ? 'etapa' : 'etapas'}</span>
                  </button>
                  <Button size="icon-sm" variant="ghost" className="shrink-0" aria-label={`Iniciar tour guiado: ${j.title}`} tooltip={`Iniciar tour guiado: ${j.title}`} onClick={() => { iniciarTour(j); setJornadaAberta(true) }}><Play /></Button>
                </div>
                {jid === j.id && <div className="mt-1 space-y-2 border-t border-white/10 px-1 pt-2">
                  {j.description && <p className="px-0.5 text-xs leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">Objetivo: </span>{j.description}</p>}
                  <ol className="grid min-w-0 gap-1 rounded-md bg-background p-1.5">
                    {j.steps.map((st, i) => {
                      const cor = profileOf(st.profile ?? j.profile).color
                      const atual = i === step
                      return <li key={i}><button type="button" onClick={() => go(j.id, i)} aria-current={atual ? 'step' : undefined} className={cn('flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-xs transition-colors hover:brightness-125', atual ? 'font-medium text-white' : 'text-foreground/85')} style={{ borderColor: cor, background: atual ? cor : `${cor}33` }}>
                        <span className="w-4 shrink-0 text-[10px] tabular-nums opacity-70">{i + 1}</span>
                        <span className="min-w-0 flex-1">{st.title}</span>
                        {st.availability === 'previsto' && <CircleDashed className="size-3 shrink-0 opacity-80" aria-label="Previsto" />}
                      </button></li>
                    })}
                  </ol>
                  {j.steps[step] && <StepDetail step={j.steps[step]} index={step} total={j.steps.length} />}
                </div>}
              </div>)}
            </div>
          </aside>}
        </div>
      </div>
    )
  }

  // `dark` escurece os tokens só na casca; o protótipo no iframe não é afetado.
  return (
    <div className="shell-canvas dark relative flex h-svh text-foreground">
        {/* Coluna lateral da casca: ferramentas, incluindo a navegação por jornadas dentro de Design. */}
        {!cheia && (painelMin ? (
          <aside className="flex w-12 shrink-0 flex-col items-center gap-1.5 border-r border-white/10 py-3">
            <Button size="icon-sm" variant="outline" aria-label="Expandir painel" tooltip="Expandir painel" title="Expandir painel" onClick={() => setPainelMin(false)}><ChevronRight /></Button>
            <span className="my-1 size-2 rounded-full" style={{ background: profileOf(pid).color }} title={pid} />
            <Button size="icon-sm" variant="outline" aria-label="Etapa anterior (←)" tooltip="Etapa anterior (←)" title="Etapa anterior (←)" disabled={step === 0} motivo="Esta é a primeira etapa" onClick={() => go(jid, step - 1)}><ChevronUp /></Button>
            <Button size="icon-sm" className="text-white hover:opacity-90" style={{ background: profileDef.color }} aria-label="Próxima etapa (→)" tooltip="Próxima etapa (→)" title="Próxima etapa (→)" disabled={step === journey.steps.length - 1} motivo="Esta é a última etapa" onClick={() => go(jid, step + 1)}><ChevronDown /></Button>
          </aside>
        ) : (
          <aside className="casca-painel relative flex shrink-0 flex-col gap-3 overflow-y-auto border-r border-white/10 p-3" style={{ width: largPainel }}>
            {/* Alça de redimensionar (só diminui a partir do padrão) */}
            <div role="separator" aria-label="Redimensionar painel" title="Arraste para diminuir o painel" onPointerDown={arrastarPainel} className="absolute top-0 right-0 z-10 h-full w-1.5 cursor-col-resize hover:bg-white/20" />
            <div className="flex items-center justify-between gap-2 px-1 py-1">
              {/* Nome do projeto = seletor do projeto carregado na casca (src/projetos) */}
              <h1 className="min-w-0 flex-1"><ProjectSelect /></h1>
              <Button size="icon-sm" variant="outline" aria-label="Recolher painel" tooltip="Recolher painel" title="Recolher painel" onClick={() => setPainelMin(true)}><PanelLeftClose /></Button>
            </div>
            <div className="casca-grupo grid rounded-xl border p-2">
              <Button size="sm" variant="ghost" className="justify-start" aria-pressed={!designSystemOpen && !analysisActive && !componentsOpen && !indicadoresOpen && !jornadaAberta} onClick={showPrototype}>
                <Monitor /> Protótipo <ChevronRight className="ml-auto" />
              </Button>
            </div>
            <div className="casca-grupo grid gap-1 rounded-xl border p-3">
              <span className="px-1.5 pt-0.5 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Design</span>
              <Button size="sm" variant="ghost" title={designSystemOpen ? 'Voltar ao protótipo' : 'Abrir o Design System do projeto'} aria-pressed={designSystemOpen} onClick={() => { setIndicadoresOpen(false); setDesignAnchor(null); setDesignSystemOpen((open) => !open); closeAnalysis(); setJornadaAberta(false) }}>
                <Palette /> Design System <ChevronRight className="ml-auto" />
              </Button>
              <Button size="sm" variant="ghost" aria-pressed={traceOpen && traceTab === 'emails'} onClick={() => openAnalysis('emails')}><Mail /> Templates de e-mail</Button>
              <Button size="sm" variant="ghost" aria-expanded={jornadaAberta} onClick={() => { closeAnalysis(); setJornadaAberta(true) }}>
                <ListChecks /> Jornada <ChevronRight className="ml-auto" />
              </Button>
              {jornadaAberta && <div className="casca-jornada-overlay">
                <div className="flex shrink-0 items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-sm font-semibold">Jornada</span>
                  <Button size="icon-sm" variant="ghost" className="casca-jornada-close" aria-label="Fechar jornadas" tooltip="Fechar jornadas" title="Fechar jornadas" onClick={() => setJornadaAberta(false)}><X /></Button>
                </div>
          {/* Dois selects: primeiro o perfil, depois as jornadas que esse perfil inicia */}
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2">
            <label className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-1">
            <span className="pl-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Perfil</span>
            <Select value={grupo} onValueChange={(v) => { if (v) { setGuia(false); trocarPerfil(membros(v as string)[0].name) } }}>
              <SelectTrigger size="sm" className="w-full">
                <SelectValue>
                  {(v: string) => (
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ background: membros(v)[0]?.color }} />
                      {v}
                    </span>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="dark min-w-56" alignItemWithTrigger={false} searchable={false}>
                {grupos.map((g) => {
                  const n = visibleJourneys.filter((j) => grupoDe(inicio(j)) === g).length
                  return (
                    <SelectItem key={g} value={g}>
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="flex items-center gap-1.5">
                          <span className="size-2 rounded-full" style={{ background: membros(g)[0]?.color }} />
                          {g}
                        </span>
                        <span className="shrink-0 rounded bg-white/10 px-1.5 text-[10px] tabular-nums text-muted-foreground">{n} {n === 1 ? 'jornada' : 'jornadas'}</span>
                      </span>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
            </label>
            <div className="grid min-w-0 gap-1">
              <span className="pl-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Jornadas do perfil</span>
              {jornadasDoGrupo.length === 0 && <p className="px-1.5 py-2 text-xs text-muted-foreground">Sem jornadas para este perfil.</p>}
              {jornadasDoGrupo.map((j) => <div key={j.id} className={cn('rounded-lg border border-white/10 p-1', jid === j.id && 'bg-white/10')}>
                <div className="flex items-center gap-1">
                  <button type="button" className="min-w-0 flex-1 rounded-md px-1.5 py-1 text-left text-xs hover:bg-white/10" onClick={() => { setGuia(false); go(j.id, 0) }}>
                    <span className="block truncate font-medium">{numero(j.id)}. {j.title}</span>
                    <span className="block truncate text-[10px] text-muted-foreground">{subDe(inicio(j)) ?? inicio(j)} · {j.steps.length} {j.steps.length === 1 ? 'etapa' : 'etapas'}</span>
                  </button>
                  <Button size="icon-sm" variant="ghost" className="casca-tour-play shrink-0" aria-label={`Iniciar tour guiado: ${j.title}`} tooltip={`Iniciar tour guiado: ${j.title}`} title={`Iniciar tour guiado: ${j.title}`} onClick={() => iniciarTour(j)}><Play /></Button>
                </div>
                {jid === j.id && <div className="mt-1 space-y-2 border-t border-white/10 px-1 pt-2">
                  {j.description && <p className="px-0.5 text-xs leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">Objetivo: </span>{j.description}</p>}
                  {guia && <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-xs">
                    <span className="flex items-center gap-1.5"><Sparkles className="size-3.5" /> Tour guiado em andamento</span>
                    <Button size="icon-xs" variant="ghost" className="casca-tour-stop shrink-0" aria-label="Encerrar tour guiado" tooltip="Encerrar tour guiado" title="Encerrar tour guiado" onClick={() => setGuia(false)}><Square /></Button>
                  </div>}
                  <span className="block pl-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Etapas</span>
                  <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-1 rounded-md bg-background p-1.5">
                    {j.steps.map((st, i) => {
                      const atual = j.id === jid && i === step
                      const cor = profileOf(st.profile ?? j.profile).color
                      return <button
                        key={i}
                        type="button"
                        onClick={() => go(j.id, i)}
                        title={st.note}
                        className={cn('flex items-center gap-2 rounded-md border px-2 py-1.5 text-left text-xs transition-colors hover:brightness-125', atual ? 'font-medium text-white' : 'text-foreground/85')}
                        style={{ borderColor: cor, background: atual ? cor : `${cor}33` }}
                      >
                        <span className="w-4 shrink-0 text-[10px] tabular-nums opacity-70">{i + 1}</span>
                        <span className="min-w-0 flex-1">{st.title}<span className="block text-[10px] opacity-70">{st.profile ?? j.profile}</span></span>
                        {st.availability === 'previsto' && <CircleDashed className="size-3 shrink-0 opacity-80" aria-label="Previsto" />}
                      </button>
                    })}
                  </div>
                  {j.steps[step] && <StepDetail step={j.steps[step]} index={step} total={j.steps.length} />}
                </div>}
              </div>)}
            </div>
          </div>
              </div>}
            </div>
            <div className="casca-grupo grid gap-1 rounded-xl border p-3">
              <span className="px-1.5 pt-0.5 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Análise</span>
              <Button size="sm" variant="ghost" aria-pressed={traceOpen && traceTab === 'inspecionar'} onClick={() => openAnalysis('inspecionar')}><FileSearch /> Inspecionar metadados</Button>
              <Button size="sm" variant="ghost" aria-pressed={traceOpen && traceTab === 'nucleo'} onClick={() => openAnalysis('nucleo')}><Workflow /> Mapa de processos</Button>
              <Button size="sm" variant="ghost" aria-pressed={actorPermissionsOpen} onClick={openActorPermissions}><ShieldCheck /> Atores e Permissões</Button>
            </div>
            <div className="casca-grupo grid gap-1 rounded-xl border p-3">
              <span className="px-1.5 pt-0.5 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Base de conhecimento</span>
              <Button size="sm" variant="ghost" aria-pressed={coreOpen} onClick={openCore}><BookOpenCheck /> Guia das fontes</Button>
              <Button size="sm" variant="ghost" aria-pressed={markdownOpen} onClick={openMarkdown}><FileText /> Arquivos Markdown</Button>
            </div>
            <div className="casca-grupo grid gap-1 rounded-xl border p-3">
              <span className="px-1.5 pt-0.5 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Apresentação</span>
              <Button size="sm" variant="ghost" aria-pressed={presentationOpen} onClick={openPresentation}><Presentation /> Apresentação do MVP</Button>
            </div>
            <div className="casca-grupo grid gap-1 rounded-xl border p-3">
              <span className="px-1.5 pt-0.5 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Feedback</span>
              {canEdit && <Button size="sm" variant="ghost" aria-pressed={mode === 'add'} onClick={() => setMode(mode === 'add' ? 'view' : 'add')}><MessageSquarePlus /> {mode === 'add' ? 'Parar de anotar' : 'Anotar'}</Button>}
              <Button size="sm" variant="ghost" aria-label={`Anotações da tela atual: ${comentariosTela} comentário${comentariosTela === 1 ? '' : 's'}`} aria-pressed={panel} onClick={() => setPanel(!panel)}><MessageSquareText /> Anotações <span className="ml-auto rounded-full bg-muted px-1.5 text-xs tabular-nums">{comentariosTela}</span></Button>
            </div>
            <div className="casca-grupo grid gap-1 rounded-xl border p-3">
              <span className="px-1.5 pt-0.5 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Indicadores</span>
              <Button size="sm" variant="ghost" aria-pressed={indicadoresOpen} onClick={openIndicators}><Monitor /> Telas</Button>
            </div>
          </aside>
        ))}
      <main className={cn('relative flex min-w-0 flex-1', sideWorkspace ? 'flex-row' : 'flex-col')}>
        {/* Faixa na cor do perfil: largura toda da área do protótipo (não passa por cima do menu lateral da casca); as abas de Área/Subperfil ficam penduradas nela */}
        <div className={cn('min-h-0 min-w-0 flex-1', (!analysisActive && !indicadoresOpen) || sideWorkspace ? 'flex' : 'hidden')}>
          <div className={cn('flex min-h-0 min-w-0 flex-1 justify-center', designSystemOpen || knowledgeOpen ? 'overflow-hidden p-0' : 'overflow-auto px-2 pb-0')}>
            <div className="relative flex h-full min-h-0 flex-col transition-[width]" style={{ width: devices.find((d) => d.id === device)!.width, maxWidth: designSystemOpen || knowledgeOpen ? 'none' : largura + 48 }}>
            {/* Perfil da etapa atual, separado do topo */}
            {(!analysisActive || sideWorkspace) && !designSystemOpen && <div className="mt-3 mb-3 flex items-start gap-2">
              {/* Troca de perfil: abre a 1ª jornada iniciada por ele, na 1ª etapa */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button
                      className="flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1 text-sm font-semibold whitespace-nowrap text-white"
                      style={{ background: profileDef.color }}
                    />
                  }
                >
                  <span className="font-normal opacity-80">Perfil:</span> {grupoDe(profile)} <ChevronDown className="size-3.5 opacity-80" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="dark w-48">
                  {grupos.map((g) => {
                    const perfilInicial = membros(g)[0].name
                    return <div key={g} className="flex items-center gap-1">
                      <DropdownMenuItem className="min-w-0 flex-1" onClick={() => trocarPerfil(perfilInicial)}>
                        <span className="size-2 rounded-full" style={{ background: membros(g)[0]?.color }} />
                        {g}
                      </DropdownMenuItem>
                      <Button size="icon-xs" variant="ghost" className="shrink-0" aria-label={`Abrir ${g} em nova aba`} tooltip={`Abrir ${g} em nova aba`} render={<a href={linkPerfil(perfilInicial)} target="_blank" rel="noopener noreferrer" />} nativeButton={false}>
                        <ExternalLink />
                      </Button>
                    </div>
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
              {/* Subperfis do perfil, selecionados pelo mesmo padrão de campo do protótipo */}
              {subperfis.length > 1 && <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Subperfil:</span>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<button type="button" aria-label="Selecionar subperfil" className="flex h-7 min-w-40 items-center justify-between gap-2 rounded-md border px-2.5 text-sm" style={{ borderColor: `${profileDef.color}88`, backgroundColor: `${profileDef.color}1a`, color: profileDef.color }} />}>
                    {subDe(profile) ?? profile}{profileDef.avaliacao ? ' · Em avaliação' : ''}<ChevronDown className="size-4 shrink-0" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="dark min-w-56" align="start">
                    {subperfis.map((m) => <div key={m.name} className="flex items-center gap-1">
                      <DropdownMenuItem className="min-w-0 flex-1" onClick={() => trocarSubperfil(m.name)}>
                        <span className="size-2 rounded-full" style={{ background: m.color }} />{subDe(m.name)}{m.avaliacao && <span className="text-[10px] text-muted-foreground">Em avaliação</span>}
                      </DropdownMenuItem>
                      <Button size="icon-xs" variant="ghost" className="shrink-0" aria-label={`Abrir ${subDe(m.name) ?? m.name} em nova aba`} tooltip={`Abrir ${subDe(m.name) ?? m.name} em nova aba`} render={<a href={linkPerfil(m.name)} target="_blank" rel="noopener noreferrer" />} nativeButton={false}><ExternalLink /></Button>
                    </div>)}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>}
              <div className="ml-auto shrink-0">
                <ScreenStateSelect path={shownPath} profile={profile} onSelect={(path) => {
                  if (frame.current?.contentWindow) frame.current.contentWindow.location.hash = path
                }} contentClassName="dark" />
              </div>
              {/* Navegação entre etapas, com atalhos ← e →: fica no painel de jornada; aqui só em tela cheia (painel escondido) */}
              {cheia && <div className="flex items-center gap-2 pt-1.5">
                <span className="mr-1 text-xs text-muted-foreground">
                    {journey.title} · <span className="tabular-nums">{step + 1}/{journey.steps.length}</span> {current.title}
                  </span>
                <Button variant="outline" size="sm" style={{ borderColor: profileDef.color, color: profileDef.color }} disabled={step === 0} motivo="Esta é a primeira etapa" onClick={() => go(jid, step - 1)}>
                  <ChevronLeft /> Anterior <kbd className="ml-1 rounded border border-current px-1 font-mono text-[10px] leading-4 opacity-70">←</kbd>
                </Button>
                <Button size="sm" className="text-white hover:opacity-90" style={{ background: profileDef.color }} disabled={step === journey.steps.length - 1} motivo="Esta é a última etapa" onClick={() => go(jid, step + 1)}>
                  Próxima <kbd className="ml-1 rounded border border-white/60 px-1 font-mono text-[10px] leading-4">→</kbd> <ChevronRight />
                </Button>
              </div>}
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button size="icon-sm" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" aria-label="Restaurar dados" tooltip="Restaurar dados" title="Restaurar dados" />}>
                  <RotateCcw />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="dark w-56">
                  <DropdownMenuItem disabled={!telaData?.length} onClick={() => setRestaurar('tela')}>Somente desta tela</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRestaurar('tudo')}>Todo o protótipo</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <PrintButton getFrame={() => frame.current} iconOnly className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" />
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button size="icon-sm" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" aria-label="Link de apresentação para o cliente" tooltip="Link de apresentação para o cliente" title="Link de apresentação para o cliente" />}>
                  <Presentation />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="dark w-60">
                  <p className="px-2 py-1.5 text-xs text-muted-foreground">Abrir o link do cliente em:</p>
                  {([{ id: 'desktop', rotulo: 'Desktop', Icone: Monitor }, { id: 'tablet', rotulo: 'Tablet', Icone: Tablet }, { id: 'mobile', rotulo: 'Mobile', Icone: Smartphone }] as const).map(({ id, rotulo, Icone }) => (
                    <DropdownMenuItem key={id} disabled={somenteDesktop && id !== 'desktop'} className={cn(device === id && 'font-semibold')} onClick={() => window.open(linkApresentacao(`#p=${encodeURIComponent(pid)}&j=${encodeURIComponent(jid)}&s=${step}`, id), '_blank', 'noreferrer')}>
                      <Icone />{rotulo}{device === id && <span className="ml-auto text-[10px] font-normal text-muted-foreground">atual</span>}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button size="icon-sm" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" aria-label="Abrir protótipo em nova aba, na resolução escolhida" tooltip="Abrir protótipo em nova aba, na resolução escolhida" title="Abrir protótipo em nova aba, na resolução escolhida" render={<a href={aparelho ? `./?projeto=${encodeURIComponent(projetoAtivo.id)}&largura=${aparelho.largura}&altura=${aparelho.altura}&mobile=1&perfil=${encodeURIComponent(profile)}#${shownPath}` : `./?projeto=${encodeURIComponent(projetoAtivo.id)}&largura=${largura}&perfil=${encodeURIComponent(profile)}#${shownPath}`} target="_blank" rel="noreferrer" />} nativeButton={false}>
                <ExternalLink />
              </Button>
              {/* Desktop | Mobile: controle segmentado, a opção ativa fica destacada */}
              <div role="radiogroup" aria-label="Versão do protótipo" className="flex h-7 shrink-0 items-center rounded-md border border-white/20 bg-white/5 p-0.5">
                {([{ id: 'desktop', rotulo: 'Desktop', Icone: Monitor }, { id: 'tablet', rotulo: 'Tablet', Icone: Tablet }, { id: 'mobile', rotulo: 'Mobile', Icone: Smartphone }] as const).map(({ id, rotulo, Icone }) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={device === id}
                    disabled={somenteDesktop && id !== 'desktop'}
                    title={somenteDesktop && id !== 'desktop' ? `${rotulo} indisponível: esta área só tem versão Desktop` : device === id ? `Versão ${rotulo.toLowerCase()} (atual): clique para trocar a resolução` : `Ver versão ${rotulo.toLowerCase()}`}
                    onClick={() => (device === id ? setResolucaoAberta(true) : setDevice(id, shownPath))}
                    className={cn('flex h-full items-center gap-1.5 rounded-[5px] px-2 text-xs font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent', device === id ? 'bg-white text-black' : 'text-foreground/70 hover:bg-white/10 hover:text-foreground')}
                  >
                    <Icone className="size-3.5" />{rotulo}
                  </button>
                ))}
              </div>
              {/* Resolução: mesmo dropdown nos dois modos; lista de monitores no Desktop e de aparelhos no Mobile */}
              <DropdownMenu open={resolucaoAberta} onOpenChange={setResolucaoAberta}>
                <DropdownMenuTrigger render={<Button size="icon-sm" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" aria-label={aparelho ? `Aparelho: ${aparelho.nome}, ${aparelho.largura} × ${aparelho.altura}` : `Resolução do protótipo: ${largura} px`} tooltip={aparelho ? `${aparelho.nome} · ${aparelho.largura} × ${aparelho.altura}` : `Resolução do protótipo: ${largura} px`} title={aparelho ? `${aparelho.nome} · ${aparelho.largura} × ${aparelho.altura}` : `Resolução do protótipo: ${largura} px`} />}>
                  {device === 'mobile' ? <Smartphone /> : device === 'tablet' ? <Tablet /> : <Monitor />}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={cn('dark', aparelho ? 'w-auto min-w-72' : 'w-40')}>
                  {device === 'tablet'
                    ? RESOLUCOES_TABLET.map((r) => (
                      <DropdownMenuItem key={r.id} aria-checked={r.id === aparelhoTablet} role="menuitemradio" className="flex w-full items-center justify-between gap-6" onClick={() => setAparelhoTablet(r.id)}>
                        <span className="flex items-center gap-2">
                          <span className="flex size-4 shrink-0 items-center justify-center">{r.id === aparelhoTablet && <Check className="size-4 text-white" />}</span>
                          <span className="font-medium text-white">{r.nome}</span>
                        </span>
                        <span className="text-neutral-400 tabular-nums">{r.largura} × {r.altura}</span>
                      </DropdownMenuItem>
                    ))
                    : device === 'mobile'
                    ? RESOLUCOES_MOBILE.map((r) => (
                      // Padrão Figma: ✓ na opção atual (recuo igual nas demais, para os nomes alinharem) · nome · largura × altura
                      <DropdownMenuItem key={r.id} aria-checked={r.id === aparelhoMobile} role="menuitemradio" className="flex w-full items-center justify-between gap-6" onClick={() => setAparelhoMobile(r.id)}>
                        <span className="flex items-center gap-2">
                          <span className="flex size-4 shrink-0 items-center justify-center">{r.id === aparelhoMobile && <Check className="size-4 text-white" />}</span>
                          <span className="font-medium text-white">{r.nome}</span>
                        </span>
                        <span className="text-neutral-400 tabular-nums">{r.largura} × {r.altura}</span>
                      </DropdownMenuItem>
                    ))
                    : RESOLUCOES.map((r) => (
                      <DropdownMenuItem key={r} className={cn('tabular-nums', r === largura && 'font-semibold')} onClick={() => setLargura(r)}>
                        {r} px{r === RESOLUCAO_PADRAO && <span className="text-muted-foreground ml-auto text-xs font-normal">padrão</span>}
                      </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button size="icon-sm" variant="outline" className="border-white/20 bg-white/5 text-foreground hover:bg-white/10" aria-label="Componentes" tooltip="Componentes" title="Componentes" aria-pressed={componentsOpen} onClick={openComponents}><Boxes /></Button>
              <Button size="icon-sm" variant="outline" className={cn('border-white/20 bg-white/5 text-foreground hover:bg-white/10', knowledgeOpen && 'border-white bg-white text-black hover:bg-white hover:text-black dark:border-white dark:bg-white dark:text-black dark:hover:bg-white dark:hover:text-black')} aria-label={knowledgeOpen ? 'Desativar Malha de Conhecimento' : 'Ver Malha de Conhecimento'} tooltip={knowledgeOpen ? 'Desativar Malha de Conhecimento' : 'Ver Malha de Conhecimento'} aria-pressed={knowledgeOpen} onClick={() => { showPrototype(); setKnowledgeOpen((open) => !open) }}><Network /></Button>
              <Button
                size="icon-sm"
                variant="outline"
                className="border-white/20 bg-white/5 text-foreground hover:bg-white/10"
                aria-label="Requisitos" tooltip="Requisitos"
                title="Requisitos"
                aria-pressed={traceOpen && traceTab === 'requisitos-tela'}
                onClick={() => traceOpen && traceTab === 'requisitos-tela' ? closeAnalysis() : openAnalysis('requisitos-tela')}
              ><FileText /></Button>
            </div>}
            {/* A Malha usa toda a área visual sem a moldura de monitor e navegador. */}
            {/* Tablet e Mobile: a área mede o espaço livre; a moldura tem a tela lógica do aparelho e encolhe (escala) para caber */}
            {(() => { const comAparelho = !!aparelho && !designSystemOpen && !knowledgeOpen; return (
            <div ref={areaAparelhoRef} className={comAparelho ? 'flex min-h-0 flex-1 justify-center overflow-hidden' : 'contents'}>
            <div className={comAparelho ? 'shrink-0 transition-all duration-300 ease-out' : 'contents'} style={comAparelho ? { width: (aparelho.largura + 20) * escalaAparelho, height: (aparelho.altura + 20) * escalaAparelho } : undefined}>
            <div
              ref={frameRef}
              style={comAparelho ? { width: aparelho.largura + 20, height: aparelho.altura + 20, transform: escalaAparelho < 1 ? `scale(${escalaAparelho})` : undefined, transformOrigin: 'top left' } : undefined}
              className={cn('flex min-h-0 flex-1 flex-col', designSystemOpen || knowledgeOpen ? 'bg-transparent p-0 shadow-none' : aparelho ? cn('flex-none bg-[#5b5f66] p-2.5 transition-all duration-300 ease-out', device === 'tablet' ? 'rounded-[1.75rem]' : 'rounded-[2.5rem]', 'shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.25),inset_0_0_0_1px_rgb(255_255_255/0.12)]') : 'min-h-[min(70svh,760px)] rounded-lg border border-neutral-300 bg-background shadow-sm')}
            >
              <div className={cn('flex min-h-0 flex-1 flex-col overflow-hidden', knowledgeOpen ? 'bg-transparent' : 'bg-background', !designSystemOpen && !knowledgeOpen && (device === 'mobile' ? 'rounded-[2rem] ring-1 ring-black/60' : device === 'tablet' ? 'rounded-[1.25rem] ring-1 ring-black/60' : 'rounded-[calc(var(--radius-lg,0.5rem)-1px)]'))}>
              {/* Barra de navegador simulada */}
              {device === 'desktop' && !designSystemOpen && !knowledgeOpen && <div className="flex shrink-0 items-center gap-3 border-b border-neutral-200 bg-neutral-100 px-3 py-1.5">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex gap-2 text-neutral-400">
                  <ChevronLeft className="size-4" />
                  <ChevronRight className="size-4" />
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-3 py-1 text-xs text-neutral-500">
                  <Lock className="size-3 shrink-0" />
                  <span className="truncate">
                    {APP_HOST}
                    <span className="text-neutral-900">{designSystemOpen ? '/design-system' : addressPath(shownPath)}</span>
                  </span>
                </div>
              </div>}
              <div className="relative flex min-h-0 flex-1 flex-col">
                <ScaledFrame ref={frame} src={src} scaled={device === 'desktop' && !designSystemOpen && !knowledgeOpen} largura={largura} designOpen={designSystemOpen} designAnchor={designAnchor} />
              </div>
              </div>
            </div>
            </div>
            </div>
            ) })()}
            </div>
          </div>
          {panel && (
            <AnnotationPanel
              screen={screen}
              pins={screenPins}
              orphans={orphans}
              drafting={!!draft}
              active={active}
              onSelect={setActive}
              onCreate={createPin}
              onDelete={removePin}
              onUpdate={updatePin}
              onCancelDraft={() => setDraft(null)}
              onClose={() => setPanel(false)}
            />
          )}
        </div>
        {indicadoresOpen && <div className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-background"><IndicadoresTelas /></div>}
        {analysisActive && <div className={cn('flex min-h-0 flex-col overflow-hidden bg-background', sideWorkspace ? 'w-[min(34%,360px)] min-w-[280px] shrink-0 border-l' : 'flex-1')}>
          {coreOpen && <SystemCorePanel onClose={closeAnalysis} />}
          {markdownOpen && <ProjectMarkdownPanel onClose={closeAnalysis} />}
          {actorPermissionsOpen && <ActorPermissionsPanel />}
          {presentationOpen && <MvpPresentation onClose={closeAnalysis} />}
          {traceOpen && (traceTab === 'historia-processo' ? <ProcessStory onOpenPath={(path) => { if (frame.current?.contentWindow) frame.current.contentWindow.location.hash = path; closeAnalysis() }} /> : traceModel ? <TraceExplorer model={traceModel} requirementsSource={sourceCache.current?.fluxo ?? ''} screenPath={route} framePath={shownPath} onTraceHighlight={setTraceHighlight} onOpenState={(path) => { if (frame.current?.contentWindow) frame.current.contentWindow.location.hash = path }} profile={profile} inspected={visibleInspected} inspectCards={inspectCards} view={traceTab} onClose={closeAnalysis} onViewChange={(view) => { setTraceTab(view); if (view !== 'inspecionar') setMode('view') }} inspectActive={mode === 'inspect'} onInspect={(on) => { setTraceTab('inspecionar'); setMode(on ? 'inspect' : 'view'); if (!on) setInspectTarget(null) }} onOpenPath={(path) => { if (frame.current?.contentWindow) frame.current.contentWindow.location.hash = path; closeAnalysis() }} onOpenElement={(path, label) => { setInspectTarget({ path, label }); setTraceTab('inspecionar'); setMode('inspect'); if (frame.current?.contentWindow) frame.current.contentWindow.location.hash = path }} onOpenJourney={(journeyId, nextStep) => { const j = journeys.find((x) => x.id === journeyId); if (j) setState({ pid, jid: j.id, step: nextStep }); closeAnalysis() }} /> : <div className="relative flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-4" aria-busy={traceLoading} aria-label={traceLoading ? 'Carregando análise do projeto' : undefined}>
            {traceLoading ? <>
              <div className="flex items-center justify-between border-b pb-3"><Skeleton className="h-5 w-40" /><Skeleton className="size-8 rounded-lg" /></div>
              <div className="flex gap-2"><Skeleton className="h-8 w-24" /><Skeleton className="h-8 w-28" /><Skeleton className="h-8 flex-1" /></div>
              <div className="space-y-3 pt-2">{Array.from({ length: 6 }, (_, row) => <div key={row} className="space-y-2 rounded-lg border p-3"><Skeleton className="h-4" style={{ width: `${68 + (row % 3) * 8}%` }} /><Skeleton className="h-3" style={{ width: `${42 + (row % 2) * 15}%` }} /></div>)}</div>
            </> : <div className="m-auto flex flex-col items-center gap-2 text-center">
              <p className="text-sm text-muted-foreground">{traceError ? 'Não foi possível gerar a análise.' : 'Preparando análise…'}</p>
              {traceError && <Button size="sm" variant="outline" onClick={() => { traceAttempted.current = false; setTraceError(false); setTraceLoading(false); setTraceRetryCount((n) => n + 1) }}>Tentar novamente</Button>}
            </div>}
          </div>)}
        </div>}
        {componentsOpen && <div className="flex min-h-0 w-[min(34%,360px)] min-w-[280px] shrink-0 flex-col overflow-hidden border-l bg-background">
          <ScreenComponentsPanel inventory={inventory} loading={inventoryLoading} error={inventoryError} onRetry={() => setInventoryAttempt((n) => n + 1)} selected={selectedComponent ? `${selectedComponent.kind}:${selectedComponent.id}` : null} onSelect={selectComponent} onClose={closeAnalysis} onOpenDesignSystem={(anchor) => { setDesignAnchor(anchor); setDesignSystemOpen(true); closeAnalysis() }} />
        </div>}
      </main>
      <Dialog open={!!mapPreview} onOpenChange={(open) => !open && setMapPreview(null)}>
        <DialogContent className="dark flex h-[88dvh] max-h-[900px] w-[min(96vw,1440px)] max-w-none flex-col gap-0 overflow-hidden p-0 sm:max-w-none">
        <PreviewAnnotations key={mapPreview ? `${mapPreview.profile}:${mapPreview.selectedPath ?? mapPreview.scenarios[mapPreview.active]?.path}` : "closed"} profile={mapPreview?.profile ?? profile}>
          {mapPreview && <>
            <header className="flex flex-wrap items-center gap-3 border-b px-5 py-3 pr-12">
              <div className="min-w-0 flex-1"><DialogTitle className="text-sm font-semibold">Protótipo · {mapPreview.title}</DialogTitle><DialogDescription className="text-xs">Pré-visualização da tela relacionada, sem sair do mapa de processos.</DialogDescription></div>
              <PreviewStateSelect path={mapPreview.selectedPath ?? mapPreview.scenarios[mapPreview.active]?.path ?? ''} profile={mapPreview.profile} onSelect={(path) => setMapPreview((current) => current ? { ...current, selectedPath: path } : current)} />
              {mapPreview.scenarios.length > 1 && <div className="flex shrink-0 flex-wrap gap-1 rounded-lg bg-muted p-1" aria-label="Caminhos da decisão">
              <span className="self-center px-1.5 text-xs text-muted-foreground">Caminho:</span>
                {mapPreview.scenarios.map((scenario, index) => <Button key={`${scenario.label}-${index}`} type="button" size="sm" variant={mapPreview.active === index ? 'secondary' : 'ghost'} className="h-7 px-2 text-xs" aria-pressed={mapPreview.active === index} onClick={() => setMapPreview((current) => current ? { ...current, active: index, profile: scenario.profile ?? current.profile, selectedPath: undefined } : current)}>{scenario.label}</Button>)}
              </div>}
              <PrintButton getFrame={() => document.querySelector<HTMLIFrameElement>('[data-slot="dialog-content"] iframe[title^="Protótipo · "]')} />
              <PreviewAnnotateButton />
            </header>
            <div className="flex min-h-0 flex-1 overflow-hidden bg-background">
              {(() => { const scenario = mapPreview.scenarios[mapPreview.active]; return scenario ? <>
                <AnnotatedPreviewFrame key={`${mapPreview.active}-${mapPreview.selectedPath ?? scenario.path}`} src={`./?frame=1&mapPreview=1&perfil=${encodeURIComponent(mapPreview.profile)}#${mapPreview.selectedPath ?? scenario.path}`} title={`Protótipo · ${scenario.label}`} className="min-h-0 min-w-0 flex-1 border-0" />
                <PreviewAnnotationPanel />
              </> : null })()}
            </div>
          </>}
        </PreviewAnnotations>
      </DialogContent>
      </Dialog>
      <Dialog open={!!restaurar} onOpenChange={(v) => !v && setRestaurar(null)}>
        <DialogContent className="dark sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{restaurar === 'tela' ? `Restaurar dados de “${areaName}”?` : 'Restaurar todo o protótipo?'}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {restaurar === 'tela'
              ? 'Tudo o que foi criado, editado ou decidido nesta tela volta ao estado inicial.'
              : 'Tudo o que foi criado, editado ou decidido em qualquer tela volta ao estado inicial.'}
          </p>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRestaurar(null)}>Cancelar</Button>
            <Button onClick={confirmarRestauracao}>Restaurar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
