import { useMemo, useState, type ReactNode } from 'react'
import { avisarCentral } from './feedback-central'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import { cn } from '@/lib/utils'
import { BotaoIcone } from '../../design-system/componentes/acoes'
import { CampoFiltroSelecao } from '../../design-system/componentes/agenda-busca'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { BarraBusca } from '../../design-system/componentes/busca-educaui'
import { CaixaSelecao } from '../../design-system/componentes/caixa-selecao'
import { Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import { InterruptorEduca } from '../../design-system/componentes/perfil'
import { BotaoSegmentado } from '../../design-system/componentes/selecao'
import type { SetorAtendimento } from '../dados/conversas'
import { setoresAtendimento } from '../dados/destinatarios'
import { alternarOperador, salvarSetoresCentral, salvarSetoresOperador, useEstadoGestor, type SetorCentral } from '../dados/estado-gestor'
import type { EntidadeOperacao, OperadorGestor } from '../dados/gestor'
import { unidadeDe } from '../dados/unidades'
import { BotaoRodape, GavetaCentral } from './gavetas'
import { iconeSetor } from './painel-gestor'

// Gavetas de gestão do Gestor (570px; app real: coordenador/gerenciar_operadores, gerenciar_setores_operador e gerenciar_setores_gestor; homolog).
//   GavetaGerenciarOperadores = "Operadores" (Gerencie os setores de cada operador disponível): busca, filtro Todos operadores / Setor habilitado /
//                               Setor desabilitado, "OPERADORES n" e um cartão por operador com o interruptor (ligado = recebe atendimentos), as
//                               etiquetas "Setor (ENTIDADE)" e o "+" que abre o operador: cada setor com interruptor e, ligado, a Entidade
//                               (SENAI, SESI ou Ambos); Cancelar volta e Salvar mostra "Setores salvos!". O lápis das mensagens do operador
//                               abre direto a tela do operador (`operadorInicial`).
//   GavetaGerenciarSetores    = "Setores" (Habilite setores e entidades de operação): caixa de seleção por setor e a Entidade; Salvar exige ao
//                               menos um setor ("Habilite ao menos um setor para salvar.").

const entidades = [{ id: 'SENAI', rotulo: 'SENAI' }, { id: 'SESI', rotulo: 'SESI' }, { id: 'Ambos', rotulo: 'Ambos' }]
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function Cabecalho({ titulo, apoio }: { titulo: string; apoio: string }) {
  return <div className="flex flex-col gap-1"><h2 className="text-[28px] leading-9 !font-medium !text-[#15161F]">{titulo}</h2><p className="text-base leading-6 text-[#444655]">{apoio}</p></div>
}

/** Cartão de um setor: ícone e nome (na cor principal quando habilitado), o controle à direita e, habilitado, a Entidade. */
function CartaoSetor({ setor, habilitado, controle, entidade, onEntidade }: { setor: SetorAtendimento; habilitado: boolean; controle: ReactNode; entidade: EntidadeOperacao; onEntidade: (e: EntidadeOperacao) => void }) {
  const Icone = iconeSetor[setor]
  return <div className={cn('rounded-xl border', habilitado ? 'border-[var(--edu-p-600)]' : 'border-[#E1E7F8]')}>
    <div className="flex items-center gap-2 px-4 py-3">
      <Icone className={cn('size-5 shrink-0', habilitado ? 'text-[var(--edu-p-600)]' : 'text-[#444655]')} aria-hidden />
      <span className={cn('flex-1 text-lg leading-6 font-medium', habilitado ? 'text-[var(--edu-p-600)]' : 'text-[#15161F]')}>{setor}</span>
      {controle}
    </div>
    {habilitado && <div className="flex items-center gap-4 border-t border-[#E1E7F8] px-4 py-3">
      <span className="text-xs leading-4 font-medium text-[#15161F] uppercase">Entidade</span>
      <BotaoSegmentado segmentos={entidades} valor={entidade} onChange={(v) => onEntidade(v as EntidadeOperacao)} pequeno rotulo={`Entidade do setor ${setor}`} className="flex-1" />
    </div>}
  </div>
}

export function GavetaGerenciarOperadores({ aberto, onFechar, operadorInicial, dr }: { aberto: boolean; onFechar: () => void; operadorInicial?: string; dr?: boolean }) {
  const [rodada, setRodada] = useState(0)
  const fechar = () => { onFechar(); setRodada((r) => r + 1) }
  return <FluxoOperadores key={`${rodada}-${operadorInicial ?? ''}`} aberto={aberto} onFechar={fechar} operadorInicial={operadorInicial} dr={dr} />
}

function FluxoOperadores({ aberto, onFechar, operadorInicial, dr }: { aberto: boolean; onFechar: () => void; operadorInicial?: string; dr?: boolean }) {
  const { operadores } = useEstadoGestor()
  const [editando, setEditando] = useState<string | null>(operadorInicial ?? null)
  const operador = operadores.find((o) => o.id === editando)
  const [rascunho, setRascunho] = useState<OperadorGestor['setores'] | null>(operador ? operador.setores : null)
  const abrir = (o: OperadorGestor) => { setEditando(o.id); setRascunho(o.setores) }
  const voltar = () => { if (operadorInicial) return onFechar(); setEditando(null); setRascunho(null) }
  const salvar = () => {
    if (!operador || !rascunho) return
    salvarSetoresOperador(operador.id, rascunho)
    avisarCentral({ tipo: 'positivo', titulo: 'Setores salvos!' })
    voltar()
  }
  const rodape = operador && rascunho ? <div className="flex gap-2"><BotaoRodape onClick={voltar}>Cancelar</BotaoRodape><BotaoRodape cheio onClick={salvar}>Salvar</BotaoRodape></div> : undefined
  return <GavetaCentral aberto={aberto} onFechar={onFechar} titulo="Gerenciar operadores" rodape={rodape}>
    {operador && rascunho ? <SetoresDoOperador operador={operador} setores={rascunho} onChange={setRascunho} /> : <ListaOperadores operadores={operadores} onAbrir={abrir} dr={dr} />}
  </GavetaCentral>
}

function ListaOperadores({ operadores, onAbrir, dr }: { operadores: OperadorGestor[]; onAbrir: (o: OperadorGestor) => void; dr?: boolean }) {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('todos')
  const lista = useMemo(() => operadores.filter((o) => (!busca.trim() || normalizar(o.nome).includes(normalizar(busca.trim())))
    && (filtro === 'todos' || (filtro === 'habilitado') === o.ativo)), [operadores, busca, filtro])
  return <div className="flex flex-col gap-6">
    <Cabecalho titulo="Operadores" apoio="Gerencie os setores de cada operador disponível" />
    <div className="flex items-center gap-4">
      <BarraBusca valor={busca} onChange={setBusca} placeholder="Buscar operador" className="h-12 flex-1" />
      <CampoFiltroSelecao rotulo="Exibir" valor={filtro} opcoes={[{ id: 'todos', rotulo: 'Todos operadores' }, { id: 'habilitado', rotulo: 'Setor habilitado' }, { id: 'desabilitado', rotulo: 'Setor desabilitado' }]} onChange={setFiltro} className="w-[190px]" />
    </div>
    <section aria-label="Operadores" className="flex flex-col gap-3">
      <TituloListaConversas titulo="Operadores" numero={lista.length} semRecuo />
      {lista.length === 0 && <p className="py-6 text-center text-sm leading-5 text-[#444655]">Nenhum operador encontrado.</p>}
      {lista.map((o) => <div key={o.id} className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] p-4">
        <div className="flex items-center gap-3">
          <AvatarEdu tamanho="sm" tipo="usuario" />
          <span className="flex min-w-0 flex-1 flex-col"><span className="truncate text-lg leading-6 text-[#15161F]">{o.nome}</span>{dr && <span className="truncate text-xs leading-4 text-[#444655]">{unidadeDe(o.id)}</span>}</span>
          <InterruptorEduca ligado={o.ativo} onChange={(v) => alternarOperador(o.id, v)} rotulo={`${o.nome}: ${o.ativo ? 'recebe atendimentos' : 'não recebe atendimentos'}`} />
        </div>
        {o.ativo && <div className="flex items-center gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap gap-2">
            {o.setores.length === 0 && <span className="text-sm leading-5 text-[#444655]">Adicione setores</span>}
            {o.setores.map((s) => { const Icone = iconeSetor[s.setor]; return <Etiqueta key={s.setor} esquema="marca" tamanho="md" className="!font-normal"><Icone className="size-4" aria-hidden />{s.setor} ({s.entidade.toUpperCase()})</Etiqueta> })}
          </div>
          <BotaoIcone rotulo={`Gerenciar setores de ${o.nome}`} tamanho="pequeno" onClick={() => onAbrir(o)} icone={<IconAdicionar aria-hidden />} />
        </div>}
      </div>)}
    </section>
  </div>
}

