// A Central de ajuda aberta pela barra do topo abre sobre a página atual. Ao ir para Atendimento e Suporte, Entrar em contato e as
// conversas (rotas próprias da gaveta), a página de origem continua ao fundo e a gaveta não reanima, em vez de voltar para a Home.
import type { ComponentType } from 'react'
let origem: string | undefined
let resolver: (caminho: string) => ComponentType | undefined = () => undefined
export const definirOrigemAjuda = (caminho?: string) => { origem = caminho }
export const origemAjuda = () => origem
/** Quem conhece as telas (telas.ts) registra como achar o componente de uma rota. */
export const registrarResolverTelas = (f: (caminho: string) => ComponentType | undefined) => { resolver = f }
export const telaDaOrigem = (caminho: string) => resolver(caminho)
