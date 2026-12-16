import type { ReactNode } from 'react'
import { EtapaGaveta } from '../etapa-gaveta'
import { rotasEstudante } from '../rotas-estudante'
import ListaRequerimentos from './lista'
// Etapa do assistente "Novo requerimento" (informações gerais, informações do serviço, UCs, dados cadastrais, extras, termos e
// concluído): TelaMobile no mobile; no Desktop, gaveta de 500 sobre a lista, como o app na web (requests_screen
// `_onNovoRequerimento`). Ver ../etapa-gaveta.tsx.
export function EtapaRequerimento(props: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  return <EtapaGaveta fundo={<ListaRequerimentos />} voltarPara={rotasEstudante.requerimentos} titulo="Novo requerimento" abaixoDaBarra {...props} />
}
