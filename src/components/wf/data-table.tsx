import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown, Info, LayoutList, Maximize2, Minimize2, Search, SlidersHorizontal, Table2, X, type LucideIcon } from '@/components/icons'
import { Popover } from '@base-ui/react/popover'
import { useLocation, useSearchParams } from 'react-router-dom'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, useSheetLateralAberta } from '@/components/ui/sheet'
import { useSidebarOpcional } from '@/components/ui/sidebar'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { GrupoPaginacao } from './grupo-paginacao'
import { digitosCnpj } from '@/lib/cnpj'
import { digitosTelefone } from '@/lib/telefone'
import { EmptyState } from './empty-state'
import { Campo, CampoGrupo } from './campo'
import { storageKey } from '@/lib/storage-key'

// Padrão de tabela do projeto: busca por texto + filtro por coluna + contador + "limpar filtros".
//
//   <DataTable rows={contratos} columns={[
//     { header: 'Contrato', value: (c) => c.numero, search: true },
//     { header: 'Status', value: (c) => c.status, filter: true, cell: (c) => <Badge>{c.status}</Badge> },
//   ]} />
//
// value: texto da coluna (usado na busca, no filtro e como célula padrão).
// search: entra na busca por texto. Todos os filtros ficam dentro do botão Filtros (popover); fora dele, só a busca e
// as etiquetas dos filtros aplicados (removíveis). filter: true = aparece no topo; false = não cria filtro automático.
// Toda coluna com cabeçalho pode virar filtro pelo botão "Filtros" (gestão de filtros).
// filters (prop): filtros extras, sem coluna visível, que aceitam vários valores por linha (ex.: estados de um edital).
export type FilterDef<T> = { label: string; values: (row: T) => string[]; kind?: 'cnpj' | 'telefone' | 'text' }

export type Column<T> = {
  header: string
  value: (row: T) => string | number
  cell?: (row: T) => ReactNode
  search?: boolean
  filter?: boolean
  filterKind?: 'cnpj' | 'telefone' | 'text'
  filterValues?: (row: T) => string[] // permite filtrar um valor específico quando a célula reúne várias informações
  className?: string
  quebra?: boolean // texto longo: largura limitada e quebra de linha (célula e cabeçalho)
  align?: 'left' | 'center' // padrão: centralizado em colunas de versão e numéricas; o resto à esquerda
  pendente?: boolean // coluna sem origem definida ainda: cabeçalho e células em vermelho
  ajuda?: string // explicação da coluna: ícone de informação no cabeçalho com tooltip
  ordenavel?: boolean // false desliga a ordenação pelo cabeçalho (padrão: todas ordenáveis)
}

// Ordenação: datas dd/mm/aaaa viram aaaa-mm-dd; números (inclusive R$ e %) comparam como número; o resto em ordem alfabética
const chaveOrdem = (v: string | number): string | number => {
  if (typeof v === 'number') return v
  const d = v.match(/^(\d{2})\/(\d{2})\/(\d{4})/)
  if (d) return `${d[3]}-${d[2]}-${d[1]}`
  if (/^(R\$\s?)?-?\d[\d.]*(,\d+)?\s?%?$/.test(v.trim())) return Number(v.replace(/[^\d,-]/g, '').replace(',', '.'))
  return v
}
const comparar = (a: string | number, b: string | number) => {
  const x = chaveOrdem(a), y = chaveOrdem(b)
  if (x === '' || x === '—') return 1
  if (y === '' || y === '—') return -1
  return typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pt-BR', { numeric: true, sensitivity: 'base' })
}

// Coluna centralizada: versão ou conteúdo numérico (número, valor, %); vazio e "—" não contam.
const ehNumerico = (v: string | number) => typeof v === 'number' || /^(R\$\s?)?-?\d[\d.,]*\s?%?$/.test(v)
const centraliza = <T,>(c: Column<T>, rows: T[]) => {
  if (c.align) return c.align === 'center'
  if (/vers[ãa]o|status|situa[çc][ãa]o|cobran[çc]a/i.test(c.header)) return true // versão, status e situações ficam centralizados
  const vs = rows.map((r) => c.value(r)).filter((v) => v !== '' && v !== '—')
  return vs.length > 0 && vs.every(ehNumerico)
}
const QUEBRA = 'min-w-40 max-w-64 whitespace-normal'
// Colunas de nome de curso/produto (texto longo): largura limitada e texto quebrando linha.
const colunaLonga = (header: string) => /^(Cursos?|Produtos?)$/i.test(header) ? 'max-w-64 min-w-48 whitespace-normal' : ''
// Filtro com vários valores (campo de busca): valores juntados por SEP no mesmo texto do filtro.
const SEP = '\u001f'
const partes = (v: string) => v.split(SEP).filter(Boolean)
// Filtros de DR/estado/nomes (muitos valores possíveis) viram campo de busca com vários escolhidos; os demais, pílulas/select.
const ehBusca = (label: string, n: number) => n > 10 || /\b(DRs?|Estados?|UF|Contratante|Ofertante|Destinat[aá]ri[oa]s?|Nome|Empresa|Escolas?|Tutor|Cidade|Alunos?|Usu[aá]rios?|Respons[aá]vel|Pessoa|Cursos?|Produtos?|UCs?|Unidades?|Turmas?|Modalidades?|[AÁ]reas?( tecnol[oó]gicas?)?)\b/i.test(label)

