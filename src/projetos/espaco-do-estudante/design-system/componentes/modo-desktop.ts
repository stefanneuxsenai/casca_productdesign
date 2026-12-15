import { createContext, useContext } from 'react'
// Indica que o componente está numa página Desktop que segue o comportamento do app real na web (PaginaDesktop).
// Os componentes que mudam no Desktop leem este contexto, como o app faz com VerifyPlatform.isLg:
//   FolhaModal vira diálogo centralizado de 500px (showSenaiModal do app no Desktop);
//   abas do Desempenho trocam folhas por expansão na lista, páginas ou filtros no topo.
export const ModoDesktop = createContext(false)
export const useModoDesktop = () => useContext(ModoDesktop)
