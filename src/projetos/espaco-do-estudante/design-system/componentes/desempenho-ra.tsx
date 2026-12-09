import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconLido from '~icons/material-symbols/done-all-rounded'
import IconEnviar from '~icons/material-symbols/send-rounded'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import { DocumentoAnexado } from './campos'
// Componentes da Recomposição de Aprendizagem (RA) e do PEI no Desempenho (Figma ↳ Estudante › Desempenho: RA 10497,
// Habilidade H1 10578 / 10547, envio 10643, PEI 10506 / 10527):
//   CartaoRa          = Card_Info_Details_Typesetting Type=Grades com habilidades: nome 16/24 Medium, "Criado em" e situação.
//   BlocoEnunciado    = enunciado da atividade: título 16/24 Bold, texto 14/20, "Anexos" e os arquivos.
//   HistoricoEnvios   = "Histórico de atividades enviadas": arquivos (Card_Info_File_Typesetting Type=File Info) com data.
//   ConversaRa        = histórico de mensagens: aviso, separadores de data, balões (Message_Type_Balloon) e campo de
//                       mensagem (Input_Message_Types "Só escrita"), que acrescenta a mensagem enviada.
//   ResumoEnvio       = Card_Summary_Details Type=Info Requirement: linhas rótulo 14/20 #8B8B97 e valor 14/20 Medium.
/** periodo: o app (ppe_component_list_widget) agrupa os RA por período e usa "Sem Período" quando não há. */
export type HabilidadeRa = { id: string; titulo: string; criadoEm: string; situacao: string; esquema: EsquemaEtiqueta; periodo?: string }
export function CartaoRa({ titulo, habilidades, onAbrir }: { titulo: string; habilidades: HabilidadeRa[]; onAbrir: (id: string) => void }) {
  return <section className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <h2 className="text-base leading-6 font-medium tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
    {[...new Set(habilidades.map((h) => h.periodo ?? 'Sem Período'))].map((periodo) => <div key={periodo} className="flex flex-col gap-2">
      <h3 className="text-sm leading-5 font-bold tracking-[0.3px] !text-[#444655]">{periodo}</h3>
      <div className="overflow-hidden rounded-xl border border-[#E1E7F8] [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
        {habilidades.filter((h) => (h.periodo ?? 'Sem Período') === periodo).map((h) => <button key={h.id} type="button" onClick={() => onAbrir(h.id)} className="flex w-full items-center gap-4 px-4 py-3 text-left active:bg-[#F8FAFC]">
          <span className="flex min-w-0 flex-1 flex-col"><span className="text-base leading-6 font-medium tracking-[0.2px] text-[#15161F]">{h.titulo}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">Criado em: {h.criadoEm}</span></span>
          <Etiqueta tamanho="md" esquema={h.esquema}>{h.situacao}</Etiqueta>
        </button>)}
      </div>
    </div>)}
  </section>
}

export function BlocoEnunciado({ titulo, texto, anexos }: { titulo: string; texto: ReactNode; anexos: { nome: string; tamanho: string }[] }) {
  return <section className="flex flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white p-3">
    <h3 className="text-base leading-6 font-bold tracking-[0.5px] !text-[#15161F]">{titulo}</h3>
    <div className="text-sm leading-5 tracking-[0.3px] text-[#15161F]">{texto}</div>
    <p className="text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">Anexos</p>
    {anexos.map((a) => <DocumentoAnexado key={a.nome} nome={a.nome} tamanho={a.tamanho} />)}
  </section>
}

export function HistoricoEnvios({ envios }: { envios: { nome: string; tamanho: string; data: string }[] }) {
  return <section className="flex flex-col gap-1 rounded-xl bg-white py-3">
    <h3 className="px-4 text-sm leading-5 font-bold tracking-[0.3px] !text-[#15161F]">Histórico de atividades enviadas</h3>
    <div className="[&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">{envios.map((e, i) => <div key={i} className="flex flex-col gap-2 px-4 py-3">
      <DocumentoAnexado nome={e.nome} tamanho={e.tamanho} />
      <div className="flex items-center justify-between gap-1.5 rounded-lg bg-[#F2F4F6] p-2 text-xs leading-4"><span className="tracking-[0.4px] text-[#8B8B97]">Data de Envio</span><span className="font-medium tracking-[0.5px] text-[#15161F]">{e.data}</span></div>
    </div>)}</div>
  </section>
}

