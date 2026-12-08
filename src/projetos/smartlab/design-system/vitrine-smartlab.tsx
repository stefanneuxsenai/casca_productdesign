import { useEffect, useMemo, useRef, useState } from 'react'
import { Bloco, copiar, normaliza } from '@/pages/vitrine-ui'
import { composicoesSmartlab, type ItemComposicao } from './composicoes'
import type { SenaiCatalog, SenaiComponent } from './senai/types'
// Seções da vitrine do Design System do SMARTLAB (registradas em src/projetos/vitrines.ts). Fundo escuro da vitrine:
// os textos usam cores com "!" para vencer regras globais de título.
const painel = 'rounded-xl bg-[#111111] p-4 ring-1 ring-white/10'
const campoBusca = 'h-9 w-full max-w-sm rounded-lg bg-white/10 px-3 text-sm text-[#eef2f3] placeholder:text-[#aab6bb] outline-none ring-1 ring-white/10 focus:ring-[#98A4FF]'
// Biblioteca SENAI: dados grandes (centenas de KB), carregados só quando uma seção que os usa é aberta.
function useCatalogoSenai() {
  const [catalogo, setCatalogo] = useState<SenaiCatalog | null>(null)
  useEffect(() => {
    let ativo = true
    void import('./senai/catalog').then((modulo) => { if (ativo) setCatalogo(modulo.senaiCatalog) })
    return () => { ativo = false }
  }, [])
  return catalogo
}
const Carregando = () => <p className="text-sm text-[#aab6bb]">Carregando a biblioteca SENAI…</p>
// Prévia ao vivo: o protótipo real (iframe) na tela e no perfil em que a composição aparece, reduzido para caber no cartão.
const LARGURA_PREVIA = 1280
const ALTURA_PREVIA = 760
function PreviaTela({ preview }: { preview: NonNullable<ItemComposicao['preview']> }) {
  const caixa = useRef<HTMLDivElement>(null)
  const [escala, setEscala] = useState(0.4)
  useEffect(() => {
    const el = caixa.current
    if (!el) return
    const ajustar = () => setEscala(el.clientWidth / LARGURA_PREVIA)
    ajustar()
    const observador = new ResizeObserver(ajustar)
    observador.observe(el)
    return () => observador.disconnect()
  }, [])
  const perfil = preview.profile ? `&perfil=${encodeURIComponent(preview.profile)}` : ''
  return <div ref={caixa} className="relative mt-3 w-full overflow-hidden rounded-lg bg-white ring-1 ring-white/10" style={{ height: ALTURA_PREVIA * escala }}>
    <iframe title={`Prévia: ${preview.path}`} src={`./?frame=1&projeto=smartlab${perfil}#${preview.path}`} loading="lazy" className="absolute top-0 left-0 origin-top-left border-0" style={{ width: LARGURA_PREVIA, height: ALTURA_PREVIA, transform: `scale(${escala})` }} />
  </div>
}
export function VitrineComposicoesSmartlab() {
  const [busca, setBusca] = useState('')
  const [abertas, setAbertas] = useState<string[]>([])
  const alternar = (id: string) => setAbertas((lista) => lista.includes(id) ? lista.filter((item) => item !== id) : [...lista, id])
  const itens = useMemo(() => composicoesSmartlab.filter((item) => normaliza(`${item.name} ${item.summary} ${item.source ?? ''}`).includes(normaliza(busca))), [busca])
  return <div className="flex flex-col gap-4">
    <input className={campoBusca} placeholder="Buscar composição" value={busca} onChange={(e) => setBusca(e.target.value)} />
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-xs text-[#aab6bb]">{itens.length} de {composicoesSmartlab.length} composições. Clique no arquivo para copiar o caminho e em Ver prévia para abrir a tela real.</p>
      <button type="button" onClick={() => setAbertas(abertas.length ? [] : itens.filter((item) => item.preview?.path).map((item) => item.id))} className="rounded-lg bg-white/10 px-3 py-1.5 text-xs text-[#eef2f3] hover:bg-white/20">{abertas.length ? 'Fechar todas as prévias' : 'Abrir todas as prévias'}</button>
    </div>
    <div className="grid gap-3 md:grid-cols-2">
      {itens.map((item) => <div key={item.id} className={painel}>
        <div className="flex items-baseline justify-between gap-2">
          <h5 className="text-sm font-semibold !text-[#eef2f3]">{item.name}</h5>
          <code className="text-[10px] text-[#aab6bb]">{item.id}</code>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed !text-[#cfd8dc]">{item.summary}</p>
        {item.source && <button type="button" onClick={() => copiar(item.source ?? '')} className="mt-2 block max-w-full truncate text-left text-[11px] text-[#98A4FF] hover:underline" title="Copiar caminho">{item.source}</button>}
        {item.preview?.path && <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-[#aab6bb]">Aparece em <code>{item.preview.path}</code>{item.preview.profile ? ` (perfil ${item.preview.profile})` : ''}</p>
          <button type="button" onClick={() => alternar(item.id)} className="rounded-md bg-[#98A4FF]/15 px-2 py-1 text-[11px] text-[#98A4FF] hover:bg-[#98A4FF]/25">{abertas.includes(item.id) ? 'Ocultar prévia' : 'Ver prévia'}</button>
        </div>}
        {item.preview?.path && abertas.includes(item.id) && <PreviaTela preview={item.preview} />}
      </div>)}
    </div>
  </div>
}
export function VitrineSenaiFundamentos() {
  const catalogo = useCatalogoSenai()
  if (!catalogo) return <Carregando />
  const { foundations: f, meta } = catalogo
  return <div className="flex flex-col gap-6">
    <p className="text-xs text-[#aab6bb]">Pacote {meta.package.name} {meta.package.version} (publicado em {meta.package.publishedAt}). Extração de {meta.extractedAt} por <code>{meta.generator.command}</code>. Clique numa cor ou valor para copiar.</p>
    <Bloco titulo="Cores" nota={`Status da evidência: ${f.colors.scalesStatus}`}>
      <div className="space-y-3">
        {f.colors.scales.map((escala) => <div key={escala.id}>
          <p className="mb-1 text-xs font-medium !text-[#cfd8dc]">{escala.id}</p>
          <div className="flex flex-wrap gap-1.5">
            {escala.steps.map((tom) => <button key={tom.key} type="button" onClick={() => copiar(tom.value)} title={`${escala.id} ${tom.key}: ${tom.value}`} className="flex w-16 flex-col overflow-hidden rounded-lg bg-white text-[#15161F] hover:ring-2 hover:ring-[#98A4FF]">
              <span className="h-9 w-full" style={{ background: tom.value }} />
              <span className="px-1 py-0.5 text-center text-[10px]">{tom.key}</span>
            </button>)}
          </div>
        </div>)}
      </div>
    </Bloco>
    <Bloco titulo="Tipografia" nota={`Estilos de texto (${f.typography.textStylesStatus}). Famílias: ${f.typography.themeFamilies.items.map((i) => i.value).join(' · ')}`}>
      <div className={`${painel} overflow-x-auto`}>
        <table className="w-full text-left text-xs !text-[#cfd8dc]">
          <thead className="text-[#aab6bb]"><tr><th className="py-1 pr-3">Estilo</th><th className="pr-3">Peso</th><th className="pr-3">Tamanho</th><th className="pr-3">Altura de linha</th><th>Família</th></tr></thead>
          <tbody>
            {f.typography.textStyles.map((estilo, i) => <tr key={`${estilo.name}-${estilo.weightName}-${i}`} className="border-t border-white/10">
              <td className="py-1 pr-3">{estilo.name}</td><td className="pr-3">{estilo.weightName}</td><td className="pr-3">{estilo.fontSize}</td><td className="pr-3">{estilo.lineHeight}</td><td>{estilo.family}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </Bloco>
    <div className="grid gap-6 md:grid-cols-2">
      <Bloco titulo="Espaçamento" nota={`Status: ${f.spacing.scale.status}`}>
        <div className="space-y-1">
          {f.spacing.scale.items.map((item) => <button key={item.key} type="button" onClick={() => copiar(item.value)} className="flex w-full items-center gap-2 text-left text-xs !text-[#cfd8dc]">
            <span className="w-12 shrink-0 text-[#aab6bb]">{item.key}</span><span className="w-14 shrink-0">{item.value}</span>
            <span className="h-2 rounded bg-[#98A4FF]" style={{ width: item.value }} />
          </button>)}
        </div>
      </Bloco>
      <Bloco titulo="Raios" nota={`Status: ${f.radii.status}`}>
        <div className="flex flex-wrap gap-3">
          {f.radii.items.map((item) => <button key={item.key} type="button" onClick={() => copiar(item.value)} className="flex flex-col items-center gap-1 text-[10px] !text-[#cfd8dc]">
            <span className="size-12 bg-white/15 ring-1 ring-white/30" style={{ borderRadius: item.value }} />{item.key} · {item.value}
          </button>)}
        </div>
      </Bloco>
    </div>
    <div className="grid gap-6 md:grid-cols-2">
      <Bloco titulo="Bordas e pontos de quebra">
        <ul className="space-y-0.5 text-xs !text-[#cfd8dc]">
          {f.borderWidths.items.map((item) => <li key={`b-${item.key}`}>Borda {item.key}: {item.value}</li>)}
          {f.breakpoints.items.map((item) => <li key={`p-${item.key}`}>Ponto de quebra {item.key}: {item.value}</li>)}
        </ul>
      </Bloco>
      <Bloco titulo="Elevação" nota={`Status: ${f.elevation.status}`}>
        <div className="flex flex-wrap gap-4">
          {f.elevation.items.map((item, i) => <button key={`${item.name}-${i}`} type="button" onClick={() => copiar(item.css)} className="flex w-24 flex-col items-center gap-2 text-center text-[10px] !text-[#cfd8dc]">
            <span className="size-14 rounded-lg bg-white" style={{ boxShadow: item.css }} />{item.group} · {item.name}
          </button>)}
        </div>
      </Bloco>
    </div>
  </div>
}
function CartaoSenai({ componente }: { componente: SenaiComponent }) {
  const [aberto, setAberto] = useState(false)
  const props = componente.react?.exports.flatMap((exportado) => exportado.props) ?? []
  return <div className={painel}>
    <button type="button" onClick={() => setAberto((valor) => !valor)} className="flex w-full items-baseline justify-between gap-2 text-left">
      <h5 className="text-sm font-semibold !text-[#eef2f3]">{componente.name}</h5>
      <span className="text-[10px] text-[#aab6bb]">{[componente.presence.zeroheight && 'Zeroheight', componente.presence.storybook && 'Storybook', componente.presence.react && 'React'].filter(Boolean).join(' · ')}</span>
    </button>
    {componente.summary && <p className="mt-1.5 text-xs leading-relaxed !text-[#cfd8dc]">{componente.summary}</p>}
    {aberto && <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
      {componente.zeroheight && <a className="block text-[11px] text-[#98A4FF] hover:underline" href={componente.zeroheight.url} target="_blank" rel="noreferrer">Página oficial (Zeroheight)</a>}
      {props.length > 0 ? <table className="w-full text-left text-[11px] !text-[#cfd8dc]">
        <thead className="text-[#aab6bb]"><tr><th className="pr-2">Prop</th><th className="pr-2">Tipo</th><th>Padrão</th></tr></thead>
        <tbody>{props.map((prop, i) => <tr key={`${prop.name}-${i}`} className="border-t border-white/10"><td className="pr-2">{prop.name}{prop.optional ? '' : ' *'}</td><td className="pr-2">{prop.options?.join(' | ') ?? prop.type}</td><td>{prop.default ?? ''}</td></tr>)}</tbody>
      </table> : <p className="text-[11px] text-[#aab6bb]">Sem props extraídas do pacote.</p>}
    </div>}
  </div>
}
export function VitrineSenaiComponentes() {
  const catalogo = useCatalogoSenai()
  const [busca, setBusca] = useState('')
  if (!catalogo) return <Carregando />
  const itens = catalogo.components.filter((c) => normaliza(`${c.name} ${c.summary ?? ''}`).includes(normaliza(busca)))
  return <div className="flex flex-col gap-4">
    <input className={campoBusca} placeholder="Buscar componente SENAI" value={busca} onChange={(e) => setBusca(e.target.value)} />
    <p className="text-xs text-[#aab6bb]">{itens.length} de {catalogo.components.length} componentes. Clique no nome para ver as props (* = obrigatória).</p>
    <div className="grid gap-3 md:grid-cols-2">{itens.map((c) => <CartaoSenai key={c.id} componente={c} />)}</div>
  </div>
}
