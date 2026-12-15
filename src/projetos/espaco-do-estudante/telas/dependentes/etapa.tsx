import type { ReactNode } from 'react'
import { EtapaGaveta } from '../etapa-gaveta'
import { rotasEstudante } from '../rotas-estudante'
import { PerfilDependente } from './dependentes'
// Subtelas do perfil do dependente (Responsáveis, Medicamentos, Alergias, Restrições alimentares, Saída antecipada e os dados):
// TelaMobile no mobile; no Desktop, gaveta de 500 sobre o perfil do dependente que fecha clicando fora, com a navegação interna
// (lista → detalhe → adicionar) dentro dela, como o app na web (dependent_personal_data_screen `openScreen` →
// TabNavigation.openEndDrawer). Sem o X do canto: as telas já têm Voltar. Ver ../etapa-gaveta.tsx.
export function EtapaDependente(props: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  return <EtapaGaveta fundo={<PerfilDependente />} voltarPara={rotasEstudante.dependentesPerfil} titulo="Perfil do dependente" largura={500} fecharFora semFechar {...props} />
}