// Select com busca na lista e várias escolhas; as escolhidas viram etiquetas removíveis acima do campo.
function FiltroBusca({ label, opts, valor, set }: { label: string; opts: string[]; valor: string; set: (v: string) => void }) {
  const sel = partes(valor)
  const por = (v: string[]) => set(v.join(SEP))
  return (
    <div className="space-y-1.5">
      {sel.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {sel.map((o) => (
            <span key={o} className="inline-flex items-center gap-1 rounded-full border border-ds-ink bg-ds-superficie py-1 pr-1 pl-3 text-sm font-medium">
              {o}
              <button type="button" aria-label={`Remover ${o}`} className="rounded-full p-0.5 text-destructive hover:bg-destructive/10" onClick={() => por(sel.filter((x) => x !== o))}><X className="size-3" /></button>
            </span>
          ))}
        </div>
      )}
      <Campo rotulo={label}>
        <Select multiple value={sel} onValueChange={(v) => por(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])}>
          <SelectTrigger variant="inset" className="w-full"><SelectValue>{() => (sel.length ? `${sel.length} selecionado${sel.length > 1 ? 's' : ''}` : `Selecione (${opts.length} opções)`)}</SelectValue></SelectTrigger>
          <SelectContent>{opts.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
        </Select>
      </Campo>
    </div>
  )
}
function FiltroCnpj({ label, valor, set }: { label: string; valor: string; set: (v: string) => void }) {
  return <Campo rotulo={label}><Input variant="inset" mask="cnpj" placeholder="00.000.000/0000-00" value={valor} onChange={(event) => set(event.target.value)} /></Campo>
}
function FiltroTelefone({ label, valor, set }: { label: string; valor: string; set: (v: string) => void }) {
  return <Campo rotulo={label}><Input variant="inset" inputMode="tel" placeholder="(00) 00000-0000" value={valor} onChange={(event) => set(event.target.value)} /></Campo>
}
function FiltroTexto({ label, valor, set }: { label: string; valor: string; set: (v: string) => void }) {
  return <Campo rotulo={label}><Input variant="inset" type="search" placeholder={`Buscar por ${label.toLocaleLowerCase('pt-BR')}…`} value={valor} onChange={(event) => set(event.target.value)} /></Campo>
}
// Filtro de data: coluna em que todos os valores são datas (dd/mm/aaaa ou aaaa-mm-dd) vira intervalo De/Até com campos de data.
// Valor guardado como "DATA:<de>|<até>" (ISO; lados vazios = sem limite).
const DATA = 'DATA:'
const iso = (v: string) => { const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 10) : '' }
const ehData = (opts: string[]) => { const d = opts.filter((o) => o && o !== '—'); return d.length > 0 && d.every((o) => iso(o)) }
const br = (v: string) => v.split('-').reverse().join('/')
const intervalo = (v: string) => { const [de = '', ate = ''] = v.slice(DATA.length).split('|'); return { de, ate } }
// Filtro de valor (coluna só com valores em R$): barra de ajuste com mínimo e máximo. Guardado como "VALOR:<min>|<max>".
const VALOR = 'VALOR:'
const reais = (v: string) => { const m = v.match(/^R\$\s?(-?[\d.]+(?:,\d{1,2})?)$/); return m ? Number(m[1].replace(/\./g, '').replace(',', '.')) : NaN }
const ehValor = (opts: string[]) => { const d = opts.filter((o) => o && o !== '—'); return d.length > 1 && d.every((o) => !Number.isNaN(reais(o))) }
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const faixa = (v: string) => { const [a, b] = v.slice(VALOR.length).split('|').map(Number); return { min: a, max: b } }
// Códigos/identificadores (nº de proposta, TAA, turma, edital…): sempre busca com vários escolhidos, nunca pílulas.
const ehCodigo = (opts: string[]) => { const d = opts.filter((o) => o && o !== '—'); return d.length > 0 && d.every((o) => /\d/.test(o) && /[/-]/.test(o) && !iso(o)) }
const textoFiltro = (v: string) => {
  if (v.startsWith(VALOR)) { const { min, max } = faixa(v); return `${brl(min)} a ${brl(max)}` }
  if (!v.startsWith(DATA)) return partes(v).join(', ')
  const { de, ate } = intervalo(v)
  return de && ate ? `${br(de)} a ${br(ate)}` : de ? `a partir de ${br(de)}` : `até ${br(ate)}`
}
const casa = (filtro: string, valores: string[]) => {
  if (filtro.startsWith(VALOR)) { const { min, max } = faixa(filtro); return valores.some((v) => { const n = reais(v); return n >= min && n <= max }) }
  if (!filtro.startsWith(DATA)) return partes(filtro).some((v) => valores.includes(v))
  const { de, ate } = intervalo(filtro)
  return valores.some((v) => { const d = iso(v); return !!d && (!de || d >= de) && (!ate || d <= ate) })
}

