import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconSubmenu from '~icons/material-symbols/arrow-right-rounded'
import IconAbaixo from '~icons/material-symbols/arrow-drop-down-rounded'
// Menu do EducaUI (Figma Nav/Menu).
//   MenuSuspenso     = Menu: superfície #EDEFF1, raio 4, elevação 2, largura 200 e padding vertical 8; `densidade` 0, -2 e -4 (itens de 56, 48 e 40px).
//   ItemMenu         = Building blocks / Menu item: ícone 24, rótulo 16, seta de submenu e atalho; hover #E1E3E5, selecionado #1932D4 com texto branco,
//                      desativado a 38%, divisória #E1E7F8 opcional.
//   ListagemDropdown = Listagem dropdown: item de 4/12 de padding com ícone, texto, elemento final e divisória.
//   CampoComMenu     = Menu with Text field (Example 1 e 2): campo de contorno azul de 3px com rótulo e o menu embaixo; com ícone inicial no Example 2.
//   BotaoIconeComMenu = Menu - Icon button Example: botão redondo azul de 40px com o menu embaixo.
export type OpcaoMenu = { id: string; rotulo: string; icone?: ReactNode; atalho?: string; submenu?: boolean; selecionado?: boolean; desativado?: boolean; divisoria?: boolean; fim?: ReactNode }
const alturas = { 0: 56, '-2': 48, '-4': 40 } as const
export function ItemMenu({ opcao, densidade = 0, onEscolher }: { opcao: OpcaoMenu; densidade?: 0 | -2 | -4; onEscolher?: (id: string) => void }) {
  return <button type="button" role="menuitem" disabled={opcao.desativado} aria-current={opcao.selecionado ? 'true' : undefined} onClick={() => onEscolher?.(opcao.id)}
    style={{ minHeight: alturas[String(densidade) as keyof typeof alturas] }}
    className={cn('flex w-full items-center gap-3 px-3 py-1 text-left text-base leading-6 outline-none transition-colors', opcao.divisoria && 'border-b border-[#E1E7F8]',
      opcao.selecionado ? 'bg-[var(--edu-p-600)] text-white' : 'text-[#15161F] hover:bg-[#E1E3E5] focus-visible:bg-[#E1E3E5]', opcao.desativado && 'cursor-not-allowed opacity-[0.38]')}>
    {opcao.icone && <span className="grid shrink-0 place-items-center [&_svg]:size-6">{opcao.icone}</span>}
    <span className="min-w-0 flex-1 truncate">{opcao.rotulo}</span>
    {opcao.atalho && <span className="text-sm leading-5 opacity-70">{opcao.atalho}</span>}
    {opcao.fim}
    {opcao.submenu && <IconSubmenu className="size-6 shrink-0" aria-hidden />}
  </button>
}
export function ListagemDropdown({ texto, icone, fim, divisoria, onClick }: { texto: string; icone?: ReactNode; fim?: ReactNode; divisoria?: boolean; onClick?: () => void }) {
  return <button type="button" role="menuitem" onClick={onClick} className={cn('flex w-full items-center gap-3 px-3 py-1 text-left text-base leading-6 text-[#15161F] hover:bg-[#E1E3E5]', divisoria && 'border-b border-[#E1E7F8]')}>
    {icone && <span className="grid shrink-0 place-items-center [&_svg]:size-6">{icone}</span>}<span className="min-w-0 flex-1 truncate py-3">{texto}</span>{fim}
  </button>
}
export function MenuSuspenso({ opcoes, densidade = 0, onEscolher, rotulo = 'Menu', className }: { opcoes: OpcaoMenu[]; densidade?: 0 | -2 | -4; onEscolher?: (id: string) => void; rotulo?: string; className?: string }) {
  return <div role="menu" aria-label={rotulo} className={cn('flex w-[200px] max-w-full flex-col rounded bg-[#EDEFF1] py-2 shadow-[0_2px_6px_2px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.3)]', className)}>
    {opcoes.map((o) => <ItemMenu key={o.id} opcao={o} densidade={densidade} onEscolher={onEscolher} />)}
  </div>
}
function useFora(aberto: boolean, fechar: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) fechar() }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') fechar() }
    document.addEventListener('mousedown', fora); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', fora); document.removeEventListener('keydown', esc) }
  }, [aberto, fechar])
  return ref
}
export function CampoComMenu({ rotulo, valor, onChange, opcoes, iconeInicio, className }: { rotulo: string; valor: string; onChange: (v: string) => void; opcoes: OpcaoMenu[]; iconeInicio?: ReactNode; className?: string }) {
  const [aberto, setAberto] = useState(false)
  const ref = useFora(aberto, () => setAberto(false))
  return <div ref={ref} className={cn('relative w-[200px]', className)}>
    <label className={cn('relative flex h-14 items-center gap-3 rounded bg-white px-3', aberto ? 'border-[3px] border-[var(--edu-p-600)]' : 'border border-[#757687]')}>
      <span className="absolute -top-2 left-3 bg-white px-1 text-xs leading-4 text-[var(--edu-p-600)]">{rotulo}</span>
      {iconeInicio && <span className="text-[var(--edu-p-600)] [&_svg]:size-6">{iconeInicio}</span>}
      <input value={valor} onChange={(e) => onChange(e.target.value)} onFocus={() => setAberto(true)} role="combobox" aria-expanded={aberto} aria-label={rotulo} className="min-w-0 flex-1 bg-transparent text-base leading-6 text-[#15161F] outline-none" />
      <IconAbaixo className="size-6 text-[var(--edu-p-600)]" aria-hidden />
    </label>
    {aberto && <MenuSuspenso className="absolute top-full left-0 z-20 mt-0.5 w-full" opcoes={opcoes} onEscolher={(id) => { onChange(opcoes.find((o) => o.id === id)?.rotulo ?? valor); setAberto(false) }} />}
  </div>
}
export function BotaoIconeComMenu({ icone, rotulo, opcoes, onEscolher }: { icone: ReactNode; rotulo: string; opcoes: OpcaoMenu[]; onEscolher?: (id: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const ref = useFora(aberto, () => setAberto(false))
  return <div ref={ref} className="relative w-fit">
    <button type="button" aria-label={rotulo} aria-haspopup="menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)} className="grid size-10 place-items-center rounded-full bg-[var(--edu-p-600)] text-white [&_svg]:size-6">{icone}</button>
    {aberto && <MenuSuspenso className="absolute top-full left-0 z-20 mt-1" opcoes={opcoes} onEscolher={(id) => { onEscolher?.(id); setAberto(false) }} />}
  </div>
}
