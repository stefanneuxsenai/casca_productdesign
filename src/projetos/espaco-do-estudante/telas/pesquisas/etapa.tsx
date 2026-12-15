import type { ReactNode } from 'react'
import { EtapaGaveta } from '../etapa-gaveta'
import { rotasEstudante } from '../rotas-estudante'
import PesquisasFeedback from './pesquisas'
// Etapa de responder uma pesquisa (perguntas, envio e conclusão): TelaMobile no mobile; no Desktop, gaveta de 570 sobre a lista,
// que fecha clicando fora, como o app na web (survey_screen `_endDrawer`). As respostas dadas ficam guardadas. Sem o X do canto: o topo das telas já tem Voltar e um item à direita. Ver ../etapa-gaveta.tsx.
export function EtapaPesquisa(props: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  return <EtapaGaveta fundo={<PesquisasFeedback />} voltarPara={rotasEstudante.pesquisas} titulo="Pesquisa" largura={570} fecharFora semFechar {...props} />
}