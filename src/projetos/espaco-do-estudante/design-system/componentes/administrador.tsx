import { useEffect, useState, type ReactNode } from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconMascara from '~icons/material-symbols/masks-rounded'
import IconSair from '~icons/material-symbols/logout-rounded'
import IconBuscar from '~icons/material-symbols/search-rounded'
// Peças do perfil Administrador (Figma ↳ Administrador, seção Home, mobile e desktop):
//   SeletorTipoPerfil   = "Perfil: Administrador ▾" / "Perfil: Estudante ▾": menu com Administrador e Estudante (cartão #EDEFF1, raio 12, 139px, sombra M3 nível 2).
//                         Com `dica` mostra o balão branco "Altere seu tipo de perfil aqui" embaixo, uma vez por sessão; qualquer toque na tela o fecha.
//   CartaoIdentidadeAdm = bloco azul com avatar de 74px, nome 16 Bold, e-mail e a etiqueta "Administrador".
//   CartaoLoginDisfarce = cartão branco "Login disfarce" (ícone de máscara, texto de apoio) com o campo "Buscar": a lista mostra os logins que combinam.
//   AcaoSairAdm         = cartão branco com o ícone de sair e "Sair".
const chaveDica = 'ee-dica-tipo-perfil'
const dicaJaVista = () => { try { return sessionStorage.getItem(chaveDica) === '1' } catch { return true } }
export type TipoPerfil = 'Administrador' | 'Estudante'
export function SeletorTipoPerfil({ atual, onEscolher, dica, className }: { atual: TipoPerfil; onEscolher: (tipo: TipoPerfil) => void; dica?: boolean; className?: string }) {
  const [mostrarDica, setMostrarDica] = useState(() => !!dica && !dicaJaVista())
  useEffect(() => {
    if (!mostrarDica) return
    const fechar = () => { setMostrarDica(false); try { sessionStorage.setItem(chaveDica, '1') } catch { /* sem armazenamento */ } }
    document.addEventListener('pointerdown', fechar, { once: true })
    return () => document.removeEventListener('pointerdown', fechar)
  }, [mostrarDica])
  return <div className={cn('relative inline-flex', className)}>
    <DropdownMenu>
      <DropdownMenuTrigger render={<button type="button" aria-label={`Tipo de perfil: ${atual}`} className="inline-flex items-center text-xs leading-4 text-white/90 outline-none focus-visible:ring-2 focus-visible:ring-white" />}>
        Perfil: {atual}<IconSeta className="size-4" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[139px] rounded-xl bg-[#EDEFF1] p-0 py-2 shadow-(--edu-elevacao-2) ring-0">
        {(['Administrador', 'Estudante'] as const).map((t) => <DropdownMenuItem key={t} onClick={() => onEscolher(t)} className="rounded-none px-3 py-2 text-xs leading-4 text-[#15161F]">{t}</DropdownMenuItem>)}
      </DropdownMenuContent>
    </DropdownMenu>
    {mostrarDica && <p role="tooltip" className="pointer-events-none absolute top-full right-0 z-10 mt-1 rounded-lg bg-white px-2 py-1.5 text-[11px] leading-4 whitespace-nowrap text-[#15161F] shadow-(--edu-elevacao-2)">Altere seu tipo de perfil aqui</p>}
  </div>
}
export function CartaoIdentidadeAdm({ nome, email, foto, className }: { nome: string; email: string; foto: string; className?: string }) {
  return <section aria-label="Administrador" className={cn('flex flex-col items-center gap-1 rounded-2xl bg-[var(--edu-p-600)] px-4 py-6 text-center text-white', className)}>
    <img src={foto} alt="" className="size-[74px] rounded-full border-2 border-[#E1E7F8] object-cover" />
    <p className="mt-2 text-base leading-6 font-bold">{nome}</p>
    <p className="text-xs leading-4">{email}</p>
    <span className="mt-1 rounded-full bg-[#E1E7F8] px-3 py-0.5 text-[10px] leading-4 font-medium text-[var(--edu-p-600)]">Administrador</span>
  </section>
}
export function CartaoLoginDisfarce({ logins, onSelecionar, className }: { logins: string[]; onSelecionar: (login: string) => void; className?: string }) {
  const [busca, setBusca] = useState('')
  const [aberta, setAberta] = useState(false)
  const lista = logins.filter((l) => l.includes(busca.trim().toLowerCase()))
  return <section aria-label="Login disfarce" className={cn('flex flex-col gap-3 rounded-xl bg-white p-4 text-[#15161F]', className)}>
    <div className="flex items-start gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded bg-[#E1E7F8] text-[var(--edu-p-600)] [&_svg]:size-5"><IconMascara aria-hidden /></span>
      <div className="flex flex-col gap-0.5"><h2 className="text-sm leading-5 !font-bold !text-[#15161F]">Login disfarce</h2><p className="text-xs leading-4 text-[#444655]">Acesse e visualize o app como o usuário selecionado para suporte e acompanhamento.</p></div>
    </div>
    <div className="relative">
      <label className="flex h-10 items-center gap-2 rounded-lg bg-[#F2F4F6] px-3 text-sm leading-5 focus-within:ring-2 focus-within:ring-[var(--edu-p-600)]">
        <IconBuscar className="size-5 shrink-0 text-[#444655]" aria-hidden />
        <input value={busca} onChange={(e) => { setBusca(e.target.value); setAberta(true) }} onFocus={() => setAberta(true)} onBlur={() => window.setTimeout(() => setAberta(false), 150)} placeholder="Buscar" aria-label="Buscar usuário" autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-[#15161F] outline-none placeholder:text-[#444655]" />
      </label>
      {aberta && <ul role="listbox" aria-label="Usuários" className="absolute inset-x-0 top-full z-10 mt-1 overflow-hidden rounded-lg bg-[#EDEFF1] py-2 shadow-(--edu-elevacao-2)">
        {lista.length === 0 && <li className="px-4 py-2 text-xs leading-4 text-[#444655]">Nenhum usuário encontrado</li>}
        {lista.map((l) => <li key={l} role="option" aria-selected={false}><button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setAberta(false); onSelecionar(l) }} className="w-full px-4 py-2 text-left text-xs leading-4 text-[#15161F] hover:bg-black/5">{l}</button></li>)}
      </ul>}
    </div>
  </section>
}
export function AcaoSairAdm({ onClick }: { onClick: () => void }): ReactNode {
  return <button type="button" onClick={onClick} className="flex h-12 w-full items-center gap-3 rounded-xl bg-white px-4 text-left text-xs leading-4 text-[#15161F] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><IconSair className="size-5 text-[#444655]" aria-hidden />Sair</button>
}
