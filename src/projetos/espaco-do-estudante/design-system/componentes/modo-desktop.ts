import { createContext, useContext } from 'react'
// Indica que o componente está numa página Desktop que segue o comportamento do app real na web (PaginaDesktop).
// Os componentes que mudam no Desktop leem este contexto, como o app faz com VerifyPlatform.isLg:
//   FolhaModal vira diálogo centralizado de 500px (showSenaiModal do app no Desktop);
//   abas do Desempenho trocam folhas por expansão na lista, páginas ou filtros no topo.
export const ModoDesktop = createContext(false)
export const useModoDesktop = () => useContext(ModoDesktop)
// Gaveta com navegação própria (o Navigator aninhado do app dentro do endDrawer, ex.: Novo requerimento): quando há uma,
// a FolhaModal abre empilhada dentro dela (painel com Voltar que cobre a gaveta), em vez do diálogo no meio da tela.
export const GavetaFolhas = createContext<HTMLElement | null>(null)
export const useGavetaFolhas = () => useContext(GavetaFolhas)
