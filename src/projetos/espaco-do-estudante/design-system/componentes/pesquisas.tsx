import { modoMobile } from '@/hooks/use-mobile'
import { useRef, useState, type ReactNode } from 'react'
import { Popover } from '@base-ui/react/popover'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-new-rounded'
import IconAnterior from '~icons/material-symbols/arrow-back-rounded'
import IconProximo from '~icons/material-symbols/arrow-forward-rounded'
import { Ilustracao } from '../ilustracoes/ilustracao'
import type { NomeEmoji } from '../icones/catalogo'
import IconRadio from '~icons/material-symbols/radio-button-unchecked'
import IconRadioMarcado from '~icons/material-symbols/radio-button-checked'
import { cn } from '@/lib/utils'
import { Emoji } from '../icones/icone-educa'
import { DocumentoAnexado } from './campos'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'

// Componentes de Pesquisas e Feedback (Figma ↳ Estudante › Pesquisas de satisfação, nó 96862:7338):
//   CartaoPesquisa  = Card_Action_Date_Status (Device=Mobile): branco, raio 12, padding 12 16 8; título 14/20 e período
//                     12/16 #8B8B97 (gap 2, 195px) e a Tag md (raio 8, padding 4 8) à direita; "Answer": faixa com borda
//                     #E1E7F8 raio 8 (padding 8, dentro de 4 16 12) com "Temos respostas pra você!" 12/16 #444655 e o
//                     Badge_Marker número (cor principal).
//   GrupoPesquisas  = título 14/20 Bold e os cartões (gap 8); sem pesquisa: linha branca raio 12, padding 12, emoji 16
//                     (image 17) e "Sem pesquisas disponíveis" 12/16 #8B8B97 (Type=Empty 7550).
//   SeletorMatricula = Select Neutral md ("Todas matrículas" 14/20 Medium #444655 + arrow_drop_down) que abre o
//                     Dropdown matricula (7629): branco, raio 8, sombra Elevation 2, itens List Item 0 Density com número
//                     (Overline 12/16 Medium #444655), curso 16/24 e rádio à direita.

export type SituacaoPesquisa = 'Aguardando' | 'Em andamento' | 'Concluído'
const esquemaSituacao: Record<SituacaoPesquisa, EsquemaEtiqueta> = { Aguardando: 'aviso', 'Em andamento': 'info', Concluído: 'positivo' }

export function CartaoPesquisa({ titulo, periodo, situacao, respostas, onClick, onRespostas }: {
  titulo: string; periodo: string; situacao: SituacaoPesquisa; respostas?: number; onClick?: () => void; onRespostas?: () => void
}) {
  return <div className="flex flex-col rounded-xl bg-white">
    <button type="button" onClick={onClick} className="flex items-center gap-[15px] rounded-xl px-4 pt-3 pb-2 text-left active:bg-[#F8FAFC]">{/* 15px (Figma 16): a etiqueta do navegador sai 0,4px mais larga e o título de 195px quebrava */}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{titulo}</span>
        <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{periodo}</span>
      </span>
      {situacao === 'Concluído' && !modoMobile ? <span className="text-xs leading-4 tracking-[0.4px] text-[#27862C]">Concluído</span> : <Etiqueta esquema={esquemaSituacao[situacao]} tamanho="md">{situacao}</Etiqueta>}
    </button>
    {!!respostas && <div className="px-4 pt-1 pb-3">
      <button type="button" onClick={onRespostas ?? onClick} className="flex h-8 w-full items-center justify-between rounded-lg border border-[#E1E7F8] px-2 text-left active:bg-[#F8FAFC]">
        <span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">Temos respostas pra você!</span>
        <span className="grid h-4 min-w-4 place-items-center rounded-full bg-[var(--edu-p-600)] px-1 text-xs leading-4 text-white">{String(respostas).padStart(2, '0')}</span>
      </button>
    </div>}
  </div>
}

export function GrupoPesquisas({ titulo, children, vazio }: { titulo: string; children?: React.ReactNode; vazio?: boolean }) {
  return <section className="flex flex-col gap-2">
    <h2 className="text-sm leading-5 !font-bold tracking-[0.25px] !text-[#15161F]">{titulo}</h2>
    {vazio
      ? <p className="flex items-center gap-2 rounded-xl bg-white p-3 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><Emoji nome="image-17" tamanho={16} />Sem pesquisas disponíveis</p>
      : children}
  </section>
}

