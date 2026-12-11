import { useRef, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import IconFechar from '~icons/material-symbols/close-small-rounded'
import { Ilustracao } from '../ilustracoes/ilustracao'
import type { NomeIlustracao } from '../ilustracoes/catalogo'
import { TelaCheiaDesktop } from '../../telas/tela-cheia-desktop'
// Telas de erro do Espaço do Estudante no desktop (Figma ↳ Estudante, quadros "Desktop" 96800:303510, 1440x960):
//   TelaErroDesktop    = Erro 404, Erro de busca, Erro Geral, Sistema em Manutenção e Sistema fora do Ar: ilustração, título 36/44 Bold #15161F, texto 22/28 #8B8B97
//                        (até 560px), a 32px de distância umas das outras, centralizados no que sobra abaixo da barra do topo (`barra`; manutenção e fora do ar
//                        não têm barra) e, quando há `acao`, o botão "Voltar ao início" com seta de 18px.
//   BotaoVoltarInicio  = Buttons Filled md com ícone arrow_back: pílula de 40px na cor principal.
//   ModalErroDesktop   = Modal - Error (96800:304389): 570px, raio 16, cabeçalho só com o botão fechar, cartão branco de raio 12 com Feedback_Negative de 92px,
//                        "Ooops Algo deu errado..." 28/36 Bold, "Parece que alguma coisa saiu do controle." 16/24 #8B8B97 e dois botões ("Voltar ao início"
//                        cheio e "Tente novamente" com contorno #E1E7F8 e texto #001EB8).
export function BotaoVoltarInicio({ onClick, rotulo = 'Voltar ao início', semIcone }: { onClick: () => void; rotulo?: string; semIcone?: boolean }) {
  return <button type="button" onClick={onClick} className="inline-flex h-10 items-center justify-center gap-1 rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2">
    {!semIcone && <IconVoltar className="size-[18px]" aria-hidden />}{rotulo}
  </button>
}
export function TelaErroDesktop({ ilustracao, titulo, texto, acao, barra, children }: { ilustracao: NomeIlustracao; titulo: string; texto: string; acao?: ReactNode; barra?: ReactNode; children?: ReactNode }) {
  return <TelaCheiaDesktop className="flex flex-col">
    {barra}
    <main className="flex flex-1 flex-col items-center justify-center px-[381px] py-16 max-xl:px-8">
      <div className="flex w-full flex-col items-center gap-8 text-center">
        <Ilustracao nome={ilustracao} />
        <div className="flex flex-col items-center gap-3"><h1 className="text-4xl leading-11 !font-bold !text-[#15161F]">{titulo}</h1><p className="max-w-[560px] text-[22px] leading-7 text-[#8B8B97]">{texto}</p></div>
        {acao}
      </div>
    </main>
    {children}
  </TelaCheiaDesktop>
}
export function ModalErroDesktop({ aberto, onFechar, onVoltarInicio, onTentar }: { aberto: boolean; onFechar: () => void; onVoltarInicio: () => void; onTentar: () => void }) {
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} className="fixed top-1/2 left-1/2 z-50 flex w-[570px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <div className="relative flex min-h-[49px] items-center justify-center border-b border-[#E1E7F8] px-4 py-3"><DialogPrimitive.Title className="sr-only">Erro</DialogPrimitive.Title>
          <button type="button" onClick={onFechar} aria-label="Fechar" className="absolute top-[9px] right-[14px] grid size-8 place-items-center rounded-full bg-[#F2F4F6] text-[#15161F] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><IconFechar className="size-[18px]" aria-hidden /></button></div>
        <div className="p-4"><div role="alert" className="flex flex-col items-center gap-2.5 rounded-xl bg-white p-4">
          <Ilustracao nome="feedback-negativo" tamanho={92} />
          <div className="flex w-full flex-col gap-8 text-center">
            <div className="flex flex-col gap-1"><DialogPrimitive.Description className="text-[28px] leading-9 font-bold text-[#15161F]">Ooops Algo deu errado...</DialogPrimitive.Description><p className="text-base leading-6 font-medium text-[#8B8B97]">Parece que alguma coisa saiu do controle.</p></div>
            <div className="flex justify-center gap-3">
              <BotaoVoltarInicio onClick={onVoltarInicio} semIcone />
              <button type="button" onClick={onTentar} className={cn('inline-flex h-10 items-center justify-center rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium text-[#001EB8] outline-none hover:bg-[#F8FAFC] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]')}>Tente novamente</button>
            </div>
          </div>
        </div></div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
