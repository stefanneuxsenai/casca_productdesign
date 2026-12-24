import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils'
import { BarraAcessoComo } from '@/components/wf'
// Tela inteira das versões desktop do Espaço do Estudante: cobre o menu lateral e o topo do sistema (AppShell).
// Vai num portal para o <body> porque o AppShell esconde o conteúdo da rota (`hidden`) durante o esqueleto de carregamento
// (~450 ms, components/wf/carregando.tsx): dentro dele, a casca aparecia por alguns instantes antes da tela.
// As rotas são compartilhadas com outros perfis e com o mobile, por isso não dá para marcar a rota inteira como telaCheia.
export function TelaCheiaDesktop({ children, className }: { children: ReactNode; className?: string }) {
  // Com acesso disfarçado ativo, a faixa "Login disfarce" abre a tela (acima do menu do topo)
  return createPortal(<div className={cn('fixed inset-0 z-40 overflow-y-auto bg-[#F2F4F6]', className)}><BarraAcessoComo className="px-8" />{children}</div>, document.body)
}
