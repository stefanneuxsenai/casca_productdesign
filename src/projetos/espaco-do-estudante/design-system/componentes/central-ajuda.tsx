import { useEffect, useState, type ReactNode } from 'react'
import IconAvancar from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-new-rounded'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconConta from '~icons/material-symbols/account-circle-outline-rounded'
import IconRequerimentos from '~icons/material-symbols/fact-check-outline-rounded'
import IconCertificados from '~icons/material-symbols/developer-guide-outline-rounded'
import IconAgenda from '~icons/material-symbols/id-card-rounded'
import IconPesquisa from '~icons/material-symbols/help-outline-rounded'
import IconDesempenho from '~icons/material-symbols/bar-chart-rounded'
import IconDocumentos from '~icons/material-symbols/folder-outline-rounded'
import IconFinanceiro from '~icons/material-symbols/credit-card-outline-rounded'
import { cn } from '@/lib/utils'
import logoFundo from '../ilustracoes/img/central-ajuda/logo-fundo.svg'
import { BotaoPolegar } from './acoes'
import { FolhaModal } from './folha-modal'

// Componentes da Central de ajuda (Figma ↳ Estudante › Central de Ajuda - Novo, nó 96898:49298):
//   CabecalhoCentralAjuda = faq-nav: bloco na cor principal (#1932D4) de 196px abaixo da barra de status, com o logo
//                           do fundo (25%), Voltar e "Central de ajuda" (16/24 Regular branco), "Como podemos ajudar
//                           você?" (22/28), a busca (Search_Simple_AI: branco 30%, borda branca 30%, raio 28, padding 8 12,
//                           ícone 16, placeholder branco 70% 14/20) e as abas FAQ / Atendimento e Suporte (14/20 Medium,
//                           branco e branco 60%; indicador branco 22×3; ponto vermelho #D41F1F de 6px nas conversas
//                           não lidas).
//   CabecalhoTopicoAjuda  = faq-nav de 104px (barra + título 22/28 centralizado) das perguntas de um tópico.
//   ListaAjuda / ItemTopicoAjuda / ItemPerguntaAjuda = cartão branco (borda #E1E7F8, raio 12, sombra Elevation Dark 4) com
//                           List_Action_Interactive: padding 12 16, gap 12, divisória #E1E7F8, ícone rosa #F86EAB 24,
//                           título 14/20 Bold e apoio 12/16 #8B8B97, seta 18 #444655 em botão de 30px.
//   FolhaRespostaAjuda    = Modal sheet - descrição ajuda: título 22/28 (padding 48 16 16), resposta 14/20 e, embaixo,
//                           Thumbs_Button (👎 e 👍, 40px, borda na cor principal) que alternam.
//   BarraContatoAjuda     = {local} Botton bar - salvar: branca 10% com desfoque 25 e o botão "Entrar em contato" cheio.

export const iconesTopico = { conta: IconConta, requerimentos: IconRequerimentos, certificados: IconCertificados, agenda: IconAgenda, pesquisa: IconPesquisa, desempenho: IconDesempenho, documentos: IconDocumentos, rematricula: IconAgenda, financeiro: IconFinanceiro }
export type IconeTopico = keyof typeof iconesTopico

export type AbaAjuda = 'faq' | 'atendimento'

function BarraTopo({ onVoltar }: { onVoltar: () => void }) {
  return <div className="relative flex h-8 items-center justify-center pt-0">
    <button type="button" onClick={onVoltar} className="absolute top-0 left-4 flex h-8 items-center rounded-full pr-2 pl-0 text-sm leading-5 font-medium tracking-[0.1px] text-white active:bg-white/10"><IconVoltar className="mx-2 size-[18px]" aria-hidden />Voltar</button>
    <h1 className="w-[198px] truncate text-center text-base leading-6 !font-normal tracking-[0.5px] !text-white">Central de ajuda</h1>
  </div>
}

