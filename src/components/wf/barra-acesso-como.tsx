import { useNavigate } from 'react-router-dom'
import IconMascara from '~icons/material-symbols/masks-rounded'
import { endAccessAsUser, useImpersonatedUser } from '@/journey/profile'
import { cn } from '@/lib/utils'
// Faixa "Login disfarce: {login}" com "Sair" (EducaUI Login_Disfarce_TopBar, fundo #000533). Aparece no topo das telas enquanto um acesso
// disfarçado (accessAsUser com `login`, em src/journey/profile.ts) está ativo; "Sair" encerra o disfarce e vai para a rota `saida` do acesso.
// Montada por TelaMobile e pelas telas de desktop do projeto; sem acesso disfarçado não renderiza nada.
export function BarraAcessoComo({ className }: { className?: string }) {
  const acesso = useImpersonatedUser()
  const navigate = useNavigate()
  if (!acesso?.login) return null
  const sair = () => { const saida = acesso.saida; endAccessAsUser(); if (saida) navigate(saida) }
  return <div data-barra-topo role="status" className={cn('flex shrink-0 items-center justify-between bg-[#000533] px-4 py-2 text-white', className)}>
    <span className="flex min-w-0 items-center gap-2 text-xs leading-4"><span className="grid size-8 shrink-0 place-items-center rounded bg-white text-[var(--edu-p-600)]"><IconMascara className="size-5" aria-hidden /></span><span className="truncate">Login disfarce: {acesso.login}</span></span>
    <button type="button" onClick={sair} className="shrink-0 rounded px-1 text-base leading-6 outline-none focus-visible:ring-2 focus-visible:ring-white">Sair</button>
  </div>
}
