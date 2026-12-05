import { useState, type ReactNode } from 'react'
import IconAbaixo from '~icons/material-symbols/arrow-drop-down-rounded'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CaixaSelecao } from './caixa-selecao'
import { MenuSuspenso } from './menu-suspenso'
import { LoaderPinwheel } from './progresso'
// Busca de publicações da Agenda digital (Figma "Buscar publicações" 96910:71133 e Especificações de Busca 96910:71346). Campos no estilo Fill (`#F2F4F6`,
// raio 8) com o rótulo 12 dentro e o valor 16, seta à direita; cartão de filtros com contorno `#E1E7F8`, raio 16 e sombra.
//   CampoFiltro            = base: botão com rótulo, valor e seta (as datas abrem o seletor de fora).
//   CampoFiltroSelecao     = Dropdown de uma opção (Categoria, Privacidade, Publicado por, Tipo de anexo, Ocorrências).
//   CampoFiltroMultiplo    = Dropdown com "Todos" e uma caixa de seleção por item (Marcados); o valor resume a escolha ("Larissa M...").
//   CampoFiltroTexto       = "Possui o texto".
//   CartaoFiltros          = cartão com os campos, Limpar (contorno, cinza quando não há filtro) e Buscar.
//   PilulaBuscando         = estado de carregamento: pílula com "Buscando..." e o Filtrar desativado.
export function CampoFiltro({ rotulo, valor, placeholder, onClick, aberto, className, children }: { rotulo: string; valor?: string; placeholder?: string; onClick?: () => void; aberto?: boolean; className?: string; children?: ReactNode }) {
  return <div className={cn('relative min-w-0', className)}>
    <button type="button" onClick={onClick} aria-haspopup="menu" aria-expanded={aberto} className="flex h-12 w-full items-center gap-1 rounded-lg bg-[#F2F4F6] pr-2 pl-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">
      <span className="flex min-w-0 flex-1 flex-col"><span className="text-[11px] leading-4 text-[#15161F]">{rotulo}</span><span className={cn('truncate text-base leading-5', valor ? 'text-[#15161F]' : 'text-[#8B8B97]')}>{valor || placeholder}</span></span>
      <IconAbaixo className="size-6 shrink-0 text-[#444655]" aria-hidden />
    </button>
    {children}
  </div>
}
function Fundo({ onFechar }: { onFechar: () => void }) {
  return <button type="button" aria-label="Fechar menu" className="fixed inset-0 z-10 cursor-default" onClick={onFechar} />
}
export function CampoFiltroSelecao({ rotulo, valor, opcoes, onChange, className }: { rotulo: string; valor: string; opcoes: { id: string; rotulo: string }[]; onChange: (id: string) => void; className?: string }) {
  const [aberto, setAberto] = useState(false)
  return <CampoFiltro rotulo={rotulo} valor={opcoes.find((o) => o.id === valor)?.rotulo} aberto={aberto} onClick={() => setAberto((v) => !v)} className={className}>
    {aberto && <><Fundo onFechar={() => setAberto(false)} />
      <MenuSuspenso rotulo={rotulo} className="absolute top-full left-0 z-20 mt-1 max-h-[300px] w-full min-w-[205px] overflow-y-auto bg-[#EDEFF1]" opcoes={opcoes.map((o) => ({ id: o.id, rotulo: o.rotulo }))} onEscolher={(id) => { onChange(id); setAberto(false) }} /></>}
  </CampoFiltro>
}
export function CampoFiltroMultiplo({ rotulo, valor, opcoes, onChange, rotuloTodos = 'Todos', className }: { rotulo: string; valor: string[]; opcoes: { id: string; rotulo: string }[]; onChange: (ids: string[]) => void; rotuloTodos?: string; className?: string }) {
  const [aberto, setAberto] = useState(false)
  const resumo = valor.length === 0 ? rotuloTodos : valor.length === 1 ? (opcoes.find((o) => o.id === valor[0])?.rotulo.split(' ').slice(0, 2).map((p, i) => i === 0 ? p : `${p[0]}...`).join(' ') ?? '') : `${valor.length} selecionados`
  const alternar = (id: string) => onChange(valor.includes(id) ? valor.filter((v) => v !== id) : [...valor, id])
  const linha = 'flex min-h-11 w-full items-center gap-3 px-4 py-2 text-left text-sm leading-5 text-[#15161F] hover:bg-[#F2F4F6]'
  return <CampoFiltro rotulo={rotulo} valor={resumo} aberto={aberto} onClick={() => setAberto((v) => !v)} className={className}>
    {aberto && <><Fundo onFechar={() => setAberto(false)} />
      <div role="menu" aria-label={rotulo} className="absolute top-full right-0 z-20 mt-1 max-h-[300px] w-[240px] max-w-[calc(100vw-32px)] overflow-y-auto rounded-lg bg-white py-2 shadow-[0_2px_6px_2px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.3)]">
        <button type="button" role="menuitem" onClick={() => onChange([])} className={linha}><span className="flex-1">{rotuloTodos}</span></button>
        {opcoes.map((o) => <div key={o.id} role="menuitemcheckbox" aria-checked={valor.includes(o.id)} tabIndex={0} onClick={() => alternar(o.id)} onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); alternar(o.id) } }} className={cn(linha, 'cursor-pointer')}>
          <span className="min-w-0 flex-1">{o.rotulo}</span><span onClick={(e) => e.stopPropagation()}><CaixaSelecao marcado={valor.includes(o.id)} onChange={() => alternar(o.id)} rotulo={o.rotulo} /></span></div>)}
      </div></>}
  </CampoFiltro>
}
export function CampoFiltroTexto({ valor, onChange, rotulo = 'Possui o texto' }: { valor: string; onChange: (v: string) => void; rotulo?: string }) {
  return <input value={valor} onChange={(e) => onChange(e.target.value)} placeholder={rotulo} aria-label={rotulo} className="h-12 w-full rounded-lg bg-[#F2F4F6] px-3 text-base leading-5 text-[#15161F] outline-none placeholder:text-[#15161F] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]" />
}
export function CartaoFiltros({ children, onLimpar, onBuscar, limparDesativado, className }: { children: ReactNode; onLimpar?: () => void; onBuscar?: () => void; limparDesativado?: boolean; className?: string }) {
  return <form onSubmit={(e) => { e.preventDefault(); onBuscar?.() }} className={cn('flex flex-col gap-2 rounded-2xl border border-[#E1E7F8] bg-white p-3 shadow-[0_2px_6px_rgba(21,22,31,0.15)]', className)}>
    {children}
    <div className="mt-2 grid grid-cols-2 gap-2">
      <Button type="button" variant="outline" size="lg" disabled={limparDesativado} onClick={onLimpar} className="w-full">Limpar</Button>
      <Button type="submit" size="lg" className="w-full">Buscar</Button>
    </div>
  </form>
}
export function PilulaBuscando({ texto = 'Buscando...', className }: { texto?: string; className?: string }) {
  return <div className={cn('flex h-12 w-full items-center gap-2 rounded-full border border-[#E1E7F8] bg-white py-1 pr-1 pl-4 shadow-[0_2px_6px_rgba(21,22,31,0.15)]', className)}>
    <span className="min-w-0 flex-1 truncate text-sm leading-5 text-[#15161F]">{texto}</span>
    <Button size="sm" disabled>Filtrar</Button>
  </div>
}
export function CarregandoBusca() {
  return <div className="grid min-h-[420px] place-items-center"><LoaderPinwheel tamanho={86} rotulo="Buscando" /></div>
}