export type MensagemRa = { id: string; autor?: string; papel?: string; texto: string; hora: string; lado: 'esquerda' | 'direita'; data?: string }
function Balao({ m }: { m: MensagemRa }) {
  const direita = m.lado === 'direita'
  return <div className={cn('flex py-1', direita ? 'justify-end pl-16' : 'pr-16')}>
    <div className={cn('flex w-full flex-col items-end gap-1 p-2', direita ? 'rounded-[12px_12px_4px_12px] bg-[var(--edu-p-600)] text-white' : 'rounded-[12px_12px_12px_4px] bg-white text-[#15161F]')}>
      <p className="w-full text-base leading-6 tracking-[0.5px]">{m.texto}</p>
      <p className={cn('flex w-full items-center justify-between gap-0.5 text-xs leading-4 tracking-[0.4px]', direita ? 'text-white/70' : 'text-[#8B8B97]')}><span>{m.hora}</span><IconLido className={cn('size-4', direita ? 'text-white/70' : 'text-[var(--edu-pal-blue-baby-700)]')} aria-label="Lida" /></p>
    </div>
  </div>
}
export function ConversaRa({ mensagens, aviso = 'O chat não é em tempo real. Aguarde a resposta. ' }: { mensagens: MensagemRa[]; aviso?: string }) {
  return <div className="flex flex-col gap-3">
    <p role="note" className="rounded-lg bg-[#FFE8CD] px-3 py-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">{aviso}</p>
    <div className="flex flex-col">{mensagens.map((m) => <div key={m.id}>
      {m.data && <div className="flex justify-center py-2"><span className="rounded-[28px] bg-white px-3 py-0.5 text-xs leading-4 tracking-[0.4px] text-[#444655]">{m.data}</span></div>}
      {m.autor && <p className="flex items-center gap-1 text-xs leading-4 font-bold tracking-[0.4px] text-[#444655]">{m.autor}{m.papel && <Etiqueta esquema="marca">{m.papel}</Etiqueta>}</p>}
      <Balao m={m} />
    </div>)}</div>
  </div>
}
/** Campo de mensagem do chat (Input_Message_Types "Só escrita"): pílula com contorno; Enter ou o botão enviam. */
export function CampoMensagem({ onEnviar }: { onEnviar: (texto: string) => void }) {
  const [texto, setTexto] = useState('')
  const enviar = () => { if (texto.trim()) { onEnviar(texto.trim()); setTexto('') } }
  return <form onSubmit={(e) => { e.preventDefault(); enviar() }} className="flex items-center gap-2 bg-white px-4 py-3">
    <label className="flex h-9 min-w-0 flex-1 items-center rounded-[28px] border border-[#E1E7F8] px-4">
      <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escrever mensagem" aria-label="Escrever mensagem" className="min-w-0 flex-1 bg-transparent text-sm leading-5 text-[#15161F] outline-none placeholder:text-[#757687]" />
    </label>
    {texto.trim() && <button type="submit" aria-label="Enviar mensagem" className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--edu-p-600)] text-white"><IconEnviar className="size-5" /></button>}
  </form>
}

export function ResumoEnvio({ linhas }: { linhas: { rotulo: string; valor: string }[] }) {
  return <dl className="flex w-full flex-col gap-2.5 rounded-lg bg-[#F2F4F6] px-4 py-3 text-sm leading-5">
    {linhas.map((l) => <div key={l.rotulo} className="flex items-center justify-between gap-3"><dt className="tracking-[0.3px] text-[#8B8B97]">{l.rotulo}</dt><dd className="text-right font-medium tracking-[0.1px] text-[#15161F]">{l.valor}</dd></div>)}
  </dl>
}
