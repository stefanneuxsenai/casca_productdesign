import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconAvancar from '~icons/material-symbols/chevron-right-rounded'
import { TelaMobile } from '@/components/wf'
import { cn } from '@/lib/utils'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BotaoAcesso } from '../../design-system/componentes/acesso-desktop'
import arte1 from '../../design-system/ilustracoes/img/acesso/onboarding-1.png'
import arte2 from '../../design-system/ilustracoes/img/acesso/onboarding-2.png'
import arte3 from '../../design-system/ilustracoes/img/acesso/onboarding-3.png'
import { rotasEstudante } from '../rotas-estudante'
import { marcarOnboardingVisto } from './comum'
// Onboarding do app (Figma ↳ Geral mobile, seção Onboarding 96800:104402, quadros "Passo 4" a "Passo 9", 360x800). Só mobile: no desktop o login vai direto ao início.
// 3 passos sobre fundo azul com a arte do app (quadro exportado do Figma) e uma folha branca de 272px embaixo (raio 16 no topo): indicador de páginas,
// título 22/28 Bold, texto 14/20, "Pular" à esquerda e botão redondo de avançar à direita; o último passo troca os dois por "Acessar agora".
// O Figma tem duas versões de cada passo (Passo 4/9, 5/6, 7/8); o protótipo usa uma só por passo (9, 5 e 7). Aparece uma vez por sessão, depois do primeiro login.
// Estados de preview: passo-1, passo-2 e passo-3.
const passos = [
  { arte: arte1, titulo: 'Bem-Vindo ao Espaço do Estudante', texto: 'Uma nova maneira para você vivenciar os estudos!' },
  { arte: arte2, titulo: 'Tudo em um só lugar!', texto: 'Com o app, você acessa as informações sobre suas matrículas, notas, frequência, calendário, e muito mais!' },
  { arte: arte3, titulo: 'Não perca nada!', texto: 'Receba notificações sobre prazos, avisos e pendências. Fique atualizado com todas as notícias.' },
]
const passoDe = (s: string) => { const m = /^passo-([123])$/.exec(s); return m ? Number(m[1]) - 1 : 0 }
function Onboarding() {
  const navigate = useNavigate()
  const status = useScreenStatus()
  const [i, setI] = useState(passoDe(status))
  useEffect(() => { setI(passoDe(status)) }, [status])
  const passo = passos[i]
  const ultimo = i === passos.length - 1
  const concluir = () => { marcarOnboardingVisto(); navigate(rotasEstudante.inicio) }
  return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[800px]" classeTopo="bg-[#1932D4] text-white">
    <div className={cn('relative overflow-hidden bg-[#1932D4]', modoMobile ? 'h-[calc(100dvh-var(--safe-top,0px))]' : 'h-[756px]')}>
      <img src={passo.arte} alt="" aria-hidden className="absolute inset-x-0 top-0 h-[800px] w-full max-w-none object-cover object-top" style={{ marginTop: 'calc(var(--safe-top, 0px) * -1 - 12px)' }} />
      <section aria-label={passo.titulo} className="absolute inset-x-0 bottom-0 flex h-[272px] flex-col items-center justify-between rounded-t-2xl bg-white px-4 pt-4 pb-6 text-[#444655]">
        <div className="flex flex-col items-center gap-6">
          <div role="tablist" aria-label="Passos" className="flex items-center gap-1.5">
            {passos.map((_, k) => <span key={k} role="tab" aria-selected={k === i} aria-label={`Passo ${k + 1} de ${passos.length}`} className={cn('h-2 rounded-full', k === i ? 'w-4 bg-[var(--edu-p-600)]' : 'w-9 bg-[#E1E7F8]')} />)}
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <h1 className="text-[22px] leading-7 !font-bold !text-[#444655]">{passo.titulo}</h1>
            <p className="text-sm leading-5">{passo.texto}</p>
          </div>
        </div>
        {ultimo
          ? <BotaoAcesso onClick={concluir}>Acessar agora</BotaoAcesso>
          : <div className="flex w-full items-center justify-between">
            <button type="button" onClick={concluir} className="rounded px-1 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Pular</button>
            <button type="button" onClick={() => setI((p) => p + 1)} aria-label="Próximo passo" className="grid size-12 place-items-center rounded-full bg-[var(--edu-p-600)] text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2"><IconAvancar className="size-6" aria-hidden /></button>
          </div>}
      </section>
    </div>
  </TelaMobile>
}
export default Onboarding
