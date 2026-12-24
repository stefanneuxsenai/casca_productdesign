import { useState } from 'react'
import { CampoFiltroSelecao } from '../../design-system/componentes/agenda-busca'
import { ChipFiltro } from '../../design-system/componentes/chips'
import { ModalDesktop } from '../../design-system/componentes/modais-extras'
import type { StatusAtendimento } from '../dados/conversas'
import { opcoesUnidade } from '../dados/unidades'
import { rotuloStatusOperador, rotuloStatusTicket, situacoesFiltro, type StatusOperador } from '../dados/gestor'
import { BotaoRodape } from './gavetas'

// Filtros do painel do Gestor (app real: modal_filtro_chamados_widget.dart e modal_filtro_operadores_widget.dart), no mesmo modal de 432px
// do filtro do Operador:
//   Tickets    = Ordenar (Mais recentes, Mais antigas), Setor, Entidade e "Exibir" (Todos tickets ou uma situação, em chips).
//   Operadores = Setor, Entidade e "Exibir" (Todos, Online, Offline, Ausente).
// Unidade (lista vinda da API no app): só nos perfis Gestor DR (Figma "Modal - Filtro" 103977:17481 e "Modal - Filtro operador" 103977:17499), depois de Entidade.

export type FiltroTickets = { ordenar: 'recentes' | 'antigas'; setor: string; entidade: string; unidade: string; exibir: StatusAtendimento | 'todos' }
export const filtroTicketsPadrao: FiltroTickets = { ordenar: 'recentes', setor: 'todos', entidade: 'todas', unidade: 'todas', exibir: 'todos' }
export type FiltroOperadores = { setor: string; entidade: string; unidade: string; exibir: StatusOperador | 'todos' }
export const filtroOperadoresPadrao: FiltroOperadores = { setor: 'todos', entidade: 'todas', unidade: 'todas', exibir: 'todos' }
export const algumFiltro = <T extends object>(f: T, padrao: T) => JSON.stringify(f) !== JSON.stringify(padrao)

// Setor: só os setores habilitados no "Gerenciar Setores" do Gestor (`setores`); sem a lista, os quatro.
const todosSetores = ['Financeiro', 'Pedagógico', 'Secretaria', 'Supervisão']
const opcoesSetor = (setores = todosSetores) => [{ id: 'todos', rotulo: 'Todos' }, ...setores.map((s) => ({ id: s, rotulo: s }))]
const entidades = [{ id: 'todas', rotulo: 'Todas' }, { id: 'SENAI', rotulo: 'SENAI' }, { id: 'SESI', rotulo: 'SESI' }]

function Exibir<T extends string>({ opcoes, valor, onChange }: { opcoes: { id: T; rotulo: string }[]; valor: T; onChange: (v: T) => void }) {
  return <div className="flex flex-col gap-2"><p className="text-sm leading-5 font-medium text-[#15161F]">Exibir</p>
    <div className="flex flex-wrap gap-2">{opcoes.map((o) => <ChipFiltro key={o.id} rotulo={o.rotulo} selecionado={valor === o.id} onChange={() => onChange(o.id)} />)}</div></div>
}

function Rodape<T extends object>({ f, padrao, setF, onAplicar }: { f: T; padrao: T; setF: (f: T) => void; onAplicar: (f: T) => void }) {
  return <div className="mt-8 flex gap-2"><BotaoRodape desativado={!algumFiltro(f, padrao)} onClick={() => setF(padrao)}>Limpar filtro</BotaoRodape><BotaoRodape cheio onClick={() => onAplicar(f)}>Aplicar</BotaoRodape></div>
}