/** `gaveta` (homolog, Desktop): o topo tem o título "Central de ajuda" à esquerda e o X à direita (`onVoltar` fecha), em vez do Voltar. */
export function CabecalhoCentralAjuda({ aba, onAba, busca, onBusca, naoLidas, onVoltar, gaveta }: { aba: AbaAjuda; onAba: (a: AbaAjuda) => void; busca: string; onBusca: (v: string) => void; naoLidas?: boolean; onVoltar: () => void; gaveta?: boolean }) {
  const tab = (id: AbaAjuda, rotulo: string, ponto?: boolean) => <button key={id} type="button" role="tab" aria-selected={aba === id} onClick={() => onAba(id)}
    className={cn('relative flex h-12 items-center gap-1 px-3 py-3.5 text-sm leading-5 font-medium tracking-[0.1px]', aba === id ? 'text-white' : 'text-white/60')}>
    {rotulo}{ponto && <span aria-label="conversas não lidas" className="size-1.5 rounded-full bg-[#D41F1F]" />}
    {aba === id && <span aria-hidden className="absolute bottom-0 left-1/2 h-[3px] w-[22px] -translate-x-1/2 rounded-t-full bg-white" />}
  </button>
  return <header className="relative shrink-0 overflow-hidden bg-[var(--edu-p-600)] pt-1 text-white">
    <img src={logoFundo} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[10px] left-0 h-[186px] w-[146px] max-w-none" />
    <div className="relative">{gaveta
      ? <div className="flex h-[41px] items-center justify-between px-4"><span className="text-base leading-6 font-medium tracking-[0.15px]">Central de ajuda</span><button type="button" aria-label="Fechar" onClick={onVoltar} className="grid size-7 place-items-center rounded-full bg-white text-[#444655] active:opacity-90"><IconFechar className="size-[18px]" aria-hidden /></button></div>
      : <BarraTopo onVoltar={onVoltar} />}</div>
    <div className="relative mt-4 flex flex-col gap-4 px-4">
      <h2 className="text-center text-[22px] leading-7 !font-normal !text-white">Como podemos ajudar você?</h2>
      <label className="flex items-center gap-3 rounded-[28px] border border-white/30 bg-white/30 px-3 py-2">
        <IconBusca className="size-4 shrink-0 text-white" aria-hidden />
        <input type="search" value={busca} onChange={(e) => onBusca(e.target.value)} placeholder={aba === 'faq' ? 'Buscar no FAQ' : 'Buscar atendimento'} aria-label={aba === 'faq' ? 'Buscar no FAQ' : 'Buscar atendimento'}
          className="min-w-0 flex-1 bg-transparent text-sm leading-5 tracking-[0.25px] text-white outline-none placeholder:text-white/70 [&::-webkit-search-cancel-button]:hidden" />
      </label>
      <div role="tablist" aria-label="Central de ajuda" className="-mx-0 flex">{tab('faq', 'FAQ')}{tab('atendimento', 'Atendimento e Suporte', naoLidas)}</div>
    </div>
  </header>
}

export function CabecalhoTopicoAjuda({ titulo, onVoltar }: { titulo: string; onVoltar: () => void }) {
  return <header className="relative shrink-0 overflow-hidden bg-[var(--edu-p-600)] pt-1 pb-6 text-white">
    <img src={logoFundo} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[10px] left-0 h-[186px] w-[146px] max-w-none" />
    <div className="relative"><BarraTopo onVoltar={onVoltar} /></div>
    <h2 className="relative mt-4 px-4 text-center text-[22px] leading-7 !font-normal !text-white">{titulo}</h2>
  </header>
}

export function ListaAjuda({ children, vazio }: { children?: ReactNode; vazio?: string }) {
  return <div className="p-4">
    {vazio
      ? <p className="rounded-xl border border-[#E1E7F8] bg-white p-4 text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">{vazio}</p>
      : <div className="overflow-hidden rounded-xl border border-[#E1E7F8] bg-white shadow-[0_2px_3px_0_rgba(0,0,0,0.3),0_6px_10px_4px_rgba(0,0,0,0.15)] [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">{children}</div>}
  </div>
}

const seta = <span aria-hidden className="grid size-[30px] shrink-0 place-items-center text-[#444655]"><IconAvancar className="size-[18px]" /></span>

export function ItemTopicoAjuda({ icone, titulo, detalhe, onClick }: { icone: IconeTopico; titulo: string; detalhe: string; onClick?: () => void }) {
  const Icone = iconesTopico[icone]
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 px-4 py-3 text-left active:bg-[#F8FAFC]">
    <Icone className="size-6 shrink-0 text-[#F86EAB]" aria-hidden />
    <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{titulo}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{detalhe}</span></span>
    {seta}
  </button>
}

export function ItemPerguntaAjuda({ pergunta, apoio, onClick }: { pergunta: string; apoio?: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 px-4 py-3 text-left active:bg-[#F8FAFC]">
    <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{pergunta}</span>{apoio && <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{apoio}</span>}</span>
    {seta}
  </button>
}

export function FolhaRespostaAjuda({ pergunta, resposta, aberto, onFechar }: { pergunta?: string; resposta?: string; aberto: boolean; onFechar: () => void }) {
  const [voto, setVoto] = useState<'gostei' | 'nao-gostei'>()
  const [ultima, setUltima] = useState({ pergunta, resposta })
  if (aberto && pergunta && (pergunta !== ultima.pergunta || resposta !== ultima.resposta)) setUltima({ pergunta, resposta })
  useEffect(() => { if (aberto) setVoto(undefined) }, [aberto])
  return <FolhaModal aberto={aberto} onFechar={onFechar} rotulo={ultima.pergunta ?? 'Resposta'} className="rounded-t-2xl"
    rodape={<div className="flex justify-center gap-4 px-2.5 py-2">
      <BotaoPolegar tipo="nao-gostei" inverso ativo={voto === 'nao-gostei'} onClick={() => setVoto((v) => (v === 'nao-gostei' ? undefined : 'nao-gostei'))} />
      <BotaoPolegar tipo="gostei" inverso ativo={voto === 'gostei'} onClick={() => setVoto((v) => (v === 'gostei' ? undefined : 'gostei'))} />
    </div>}>
    <div className="flex min-h-[300px] flex-col gap-6 px-4 pt-12 pb-4">
      <h2 className="text-[22px] leading-7 !font-normal !text-[#15161F]">{ultima.pergunta}</h2>
      <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{ultima.resposta}</p>
    </div>
  </FolhaModal>
}

export function BarraContatoAjuda({ onClick }: { onClick: () => void }) {
  return <div className="bg-white/10 px-2.5 py-2 backdrop-blur-[25px]">
    <button type="button" onClick={onClick} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Entrar em contato</button>
  </div>
}
