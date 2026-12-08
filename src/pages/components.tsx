import { useEffect, useState, type ReactNode } from 'react'
import { AlertCircle, Ban, Boxes, ChevronDown, LayoutGrid, Palette, Search, Trash2, Users } from '@/components/icons'
import { designSections, libraryCount, projectCount } from '@/lib/design-catalog'
import { componentDocs } from '@/lib/design-component-docs'
import { SecaoIcones } from './components-icones'
import { designSystemAtivo as ds } from '@/projetos/design-system-neutro'
import { projetoAtivo } from '@/projetos/registro'
import { secoesVitrinePorProjeto } from '@/projetos/vitrines'
// Design System do projeto ativo (ou o tema neutro): tokens lidos do CSS em uso, escalas e tipografia do projeto.
const secoesDoProjeto = secoesVitrinePorProjeto[projetoAtivo.id] ?? []
// Prévia de tema na vitrine: troca o data-tema do <html> (no protótipo, quem escolhe é o perfil/curso da casca).
function SeletorTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema ?? '')
  if (!ds.temas?.length) return null
  const escolher = (id: string) => { if (id) document.documentElement.dataset.tema = id; else delete document.documentElement.dataset.tema; setTema(id) }
  return <div className="mt-5"><p className="mb-2 text-xs font-semibold tracking-wide text-[#aab6bb] uppercase">Temas por perfil de curso</p><div className="flex flex-wrap gap-2">{ds.temas.map((item) => <button key={item.id ?? 'padrao'} type="button" aria-pressed={tema === (item.id ?? '')} onClick={() => escolher(item.id ?? '')} className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#eef2f3] hover:bg-white/10 aria-pressed:border-white/60 aria-pressed:bg-white/10"><span className="size-3 rounded-full" style={{ background: item.cor }} />{item.nome}</button>)}</div><p className="mt-2 text-xs text-[#aab6bb]">No protótipo, o tema vem do perfil e do curso escolhidos na casca (Perfil Estudante → Subperfil).</p></div>
}
const valorToken = (nome: string) => typeof document === 'undefined' ? '' : getComputedStyle(document.documentElement).getPropertyValue(nome).trim()
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { CollapsibleCard } from '@/components/ui/collapsible'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Alerta } from '@/components/ui/alert'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from 'sonner'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Annotation, AttachField, DocumentoItem, Campo, CampoGrupo, CopiaTexto, DataTable, DownloadMenu, EmptyState, LogoWordmark, MenuRecolher, Placeholder, PreviewDeviceFrame, TelaMobile, MensagemBalao, MensagemStatus, SectionCard, StatCard, TextLines } from '@/components/wf'
import { ScreenStateSelect } from '@/components/wf/screen-state-select'


const foundationLinks = [
  { id: 'fundamentos', title: 'Fundamentos' },
  { id: 'cores-primitivas', title: 'Cores primitivas' },
  { id: 'tokens-semanticos', title: 'Tokens semânticos' },
  { id: 'tipografia', title: 'Tipografia' },
  { id: 'border-radius', title: 'Border Radius' },
  { id: 'icones', title: 'Ícones' },
  ...secoesDoProjeto.map((secao) => ({ id: secao.id, title: secao.titulo })),
  { id: 'configuracao-tema', title: 'Configuração do tema' },
]