export function ModalFiltroTickets({ aberto, valor, onFechar, onAplicar, setores, dr }: { aberto: boolean; valor: FiltroTickets; onFechar: () => void; onAplicar: (f: FiltroTickets) => void; setores?: string[]; dr?: boolean }) {
  return <ModalDesktop aberto={aberto} onFechar={onFechar} titulo="Filtrar" tamanho="medio" menusParaFora className="flex flex-col gap-4">
    {aberto && <ConteudoTickets key={JSON.stringify(valor)} valor={valor} onAplicar={onAplicar} setores={setores} dr={dr} />}
  </ModalDesktop>
}
function ConteudoTickets({ valor, onAplicar, setores, dr }: { valor: FiltroTickets; onAplicar: (f: FiltroTickets) => void; setores?: string[]; dr?: boolean }) {
  const [f, setF] = useState(valor)
  return <>
    <CampoFiltroSelecao rotulo="Exibir status" valor={f.exibir} opcoes={[{ id: 'todos', rotulo: 'Todos atendimentos' }, ...situacoesFiltro.map((s) => ({ id: s as string, rotulo: rotuloStatusTicket[s] }))]} onChange={(v) => setF({ ...f, exibir: v as FiltroTickets['exibir'] })} />
    <CampoFiltroSelecao rotulo="Ordenar" valor={f.ordenar} opcoes={[{ id: 'recentes', rotulo: 'Padrão' }, { id: 'antigas', rotulo: 'Mais antigos' }]} onChange={(v) => setF({ ...f, ordenar: v as FiltroTickets['ordenar'] })} />
    <CampoFiltroSelecao rotulo="Entidade" valor={f.entidade} opcoes={entidades} onChange={(v) => setF({ ...f, entidade: v })} />
    {dr && <CampoFiltroSelecao rotulo="Unidade" valor={f.unidade} opcoes={opcoesUnidade} onChange={(v) => setF({ ...f, unidade: v })} />}
    <CampoFiltroSelecao rotulo="Setor" valor={f.setor} opcoes={opcoesSetor(setores)} onChange={(v) => setF({ ...f, setor: v })} />
    <Rodape f={f} padrao={filtroTicketsPadrao} setF={setF} onAplicar={onAplicar} />
  </>
}

export function ModalFiltroOperadores({ aberto, valor, onFechar, onAplicar, setores, dr }: { aberto: boolean; valor: FiltroOperadores; onFechar: () => void; onAplicar: (f: FiltroOperadores) => void; setores?: string[]; dr?: boolean }) {
  return <ModalDesktop aberto={aberto} onFechar={onFechar} titulo="Filtrar" tamanho="medio" menusParaFora className="flex flex-col gap-4">
    {aberto && <ConteudoOperadores key={JSON.stringify(valor)} valor={valor} onAplicar={onAplicar} setores={setores} dr={dr} />}
  </ModalDesktop>
}
function ConteudoOperadores({ valor, onAplicar, setores, dr }: { valor: FiltroOperadores; onAplicar: (f: FiltroOperadores) => void; setores?: string[]; dr?: boolean }) {
  const [f, setF] = useState(valor)
  const status: StatusOperador[] = ['online', 'offline', 'ausente']
  return <>
    <CampoFiltroSelecao rotulo="Setor" valor={f.setor} opcoes={opcoesSetor(setores)} onChange={(v) => setF({ ...f, setor: v })} />
    <CampoFiltroSelecao rotulo="Entidade" valor={f.entidade} opcoes={entidades} onChange={(v) => setF({ ...f, entidade: v })} />
    {dr && <CampoFiltroSelecao rotulo="Unidade" valor={f.unidade} opcoes={opcoesUnidade} onChange={(v) => setF({ ...f, unidade: v })} />}
    <Exibir opcoes={[{ id: 'todos' as const, rotulo: 'Todos' }, ...status.map((s) => ({ id: s, rotulo: rotuloStatusOperador[s] }))]} valor={f.exibir} onChange={(v) => setF({ ...f, exibir: v })} />
    <Rodape f={f} padrao={filtroOperadoresPadrao} setF={setF} onAplicar={onAplicar} />
  </>
}