export type OpcaoMatricula = { id: string; numero?: string; curso: string }
export function SeletorMatricula({ opcoes, valor, onChange }: { opcoes: OpcaoMatricula[]; valor: string; onChange: (id: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const lista = useRef<HTMLDivElement>(null)
  const atual = opcoes.find((o) => o.id === valor)
  const rotulo = !atual || !atual.numero ? (modoMobile ? 'Todas matrículas' : 'Todas as matrículas') : atual.curso
  return <Popover.Root open={aberto} onOpenChange={setAberto}>
    <Popover.Trigger className={cn('flex w-fit max-w-full items-center rounded outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] text-[#444655]', modoMobile ? 'text-sm leading-5 font-medium tracking-[0.1px]' : 'mb-4 text-base leading-6 tracking-[0.5px]')}>
      <span className="truncate">{rotulo}</span><IconSeta className="size-6 shrink-0" aria-hidden />
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="bottom" align="start" sideOffset={4} className="z-50">
        <Popover.Popup ref={lista} initialFocus={lista} data-slot="seletor-matricula" className="w-[298px] max-w-[calc(100vw-32px)] rounded-lg bg-white py-2 shadow-(--edu-elevacao-2) outline-none">
          <div role="radiogroup" aria-label="Matrícula">
            {opcoes.map((o) => { const sel = o.id === valor; return <button key={o.id} type="button" role="radio" aria-checked={sel} onClick={() => { onChange(o.id); setAberto(false) }}
              className={cn('flex w-full items-center gap-4 px-4 py-2 text-left active:bg-[#15161F]/[0.06]', o.numero ? 'min-h-[72px]' : 'min-h-[56px]')}>
              <span className="flex min-w-0 flex-1 flex-col">
                {o.numero && <span className="text-xs leading-4 font-medium tracking-[0.5px] text-[#444655]">{o.numero}</span>}
                <span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{o.curso}</span>
              </span>
              {sel ? <IconRadioMarcado className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden /> : <IconRadio className="size-6 shrink-0 text-[#444655]" aria-hidden />}
            </button> })}
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
}

// ── Responder (Pesquisa de satisfação 7340 / 7361 / 7383, Pesquisa de Entrada 7429) ──
//   CabecalhoPesquisa = Top_App_Bar branco: Voltar à esquerda, título 16/24 Bold centralizado e cortado (165px) e a
//                       situação do rascunho à direita ("Em rascunho" / "Salvando...", 14/20 Medium #444655).
//   TituloSecaoPesquisa = título 22/28 e o bloco com borda esquerda #E1E7F8 (padding 16 à esquerda): subtítulo 16/24
//                       Bold e a pergunta-guia 16/24 (opcionais).
//   PerguntaEmojis    = Novo_7_Reposta_Interação_Feedback: borda #E1E7F8 raio 12; pergunta 16/24 (padding 8 16, gap 16);
//                       7 emojis 32px a 42px um do outro, 30% de opacidade quando não escolhidos; faixa de 28px embaixo
//                       (padding 6 16, 12/16): #E1E7F8 "Selecione um valor" ou #27862C com o nome da resposta em branco.
//   PerguntaOpcoes    = cartão branco raio 12 (padding 12 16, gap 16): pergunta 16/24 e rádios 24px com o texto 16/24
//                       (gap 12, 16 entre opções); `detalhe` acrescenta o campo de texto.
//   CampoTextoPesquisa = Textarea: #F2F4F6 raio 8, 180px, padding 8 12, 16/24; contador 12/16 #8B8B97 à direita.
//   BarraPesquisa     = [local] Botton bar pesquisa: branca com sombra para cima; anterior (50×40, contorno ou
//                       desativado #1A1B23 12%), Step_Line 6px (#F9E0F1 com o progresso #F86EAB, raio 28) e próximo
//                       (50×40 na cor principal).

export function CabecalhoPesquisa({ titulo, situacao, onVoltar }: { titulo: string; situacao?: string; onVoltar: () => void }) {
  return <div data-barra-topo className="sticky top-0 z-20 flex h-8 shrink-0 items-center justify-center bg-white px-4 shadow-[0_1px_0_#FFFFFF]">
    <button type="button" onClick={onVoltar} className="absolute top-0 left-0 flex h-8 items-center rounded-full px-2 py-1.5 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-800)] active:bg-[var(--edu-p-100)]"><IconVoltar className="size-[18px]" aria-hidden />Voltar</button>
    <h1 className="w-[165px] truncate text-center text-base leading-6 !font-bold !text-[#15161F]">{titulo}</h1>
    {situacao && <span role="status" className="absolute top-0 right-0 flex h-8 items-center px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[#444655]">{situacao}</span>}
  </div>
}

export function TituloSecaoPesquisa({ titulo, subtitulo, guia }: { titulo: string; subtitulo?: string; guia?: string }) {
  return <div className="flex flex-col gap-4">
    <h2 className="text-[22px] leading-7 !font-normal !text-[#15161F]">{titulo}</h2>
    {(subtitulo || guia) && <div className="flex flex-col gap-1 pl-4 text-base shadow-[inset_1px_0_0_#E1E7F8] leading-6 tracking-[0.5px] text-[#15161F]">
      {subtitulo && <p className={guia ? 'font-bold' : undefined}>{subtitulo}</p>}{guia && <p className="tracking-[0.4px]">{guia}</p>}{/* 0,4px: com "seu" (Figma: "sei") a linha passava de 312px e quebrava */}
    </div>}
  </div>
}

export const respostasEmojis: { valor: string; emoji: NomeEmoji }[] = [
  { valor: 'Extremamente insatisfeito', emoji: 'image-15' },
  { valor: 'Muito insatisfeito', emoji: 'image-16' },
  { valor: 'Insatisfeito', emoji: 'image-20' },
  { valor: 'Satisfeito', emoji: 'image-18' },
  { valor: 'Muito satisfeito', emoji: 'smiling-face-with-heart-eyes' },
  { valor: 'Extremamente satisfeito', emoji: 'image-23' },
  { valor: 'Não se aplica', emoji: 'image-19' },
]
export function PerguntaEmojis({ pergunta, valor, onChange }: { pergunta: string; valor?: string; onChange: (v: string) => void }) {
  return <div role="group" aria-label={pergunta} className="overflow-hidden rounded-xl border border-[#E1E7F8]">
    <div className="flex flex-col gap-4 px-4 py-2">
      <p aria-hidden className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{pergunta}</p>
      <div className="flex justify-between" role="radiogroup" aria-label={pergunta}>
        {respostasEmojis.map((r) => <button key={r.valor} type="button" role="radio" aria-checked={valor === r.valor} aria-label={r.valor} title={r.valor} onClick={() => onChange(r.valor)}
          className={cn('rounded-full transition-opacity active:scale-95', valor === r.valor ? 'opacity-100' : 'opacity-30')}><Emoji nome={r.emoji} tamanho={32} /></button>)}
      </div>
    </div>
    <p className={cn('px-4 py-1.5 text-xs leading-4 tracking-[0.4px]', valor ? 'bg-[#27862C] text-white' : 'bg-[#E1E7F8] text-[#15161F]')}>{valor ?? 'Selecione um valor'}</p>
  </div>
}

export function CampoTextoPesquisa({ valor, onChange, placeholder, limite = 300, rotulo, altura = 180 }: { valor: string; onChange: (v: string) => void; placeholder?: string; limite?: number; rotulo: string; altura?: number }) {
  return <div className="flex flex-col">
    <textarea aria-label={rotulo} value={valor} maxLength={limite} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
      style={{ height: altura }} className="resize-none rounded-lg bg-[#F2F4F6] px-3 py-2 text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#15161F] focus:ring-2 focus:ring-[var(--edu-p-600)]" />
    <p className="pt-1 pr-3 pl-4 text-right text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{valor.length}/{limite}</p>
  </div>
}

export function PerguntaOpcoes({ pergunta, opcoes, valor, onChange, detalhe }: { pergunta: string; opcoes: string[]; valor?: string; onChange: (v: string) => void; detalhe?: ReactNode }) {
  return <div role="group" aria-label={pergunta} className="flex flex-col gap-4 rounded-xl bg-white px-4 py-3">
    <p aria-hidden className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{pergunta}</p>
    <div role="radiogroup" aria-label={pergunta} className="flex flex-col gap-4">
      {opcoes.map((o) => { const sel = valor === o; return <button key={o} type="button" role="radio" aria-checked={sel} onClick={() => onChange(o)} className="flex items-center gap-3 text-left">
        {sel ? <IconRadioMarcado className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden /> : <IconRadio className="size-6 shrink-0 text-[#444655]" aria-hidden />}
        <span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{o}</span>
      </button> })}
    </div>
    {detalhe}
  </div>
}

export function PerguntaTexto({ pergunta, valor, onChange }: { pergunta: string; valor: string; onChange: (v: string) => void }) {
  return <div className="flex flex-col gap-4 rounded-xl bg-white px-4 py-3">
    <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{pergunta}</p>
    <CampoTextoPesquisa rotulo={pergunta} valor={valor} onChange={onChange} />
  </div>
}

export function BarraPesquisa({ progresso, onAnterior, onProximo, proximoDesativado }: { progresso: number; onAnterior?: () => void; onProximo?: () => void; proximoDesativado?: boolean }) {
  return <div className="bg-white px-4 pt-3 pb-2 shadow-[0_-4px_4px_rgba(0,0,0,0.06)]">
    <div className="flex items-center gap-4">
      <button type="button" aria-label="Anterior" disabled={!onAnterior} onClick={onAnterior}
        className="grid h-10 w-[50px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[#F2F4F6] disabled:border-transparent disabled:bg-[#1A1B23]/[0.12] disabled:text-[#15161F]/40"><IconAnterior className="size-[18px]" aria-hidden /></button>
      <div role="progressbar" aria-label="Progresso da pesquisa" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progresso)} className="h-1.5 flex-1 overflow-hidden rounded-[28px] bg-[#F9E0F1]">
        <div className="h-full rounded-[28px] bg-[#F86EAB] transition-[width] duration-300" style={{ width: `${progresso}%` }} />
      </div>
      <button type="button" aria-label="Próximo" disabled={proximoDesativado} onClick={onProximo}
        className="grid h-10 w-[50px] shrink-0 place-items-center rounded-full bg-[var(--edu-p-600)] text-white active:opacity-90 disabled:bg-[#1A1B23]/[0.12] disabled:text-[#15161F]/40"><IconProximo className="size-[18px]" aria-hidden /></button>
    </div>
  </div>
}

