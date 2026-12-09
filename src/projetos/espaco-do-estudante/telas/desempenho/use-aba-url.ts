import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
// Aba guardada no endereço (ex.: ?aba=frequencia): trocar de aba substitui a entrada do histórico (replace), então o
// Voltar de uma tela aberta a partir da aba (detalhe, UC, instrumento) retorna para a mesma aba, e não para a inicial.
// Se o endereço mudar por fora (link, etapa da jornada), a aba acompanha.
export function useAbaNaUrl(chave: string, inicial: string, validas: string[]) {
  const [params, setParams] = useSearchParams()
  const [aba, setAbaEstado] = useState(inicial)
  const naUrl = params.get(chave)
  useEffect(() => {
    if (naUrl && naUrl !== aba && validas.includes(naUrl)) setAbaEstado(naUrl)
    // só reage à mudança do endereço
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [naUrl])
  const setAba = (nova: string) => {
    setAbaEstado(nova)
    setParams((atual) => { const p = new URLSearchParams(atual); p.set(chave, nova); return p }, { replace: true })
  }
  return [aba, setAba] as const
}