function Panel({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return <div className="rounded-[1.25rem] border border-[#343b3f] bg-[#111111] p-5">
    <div className="mb-4"><h3 className="font-semibold !text-[#eef2f3]">{title}</h3>{note && <p className="mt-1 text-xs text-[#aab6bb]">{note}</p>}</div>
    {children}
  </div>
}

function ScreenStateDemo() {
  const [path, setPath] = useState('/produtos')
  return <Panel title="Estado da tela" note="ScreenStateSelect · controle da casca; na listagem filtra registros e no detalhe abre outro exemplo">
    <div className="flex items-center gap-3"><ScreenStateSelect path={path} profile="Perfil Exemplo A" onSelect={setPath} /><span className="truncate text-xs text-[#aab6bb]">{path}</span></div>
  </Panel>
}

function MenuLateralDemo() {
  const [recolhido, setRecolhido] = useState(false)
  const itens = [{ label: 'Painel', icon: LayoutGrid }, { label: 'Itens', icon: Users }]

  return <div className="flex h-40 overflow-hidden rounded-xl border border-ds-divisoria bg-white text-foreground">
    <aside className={`flex shrink-0 flex-col gap-1 border-r border-ds-divisoria p-2 transition-[width] ${recolhido ? 'w-14' : 'w-48'}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        {!recolhido && <strong className="pl-2 text-sm">ProtoShell</strong>}
        <MenuRecolher recolhido={recolhido} onAlternar={() => setRecolhido((atual) => !atual)} />
      </div>
      {itens.map(({ label, icon: Icon }) => <Tooltip key={label}>
        <TooltipTrigger render={<button type="button" aria-label={label} className={`flex h-8 items-center rounded-lg text-sm hover:bg-muted ${recolhido ? 'justify-center' : 'gap-2 px-2'}`} />}>
          <Icon className="size-4" />{!recolhido && <span>{label}</span>}
        </TooltipTrigger>
        <TooltipContent side="right" hidden={!recolhido}>{label}</TooltipContent>
      </Tooltip>)}
    </aside>
    <div className="min-w-0 flex-1 p-4 text-sm text-muted-foreground">Conteúdo do protótipo</div>
  </div>
}

function UiDemo({ id }: { id: string }) {
  if (id === 'ui-acoes') return <div className="flex flex-wrap items-center gap-3">
    <Button>Primário</Button><Button variant="secondary">Secundário</Button><Button variant="outline">Outline · texto primário</Button><Button variant="outline-black">Outline · texto preto</Button><Button variant="ghost">Ghost</Button><Button variant="ghost" className="text-primary">Texto (Cancelar)</Button><Button variant="link">Link</Button><Button variant="destructive">Destrutivo</Button><Button variant="neutral">Neutral</Button><Button variant="destructive-outline"><Ban /> Cancelar item</Button><Button disabled>Desabilitado</Button><span className="flex w-full flex-wrap items-center gap-3"><Button size="sm">Pequeno (32)</Button><Button>Médio (40)</Button><Button size="lg">Grande (48)</Button></span><DownloadMenu onExcel={() => alert("Exemplo de download em Excel")} onPdf={() => alert("Exemplo de download em PDF")} />
    <Button size="icon-sm" variant="outline" aria-label="Buscar" tooltip="Buscar"><Search /></Button>
    <Button size="icon-sm" variant="destructive-ghost" aria-label="Excluir" tooltip="Excluir"><Trash2 /></Button>
    <Badge>Badge</Badge><Badge variant="secondary" data-tone="green">Confirmado</Badge><Badge variant="outline">Neutro</Badge><Avatar><AvatarFallback>PS</AvatarFallback></Avatar>
    <div className="rounded-lg bg-white p-3"><LogoWordmark /></div>
    <div className="grid w-full max-w-2xl gap-3">
      <Alerta tipo="info" titulo="Informativo (sm, secundário)">Texto de apoio do alerta.</Alerta>
      <Alerta tipo="warning" titulo="Aviso com ação" acao={{ rotulo: 'Solicitar segunda chamada' }} />
      <Alerta tipo="success" tamanho="md" hierarquia="primario" titulo="Sucesso (md, primário)" onFechar={() => {}}>Ícone em círculo de 40px.</Alerta>
      <Alerta tipo="destructive" hierarquia="terciario" titulo="Erro (terciário, sem fundo)">Texto na cor do tipo.</Alerta>
    </div>
  </div>
  if (id === 'ui-formularios') return <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
    <div className="grid gap-2"><Label htmlFor="ds-input">Campo de texto</Label><Input id="ds-input" placeholder="Digite para experimentar" /></div>
    <div className="grid gap-2"><Label>Seleção</Label><Select defaultValue="a"><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Perfil Exemplo A</SelectItem><SelectItem value="b">Perfil Exemplo B</SelectItem></SelectContent></Select></div>
    <div className="flex flex-wrap items-center gap-5"><Label><Checkbox defaultChecked /> Checkbox</Label><Label><Switch defaultChecked /> Switch</Label></div>
    <Input type="search" aria-label="Busca" placeholder="Buscar" className="max-w-xs" /><Textarea placeholder="Área de texto" className="min-h-20" />
  </div>
  if (id === 'ui-navegacao') return <div className="space-y-4">
    <MenuLateralDemo />
    <Panel title="Moldura de prévia" note="PreviewDeviceFrame · monitor com barra de navegador ou moldura mobile"><div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_200px]"><PreviewDeviceFrame device="desktop" address="protoshell.app"><div className="flex h-28 items-center justify-center bg-white text-sm text-slate-600">Prévia do protótipo</div></PreviewDeviceFrame><PreviewDeviceFrame device="mobile" className="w-[200px]"><div className="flex h-28 items-center justify-center bg-white text-xs text-slate-600">Prévia mobile</div></PreviewDeviceFrame></div></Panel>
    <Panel title="Tela mobile" note="TelaMobile · barra superior de 56px, conteúdo rolável com margem de 16px e barra de navegação de 56px dentro da moldura de celular"><div className="mx-auto max-w-[390px]"><TelaMobile titulo="Início" abas={[{ id: "a", rotulo: "Início", icone: LayoutGrid }, { id: "b", rotulo: "Itens", icone: Boxes }, { id: "c", rotulo: "Perfil", icone: Users }]} abaAtiva="a" onAba={() => undefined}><p className="text-sm">Conteúdo da tela de celular.</p></TelaMobile></div></Panel>
    <Tabs defaultValue="geral"><TabsList><TabsTrigger value="geral">Visão geral</TabsTrigger><TabsTrigger value="detalhes">Detalhes</TabsTrigger></TabsList><TabsContent value="geral" className="pt-3 text-[#aab6bb]">Aba principal do protótipo.</TabsContent><TabsContent value="detalhes" className="pt-3 text-[#aab6bb]">Conteúdo secundário.</TabsContent></Tabs>
    <div className="rounded-xl bg-white p-3 text-[#222222]">
      <CollapsibleCard title="Detalhes do item" triggerPlacement="actions" actions={<Button size="sm" variant="outline" onClick={() => alert('Gestão de itens')}>Gestão de itens</Button>}>
        <p className="p-4 text-sm">Seta outline à direita das ações para expandir ou recolher os detalhes do item.</p>
      </CollapsibleCard>
    </div>
    <p className="text-xs text-[#aab6bb]">A biblioteca também fornece menu, breadcrumb, paginação, área de rolagem e sidebar.</p>
    <ScreenStateDemo />
  </div>
  if (id === 'ui-feedback') return <div className="flex flex-wrap items-center gap-3">
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Modal em tela cheia</DialogTrigger>
      <DialogContent size="fullscreen" className="grid-rows-[auto_minmax(0,1fr)_auto] gap-0 p-0">
        <DialogHeader className="border-b px-6 py-4 pr-14">
          <DialogTitle>Modal em tela cheia</DialogTitle>
          <DialogDescription>Margem ao redor e rolagem dentro da janela.</DialogDescription>
        </DialogHeader>
        <div className="min-h-0 overflow-y-auto p-6"><TextLines lines={40} /></div>
        <DialogFooter className="mx-0 mb-0"><DialogClose render={<Button variant="outline" />}>Fechar</DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
    <Dialog><DialogTrigger render={<Button variant="outline" />}>Abrir modal</DialogTrigger><DialogContent><DialogHeader><DialogTitle>Confirmar ação</DialogTitle><DialogDescription>Exemplo do diálogo usado no protótipo.</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="ghost" />}>Cancelar</DialogClose><DialogClose render={<Button />}>Confirmar</DialogClose></DialogFooter></DialogContent></Dialog>
    <Sheet><SheetTrigger render={<Button variant="outline" />}>Abrir painel lateral</SheetTrigger><SheetContent><SheetHeader><SheetTitle className="text-titulo font-semibold">Detalhes</SheetTitle><SheetDescription>Conteúdo contextual em painel lateral.</SheetDescription></SheetHeader><div className="min-h-0 flex-1 overflow-y-auto p-4"><TextLines lines={5} /></div><SheetFooter><SheetClose render={<Button size="lg" variant="outline-black" />}>Cancelar</SheetClose><SheetClose render={<Button size="lg" />}>Salvar</SheetClose></SheetFooter></SheetContent></Sheet>
    <Tooltip><TooltipTrigger render={<Button variant="outline" />}>Ajuda</TooltipTrigger><TooltipContent>Explica uma ação.</TooltipContent></Tooltip><Progress value={64} className="w-40" />
    <Alert className="w-full"><AlertCircle /><AlertTitle>Informação</AlertTitle><AlertDescription>Exemplo de mensagem de feedback.</AlertDescription></Alert><Alert variant="info" className="w-full"><AlertCircle /><AlertTitle>Info</AlertTitle><AlertDescription>Mensagem informativa.</AlertDescription></Alert><Alert variant="success" className="w-full"><AlertCircle /><AlertTitle>Sucesso</AlertTitle><AlertDescription>Operação concluída.</AlertDescription></Alert><Alert variant="warning" className="w-full"><AlertCircle /><AlertTitle>Aviso</AlertTitle><AlertDescription>Revise antes de continuar.</AlertDescription></Alert><Alert variant="destructive" className="w-full"><AlertCircle /><AlertTitle>Erro</AlertTitle><AlertDescription>Não foi possível salvar.</AlertDescription></Alert><span className="flex w-full flex-wrap items-center gap-3"><Button variant="outline" onClick={() => toast.success("Cadastro salvo", { description: "Exemplo de Snackbar." })}>Snackbar · sucesso</Button><Button variant="outline" onClick={() => toast.error("Não foi possível salvar")}>Snackbar · erro</Button></span>
    <div className="w-full"><Panel title="Padrão Skeleton" note="Reproduz a forma do conteúdo até os dados estarem prontos.">
      <div className="space-y-4" aria-hidden="true">
        <div className="flex items-center gap-3"><Skeleton className="size-10 shrink-0 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-1/3" /><Skeleton className="h-3 w-1/2" /></div></div>
        <div className="space-y-2"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-5/6" /><Skeleton className="h-3 w-2/3" /></div>
        <div className="grid gap-3 sm:grid-cols-3">{[0, 1, 2].map((item) => <div key={item} className="space-y-2 rounded-lg border border-white/10 p-3"><Skeleton className="h-3 w-2/3" /><Skeleton className="h-6 w-1/3" /></div>)}</div>
      </div>
      <p className="mt-3 text-xs text-[#aab6bb]">Use no primeiro carregamento e em consultas demoradas. Mantenha formato e quantidade próximos do conteúdo final.</p>
    </Panel></div>
  </div>
  return <div className="grid gap-4 sm:grid-cols-2"><div className="overflow-hidden rounded-xl border"><div className="grid grid-cols-3 border-b border-white/10 bg-[#0a0a0a] px-4 py-2 text-xs font-semibold"><span>Nome</span><span>Status</span><span>Data</span></div><div className="grid grid-cols-3 px-4 py-3 text-sm"><span>Exemplo</span><span>Ativo</span><span>02/10/2026</span></div></div><div className="space-y-3"><div className="h-px bg-[#343b3f]" /><p className="text-xs text-[#aab6bb]">Tabela e separador sustentam os blocos de dados.</p></div></div>
}

function MensagemStatusDemo() {
  return <Panel title="Mensagem de status" note="MensagemStatus · remetente, texto, data/hora e ações empilhadas">
    <div className="rounded-xl bg-white p-4 text-foreground">
      <MensagemStatus autor="Pessoa Exemplo B1" data="27/09/2026, 09:30" dateTime="2026-09-27T12:30:00Z" className="bg-amber-50" acoes={<><Button>Aceitar novo prazo</Button><Button variant="outline">Recusar novo prazo</Button></>}>
        <p>Sugeriu começar em 16/11/2026 — motivo de exemplo para ilustrar o componente.</p>
      </MensagemStatus>
    </div>
  </Panel>
}

function ProjectDemo({ id }: { id: string }) {
  const [docs, setDocs] = useState<string[]>([])
  const [dataExemplo, setDataExemplo] = useState('2026-10-13')
  if (id === 'wf-dados') return <div className="space-y-4"><div className="grid gap-3 sm:grid-cols-3"><StatCard label="Itens" value="1.234" hint="Em acompanhamento" icon={Users} /><StatCard label="Em revisão" value="48" hint="Aguardando aprovação" icon={LayoutGrid} tom="blue" /><StatCard label="Publicados" value="126" hint="No catálogo" icon={Boxes} tom="green" /></div><div className="flex flex-wrap items-center gap-3"><Badge variant="secondary">Em revisão</Badge><Badge variant="secondary" data-tone="green">Publicado</Badge><CopiaTexto texto="ITEM-006/2026" /></div><Panel title="Lista sem registros" note="DataTable · sem busca e filtros quando a origem está vazia"><DataTable<{ id: string; codigo: string }> rows={[]} columns={[{ header: "Item", value: (row) => row.codigo, search: true }]} /></Panel><Panel title="Lista compacta em cards" note="DataTable · cardDensity=compact e pagination=false, com todos os resultados"><DataTable rows={[{ id: "demo", codigo: "ITEM-001/2026", periodo: "03/11/2026 a 12/02/2027", ucs: 4, ch: "160 h" }]} view="cards" cardColumns={2} cardDensity="compact" pagination={false} columns={[{ header: "Item", value: (row) => row.codigo }, { header: "Período", value: (row) => row.periodo }, { header: "Etapas", value: (row) => row.ucs }, { header: "Carga", value: (row) => row.ch }]} /></Panel><Panel title="Padrão das tabelas" note="Todas: cabeçalho cinza, cor sim/cor não, hover na linha inteira, linhas compactas e ordenação clicando no cabeçalho"><DataTable rows={[3, 1, 4, 2].map((n) => ({ id: `z${n}`, codigo: `ITEM-00${n}/2026`, inicio: `0${n}/11/2026`, status: n % 2 ? "Em andamento" : "A iniciar" }))} pagination={false} columns={[{ header: "Item", value: (row) => row.codigo }, { header: "Início", value: (row) => row.inicio, ajuda: "Exemplo de ajuda na coluna (tooltip)." }, { header: "Status", value: (row) => row.status }]} /></Panel><p className="text-xs text-[#aab6bb]">DataTable, dash e badges organizam dados operacionais do protótipo.</p></div>
  if (id === 'wf-fluxo') return <div className="grid gap-4 sm:grid-cols-2"><MensagemStatusDemo /><Panel title="Mensagens em balão" note="MensagemBalao · recebida à esquerda, enviada à direita e ações fora do texto"><div className="space-y-5 rounded-xl bg-white p-4"><MensagemBalao autor="Pessoa Exemplo B1" data="15/10/2026, 09:30" titulo="Novo prazo sugerido" acoes={<><Button variant="outline-black" size="sm">Recusar novo prazo</Button><Button size="sm">Aceitar novo prazo</Button></>}>Podemos começar em 16/11/2026?</MensagemBalao><MensagemBalao autor="Pessoa Exemplo A" data="15/10/2026, 10:00" lado="enviada">Podemos seguir com a nova data. Vamos atualizar o cronograma.</MensagemBalao></div></Panel><Panel title="Seção de detalhe" note="SectionCard · título e conteúdo juntos; 16 px entre containers"><SectionCard title="Detalhes do item" actions={<Button size="sm" variant="outline">Ver detalhes</Button>}><p className="text-sm text-muted-foreground">Estado da aprovação e dados complementares juntos nesta seção.</p></SectionCard></Panel><Panel title="Seção recolhível" note="Cabeçalho clicável · seta outline à direita, tamanho icon-sm"><CollapsibleCard title="Resumo"><p className="p-5 text-sm text-muted-foreground">Título de 18 px e peso 600, aberto ou recolhido.</p></CollapsibleCard></Panel><Panel title="Cabeçalho de página" note="PageHeader · título, descrição, metadata, ações e breadcrumb"><div className="flex items-center justify-between"><div><strong className="text-xl">Detalhes do item · ITEM-007/2026</strong><div className="mt-2 flex flex-wrap items-center gap-2"><Badge variant="secondary" data-tone="green">Publicado</Badge><Badge variant="secondary" className="font-mono">ITEM-007/2026</Badge></div></div><Button size="sm">Novo item</Button></div></Panel><Panel title="Anexo" note="AttachField · interação simulada"><AttachField value={docs} onChange={setDocs} /></Panel><Panel title="Calendário" note="SeletorData · abra o ícone para escolher uma data"><div className="rounded-xl bg-white p-3 text-[#222222]"><Campo rotulo="Data" obrigatorio><Input variant="inset" type="date" value={dataExemplo} onChange={(event) => setDataExemplo(event.target.value)} /></Campo></div></Panel><Panel title="Documento" note="DocumentoItem · visualizar e baixar no hover ou foco"><div className="rounded-lg border bg-white text-[#222222]"><DocumentoItem nome="Plano de trabalho - ITEM-004-2026.pdf" descricao="Incluído em: 01/03/2026, 06:00" onVisualizar={() => alert("Prévia de exemplo do Design System")} /></div></Panel><Panel title="Campos agrupados (estilo Airbnb)" note="CampoGrupo + Campo · rótulo dentro, controle variant=&quot;inset&quot;"><div className="grid gap-3 rounded-xl bg-white p-3 text-[#222222]"><CampoGrupo className="grid-cols-2"><Campo rotulo="Início" obrigatorio><Input variant="inset" type="date" /></Campo><Campo rotulo="Fim" obrigatorio><Input variant="inset" type="date" /></Campo></CampoGrupo><Campo rotulo="Link do anexo"><Input variant="inset" placeholder="https://…" /></Campo><Card variant="elevated" className="gap-1 p-5"><strong>Card elevated</strong><span className="text-sm text-muted-foreground">Sobre fundo --ds-superficie (#F7F7F7).</span></Card><Button size="lg" className="justify-self-end">Salvar</Button></div></Panel><p className="sm:col-span-2 text-xs text-[#aab6bb]">BuscaRapida e confirmação completam os fluxos próprios do projeto.</p></div>
  return <div className="grid gap-4 sm:grid-cols-3"><EmptyState title="Nenhum registro" description="Estado vazio de uma lista." action={<Button size="sm">Criar registro</Button>} /><Placeholder label="Placeholder de gráfico" className="min-h-40" /><Panel title="Carregamento e notas"><Skeleton className="mb-3 h-4 w-3/4" /><Skeleton className="mb-3 h-4 w-1/2" /><TextLines lines={2} /><div className="mt-3"><Annotation>Regra ou intenção da tela.</Annotation></div></Panel></div>
}

export default function Components() {
  const [busca, setBusca] = useState('')
  const [activeAnchor, setActiveAnchor] = useState(() => location.hash.slice(1) || 'cores-primitivas')
  const [expanded, setExpanded] = useState<string[]>(() => designSections.filter((section) => location.hash.slice(1).startsWith(`${section.id}-`)).map((section) => section.id))
  const query = busca.trim().toLowerCase()
  const anchorIds = [...foundationLinks.map((link) => link.id), ...designSections.filter((section) => section.id !== 'fundamentos').flatMap((section) => [section.id, ...section.items.map((item) => `${section.id}-${item}`)])]
  const itemMatches = (item: string) => item.toLowerCase().includes(query) || componentDocs[item]?.summary.toLowerCase().includes(query)
  const sectionMatches = (section: (typeof designSections)[number]) => section.title.toLowerCase().includes(query)
  const visibleSections = ds.catalogoProprio ? [] : designSections.filter((section) => section.id !== 'fundamentos' && (!query || sectionMatches(section) || section.items.some(itemMatches)))
  const linkClass = (id: string) => `block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-[#39251e] hover:text-[#98A4FF] ${activeAnchor === id ? 'bg-[#39251e] font-semibold text-[#98A4FF]' : 'text-[#d6dddf]'}`

  useEffect(() => {
    const anchor = location.hash.slice(1)
    if (!anchor) return
    const frame = requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const update = () => {
      const current = anchorIds.filter((id) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= 190
      }).at(-1)
      if (current) setActiveAnchor(current)
    }
    addEventListener('scroll', update, { passive: true })
    addEventListener('hashchange', update)
    update()
    return () => { removeEventListener('scroll', update); removeEventListener('hashchange', update) }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && parent !== window) parent.postMessage({ src: 'protoshell-design-system', type: 'close' }, location.origin)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  return <div className="design-system-page shell-canvas dark min-h-screen text-[#eef2f3]">
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#111111] px-8 py-5 lg:px-10">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00117D] text-[#98A4FF]"><Palette className="size-5" /></span>
          <div className="min-w-0"><p className="text-xs font-semibold tracking-wide text-[#aab6bb] uppercase">ProtoShell · Sistema visual</p><h1 className="truncate text-xl font-bold !text-[#eef2f3]">Design System e catálogo de componentes</h1></div>
        </div>
      </div>
    </header>

    <div className="mx-auto grid max-w-[1500px] grid-cols-[260px_minmax(0,1fr)] items-start gap-8 px-8 py-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:px-10">
      <aside aria-label="Navegação do Design System" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-[1.25rem] border border-white/10 bg-[#111111] p-4">
        <nav className="space-y-5">
          <div>
            <h2 className="px-3 pb-2 text-xs font-bold tracking-wide !text-[#aab6bb] uppercase">Fundamentos</h2>
            <div className="space-y-0.5">{foundationLinks.map((link) => <a key={link.id} href={`#${link.id}`} onClick={() => setActiveAnchor(link.id)} className={linkClass(link.id)}>{link.title}</a>)}</div>
          </div>
          {!ds.catalogoProprio && <>
          <div className="border-t border-[#343b3f] pt-4">
            <h2 className="px-3 text-xs font-bold tracking-wide !text-[#aab6bb] uppercase">Biblioteca visual ({libraryCount})</h2>
            <p className="px-3 pt-2 text-xs leading-relaxed text-[#aab6bb]">Componentes da biblioteca usada no protótipo.</p>
            <div className="relative my-3"><Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#77878c]" /><Input aria-label="Filtrar componentes" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Filtrar componentes..." className="h-9 pl-9 !border-white/15 !bg-[#0a0a0a] !text-[#eef2f3] placeholder:!text-[#aab6bb]" /></div>
            <div className="space-y-1">{visibleSections.filter((section) => section.id.startsWith('ui-')).map((section) => {
              const open = expanded.includes(section.id) || !!busca.trim()
              const items = section.items.filter((item) => !query || sectionMatches(section) || itemMatches(item))
              return <div key={section.id}>
                <div className="flex items-center gap-1"><a href={`#${section.id}`} onClick={() => setActiveAnchor(section.id)} className={`${linkClass(section.id)} min-w-0 flex-1`}>{section.title} <span className="text-xs text-[#92a0a5]">({section.items.length})</span></a><button type="button" aria-label={`${open ? 'Recolher' : 'Expandir'} ${section.title}`} aria-expanded={open} onClick={() => setExpanded((current) => open ? current.filter((id) => id !== section.id) : [...current, section.id])} className="rounded-lg p-2 text-[#aab6bb] hover:bg-white/5"><ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} /></button></div>
                {open && <div className="ml-3 border-l border-[#343b3f] pl-2">{items.map((item) => <a key={item} href={`#${section.id}-${item}`} onClick={() => setActiveAnchor(`${section.id}-${item}`)} className={linkClass(`${section.id}-${item}`)}>{item}</a>)}</div>}
              </div>
            })}</div>
          </div>
          <div className="border-t border-[#343b3f] pt-4">
            <h2 className="px-3 text-xs font-bold tracking-wide !text-[#aab6bb] uppercase">Componentes do projeto ({projectCount})</h2>
            <p className="px-3 pt-2 text-xs leading-relaxed text-[#aab6bb]">Blocos próprios e reutilizáveis do projeto.</p>
            <div className="mt-2 space-y-1">{visibleSections.filter((section) => section.id.startsWith('wf-')).map((section) => {
              const open = expanded.includes(section.id) || !!busca.trim()
              const items = section.items.filter((item) => !query || sectionMatches(section) || itemMatches(item))
              return <div key={section.id}>
                <div className="flex items-center gap-1"><a href={`#${section.id}`} onClick={() => setActiveAnchor(section.id)} className={`${linkClass(section.id)} min-w-0 flex-1`}>{section.title} <span className="text-xs text-[#92a0a5]">({section.items.length})</span></a><button type="button" aria-label={`${open ? 'Recolher' : 'Expandir'} ${section.title}`} aria-expanded={open} onClick={() => setExpanded((current) => open ? current.filter((id) => id !== section.id) : [...current, section.id])} className="rounded-lg p-2 text-[#aab6bb] hover:bg-white/5"><ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} /></button></div>
                {open && <div className="ml-3 border-l border-[#343b3f] pl-2">{items.map((item) => <a key={item} href={`#${section.id}-${item}`} onClick={() => setActiveAnchor(`${section.id}-${item}`)} className={linkClass(`${section.id}-${item}`)}>{item}</a>)}</div>}
              </div>
            })}</div>
          </div>
          </>}
        </nav>
      </aside>

      <main className="min-w-0 space-y-9 pb-10">
        <section id="fundamentos" className="scroll-mt-28 rounded-[1.5rem] border border-white/10 bg-[#111111] p-7">
          <p className="text-xs font-bold tracking-wider text-[#98A4FF] uppercase">01 · Fundamentos</p>
          <h2 className="mt-2 text-3xl font-bold !text-[#eef2f3]">Design System: {ds.nome}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#aab6bb]">{ds.descricao} Projeto: <strong className="text-[#eef2f3]">{projetoAtivo.nome}</strong>. Base: {ds.base}.{ds.documentacao && <> Documentação: <code>{ds.documentacao}</code>.</>}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {ds.referencias.map((ref) => <a key={ref.url} className="text-[#98A4FF] underline-offset-4 hover:underline" href={ref.url} target="_blank" rel="noreferrer">{ref.rotulo}</a>)}
          </div>
          <SeletorTema />
          <div className="mt-6 grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-[#00117D] p-4"><strong className="block text-2xl text-[#98A4FF]">{ds.catalogoProprio?.biblioteca.numero ?? libraryCount}</strong><span className="text-sm">{ds.catalogoProprio?.biblioteca.rotulo ?? 'componentes da biblioteca'}</span></div><div className="rounded-xl bg-[#182c3d] p-4"><strong className="block text-2xl text-[#8abaff]">{ds.catalogoProprio?.proprios.numero ?? projectCount}</strong><span className="text-sm">{ds.catalogoProprio?.proprios.rotulo ?? 'componentes próprios'}</span></div><div className="rounded-xl bg-[#292e32] p-4"><strong className="block text-2xl">{ds.fonte}</strong><span className="text-sm">tipografia do protótipo</span></div></div>
        </section>

        {!!ds.escalas?.length && <section id="cores-primitivas" className="scroll-mt-28"><Panel title="Cores primitivas" note="Escalas de cor documentadas para o protótipo"><div className="space-y-4">{ds.escalas.map((escala) => <div key={escala.nome}><p className="mb-1.5 text-xs font-semibold">{escala.nome}</p><div className="flex overflow-hidden rounded-lg border border-[#343b3f]">{escala.tons.map((tom) => <span key={tom} className="h-9 min-w-0 flex-1" style={{ background: tom }} title={tom} />)}</div><p className="mt-1 font-mono text-[10px] text-[#aab6bb]">{escala.tons.join(' · ')}</p></div>)}</div></Panel></section>}
        <section id="tokens-semanticos" className="scroll-mt-28"><Panel title="Tokens semânticos" note={ds.tokens.some((token) => token.valor) ? 'Cores semânticas do tema do projeto' : ds.classe ? `Variáveis CSS do tema ${ds.classe}, lidas do CSS em uso` : "Variáveis CSS do tema neutro (:root de src/index.css), lidas do CSS em uso"}><div className="grid gap-3 sm:grid-cols-2">{ds.tokens.map((token) => <div key={token.name} className="flex items-center gap-3 rounded-lg border border-[#343b3f] p-3"><span className="size-10 shrink-0 rounded-lg border border-white/10" style={{ background: token.valor ?? `var(${token.name})` }} /><span className="min-w-0"><code className="block text-xs font-semibold">{token.name}</code><span className="block text-xs text-[#aab6bb]">{token.valor ?? valorToken(token.name)} · {token.use}</span></span></div>)}</div><p className="mt-4 text-xs text-[#aab6bb]">{ds.notaTokens ?? <>Estados de status usam os tons de <code>Badge</code> (<code>data-tone</code>); eles são definidos separadamente desses tokens globais.</>}</p></Panel></section>
        <section id="tipografia" className="scroll-mt-28"><Panel title="Tipografia" note={ds.tipografia ? `${ds.fonte} · escala do ${ds.nome} (tamanho / altura de linha, em px)` : `${ds.fonte} · sem escala tipográfica própria`}><div className="grid gap-5 lg:grid-cols-2" style={{ fontFamily: ds.fonteCss }}><div className="space-y-3"><p className="text-3xl font-bold">Título de página</p><p className="text-xl font-semibold">Título de seção</p><p className="text-base">Texto de leitura e formulários</p><p className="text-sm text-[#aab6bb]">Interface e tabelas</p><p className="text-xs text-[#aab6bb]">Legendas e badges</p></div><div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">{(ds.tipografia ?? []).map(([nome, medidas]) => <div key={nome} className="flex justify-between gap-3 border-b border-[#343b3f] py-1"><span className="font-mono text-xs">{nome}</span><span className="text-[#aab6bb]">{medidas}</span></div>)}</div></div></Panel></section>
        <section id="border-radius" className="scroll-mt-28"><Panel title="Border Radius e espaçamento"><div className="flex flex-wrap items-end gap-4">{(ds.raios ?? [{ rotulo: 'Raio base', valor: 'var(--radius)' }]).map((raio) => <span key={raio.rotulo} className="rounded-lg border border-white/10 p-3 text-xs" style={{ borderRadius: raio.valor.startsWith('var') ? undefined : raio.valor }}>{raio.rotulo} · {raio.valor}</span>)}</div><p className="mt-4 text-sm text-[#aab6bb]">{ds.notaEspacamento ?? 'Canvas #0a0a0a pontilhado, painéis #111111 e borda branca suave; espaçamentos de 4, 8, 12, 16, 24 e 32 px.'}</p></Panel></section>
        <section id="icones" className="scroll-mt-28"><Panel title="Ícones" note="Material Symbols, biblioteca de ícones da casca e dos protótipos"><SecaoIcones /></Panel></section>
        {secoesDoProjeto.map(({ id, titulo, nota, Componente }) => <section key={id} id={id} className="scroll-mt-28"><Panel title={titulo} note={nota}><div className="vitrine-clara"><Componente /></div></Panel></section>)}
        <section id="configuracao-tema" className="scroll-mt-28"><Panel title="Configuração do tema"><div className="space-y-2 text-sm"><p><strong>Base:</strong> {ds.base}.</p><p><strong>Tema:</strong> {ds.classe ? <>tokens em <code>html.{ds.classe}</code> (CSS do Design System do projeto)</> : ds.catalogoProprio ? <>CSS próprio das telas do projeto, sem classe de tema na casca</> : <>tokens em <code>:root</code> de <code>src/index.css</code></>}.</p>{!ds.catalogoProprio && <p><strong>Domínio:</strong> componentes em <code>src/components/wf</code>.</p>}<p className="text-[#aab6bb]">{ds.classe ? <>O tema da interface do protótipo usa a classe <code>{ds.classe}</code> (Design System do projeto {projetoAtivo.nome}).</> : ds.catalogoProprio ? <>As telas do projeto usam CSS próprio e não herdam o tema da casca.</> : <>Sem Design System no projeto: tema neutro do shadcn/ui.</>}</p></div></Panel></section>

        {!ds.catalogoProprio && <div id="biblioteca" className="scroll-mt-28 border-t border-white/10 pt-8"><p className="text-xs font-bold tracking-wider text-[#98A4FF] uppercase">02 · Componentes</p><h2 className="mt-1 text-2xl font-bold !text-[#eef2f3]">Catálogo implementado</h2><p className="mt-1 text-sm text-[#aab6bb]">Biblioteca visual e componentes próprios usados no protótipo.</p></div>}
        {visibleSections.map((section) => {
          const project = section.id.startsWith('wf-')
          const filtered = section.items.filter((item) => !query || sectionMatches(section) || itemMatches(item))
          return <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2"><div><p className="text-xs font-bold tracking-wider text-[#98A4FF] uppercase">{project ? 'Componentes do projeto' : 'Biblioteca visual'}</p><h2 className="mt-1 text-xl font-bold !text-[#eef2f3]">{section.title}</h2><p className="text-sm text-[#aab6bb]">{section.description}</p></div><span className="rounded-full border border-white/10 bg-[#111111] px-3 py-1 text-xs text-[#aab6bb]">{filtered.length} {filtered.length === 1 ? 'componente' : 'componentes'}</span></div>
            {!busca && <div className="rounded-[1.25rem] border border-white/10 bg-[#111111] p-5"><h3 className="mb-4 text-sm font-semibold !text-[#eef2f3]">Prévia interativa da categoria</h3>{project ? <ProjectDemo id={section.id} /> : <UiDemo id={section.id} />}</div>}
            <div className="grid gap-3 lg:grid-cols-2">{filtered.map((item) => {
              const doc = componentDocs[item]
              return <article key={item} id={`${section.id}-${item}`} className="scroll-mt-28 rounded-[1.25rem] border border-white/10 bg-[#111111] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold !text-[#eef2f3]">{item}</h3><span className="rounded-full bg-[#0a0a0a] px-2 py-1 text-[11px] font-medium text-[#aab6bb]">{project ? 'Do projeto' : 'Biblioteca'}</span></div>
                <p className="mt-2 text-sm leading-relaxed text-[#d6dddf]">{doc?.summary ?? section.description}</p>
                {doc?.api && <p className="mt-3 text-xs leading-relaxed text-[#aab6bb]"><strong className="text-[#eef2f3]">API principal:</strong> {doc.api}</p>}
                {doc?.example && <div className="mt-4"><p className="mb-2 text-xs font-semibold text-[#aab6bb]">Exemplo de uso</p><pre className="overflow-x-auto rounded-lg bg-[#121416] p-3 text-[11px] leading-relaxed text-white"><code>{doc.example}</code></pre></div>}
                <p className="mt-4 border-t border-[#343b3f] pt-3 font-mono text-[11px] text-[#aab6bb]">src/components/{project ? 'wf' : 'ui'}/{item}.tsx</p>
              </article>
            })}</div>
          </section>
        })}
        {busca && visibleSections.length === 0 && <EmptyState title="Nenhum componente encontrado" description="Experimente outro nome de arquivo." />}
        {!ds.catalogoProprio && <footer className="border-t border-[#343b3f] py-6 text-xs text-[#aab6bb]">Inventário de <code>src/components/ui</code> e <code>src/components/wf</code>. Consulte <code>docs/design-system.md</code> para os detalhes dos tokens.</footer>}
      </main>
    </div>
  </div>
}
