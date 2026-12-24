import type { ComponentType } from 'react'
import { modoMobile } from '@/hooks/use-mobile'
import { criarTelaEmConstrucao } from '../em-construcao'
// Dados e utilitários das telas de acesso (Figma ↳ Recuperar conta, 96799:3627). Tudo fictício: a senha temporária, o e-mail e os telefones
// mascarados são os mesmos em qualquer CPF digitado.
export const SENHA_TEMPORARIA = 'NLrh0041'
export const contatosRecuperacao = { email: 'talya.fernandes@gmail.com', telefones: ['48*****3382', '48*****2356'] }
// A senha temporária mostrada na recuperação passa a valer no login (leva ao "Alterar senha" do primeiro acesso)
let senhaTemporariaGerada = false
export const gerarSenhaTemporaria = () => { senhaTemporariaGerada = true }
export const senhaTemporariaValeu = (senha: string) => senhaTemporariaGerada && senha === SENHA_TEMPORARIA
// Os termos só aparecem no primeiro login da sessão do protótipo
let termosAceitos = false
export const termosJaAceitos = () => termosAceitos
export const aceitarTermos = () => { termosAceitos = true }
export const soDigitos = (v: string) => v.replace(/\D/g, '')
export const mascararCpf = (v: string) => { const d = soDigitos(v).slice(0, 11); return d.replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1-$2') }
export const mascararData = (v: string) => { const d = soDigitos(v).slice(0, 8); return d.replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2})\/(\d{2})(\d)/, '$1/$2/$3') }
export const emailValido = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())
// "E-mail ou CPF" (Figma): aceita um CPF com 11 dígitos ou um e-mail
export const loginValido = (v: string) => soDigitos(v).length === 11 || emailValido(v)
// Telas só desktop (as de erro ainda não têm mobile no Figma): no modo mobile do protótipo ficam "em construção"
export function soDesktop(Desktop: ComponentType, titulo: string): ComponentType {
  const Mobile = criarTelaEmConstrucao({ titulo, figma: 'Estudante (apenas desktop)' })
  return function TelaDesktop() { return modoMobile ? <Mobile /> : <Desktop /> }
}
// O onboarding (mobile) aparece uma vez por sessão do protótipo, depois do primeiro login
let onboardingVisto = false
export const onboardingJaVisto = () => onboardingVisto
export const marcarOnboardingVisto = () => { onboardingVisto = true }
