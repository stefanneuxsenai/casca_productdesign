import type { ReactNode } from 'react'
import { EtapaGaveta } from '../etapa-gaveta'
import { rotasEstudante } from '../rotas-estudante'
import ListaRequerimentos from './lista'
import { reiniciarRascunho } from './novo'
// Etapa do assistente "Novo requerimento" (informações gerais, informações do serviço, UCs, dados cadastrais, extras, termos e
// concluído): TelaMobile no mobile; no Desktop, gaveta de 500 sobre a lista, como o app na web (requests_screen
// `_onNovoRequerimento`). Ver ../etapa-gaveta.tsx.
export function EtapaRequerimento(props: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  return <EtapaGaveta fundo={<ListaRequerimentos />} voltarPara={rotasEstudante.requerimentos} titulo="Novo requerimento" abaixoDaBarra aoFechar={reiniciarRascunho} {...props} />
}

/** Cabeçalho do desktop (homolog): título à esquerda com divisória; o X é o da gaveta e descarta o rascunho. */
export function TopoNovoRequerimento() {
  return <div data-barra-topo className="sticky top-0 z-20 flex h-[55px] items-center border-b border-[#E1E7F8] bg-white px-4"><h1 className="text-base leading-6 !font-bold !text-[#15161F]">Novo requerimento</h1></div>
}