/** Conclusão (7457): Ilustra_Ok 240px, título 22/28 e texto 16/24 centralizados, Card_Summary_Details (#F2F4F6, raio 8,
 *  padding 12 16: título 14/20 Medium, divisória e as linhas Data/Hora 12/16) e o botão Sair (contorno). */
export function ConclusaoPesquisa({ titulo, texto, resumo, linhas, onSair, acaoPrimaria, ilustracao = 'confirmacao', tamanhoIlustracao = 256 }: { titulo: string; texto: string; resumo: string; linhas: [string, string][]; onSair: () => void; /** Botão cheio acima do Sair (ex.: "Continuar avaliações" da ficha avaliativa do Monitor). */ acaoPrimaria?: { rotulo: string; onClick: () => void }; ilustracao?: 'confirmacao' | 'email'; tamanhoIlustracao?: number }) {
  return <div className="flex min-h-full flex-col justify-center gap-6 p-4">
    <Ilustracao nome={ilustracao} tamanho={tamanhoIlustracao} className="mx-auto" />
    <div className="flex flex-col gap-3 text-center text-[#15161F]">
      <h1 className="text-[22px] leading-7 !font-normal !text-[#15161F]">{titulo}</h1>
      <p className="text-base leading-6 tracking-[0.5px]">{texto}</p>
    </div>
    <div className="flex flex-col gap-2.5 rounded-lg bg-[#F2F4F6] px-4 py-3">
      <p className="text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{resumo}</p>
      <hr className="border-[#E1E7F8]" />
      <dl className="flex flex-col gap-2 text-xs leading-4 tracking-[0.4px]">
        {linhas.map(([r, v]) => <div key={r} className="flex justify-between"><dt className="text-[#8B8B97]">{r}</dt><dd className="font-medium text-[#15161F]">{v}</dd></div>)}
      </dl>
    </div>
    <div className="flex flex-col gap-2">
      {acaoPrimaria && <button type="button" onClick={acaoPrimaria.onClick} className="h-10 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">{acaoPrimaria.rotulo}</button>}
      <button type="button" onClick={onSair} className="h-10 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[#F2F4F6]">Sair</button>
    </div>
  </div>
}

