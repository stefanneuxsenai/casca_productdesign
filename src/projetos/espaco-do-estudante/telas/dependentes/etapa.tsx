import type { ReactNode } from 'react'
import IconFechar from '~icons/material-symbols/close-rounded'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { EtapaGaveta } from '../etapa-gaveta'
import { rotasEstudante } from '../rotas-estudante'
import { PerfilDependente } from './dependentes'
// Subtelas do perfil do dependente (Responsáveis, Medicamentos, Alergias, Restrições alimentares, Saída antecipada e os dados):
// TelaMobile no mobile; no Desktop, gaveta de 570 (Figma Meus dependentes) sobre o perfil do dependente que fecha clicando fora, com a
// navegação interna (lista → detalhe → adicionar) dentro dela, como o app na web (dependent_personal_data_screen `openScreen` →
// TabNavigation.openEndDrawer). Ver ../etapa-gaveta.tsx.
export function EtapaDependente({ conteudoClassName, ...props }: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  // Desktop (Figma): fundo branco em todas as telas da gaveta
  return <EtapaGaveta fundo={<PerfilDependente />} voltarPara={rotasEstudante.dependentesPerfil} titulo="Perfil do dependente" largura={570} fecharFora semFechar conteudoClassName={modoMobile ? conteudoClassName : 'bg-white'} {...props} />
}
/** Topo das telas da gaveta de dependentes: mobile = BarraTopoApp (Voltar + título); desktop (Figma) = título à esquerda, X redondo à direita
 *  (volta um passo dentro da gaveta ou fecha a gaveta) e a linha divisória. */
export function TopoDependente({ titulo, cor, onVoltar }: { titulo: string; cor: 'clara' | 'branca'; onVoltar: () => void }) {
  if (modoMobile) return <BarraTopoApp titulo={titulo} cor={cor} onVoltar={onVoltar} />
  return <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[#E1E7F8] bg-white pr-4 pl-6">
    <h1 className="min-w-0 truncate text-base leading-6 !font-medium !text-[#15161F]">{titulo}</h1>
    <button type="button" aria-label="Fechar" onClick={onVoltar} className="grid size-[30px] shrink-0 place-items-center rounded-full bg-[#F2F4F6] text-[#444655] hover:bg-[#E1E3E5]"><IconFechar className="size-[18px]" aria-hidden /></button>
  </header>
}