// Barra de ajuste com dois pontos (mínimo e máximo), entre o menor e o maior valor da coluna.
function FiltroValor({ opts, valor, set }: { opts: string[]; valor: string; set: (v: string) => void }) {
  const ns = opts.map(reais).filter((n) => !Number.isNaN(n))
  const lo = Math.min(...ns), hi = Math.max(...ns)
  const passo = Math.max(1, Math.round((hi - lo) / 100))
  const { min, max } = valor.startsWith(VALOR) ? faixa(valor) : { min: lo, max: hi }
  const por = (a: number, b: number) => set(a <= lo && b >= hi ? '' : `${VALOR}${Math.min(a, b)}|${Math.max(a, b)}`)
  const pct = (n: number) => (hi === lo ? 0 : ((n - lo) / (hi - lo)) * 100)
  const trilho = 'pointer-events-none absolute inset-x-0 top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-white'
  return (
    <div className="space-y-2">
      <div className="relative h-5">
        <div className="absolute inset-x-0 top-2 h-1 rounded-full bg-muted" />
        <div className="absolute top-2 h-1 rounded-full bg-primary" style={{ left: `${pct(min)}%`, right: `${100 - pct(max)}%` }} />
        <input type="range" aria-label="Valor mínimo" min={lo} max={hi} step={passo} value={min} onChange={(e) => por(Math.min(Number(e.target.value), max), max)} className={trilho} />
        <input type="range" aria-label="Valor máximo" min={lo} max={hi} step={passo} value={max} onChange={(e) => por(min, Math.max(Number(e.target.value), min))} className={trilho} />
      </div>
      <div className="flex justify-between text-xs tabular-nums text-muted-foreground"><span>{brl(min)}</span><span>{brl(max)}</span></div>
    </div>
  )
}