function SetoresDoOperador({ operador, setores, onChange }: { operador: OperadorGestor; setores: OperadorGestor['setores']; onChange: (s: OperadorGestor['setores']) => void }) {
  const doSetor = (s: SetorAtendimento) => setores.find((x) => x.setor === s)
  const ligar = (s: SetorAtendimento, v: boolean) => onChange(v ? [...setores, { setor: s, entidade: 'SENAI' }] : setores.filter((x) => x.setor !== s))
  return <div className="flex flex-col gap-6">
    <div className="flex items-center gap-4"><AvatarEdu tamanho="bg" tipo="usuario" /><div className="min-w-0"><p className="text-[28px] leading-9 text-[#15161F]">{operador.nome}</p><p className="truncate text-base leading-6 text-[#444655]">{operador.email}</p></div></div>
    <p className="text-base leading-6 text-[#444655]">Habilite setores e entidades de operação</p>
    <section aria-label="Setores do operador" className="flex flex-col gap-3">
      <TituloListaConversas titulo="Habilitados" numero={setores.length} semRecuo />
      {setoresAtendimento.map((s) => { const atual = doSetor(s); return <CartaoSetor key={s} setor={s} habilitado={!!atual} entidade={atual?.entidade ?? 'SENAI'}
        onEntidade={(e) => onChange(setores.map((x) => x.setor === s ? { ...x, entidade: e } : x))}
        controle={<InterruptorEduca ligado={!!atual} onChange={(v) => ligar(s, v)} rotulo={`Setor ${s}`} />} /> })}
    </section>
  </div>
}

