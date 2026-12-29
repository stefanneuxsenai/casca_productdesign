import { useEffect, useRef } from 'react'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { compraKitVazia } from './compra-estado'
// Variações de tela do fluxo Comprar Material no seletor de estado da casca (?status=<valor>, ver `estados` em ../../dados.ts).
// `aplicar` monta o andamento da compra (e os estados locais da tela) para a variação escolhida. Roda ao trocar a variação e na
// primeira abertura quando a tela é aberta direto, sem o passo a passo (andamento vazio ou ?status= no endereço). Dentro do
// fluxo normal, com a compra em andamento e sem ?status=, não mexe em nada.
export function useEstadoPreviewKit(aplicar: (status: string) => void) {
  const status = useScreenStatus()
  const anterior = useRef<string | undefined>(undefined)
  useEffect(() => {
    const primeira = anterior.current === undefined
    if (primeira ? status !== '' || compraKitVazia() : anterior.current !== status) aplicar(status)
    anterior.current = status
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])
  return status
}