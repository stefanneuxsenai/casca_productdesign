import { storageKey } from '@/lib/storage-key'
import { projetoAtivo } from '@/projetos/registro'

// Modo de apresentação (link para o cliente), trazido da Casca do Optimiz.ai: ?modo=apresentacao abre uma interface
// própria, montada pelo mesmo JourneyShell (mesmo estado no endereço, mesma moldura e mesmo tour), com o protótipo,
// as Jornadas e a barra de etapas, sem nenhuma ferramenta interna da casca (anotações, inspeção, análise, Design System).
const query = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams()
export const modoApresentacao = query.get('modo') === 'apresentacao'

// Dispositivo escolhido no link (?dispositivo=desktop|tablet|mobile); o cliente ainda pode trocar no topo da apresentação.
export const dispositivoDoLink = ((v) => (v === 'tablet' || v === 'mobile' || v === 'desktop' ? v : null))(query.get('dispositivo'))

// Link de apresentação para o estado atual da casca (perfil, jornada e etapa ficam no hash) e o dispositivo em que o cliente abre.
export function linkApresentacao(hash: string, dispositivo: 'desktop' | 'tablet' | 'mobile' = 'desktop') {
  return `${location.pathname}?modo=apresentacao&projeto=${encodeURIComponent(projetoAtivo.id)}&dispositivo=${dispositivo}${hash.startsWith('#') ? hash : `#${hash}`}`
}

// ---- Barreira de acesso de demonstração ----
// Compara o SHA-256 do que foi digitado com `apresentacao.senhaHash` (src/projeto.ts) e lembra a autorização neste
// navegador. NÃO é segurança: roda no navegador, quem conhece o código consegue contorná-la e o protótipo (?frame=1)
// continua acessível. Para proteção de verdade, publique atrás de um acesso de servidor.
const CHAVE_ACESSO = storageKey('apresentacao-acesso')
export async function sha256Hex(texto: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto))
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}
export async function conferirSenha(senha: string, senhaHash: string) {
  return (await sha256Hex(senha.trim())) === senhaHash.toLowerCase()
}
export function acessoLiberado(senhaHash: string) {
  try { return localStorage.getItem(CHAVE_ACESSO) === senhaHash.toLowerCase() } catch { return false }
}
export function liberarAcesso(senhaHash: string) {
  try { localStorage.setItem(CHAVE_ACESSO, senhaHash.toLowerCase()) } catch { /* sem armazenamento */ }
}
export function encerrarAcesso() {
  try { localStorage.removeItem(CHAVE_ACESSO) } catch { /* sem armazenamento */ }
}