export function GavetaGerenciarSetores({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  const { setores } = useEstadoGestor()
  return <GavetaCentralSetores key={aberto ? 'aberto' : 'fechado'} aberto={aberto} onFechar={onFechar} inicial={setores} />
}

function GavetaCentralSetores({ aberto, onFechar, inicial }: { aberto: boolean; onFechar: () => void; inicial: SetorCentral[] }) {
  const [rascunho, setRascunho] = useState(inicial)
  const habilitados = rascunho.filter((s) => s.habilitado).length
  const mudar = (s: SetorAtendimento, m: Partial<SetorCentral>) => setRascunho(rascunho.map((x) => x.setor === s ? { ...x, ...m } : x))
  const salvar = () => {
    if (habilitados === 0) return avisarCentral({ tipo: 'negativo', titulo: 'Erro ao salvar', texto: 'Habilite ao menos um setor para salvar.' })
    salvarSetoresCentral(rascunho)
    avisarCentral({ tipo: 'positivo', titulo: 'Setores salvos!' })
    onFechar()
  }
  return <GavetaCentral aberto={aberto} onFechar={onFechar} titulo="Gerenciar Setores" rodape={<div className="flex gap-2"><BotaoRodape onClick={onFechar}>Cancelar</BotaoRodape><BotaoRodape cheio onClick={salvar}>Salvar</BotaoRodape></div>}>
    <div className="flex flex-col gap-6">
      <Cabecalho titulo="Setores" apoio="Habilite setores e entidades de operação" />
      <section aria-label="Setores da Central" className="flex flex-col gap-3">
        <TituloListaConversas titulo="Habilitados" numero={habilitados} semRecuo />
        {rascunho.map((s) => <CartaoSetor key={s.setor} setor={s.setor} habilitado={s.habilitado} entidade={s.entidade} onEntidade={(e) => mudar(s.setor, { entidade: e })}
          controle={<CaixaSelecao marcado={s.habilitado} onChange={(v) => mudar(s.setor, { habilitado: v })} rotulo={`Setor ${s.setor}`} />} />)}
      </section>
    </div>
  </GavetaCentral>
}
