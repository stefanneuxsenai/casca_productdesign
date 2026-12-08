// Projetos que a casca pode carregar e qual está ativo. Só dados leves (sem páginas), para poder ser importado
// por qualquer módulo, inclusive pelo armazenamento (src/lib/storage-key.ts).
// Novo projeto: crie src/projetos/<id>/ (copie espaco-do-estudante), acrescente-o em `projetos` abaixo e as
// telas em src/projetos/telas.ts. Ver src/projetos/README.md.
import type { DadosProjeto } from './tipos'
import { espacoDoEstudante } from './espaco-do-estudante/dados'
import { smartlab } from './smartlab/dados'

export const projetos: DadosProjeto[] = [espacoDoEstudante, smartlab]

// Só a casca, com as telas de exemplo (modelo para começar um projeto novo).
export const somenteCasca: DadosProjeto = {
  id: 'casca',
  nome: 'Somente a casca',
  descricao: 'Telas de exemplo do ProtoShell',
  identidade: {
    appProduct: 'ProtoShell',
    appHost: 'protoshell.app',
    storageNamespace: 'protoshell',
    rotaInicialCelular: '/',
    apresentacao: { versao: '0.1', situacao: 'Em validação' },
  },
}

export const opcoesProjeto: DadosProjeto[] = [...projetos, somenteCasca]

// Escolha do projeto: ?projeto=<id> no endereço (links de apresentação e de "Abrir protótipo") ou a última escolha
// salva neste navegador; sem nenhuma, o primeiro projeto da lista. A chave fica fora do namespace dos projetos.
const CHAVE = 'protoshell:projeto-ativo'
function escolher(): DadosProjeto {
  const porId = (id: string | null) => (id ? opcoesProjeto.find((projeto) => projeto.id === id) : undefined)
  if (typeof location === 'undefined') return opcoesProjeto[0]
  const daUrl = porId(new URLSearchParams(location.search).get('projeto'))
  if (daUrl) {
    try { localStorage.setItem(CHAVE, daUrl.id) } catch { /* sem armazenamento */ }
    return daUrl
  }
  let salvo: string | null = null
  try { salvo = localStorage.getItem(CHAVE) } catch { /* sem armazenamento */ }
  return porId(salvo) ?? opcoesProjeto[0]
}
export const projetoAtivo = escolher()

/** Troca o projeto e recarrega a casca do início (o estado de jornada/etapa no endereço é do projeto anterior). */
export function trocarProjeto(id: string) {
  if (id === projetoAtivo.id) return
  try { localStorage.setItem(CHAVE, id) } catch { /* sem armazenamento */ }
  const url = new URL(location.href)
  url.searchParams.delete('projeto')
  url.hash = ''
  location.href = url.toString()
}
