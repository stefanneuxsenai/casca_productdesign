import { useRef, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconVoltar from '~icons/material-symbols/chevron-left-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconEnviado from '~icons/material-symbols/send-outline-rounded'
import IconErro from '~icons/material-symbols/cancel-outline-rounded'
import IconOk from '~icons/material-symbols/check-circle-outline-rounded'
import IconIdentidade from '~icons/material-symbols/contact-page-outline-rounded'
import IconCarregando from '~icons/material-symbols/progress-activity'
import painel from '../ilustracoes/img/acesso/painel-acesso.png'
import painelSctec from '../ilustracoes/img/acesso/painel-sctec.png'
import { useProfile } from '@/journey/profile'
import lojaApple from '../ilustracoes/img/acesso/loja-apple.svg'
import lojaPlay from '../ilustracoes/img/acesso/loja-play.svg'
import { TelaCheiaDesktop } from '../../telas/tela-cheia-desktop'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { CabecalhoApp } from './cabecalhos'
// Telas de acesso do Espaço do Estudante no desktop (Figma ↳ Recuperar conta, seção 96799:3627, quadros 1440x960 sem barra do sistema):
//   TelaAcessoDesktop  = quadro 1440x880: à esquerda o painel azul (#1932D4, raio 24, arte do app a 90% com degradês no topo e na base,
//                        "Conecte-se ao seu futuro" 45/52 Bold, "Seu espaço, agora ainda melhor!" 32/40 e "Baixe nosso app" com os selos de contorno branco);
//                        à direita uma coluna de 436px com o cartão e, embaixo, os selos em cinza (#8B8B97). Antes de entrar o perfil ainda não existe,
//                        então a tela fixa as cores do Estudante (`--edu-p-600` #1932D4) em vez de seguir o `data-tema`.
//   CartaoAcesso       = cartão branco (raio 16, padding 24, conteúdo de 360px): link "‹ Voltar para Login" (12 azul), título 22/28 Bold e o corpo.
//   BotaoAcesso        = pílula de 40px: `cheio` (azul, texto branco) ou `contorno` (contorno #E1E7F8, texto azul); `carregando` troca o texto pelo indicador.
//   CampoCodigo        = 6 caixas de 40px (#F2F4F6, raio 8) para o código; colar preenche todas.
//   PassosVerificacao  = Verificação de identidade: 5 pílulas numeradas (ativa azul, concluídas com check).
//   MetodoRecuperacao  = botão redondo de 48px com ícone e rótulo 12 (E-mail e Whatsapp).
//   OpcaoTelefone      = linha com botão de rádio e o número mascarado.
//   FeedbackAcesso     = estado final do cartão: ícone de 48px (enviado rosa, erro vermelho, sucesso verde), título 16/24 Bold, texto e botão.
const cores = { '--edu-p-600': '#1932D4', '--edu-p-100': '#E1E7F8', '--edu-p-200': '#C9D3F6' } as CSSProperties
function SeloLoja({ loja, cinza, ariaLabel }: { loja: 'apple' | 'play'; cinza?: boolean; ariaLabel: string }) {
  const href = loja === 'apple' ? 'https://apps.apple.com/br/app/espa%C3%A7o-do-estudante-sesi-senai/id1474992119' : 'https://play.google.com/store/apps/details?id=br.senai.sc.appespacoestudante&hl=pt&pli=1'
  return <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-white"><img src={loja === 'apple' ? lojaApple : lojaPlay} alt="" className={cn('h-[51px] w-auto', cinza && '[filter:brightness(0)_invert(0.55)]')} /></a>
}
// Perfil SCTEC (Figma ↳ SCTEC, desktop): a mesma página, com o painel verde da marca SCTEC (foto e logo, sem texto nem selos das lojas)
export function TelaAcessoDesktop({ children }: { children: ReactNode }) {
  const sctec = useProfile() === 'SCTEC'
  // Mobile (Figma ↳ Geral, 360x800): tela branca de app com a barra de status da casca e o cabeçalho do cartão (CartaoAcesso)
  if (modoMobile) return <div style={cores} className="contents"><TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" classeTopo="bg-white text-foreground">{children}</TelaMobile></div>
  return <TelaCheiaDesktop className="flex items-stretch gap-24 py-4 pr-28 pl-4" >
    <div style={cores} className="contents">
      <section aria-label={sctec ? 'SCTEC' : 'Espaço do Estudante'} className={cn('relative hidden min-h-[640px] flex-1 overflow-hidden rounded-3xl lg:block', sctec ? 'bg-[#2CA942]' : 'bg-[#1932D4]')}>
        <img src={sctec ? painelSctec : painel} alt="" aria-hidden className={cn('absolute inset-0 size-full object-cover', !sctec && 'opacity-90')} />
        {!sctec && <><div className="absolute inset-x-0 top-0 flex flex-col gap-2 bg-gradient-to-b from-[#1932D4] from-[57%] to-transparent px-[60px] pt-8 pb-16 text-white"><p className="text-[45px] leading-[52px] font-bold">Conecte-se ao seu futuro</p><p className="text-[32px] leading-10">Seu espaço, agora ainda melhor!</p></div>
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 bg-gradient-to-t from-[#1932D4] from-[67%] to-transparent px-[60px] pt-16 pb-8 text-white"><p className="text-base leading-6 font-bold">Baixe nosso app</p><div className="flex gap-4"><SeloLoja loja="apple" ariaLabel="Baixar na App Store" /><SeloLoja loja="play" ariaLabel="Baixar no Google Play" /></div></div></>}
      </section>
      <main className="flex min-w-0 flex-col items-center justify-center gap-4 self-center lg:w-[436px] lg:shrink-0">
        {children}
        {!sctec && <><div className="flex gap-8 opacity-80 lg:hidden"><SeloLoja loja="apple" cinza ariaLabel="Baixar na App Store" /><SeloLoja loja="play" cinza ariaLabel="Baixar no Google Play" /></div>
        <div className="hidden w-[328px] justify-center gap-8 lg:flex"><SeloLoja loja="apple" cinza ariaLabel="Baixar na App Store" /><SeloLoja loja="play" cinza ariaLabel="Baixar no Google Play" /></div></>}
      </main>
    </div>
  </TelaCheiaDesktop>
}
export function CartaoAcesso({ titulo, tituloTopo, onVoltar, icone, children, className }: { titulo?: string; tituloTopo?: string; onVoltar?: () => void; icone?: ReactNode; children: ReactNode; className?: string }) {
  if (modoMobile) {
    // No mobile o cartão vira a própria tela: cabeçalho (Voltar + título centralizado) e o conteúdo com 16px de margem. Com ícone, o título
    // do cartão vai para o corpo e o cabeçalho diz "Recuperar conta" (Figma: Verificação de identidade).
    const topo = tituloTopo ?? (icone ? 'Recuperar conta' : titulo)
    return <div className="flex flex-col text-[#15161F]">
      {topo && <CabecalhoApp titulo={topo} inicio={onVoltar ? 'voltar' : undefined} onInicio={onVoltar} className="pt-2" />}
      <div className={cn('flex flex-col gap-6 p-4', !topo && 'pt-8', className)}>
        {icone && <div className="flex justify-center text-[#F86EAB] [&_svg]:size-12">{icone}</div>}
        {icone && titulo && <h1 className="text-center text-base leading-6 !font-bold !text-[#15161F]">{titulo}</h1>}
        {children}
      </div>
    </div>
  }
  return <div className="flex w-full flex-col items-center rounded-2xl bg-white p-6 text-[#15161F]">
    <div className={cn('flex w-[360px] max-w-full flex-col gap-6 p-4', className)}>
      {onVoltar && <button type="button" onClick={onVoltar} className="-mb-2 flex w-fit items-center rounded text-xs leading-4 font-medium text-[var(--edu-p-600)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><IconVoltar className="size-4" aria-hidden />Voltar para Login</button>}
      {icone && <div className="flex justify-center text-[#F86EAB] [&_svg]:size-12">{icone}</div>}
      {titulo && <h1 className={cn('text-[22px] leading-7 !font-bold !text-[#15161F]', icone && 'text-center !text-base !leading-6')}>{titulo}</h1>}
      {children}
    </div>
  </div>
}
export function BotaoAcesso({ children, variante = 'cheio', carregando, desativado, onClick, type = 'button', className }: { children: ReactNode; variante?: 'cheio' | 'contorno'; carregando?: boolean; desativado?: boolean; onClick?: () => void; type?: 'button' | 'submit'; className?: string }) {
  return <button type={type} onClick={onClick} disabled={desativado || carregando} aria-busy={carregando || undefined}
    className={cn('flex w-full items-center justify-center rounded-full px-4 text-sm leading-5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2 disabled:cursor-not-allowed', variante === 'cheio' ? 'bg-[var(--edu-p-600)] text-white disabled:bg-[#E1E3E5] disabled:text-[#8B8B97]' : 'border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] disabled:text-[#8B8B97]', modoMobile ? 'h-12' : 'h-10', className)}>
    {carregando ? <IconCarregando className="size-5 animate-spin" aria-label="Carregando" /> : children}
  </button>
}
export function CampoCodigo({ valor, onChange, tamanho = 6, erro }: { valor: string; onChange: (v: string) => void; tamanho?: number; erro?: string }) {
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const digitos = valor.split('')
  const definir = (i: number, d: string) => {
    const limpo = d.replace(/\D/g, '')
    if (!limpo) return
    const lista = Array.from({ length: tamanho }, (_, k) => digitos[k] ?? '')
    limpo.split('').forEach((c, k) => { if (i + k < tamanho) lista[i + k] = c })
    onChange(lista.join('').slice(0, tamanho))
    refs.current[Math.min(i + limpo.length, tamanho - 1)]?.focus()
  }
  return <div className="flex flex-col gap-2">
    <div role="group" aria-label="Código de recuperação" className="flex gap-2">
      {Array.from({ length: tamanho }, (_, i) => <input key={i} ref={(el) => { refs.current[i] = el }} inputMode="numeric" autoComplete="one-time-code" maxLength={tamanho} value={digitos[i] ?? ''} aria-label={`Dígito ${i + 1}`} aria-invalid={!!erro || undefined}
        onChange={(e) => definir(i, e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Backspace' && !digitos[i] && i > 0) { onChange(valor.slice(0, i - 1)); refs.current[i - 1]?.focus() } }}
        className={cn('size-10 rounded-lg bg-[#F2F4F6] text-center text-base leading-6 text-[#15161F] outline-none focus:border focus:border-[var(--edu-p-600)]', erro && 'border border-[#D41F1F]')} />)}
    </div>
    {erro && <p role="alert" className="text-xs leading-4 text-[#D41F1F]">{erro}</p>}
  </div>
}
export function PassosVerificacao({ atual, total = 5 }: { atual: number; total?: number }) {
  return <ol aria-label={`Passo ${atual} de ${total}`} className="flex items-center gap-2">
    {Array.from({ length: total }, (_, i) => { const n = i + 1; const feito = n < atual; const ativo = n === atual
      return <li key={n} aria-current={ativo ? 'step' : undefined} className={cn('grid h-6 flex-1 place-items-center rounded-full text-xs leading-4', ativo ? 'bg-[var(--edu-p-600)] font-medium text-white' : feito ? 'bg-[#F2F4F6] text-[var(--edu-p-600)]' : 'bg-[#F8FAFC] text-[#444655]')}>{feito ? <IconCerto className="size-4" aria-label={`Passo ${n} concluído`} /> : n}</li> })}
  </ol>
}
export function MetodoRecuperacao({ rotulo, icone, onClick, cor }: { rotulo: string; icone: ReactNode; onClick: () => void; cor: string }) {
  return <button type="button" onClick={onClick} className="flex w-16 flex-col items-center gap-1 rounded-lg text-xs leading-4 text-[#15161F] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">
    <span className="grid size-12 place-items-center rounded-full [&_svg]:size-6" style={{ background: `${cor}1F`, color: cor }}>{icone}</span>{rotulo}
  </button>
}
export function OpcaoTelefone({ numero, selecionado, onSelecionar }: { numero: string; selecionado: boolean; onSelecionar: () => void }) {
  return <label className="flex cursor-pointer items-center gap-3 text-sm leading-5 text-[#15161F]"><input type="radio" name="telefone" checked={selecionado} onChange={onSelecionar} className="size-4 accent-[var(--edu-p-600)]" />{numero}</label>
}
export function FeedbackAcesso({ tipo, titulo, children, acao }: { tipo: 'enviado' | 'erro' | 'sucesso'; titulo?: string; children?: ReactNode; acao: ReactNode }) {
  const icone = tipo === 'enviado' ? <IconEnviado className="text-[#F86EAB]" /> : tipo === 'erro' ? <IconErro className="text-[#D41F1F]" /> : <IconOk className="text-[#27862C]" />
  return <CartaoAcesso tituloTopo="Recuperar conta">
    <div role={tipo === 'erro' ? 'alert' : 'status'} className="flex flex-col items-center gap-4 text-center"><span className="[&_svg]:size-12" aria-hidden>{icone}</span>
      {titulo && <h1 className="text-base leading-6 !font-bold !text-[#15161F]">{titulo}</h1>}
      {children && <div className="text-xs leading-4 text-[#15161F]">{children}</div>}</div>
    {acao}
  </CartaoAcesso>
}
export const IconeVerificacao = IconIdentidade