/** Card_Info_Details_Feedback (State=Open/Close, Device=Mobile): branco, raio 12, padding 16, gap 16; nome 16/24 Medium,
 *  "Colaborador(a)" e a data 12/16 #8B8B97 (gap 4) e o botão com arrow_drop_down (30px) que abre e fecha; aberto: caixa
 *  com borda #E1E7F8 raio 12 (padding 12) com o texto 14/20 e o anexo (Upload_Document) a 12px. */
export function CartaoRespostaFeedback({ nome, cargo = 'Colaborador(a)', data, texto, anexo, aberto, onAlternar, onAnexo }: {
  nome: string; cargo?: string; data: string; texto: string[]; anexo?: { nome: string; tamanho: string }; aberto: boolean; onAlternar: () => void; onAnexo?: () => void
}) {
  return <article className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <button type="button" onClick={onAlternar} aria-expanded={aberto} className="flex items-start gap-1.5 text-left">
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]">{nome}</span>
        <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{cargo}</span>
        <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{data}</span>
      </span>
      <span aria-hidden className="grid size-[30px] shrink-0 place-items-center rounded-full text-[#444655]"><IconSeta className="size-[18px]" />{/* Figma: a seta é a mesma aberto e fechado */}</span>
    </button>
    {aberto && <div className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] p-3">
      <div className="flex flex-col gap-5 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{texto.map((p, i) => <p key={i}>{p}</p>)}</div>
      {anexo && <button type="button" onClick={onAnexo} aria-label={`Abrir ${anexo.nome}`} className="text-left active:opacity-80"><DocumentoAnexado nome={anexo.nome} tamanho={anexo.tamanho} tipo="imagem" /></button>}
    </div>}
  </article>
}