function FiltroData({ valor, set }: { valor: string; set: (v: string) => void }) {
  const { de, ate } = valor.startsWith(DATA) ? intervalo(valor) : { de: '', ate: '' }
  const por = (d: string, a: string) => set(d || a ? `${DATA}${d}|${a}` : '')
  return (
    <CampoGrupo className="grid-cols-2">
      <Campo rotulo="De"><Input variant="inset" type="date" className="min-w-0" value={de} onChange={(e) => por(e.target.value, ate)} /></Campo>
      <Campo rotulo="Até"><Input variant="inset" type="date" className="min-w-0" value={ate} onChange={(e) => por(de, e.target.value)} /></Campo>
    </CampoGrupo>
  )
}
const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  searchPlaceholder = 'Buscar…',
  onRowClick,
  actions,
  filters: extra = [],
  cards = false,
  view,
  cardColumns = 4,
  cardDensity = 'default',
  pagination = true,
  grade = false,
  expandivel = true,
  destacarId = null,
}: {
  rows: T[]
  columns: Column<T>[]
  searchPlaceholder?: string
  onRowClick?: (row: T) => void
  actions?: (row: T) => ReactNode // botões na última coluna (use RowAction)
  filters?: FilterDef<T>[]
  cards?: boolean // habilita a 2ª visualização em cards (uma linha por registro, sem rolagem horizontal); abre em cards
  view?: 'tabela' | 'cards' // visualização fixa, sem alternador nem preferência salva
  cardColumns?: 2 | 3 | 4
  cardDensity?: 'default' | 'compact'
  pagination?: boolean // false exibe todos os resultados filtrados, sem paginador
  grade?: boolean // bordas verticais entre as colunas (planilhas largas)
  expandivel?: boolean // false esconde o botão Expandir tabela (ex.: tabela que já está em tela cheia)
  destacarId?: string | null // linha recém-inserida/alterada: vai para a página dela, rola até ela e fica em destaque (quem usa limpa depois de alguns segundos)
}) {
  const centro = useMemo(() => columns.map((c) => centraliza(c, rows)), [columns, rows])
  // Linha clicada (ou com ação clicada): fica em foco, como no hover, enquanto o detalhe (sheet lateral) estiver aberto.
  const [foco, setFoco] = useState<string | null>(null)
  const detalheAberto = useSheetLateralAberta()
  // Expandir tabela: recolhe o menu apenas enquanto esta tabela estiver aberta.
  const menu = useSidebarOpcional()
  const areaRef = useRef<HTMLDivElement>(null)
  const [transborda, setTransborda] = useState(false)
  const [expandindo, setExpandindo] = useState(false)
  const menuRecolhidoPelaTabela = useRef(false)
  const expandida = expandindo && !!menu && !menu.open // se o menu for reaberto por outro caminho, volta ao normal
  // Vindo das Pendências: ?ids=a,b,c&pend=Texto mostra só esses registros, com um aviso para voltar à lista completa
  const [paramsUrl, setParamsUrl] = useSearchParams()
  const idsPendencia = paramsUrl.get('ids') && paramsUrl.get('pend') ? new Set(paramsUrl.get('ids')!.split(',')) : null
  const limparPendencia = () => setParamsUrl((prev) => { const n = new URLSearchParams(prev); n.delete('ids'); n.delete('pend'); return n }, { replace: true })
  const [q, setQ] = useState('')
  const [filters, setFilters] = useState<Record<string, string>>({})

  // Filtros salvos (por tabela, no navegador): nome → combinação de filtros.
  const { pathname, search } = useLocation()
  // setOpen muda de identidade quando o menu abre/fecha. O cleanup deve rodar
  // somente ao sair da tela ou desmontar a tabela, nunca durante a expansão.
  const setMenuOpenRef = useRef(menu?.setOpen)
  setMenuOpenRef.current = menu?.setOpen
  useEffect(() => () => {
    if (menuRecolhidoPelaTabela.current) {
      menuRecolhidoPelaTabela.current = false
      setMenuOpenRef.current?.(true)
    }
  }, [pathname])
  useEffect(() => {
    if (menu?.open && menuRecolhidoPelaTabela.current) {
      menuRecolhidoPelaTabela.current = false
      setExpandindo(false)
    }
  }, [menu?.open])
  const chaveSalvos = `filtros-salvos:${pathname.replace(/\/[^/]*\d[^/]*$/, '')}:${columns.map((c) => c.header).join('|')}`
  const [salvos, setSalvos] = useState<{ nome: string; filtros: Record<string, string> }[]>(() => {
    try { return JSON.parse(localStorage.getItem(storageKey(chaveSalvos)) ?? '[]') } catch { return [] }
  })
  const [nomeSalvo, setNomeSalvo] = useState('')
  const gravar = (v: typeof salvos) => {
    setSalvos(v)
    try { localStorage.setItem(storageKey(chaveSalvos), JSON.stringify(v)) } catch { /* sem armazenamento */ }
  }
  const salvarAtual = () => {
    const nome = nomeSalvo.trim() || `Filtro ${salvos.length + 1}`
    gravar([...salvos.filter((x) => x.nome !== nome), { nome, filtros: Object.fromEntries(Object.entries(filters).filter(([, v]) => v)) }])
    setNomeSalvo('')
  }
  const igual = (f: Record<string, string>) => JSON.stringify(f) === JSON.stringify(Object.fromEntries(Object.entries(filters).filter(([, v]) => v)))

  // Todos os filtros possíveis (colunas com cabeçalho + extras); os marcados aparecem na barra.
  const all: FilterDef<T>[] = useMemo(
    () => [...[...columns.filter((c) => c.header && c.filter !== false)].sort((x, y) => Number(!!y.filter) - Number(!!x.filter)).map((c) => ({ label: c.header, values: c.filterValues ?? ((r: T) => [String(c.value(r))]), kind: c.filterKind })), ...extra],
    [columns, extra],
  )
  const defs = all
  const stateParams = new URLSearchParams(search)
  const selectedState = stateParams.get('estadoExemplo')
  const selectedStateColumn = stateParams.get('colunaEstado')
  const stateDef = defs.find((def) => def.label === selectedStateColumn)
  // Filtros antigos podem continuar em presets salvos quando uma coluna deixa de ser filtrável.
  useEffect(() => {
    const labels = new Set(defs.map((d) => d.label))
    setFilters((atual) => Object.keys(atual).some((label) => !labels.has(label))
      ? Object.fromEntries(Object.entries(atual).filter(([label]) => labels.has(label)))
      : atual)
  }, [defs])
  const options = useMemo(
    () => Object.fromEntries(defs.map((d) => [d.label, [...new Set(rows.flatMap(d.values))].sort()])),
    [rows, defs],
  )

  const visible = useMemo(() => {
    const t = norm(q.trim())
    return rows.filter(
      (r) =>
        (!idsPendencia || idsPendencia.has(r.id)) &&
        (!t || columns.some((c) => c.search && norm(String(c.value(r))).includes(t))) &&
        (!selectedState || !stateDef || stateDef.values(r).includes(selectedState)) &&
        defs.every((d) => !filters[d.label] || (d.kind === 'cnpj' ? d.values(r).some((valor) => digitosCnpj(valor).includes(digitosCnpj(filters[d.label]))) : d.kind === 'telefone' ? d.values(r).some((valor) => digitosTelefone(valor).includes(digitosTelefone(filters[d.label]))) : d.kind === 'text' ? d.values(r).some((valor) => norm(valor).includes(norm(filters[d.label].trim()))) : casa(filters[d.label], d.values(r)))),
    )
  }, [rows, columns, defs, q, filters, selectedState, stateDef, paramsUrl]) // eslint-disable-line react-hooks/exhaustive-deps
  // Ordenação pelo cabeçalho: clique alterna crescente → decrescente → sem ordem
  const [ordem, setOrdem] = useState<{ col: string; dir: 'asc' | 'desc' } | null>(null)
  const ordenados = useMemo(() => {
    const c = ordem && columns.find((x) => x.header === ordem.col)
    if (!c) return visible
    const s = [...visible].sort((a, b) => comparar(c.value(a), c.value(b)))
    return ordem.dir === 'desc' ? s.reverse() : s
  }, [visible, ordem, columns])
  const alternarOrdem = (col: string) => setOrdem((o) => (o?.col !== col ? { col, dir: 'asc' } : o.dir === 'asc' ? { col, dir: 'desc' } : null))

  // Paginação: 10 por página; volta à 1ª página quando busca/filtros mudam.
  // Visualização (tabela ou cards), lembrada por tela no navegador.
  const chaveVisao = `visao:${pathname.replace(/\/[^/]*\d[^/]*$/, '')}`
  const [visao, setVisaoState] = useState<'tabela' | 'cards'>(() => { try { return (localStorage.getItem(storageKey(chaveVisao)) as 'tabela' | 'cards') || 'cards' } catch { return 'cards' } })
  const setVisao = (v: 'tabela' | 'cards') => { setVisaoState(v); try { localStorage.setItem(storageKey(chaveVisao), v) } catch { /* sem armazenamento */ } }
  const emCards = view ? view === 'cards' : cards && visao === 'cards'
  const [pagina, setPagina] = useState(1)
  const porPagina = 10
  const totalPag = Math.max(1, Math.ceil(visible.length / porPagina))
  const pag = Math.min(pagina, totalPag)
  const daPagina = pagination ? ordenados.slice((pag - 1) * porPagina, pag * porPagina) : ordenados
  useEffect(() => setPagina(1), [q, filters, selectedState, selectedStateColumn])
  useEffect(() => {
    if (!destacarId) return
    const i = ordenados.findIndex((r) => r.id === destacarId)
    if (i >= 0 && pagination) setPagina(Math.floor(i / porPagina) + 1)
    const t = setTimeout(() => document.querySelector('[data-novo]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150)
    return () => clearTimeout(t)
  }, [destacarId]) // eslint-disable-line react-hooks/exhaustive-deps

  const nAtivos = Object.values(filters).filter(Boolean).length
  const active = q !== '' || nAtivos > 0
  const hasSearch = columns.some((c) => c.search)
  const mostrarBarra = (rows.length > 0 || active) && (hasSearch || (cards && !view) || all.length > 0 || (expandivel && !!menu && (transborda || expandida) && !emCards))
  const semLinhas = visible.length === 0
  useEffect(() => {
    const c = areaRef.current?.querySelector('[data-slot="table-container"]')
    if (!c) { setTransborda(false); return }
    const medir = () => setTransborda(c.scrollWidth > c.clientWidth + 1)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(c)
    const t = c.querySelector('table')
    if (t) ro.observe(t)
    return () => ro.disconnect()
  }, [emCards, semLinhas])
  const alternarExpandir = () => {
    if (!menu) return
    menuRecolhidoPelaTabela.current = !expandida
    menu.setOpen(expandida)
    setExpandindo(!expandida)
  }
  // Filtros: com muitos (mais de 4) abrem num painel lateral; com poucos, num dropdown normal. Um filtro por linha.
  const grande = all.length > 4
  const [painel, setPainel] = useState(false)
  const [avancado, setAvancado] = useState(false) // filtros avançados recolhidos por padrão
  const BASICOS = 4 // os primeiros filtros ficam à vista; o resto vai em Filtros avançados
  const corpoFiltros = (
    <div data-inspect-column="Filtros" className="space-y-5 py-5">
      {salvos.length > 0 && (
        <div className="space-y-3">
          <span className="text-sm font-semibold">Filtros salvos</span>
          <div className="flex flex-wrap gap-1.5">
            {salvos.map((f) => (
              <span key={f.nome} className={cn('inline-flex items-center gap-1 rounded-full border border-ds-contorno py-1 pr-1 pl-3 text-sm', igual(f.filtros) && 'border-ds-ink bg-ds-superficie font-semibold')}>
                <button type="button" onClick={() => setFilters(f.filtros)}>★ {f.nome}</button>
                <button type="button" aria-label={`Apagar filtro ${f.nome}`} onClick={() => gravar(salvos.filter((x) => x.nome !== f.nome))} className="rounded-full p-0.5 text-destructive hover:bg-destructive/10">
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
      {(() => {
      const renderFiltro = (d: FilterDef<T>) => {
        const opts = options[d.label]
        const atual = filters[d.label] || ''
        const set = (v: string) => setFilters({ ...filters, [d.label]: v })
        // Filtros digitados levam o rótulo dentro do campo (Campo); os demais, título acima.
        const campoTexto = !!d.kind || (!ehData(opts) && !ehValor(opts) && (ehBusca(d.label, opts.length) || ehCodigo(opts)))
        return (
          <div key={d.label} className={cn('min-w-0 space-y-2', (!campoTexto || ehData(opts) || ehValor(opts)) && 'sm:col-span-2')}>
            {!campoTexto && <span className="text-sm font-semibold">{d.label}</span>}
            {d.kind === 'cnpj' ? (
              <FiltroCnpj label={d.label} valor={atual} set={set} />
            ) : d.kind === 'telefone' ? (
              <FiltroTelefone label={d.label} valor={atual} set={set} />
            ) : d.kind === 'text' ? (
              <FiltroTexto label={d.label} valor={atual} set={set} />
            ) : ehData(opts) ? (
              <FiltroData valor={atual} set={set} />
            ) : ehValor(opts) ? (
              <FiltroValor opts={opts} valor={atual} set={set} />
            ) : ehBusca(d.label, opts.length) || ehCodigo(opts) ? (
              <FiltroBusca label={d.label} opts={opts} valor={atual} set={set} />
            ) : (
              // Pílulas com seleção múltipla (clicar de novo desmarca).
              <div className="flex flex-wrap gap-1.5">
                {opts.map((o) => {
                  const marcado = partes(atual).includes(o)
                  const alternar = () => set((marcado ? partes(atual).filter((x) => x !== o) : [...partes(atual), o]).join(SEP))
                  return (
                    <button key={o} type="button" aria-pressed={marcado} onClick={alternar}
                      className={cn('rounded-full border px-3.5 py-1.5 text-sm transition-colors', marcado ? 'border-ds-ink bg-ds-superficie font-semibold shadow-[inset_0_0_0_1px_var(--color-ds-ink)]' : 'border-ds-contorno hover:border-ds-ink')}>
                      {o}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )
      }
      const basicos = all.slice(0, BASICOS)
      const avancados = all.slice(BASICOS)
      const avancadoAberto = avancado || avancados.some((d) => !!filters[d.label])
      const ativosAvancados = avancados.filter((d) => !!filters[d.label]).length
      return (
        <>
          <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">{basicos.map(renderFiltro)}</div>
          {avancados.length > 0 && (
            <div className="space-y-5">
              <button type="button" aria-expanded={avancadoAberto} onClick={() => setAvancado(!avancadoAberto)} className="flex w-full items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-2.5 text-sm font-medium hover:bg-muted/50">
                <span className="flex items-center gap-2"><SlidersHorizontal className="size-4 text-muted-foreground" /> Filtros avançados <span className="text-xs font-normal text-muted-foreground">({avancados.length}{ativosAvancados ? ` · ${ativosAvancados} ativo${ativosAvancados > 1 ? 's' : ''}` : ''})</span></span>
                <ChevronDown className={cn('size-4 text-muted-foreground transition-transform', !avancadoAberto && '-rotate-90')} />
              </button>
              {avancadoAberto && <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">{avancados.map(renderFiltro)}</div>}
            </div>
          )}
        </>
      )
      })()}
    </div>
  )
  const rodapeSalvar = nAtivos > 0 && (
    <div className="flex items-center gap-2 bg-ds-superficie px-5 py-3">
      <Campo rotulo="Nome do filtro" className="flex-1"><Input variant="inset" value={nomeSalvo} onChange={(e) => setNomeSalvo(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && salvarAtual()} placeholder="Ex.: Em risco Panvel" /></Campo>
      <Button size="sm" onClick={salvarAtual}>Salvar</Button>
    </div>
  )

  return (
    <div data-slot="data-table" data-component="data-table" className="overflow-hidden rounded-lg border bg-card">
      {idsPendencia && (
        <div className="flex flex-wrap items-center gap-2 border-b bg-amber-50 px-4 py-2 text-sm text-amber-900">
          <span>Pendência: <strong>{paramsUrl.get('pend')}</strong> · {visible.length} {visible.length === 1 ? 'item' : 'itens'}</span>
          <button type="button" onClick={limparPendencia} className="ml-auto rounded-md px-2 py-0.5 text-xs font-medium underline underline-offset-2 hover:bg-amber-100">Ver todos</button>
        </div>
      )}
      {mostrarBarra && <div className="flex flex-wrap items-center gap-2 border-b p-3">
        {hasSearch && (
          <div className="relative w-96">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-8" data-inspect-column="Busca" placeholder={searchPlaceholder} value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        )}
        {cards && !view && (
          <div className="order-last ml-auto flex rounded-lg border p-0.5">
            {([['cards', LayoutList, 'Cards'], ['tabela', Table2, 'Tabela']] as const).map(([v, Icone, rot]) => (
              <button key={v} type="button" aria-pressed={visao === v} title={`Ver em ${rot.toLowerCase()}`} onClick={() => setVisao(v)}
                className={cn('flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground', visao === v ? 'bg-accent text-accent-foreground' : 'hover:bg-muted')}>
                <Icone className="size-3.5" /> {rot}
              </button>
            ))}
          </div>
        )}
        {all.length > 0 && (grande ? (
          // Muitos filtros: painel lateral (side sheet) à direita, filtros um embaixo do outro
          <>
            <Button variant="outline" data-inspect-column="Filtros" onClick={() => setPainel(true)}>
              <SlidersHorizontal /> Filtros{nAtivos > 0 && <span className="text-muted-foreground tabular-nums">({nAtivos})</span>}
            </Button>
            <Sheet open={painel} onOpenChange={setPainel}>
              <SheetContent className="w-full gap-0 p-0 sm:max-w-md">
                <SheetHeader className="border-b px-6 py-4">
                  <SheetTitle className="flex items-center gap-2 text-titulo font-semibold">
                    Filtros{nAtivos > 0 && <span className="rounded-full bg-primary px-1.5 text-xs text-primary-foreground tabular-nums">{nAtivos}</span>}
                  </SheetTitle>
                  <SheetDescription className="sr-only">Filtros da tabela</SheetDescription>
                </SheetHeader>
                <div className="min-h-0 flex-1 overflow-y-auto px-6">{corpoFiltros}</div>
                <div className="border-t">
                  {rodapeSalvar}
                  <SheetFooter className="flex items-center justify-between gap-2 px-6 py-4">
                    <Button size="lg" variant="ghost" disabled={!nAtivos} motivo="Nenhum filtro aplicado" onClick={() => setFilters({})}>Limpar</Button>
                    <Button size="lg" onClick={() => setPainel(false)}>Ver {visible.length} resultado{visible.length === 1 ? '' : 's'}</Button>
                  </SheetFooter>
                </div>
              </SheetContent>
            </Sheet>
          </>
        ) : (
          // Poucos filtros: dropdown normal, preso ao botão
          <Popover.Root>
            <Popover.Trigger render={<Button variant="outline" data-inspect-column="Filtros" />}>
              <SlidersHorizontal /> Filtros{nAtivos > 0 && <span className="text-muted-foreground tabular-nums">({nAtivos})</span>}
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Positioner align="start" side="bottom" sideOffset={6} className="z-50">
                <Popover.Popup className="w-[22rem] overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-lg outline-none">
                  <div className="flex items-center justify-between border-b px-4 py-3">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <SlidersHorizontal className="size-4 text-muted-foreground" /> Filtros
                      {nAtivos > 0 && <span className="rounded-full bg-primary px-1.5 text-xs text-primary-foreground tabular-nums">{nAtivos}</span>}
                    </span>
                    <button type="button" disabled={!nAtivos} onClick={() => setFilters({})} className="text-xs font-medium text-primary disabled:text-muted-foreground/60">
                      Limpar
                    </button>
                  </div>
                  <div className="max-h-[60vh] overflow-y-auto px-4">{corpoFiltros}</div>
                  {rodapeSalvar && <div className="border-t">{rodapeSalvar}</div>}
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
        ))}
        {expandivel && menu && (transborda || expandida) && !emCards && (
          // Ativo (tabela expandida, menu fechado): botão na cor principal. Sem o seletor Cards/Tabela, ele encosta na direita.
          <Button type="button" variant={expandida ? 'default' : 'outline'} className={cn('order-last', !cards && 'ml-auto')} aria-pressed={expandida} title={expandida ? 'Recolher tabela (reabre o menu lateral)' : 'Expandir tabela (fecha o menu lateral)'} onClick={alternarExpandir}>
            {expandida ? <><Minimize2 /> Recolher tabela</> : <><Maximize2 /> Expandir tabela</>}
          </Button>
        )}
      </div>}
      {/* Filtros aplicados: sempre numa linha abaixo da barra, em etiquetas cinza */}
      {active && (
        <div className="flex flex-wrap items-center gap-1.5 border-b bg-muted/30 px-3 py-2">
          {Object.entries(filters)
            .filter(([, v]) => v)
            .map(([label, v]) => (
              <span key={label} className="inline-flex items-center gap-1 rounded-lg bg-[#EEF0F1] py-1 pr-1 pl-2.5 text-xs text-[#3D4448]">
                <span className="text-muted-foreground">{label}:</span> <span className="font-medium">{textoFiltro(v)}</span>
                <button type="button" aria-label={`Remover filtro ${label}`} className="rounded p-0.5 text-destructive hover:bg-destructive/10" onClick={() => setFilters(({ [label]: _, ...rest }) => rest)}>
                  <X className="size-3" />
                </button>
              </span>
            ))}
          <button type="button" onClick={() => (setQ(''), setFilters({}))} className="ml-1 text-xs font-medium text-muted-foreground hover:text-foreground">
            Limpar tudo
          </button>
        </div>
      )}

      {visible.length === 0 ? (
        <div className="p-6"><EmptyState title={rows.length === 0 && !active ? "Nenhum registro" : "Nenhum resultado"} description={rows.length === 0 && !active ? undefined : "Ajuste a busca ou os filtros."} /></div>
      ) : (
        <div ref={areaRef} className="flex min-h-0 flex-1 flex-col">
          {emCards ? (
            // Cards: variante compacta usa linhas separadas e metadados inline; padrão mantém a grade.
            <div className={cardDensity === 'compact' ? "divide-y divide-ds-divisoria" : "space-y-2 p-3"}>
              {daPagina.map((r) => (
                <div key={r.id} className={cn(cardDensity === 'compact' ? 'bg-card p-3' : 'rounded-[1.25rem] border bg-card p-4', onRowClick && (cardDensity === 'compact' ? 'cursor-pointer hover:bg-muted/50' : 'cursor-pointer hover:border-foreground/20'), detalheAberto && foco === r.id && (cardDensity === 'compact' ? 'bg-muted/50' : 'border-foreground/20'))} onClickCapture={() => setFoco(r.id)} onClick={onRowClick && (() => onRowClick(r))}>
                  <div className={cn("flex gap-3", cardDensity === 'compact' ? "items-start" : "items-center")}>
                    <div className={cn("flex min-w-0 flex-1", cardDensity === 'compact' ? "flex-col gap-0.5" : "flex-wrap items-center gap-2 font-semibold")}>
                      {columns.slice(0, 2).map((c, i) => <span key={c.header} data-inspect-column={c.header} className={cn("max-w-full break-words", cardDensity === 'compact' && (i === 0 ? "text-sm font-semibold" : "text-xs text-muted-foreground"))}>{c.cell ? c.cell(r) : c.value(r)}</span>)}
                    </div>
                    {actions && <div data-acoes data-inspect-column="Ações" className="flex shrink-0 gap-1" onClick={(e) => e.stopPropagation()}>{actions(r)}</div>}
                  </div>
                  <dl className={cn(cardDensity === 'compact' ? 'mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs' : ['mt-3 grid gap-x-6 gap-y-3', cardColumns === 2 ? 'grid-cols-2' : cardColumns === 3 ? 'grid-cols-3' : 'grid-cols-4'])}>
                    {columns.slice(2).map((c) => (
                      <div key={c.header} data-inspect-column={c.header} className={cn("min-w-0", cardDensity === 'compact' && "flex items-baseline gap-1")}>
                        <dt className="text-xs text-muted-foreground">{c.header}</dt>
                        <dd className={cardDensity === 'compact' ? "break-words" : "truncate text-sm"}>{c.cell ? c.cell(r) : c.value(r)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((c, i) => (
                  <TableHead key={c.header} data-inspect-column={c.header} title={c.pendente && !c.ajuda ? 'Origem do dado a definir' : undefined} className={cn(c.className, centro[i] && 'text-center', c.quebra && QUEBRA, c.pendente && 'bg-red-100 text-red-700', grade && 'border-r border-ds-contorno last:border-r-0')}>
                    <span className={cn('inline-flex items-center gap-1', centro[i] && 'justify-center')}>
                      {c.ordenavel === false ? c.header : (
                        <button type="button" data-ordenar={ordem?.col === c.header ? ordem.dir : undefined} onClick={() => alternarOrdem(c.header)} aria-label={`Ordenar por ${c.header}`} className="group/ord inline-flex items-center gap-1 text-left hover:text-foreground">
                          {c.header}
                          {ordem?.col === c.header ? (ordem.dir === 'asc' ? <ArrowUp className="size-3 shrink-0" /> : <ArrowDown className="size-3 shrink-0" />) : <ArrowUpDown className="size-3 shrink-0 opacity-30 group-hover/ord:opacity-70" />}
                        </button>
                      )}
                      {c.ajuda && (
                        <Tooltip>
                          <TooltipTrigger render={<span className="inline-flex cursor-help" aria-label={`Sobre ${c.header}`} />}><Info className="size-3 shrink-0 opacity-60" /></TooltipTrigger>
                          <TooltipContent className="max-w-72 whitespace-normal">{c.ajuda}{c.pendente ? ' · Origem do dado a definir.' : ''}</TooltipContent>
                        </Tooltip>
                      )}
                    </span>
                  </TableHead>
                ))}
                {actions && <TableHead className="sticky right-0 z-10 w-px bg-muted text-center shadow-[-8px_0_8px_-8px_rgb(0_0_0/0.15)]">Ações</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {daPagina.map((r) => (
                <TableRow
                  key={r.id}
                  className={cn(onRowClick && 'cursor-pointer', detalheAberto && foco === r.id && 'bg-muted/50')}
                  data-foco={detalheAberto && foco === r.id ? '' : undefined}
                  data-novo={destacarId === r.id ? '' : undefined}
                  onClickCapture={() => setFoco(r.id)}
                  onClick={onRowClick && (() => onRowClick(r))}
                >
                  {columns.map((c, i) => (
                    <TableCell key={c.header} data-inspect-column={c.header} className={cn(colunaLonga(c.header), c.className, centro[i] && 'text-center', c.quebra && QUEBRA, c.pendente && 'bg-red-50', grade && 'border-r border-ds-divisoria last:border-r-0')}>
                      {c.cell ? c.cell(r) : c.value(r)}
                    </TableCell>
                  ))}
                  {actions && (
                    <TableCell className="sticky right-0 z-10 w-px bg-background shadow-[-8px_0_8px_-8px_rgb(0_0_0/0.15)]" onClick={(e) => e.stopPropagation()}>
                      <div data-inspect-column="Ações" className="flex justify-end gap-0.5">{actions(r)}</div>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
          {pagination && <Paginador pagina={pag} total={totalPag} de={(pag - 1) * porPagina + 1} ate={Math.min(pag * porPagina, visible.length)} n={visible.length} ir={setPagina} />}
        </div>
      )}
    </div>
  )
}

// Paginador (DS EducaUI, Figma Pagination: botões em pílula de 40px com contorno; página ativa em Primary Container).
function Paginador({ pagina, total, de, ate, n, ir }: { pagina: number; total: number; de: number; ate: number; n: number; ir: (p: number) => void }) {
  return (
    <div data-inspect-column="Paginação" className="flex flex-wrap items-center justify-between gap-2 border-t px-3 py-2.5">
      <span className="text-xs text-muted-foreground tabular-nums">Mostrando {de}–{ate} de {n}</span>
      <GrupoPaginacao pagina={pagina} total={total} ir={ir} />
    </div>
  )
}
/** Botão de ação de linha: ícone com tooltip. */
// Ação de clique dentro de uma célula (fora da coluna Ações): 3º nível — outline neutro, menos destaque que as Ações.
export const cellButton = 'h-6 border-neutral-300 bg-white px-2 text-xs font-normal text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
// icone: só ícone (ex.: Info para "Detalhes"), logo após o texto da célula; label vira tooltip/aria-label.
export function CellButton({ onClick, children, className, icone, label }: { onClick: () => void; children: ReactNode; className?: string; icone?: boolean; label?: string }) {
  return (
    <Button type="button" size={icone ? 'icon-xs' : 'xs'} variant="outline" aria-label={label} title={label} className={cn(cellButton, icone && 'size-6 px-0', className)} onClick={(e) => (e.stopPropagation(), onClick())}>
      {children}
    </Button>
  )
}

const ACAO_DESTRUTIVA = /excluir|remover|deletar|apagar|cancelar|inativar/i

export function RowAction({
  label,
  icon: Icon,
  onClick,
  destructive,
  disabled,
  motivo,
  className,
}: {
  label: string
  icon: LucideIcon
  onClick: () => void
  destructive?: boolean
  disabled?: boolean
  motivo?: string // por que está desabilitado (mostrado no tooltip)
  className?: string
}) {
  const destrutiva = destructive ?? ACAO_DESTRUTIVA.test(label)
  const botao = (
    <Button
      size="icon-sm"
      variant={destrutiva ? 'destructive-ghost' : 'outline'}
      className={cn(destrutiva ? undefined : 'text-primary', className)}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      semTooltip
    >
      <Icon />
    </Button>
  )
  return (
    <Tooltip>
      {/* Botão desabilitado não recebe o mouse: o tooltip fica num invólucro para ainda mostrar o motivo */}
      {disabled ? (
        <TooltipTrigger render={<span tabIndex={0} className="inline-flex cursor-not-allowed" />}>{botao}</TooltipTrigger>
      ) : (
        <TooltipTrigger
          render={<Button size="icon-sm" variant={destrutiva ? 'destructive-ghost' : 'outline'} className={cn(destrutiva ? undefined : 'text-primary', className)} aria-label={label} onClick={onClick} />}
        >
          <Icon />
        </TooltipTrigger>
      )}
      <TooltipContent>{disabled && motivo ? motivo : label}</TooltipContent>
    </Tooltip>
  )
}
