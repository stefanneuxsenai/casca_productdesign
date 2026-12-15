import type { ReactNode } from 'react'
import { EtapaGaveta } from '../etapa-gaveta'
import { rotasEstudante } from '../rotas-estudante'
import EditaisRematricula from './editais'
// Etapa do passo a passo da Rematrícula (UCs, lista de UCs, regime, responsável, contrato, método, parcelas, assinatura e
// concluída): TelaMobile no mobile; no Desktop, gaveta de 500 sobre os editais, como o app na web
// (list_rematricula_screen com isXl → RematriculaScreen.asDrawer). Ver ../etapa-gaveta.tsx.
export function EtapaRematricula(props: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  return <EtapaGaveta fundo={<EditaisRematricula />} voltarPara={rotasEstudante.rematricula} titulo="Rematrícula" {...props} />
}
