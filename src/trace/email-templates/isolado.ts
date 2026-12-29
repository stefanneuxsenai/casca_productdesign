// Visualização isolada do e-mail (sem a casca): abre em `?email=<id>`, para compartilhar o link com quem não usa a casca.
import { buildCentralV4Html } from './central-relacionamento-v4'
import { buildOperadoresGestoresHtml } from './operadores-gestores'
import { buildCompraEstudanteConfirmadaHtml, buildCompraEstudanteDisponivelHtml, buildCompraResponsavelConfirmadaHtml, buildCompraResponsavelDisponivelHtml } from './compra-material'

const emails: Record<string, (assetsBase: string) => string> = {
  'central-relacionamento-v4': buildCentralV4Html,
  'central-relacionamento-operadores-gestores': buildOperadoresGestoresHtml,
  'compra-material-estudante-disponivel': buildCompraEstudanteDisponivelHtml,
  'compra-material-estudante-confirmada': buildCompraEstudanteConfirmadaHtml,
  'compra-material-responsavel-disponivel': buildCompraResponsavelDisponivelHtml,
  'compra-material-responsavel-confirmada': buildCompraResponsavelConfirmadaHtml,
}

// A casca usa base './' (hospedagem em subpasta): resolve a pasta de imagens a partir da URL real da página.
const assetsUrl = () => new URL(`${import.meta.env.BASE_URL}images/email`, window.location.href).href

export const emailIsoladoExiste = (id: string) => id in emails

export function linkEmailIsolado(id: string) {
  const url = new URL(window.location.href)
  url.hash = ''
  url.search = `?email=${encodeURIComponent(id)}`
  return url.href
}

export function mostrarEmailIsolado(id: string) {
  const html = emails[id]?.(assetsUrl())
  if (!html) { document.body.textContent = 'E-mail não encontrado.'; return }
  document.open()
  document.write(html)
  document.close()
}