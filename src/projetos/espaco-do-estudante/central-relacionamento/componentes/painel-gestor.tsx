import type { ComponentType, ReactNode, SVGProps } from 'react'
import IconFila from '~icons/material-symbols/chat-bubble-rounded'
import IconPedagogico from '~icons/material-symbols/school-rounded'
import IconSecretaria from '~icons/material-symbols/description-rounded'
import IconVer from '~icons/material-symbols/visibility-outline-rounded'
import IconOrdem from '~icons/material-symbols/expand-all-rounded'
import IconOrdemAsc from '~icons/material-symbols/keyboard-arrow-up-rounded'
import IconOrdemDesc from '~icons/material-symbols/keyboard-arrow-down-rounded'
import IconAtendimento from '~icons/material-symbols/chat-outline-rounded'
import IconResolvidos from '~icons/material-symbols/check-circle-outline-rounded'
import { cn } from '@/lib/utils'
import { BotaoIcone } from '../../design-system/componentes/acoes'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { Etiqueta, type EsquemaEtiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { IconeEduca } from '../../design-system/icones/icone-educa'
import type { SetorAtendimento, StatusAtendimento } from '../dados/conversas'
import { rotuloStatusOperador, rotuloStatusTicket, type OperadorGestor, type TicketGestor } from '../dados/gestor'

// Peças do painel de Acompanhamento do Gestor (app real: coordenador/components; homolog /coordenador/painel).
//   CartaoIndicador = Card_Links_Interactive Line data (103977:19397): borda #E1E7F8, raio 12, padding 12; Icon_Highlight Neutral sm (#F2F4F6,
//                     raio 4, padding 6, ícone azul de 18: chat_bubble, Money (carteira), school e description), título 12 SemiBold #444655,
//                     apoio 10 #8B8B97 e o número 28 Bold à direita.
//   TabelaTickets   = tabela "TICKETS": cabeçalho #E1E7F8, linhas #F8FAFC com divisória; Ação (olho), ID (etiqueta), Setor (ícone, nome
//                     na cor principal e a entidade), Assunto, Status (etiqueta pela situação), Data, Operador (avatar e nome, ou "Sem
//                     operador") e Requisitante.
//   CartaoOperador  = linha branca (raio 12): avatar, nome 20, setores separados por "•", etiqueta Online/Offline/Ausente e "Última vez
//                     online …"; à direita, os cartões Em atendimento (Atendimentos ativos) e Resolvidos (Atendimentos desativados) com 2 dígitos.

type Icone = ComponentType<SVGProps<SVGSVGElement>>
/** Financeiro = Money-filled do Figma (ícone próprio do EducaUI "menu-dinheiro"), no tamanho da classe recebida. */
export function IconFinanceiro({ className }: SVGProps<SVGSVGElement>) {
  return <IconeEduca nome="menu-dinheiro" className={className} style={{ width: '', height: '' }} />
}
/** Supervisão = documento com lupa do Figma (ícone próprio do EducaUI "menu-supervisao"). */
export function IconSupervisao({ className }: SVGProps<SVGSVGElement>) {
  return <IconeEduca nome="menu-supervisao" className={className} style={{ width: '', height: '' }} />
}
export const iconeSetor: Record<SetorAtendimento, Icone> = { Financeiro: IconFinanceiro, Pedagógico: IconPedagogico, Secretaria: IconSecretaria, Supervisão: IconSupervisao }
export const IconeFila = IconFila

/** Cartao de setor do topo (Figma Card_Links_Interactive, 210x94, padding 8/12): icone + nome + "N atendimentos"; abaixo o Resumo de status, com Em atendimento (ponto #107CD1), divisor de 1x40 e Em fila (ponto #FF961F). */
export function CartaoIndicador({ icone: Icone, titulo, emAtendimento, emFila }: { icone: Icone; titulo: string; emAtendimento: number; emFila: number }) {
  return <div className="flex min-w-0 flex-col gap-2 rounded-[12px] border border-[#E1E7F8] bg-white px-[11px] py-[7px]">
    <div className="flex items-center gap-2 pr-1">
      <span className="grid size-[30px] shrink-0 place-items-center rounded bg-[#F2F4F6] text-[var(--edu-p-600)]"><Icone className="size-[18px]" aria-hidden /></span>
      <span className="flex min-w-0 flex-1 flex-col"><span className="truncate text-xs leading-4 font-semibold text-[#444655]">{titulo}</span><span className="truncate text-[10px] leading-3 text-[#8B8B97]">{emAtendimento + emFila} atendimentos</span></span>
    </div>
    <div className="flex items-center gap-2.5">
      <ColunaStatus cor="#107CD1" rotulo="Em atendimento" valor={emAtendimento} />
      <span aria-hidden className="h-10 w-px shrink-0 bg-[#E1E7F8]" />
      <ColunaStatus cor="#FF961F" rotulo="Em fila" valor={emFila} className="flex-1" />
    </div>
  </div>
}
function ColunaStatus({ cor, rotulo, valor, className }: { cor: string; rotulo: string; valor: number; className?: string }) {
  return <div className={cn('flex min-w-0 flex-col items-center gap-0.5', className)}>
    <span className="flex items-center gap-1 text-[10px] leading-3 whitespace-nowrap text-[#15161F]"><span aria-hidden className="size-1.5 shrink-0 rounded-full" style={{ background: cor }} />{rotulo}</span>
    <span className="text-base leading-6 font-bold text-[#15161F] tabular-nums">{valor}</span>
  </div>
}export const esquemaStatusTicket: Record<StatusAtendimento, EsquemaEtiqueta> = {
  aberto: 'aviso', em_atendimento: 'info', aguardando_retorno: 'info', encerramento_solicitado: 'neutro', resolvido: 'positivo', fechado: 'neutro',
}

/** Colunas que ordenam (Figma "Table Tickets" 100795:177036: Setor, Status, Data e Operador têm o ícone expand_all ao lado do título). */
export type ColunaOrdenavel = 'setor' | 'status' | 'data' | 'operador'
export type OrdemTabela = { coluna: ColunaOrdenavel; direcao: 'asc' | 'desc' }
const colunasOrdenaveis: Record<string, ColunaOrdenavel> = { Setor: 'setor', Status: 'status', Data: 'data', Operador: 'operador' }
/** Ciclo do clique no título: crescente, decrescente e sem ordem (volta à ordem do filtro). */
export const proximaOrdem = (atual: OrdemTabela | null, coluna: ColunaOrdenavel): OrdemTabela | null =>
  atual?.coluna !== coluna ? { coluna, direcao: 'asc' } : atual.direcao === 'asc' ? { coluna, direcao: 'desc' } : null

export function TabelaTickets({ tickets, onVisualizar, ordem, onOrdenar }: { tickets: TicketGestor[]; onVisualizar: (id: number) => void; ordem?: OrdemTabela | null; onOrdenar?: (coluna: ColunaOrdenavel) => void }) {
  const th = 'px-4 py-4 text-left text-base leading-6 font-medium text-[#15161F]'
  return <div className="overflow-hidden rounded-t-xl">
    <table className="w-full table-fixed border-collapse">
      <colgroup><col className="w-[6%]" /><col className="w-[7%]" /><col className="w-[12%]" /><col className="w-[17%]" /><col className="w-[17%]" /><col className="w-[10%]" /><col className="w-[17%]" /><col className="w-[14%]" /></colgroup>
      <thead className="bg-[#E1E7F8]"><tr>{['Ação', 'ID', 'Setor', 'Assunto', 'Status', 'Data', 'Operador', 'Requisitante'].map((c) => {
        const coluna = onOrdenar ? colunasOrdenaveis[c] : undefined
        if (!coluna) return <th key={c} scope="col" className={th}>{c}</th>
        const atual = ordem?.coluna === coluna ? ordem.direcao : null
        const Seta = atual === 'asc' ? IconOrdemAsc : atual === 'desc' ? IconOrdemDesc : IconOrdem
        return <th key={c} scope="col" className={th} aria-sort={atual === 'asc' ? 'ascending' : atual === 'desc' ? 'descending' : 'none'}>
          <button type="button" onClick={() => onOrdenar?.(coluna)} aria-label={`Ordenar por ${c}`} className="-my-1 -ml-1 flex items-center gap-2 rounded-md py-1 pl-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">{c}<Seta className={cn('size-6 shrink-0', atual ? 'text-[var(--edu-p-600)]' : 'text-[#444655]')} aria-hidden /></button>
        </th>
      })}</tr></thead>
      <tbody>
        {tickets.length === 0 && <tr><td colSpan={8} className="bg-[#F8FAFC] px-4 py-10 text-center text-sm leading-5 text-[#444655]">Nenhum atendimento disponível</td></tr>}
        {tickets.map((t) => {
          const Icone = iconeSetor[t.setor]
          return <tr key={t.id} className="border-b border-[#E1E7F8] bg-[#F8FAFC] text-base leading-6 text-[#15161F]">
            <td className="px-4 py-3"><BotaoIcone rotulo={`Visualizar chamado #${t.id}`} onClick={() => onVisualizar(t.id)} icone={<IconVer aria-hidden />} /></td>
            <td className="px-4 py-3"><Etiqueta esquema="marca" tamanho="md" className="!font-normal">#{t.id}</Etiqueta></td>
            <td className="px-4 py-3"><span className="flex items-center gap-2 font-medium text-[var(--edu-p-600)]"><Icone className="size-6 shrink-0" aria-hidden />{t.setor}</span><span className="block text-sm leading-5 text-[#444655]">{t.entidade}</span></td>
            <td className="truncate px-4 py-3">{t.assunto}</td>
            <td className="px-4 py-3"><Etiqueta esquema={esquemaStatusTicket[t.status]} tamanho="md" className="!font-normal whitespace-nowrap">{rotuloStatusTicket[t.status]}</Etiqueta></td>
            <td className="px-4 py-3 tabular-nums">{t.data}</td>
            <td className="px-4 py-3">{t.operador
              ? <span className="flex min-w-0 items-center gap-3"><AvatarEdu tamanho="md" tipo="usuario" /><span className="truncate">{t.operador}</span></span>
              : <span className="text-[#444655]">Sem operador</span>}</td>
            <td className="truncate px-4 py-3">{t.requisitante}</td>
          </tr>
        })}
      </tbody>
    </table>
  </div>
}

const esquemaStatusOperador = { online: 'positivo', offline: 'perigo', ausente: 'aviso' } as const

function NumeroOperador({ icone: Icone, titulo, apoio, valor }: { icone: Icone; titulo: string; apoio: string; valor: number }) {
  return <div className="flex flex-1 items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F2F4F6] text-[var(--edu-p-600)]"><Icone className="size-5" aria-hidden /></span>
    <span className="flex min-w-0 flex-1 flex-col"><span className="truncate text-sm leading-5 font-medium text-[#15161F]">{titulo}</span><span className="truncate text-[11px] leading-4 text-[#444655]">{apoio}</span></span>
    <span className="text-[32px] leading-10 text-[#15161F] tabular-nums">{String(valor).padStart(2, '0')}</span>
  </div>
}

/** `unidade` (só nos perfis DR, Figma "Geral - Operadores" 103977:17121): linha 12/16 entre o nome e os setores. */
export function CartaoOperador({ operador, onClick, unidade }: { operador: OperadorGestor; onClick: () => void; unidade?: string }) {
  const o = operador
  return <div role="group" aria-label={o.nome} className="flex items-stretch overflow-hidden rounded-xl bg-white">
    <button type="button" onClick={onClick} className="flex min-w-0 flex-1 items-center gap-4 px-5 py-4 text-left outline-none hover:bg-[#F8FAFC] focus-visible:bg-[#F8FAFC]">
      <AvatarEdu tamanho="md" tipo="usuario" className="size-10" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-xl leading-7 text-[#15161F]">{o.nome}</span>
        {unidade && <span className="truncate text-xs leading-4 text-[#444655]">{unidade}</span>}
        <span className="truncate text-sm leading-5 text-[#444655]">{o.setores.map((s) => s.setor).join(' • ') || 'Sem setor'}</span>
        {o.status === 'offline' && o.ultimaVez && <span className="text-xs leading-4 text-[#8B8B97]">Última vez online {o.ultimaVez}</span>}
      </span>
      <Etiqueta esquema={esquemaStatusOperador[o.status]} tamanho="md">{rotuloStatusOperador[o.status]}</Etiqueta>
    </button>
    <div className="flex w-[48%] shrink-0 gap-3 border-l border-[#E1E7F8] p-4">
      <NumeroOperador icone={IconAtendimento} titulo="Em atendimento" apoio="Atendimentos ativos" valor={o.emAtendimento} />
      <NumeroOperador icone={IconResolvidos} titulo="Resolvidos" apoio="Atendimentos desativados" valor={o.resolvidos} />
    </div>
  </div>
}

/** Cartão branco do topo do painel (raio 16) com o título e as ações. */
export function CabecalhoPainel({ titulo, acoes, children }: { titulo: string; acoes?: ReactNode; children?: ReactNode }) {
  return <section className={cn('flex flex-col gap-2 rounded-[16px] bg-white px-6 pt-4')}>
    <div className="flex min-h-[44px] items-center justify-between gap-3 pb-2"><h1 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</h1><div className="flex items-center gap-3">{acoes}</div></div>
    {children}
  </section>
}
