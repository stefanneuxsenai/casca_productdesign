import { useSyncExternalStore } from 'react'
import { profileOf } from './profiles'

// Perfil ativo dentro do protótipo, enviado pela casca. Use nas telas:
//   const perfil = useProfile(); if (perfil === 'Perfil Exemplo A') …
// Fora da casca (aba aberta por "Abrir protótipo"), o perfil vem da URL (?perfil=).
let current = new URLSearchParams(location.search).get('perfil') ?? ''
let inShell = false
const subs = new Set<() => void>()
// `login` + `saida` (opcionais): com `login` as telas mostram a faixa "Login disfarce: {login}" com "Sair"; ao sair volta ao perfil de origem
// e navega para a rota `saida`. Sem `login` o acesso é só uma troca de visão (sem faixa).
export type ImpersonatedUser = { nome: string; email: string; perfil: string; returnProfile: string; ocultarAcoesAdmin: boolean; login?: string; saida?: string }
let impersonated: ImpersonatedUser | null = null
// Tema do Design System conforme o perfil/curso (ProfileDef.tema): data-tema no <html> do protótipo.
const aplicarTema = () => {
  const tema = current ? profileOf(current).tema : undefined
  if (tema) document.documentElement.dataset.tema = tema
  else delete document.documentElement.dataset.tema
}
aplicarTema()
const notify = () => { aplicarTema(); subs.forEach((f) => f()) }

addEventListener('message', (e: MessageEvent) => {
  if (e.origin === location.origin && e.data?.src === 'protoshell-shell' && e.data.profile) {
    const firstMessage = !inShell
    inShell = true
    // Trocar o perfil na casca durante um acesso disfarçado encerra o disfarce (o perfil de origem continua igual a cada mensagem da casca)
    if (impersonated && e.data.profile !== impersonated.returnProfile) impersonated = null
    const changed = e.data.profile !== current && !impersonated
    if (changed) current = e.data.profile
    if (firstMessage || changed) notify()
  }
})

export function useInShell() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => inShell,
  )
}

export function useProfile() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => current,
  )
}

export function useImpersonatedUser() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => impersonated,
  )
}

export function accessAsUser(user: { nome: string; email: string; perfil: string; login?: string; saida?: string }, ocultarAcoesAdmin: boolean) {
  impersonated = { ...user, returnProfile: impersonated?.returnProfile ?? current, ocultarAcoesAdmin }
  current = user.perfil
  notify()
}

export function endAccessAsUser() {
  if (!impersonated) return
  current = impersonated.returnProfile
  impersonated = null
  notify()
}
