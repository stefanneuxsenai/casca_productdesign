import { useMemo, useState } from 'react'
import { avisarCentral } from './feedback-central'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import IconGrupo from '~icons/material-symbols/group-outline-rounded'
import IconEditar from '~icons/material-symbols/edit-rounded'
import IconExcluir from '~icons/material-symbols/delete-rounded'
import { BotaoIcone } from '../../design-system/componentes/acoes'
import { BarraBusca } from '../../design-system/componentes/busca-educaui'
import { CaixaSelecao } from '../../design-system/componentes/caixa-selecao'
import { CampoTextoLongo } from '../../design-system/componentes/campos'
import { BotaoContorno } from '../../design-system/componentes/desempenho-conteudo'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { BarraEtapas } from '../../design-system/componentes/etapas'
import { ChipPilulaFiltro, ModalConfirmarDesktop, TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import { InterruptorEduca } from '../../design-system/componentes/perfil'
import { CampoSuspenso, OpcaoSuspensa } from '../../design-system/componentes/requerimentos-novo'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { camposFiltroGrupo, categoriasGrupo, excluirGrupo, novoIdGrupo, opcoesFiltroGrupo, participantesDasTurmas, salvarGrupo, turmasDoFiltro, useGruposTransmissao, type CategoriaGrupo, type FiltrosGrupo, type GrupoTransmissao } from '../dados/transmissao'
import { BotaoRodape, CampoRotulado, GavetaCentral } from './gavetas'

// Grupos de Transmissão do Gestor (gaveta de 570; app real: coordenador/grupos_transmissao, criar/editar/visualizar_grupo_transmissao e
// shared/grupo_transmissao; homolog "Grupos de Transmissão" no Acompanhamento). Uma gaveta com quatro telas:
//   Lista    = chips Seus grupos, Turmas, Diários e Agrupados SGN, "Buscar grupo" e um cartão por grupo (faixa #E1E7F8 com a ilustração de
//              grupo, nome, descrição, "Participantes: n", Ver grupo, editar e deletar) e "Adicionar grupo de transmissão" no rodapé.
//   Ver      = nome, descrição, "Detalhes do grupo" (Entidade, Unidade, Modalidade, Modalidade DN e Envio para responsáveis; "—" sem valor)
//              e "Participantes do grupo" com a contagem e a lista.
//   Criar    = 3 etapas: filtros (Entidade, Unidade, Modalidade, Modalidade DN, liberados em sequência), destinatários (Turma, busca,
//              "MARCAR TODAS AS TURMAS", uma caixa por turma e "Enviar para responsáveis") e nome/descrição; Concluir = "Grupo cadastrado!".
//   Editar   = 2 etapas: destinatários e dados ("Nome: …", trocar nome opcional); Concluir = "Grupo editado!".
// O X das telas internas volta para a lista, como no homolog. Deletar pede confirmação ("Deletar <grupo>").

type Tela = { tipo: 'lista' } | { tipo: 'ver'; id: string } | { tipo: 'criar' } | { tipo: 'editar'; id: string }
const traco = (v?: string) => v || '—'

export function GavetaGruposTransmissao({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  const grupos = useGruposTransmissao()
  const [tela, setTela] = useState<Tela>({ tipo: 'lista' })
  const [categoria, setCategoria] = useState<CategoriaGrupo>('personalizado')
  const [excluindo, setExcluindo] = useState<GrupoTransmissao | null>(null)
  const [sucesso, setSucesso] = useState<string | null>(null)
  const lista = () => setTela({ tipo: 'lista' })
  const fechar = () => { onFechar(); lista() }
  const grupo = 'id' in tela ? grupos.find((g) => g.id === tela.id) : undefined
  const concluir = (g: GrupoTransmissao, editado: boolean) => { salvarGrupo(g); setCategoria(g.categoria); lista(); setSucesso(editado ? 'Grupo editado!' : 'Grupo cadastrado!') }
  return <>
    {tela.tipo === 'lista' && <GavetaCentral aberto={aberto} onFechar={fechar} titulo="Grupo de Transmissão"
      rodape={<div className="flex"><BotaoRodape cheio onClick={() => setTela({ tipo: 'criar' })}><span className="inline-flex items-center gap-1"><IconAdicionar className="size-[18px]" aria-hidden />Adicionar grupo de transmissão</span></BotaoRodape></div>}>
      <Lista grupos={grupos} categoria={categoria} onCategoria={setCategoria} onVer={(g) => setTela({ tipo: 'ver', id: g.id })} onEditar={(g) => setTela({ tipo: 'editar', id: g.id })} onExcluir={setExcluindo} />
    </GavetaCentral>}
    {tela.tipo === 'ver' && grupo && <GavetaCentral aberto={aberto} onFechar={lista} titulo="Grupo de Transmissão"><VerGrupo grupo={grupo} /></GavetaCentral>}
    {tela.tipo === 'criar' && <FormularioGrupo aberto={aberto} onSair={lista} onConcluir={(g) => concluir(g, false)} />}
    {tela.tipo === 'editar' && grupo && <FormularioGrupo aberto={aberto} grupo={grupo} onSair={lista} onConcluir={(g) => concluir(g, true)} />}
    <ModalConfirmarDesktop estreito aberto={!!excluindo} titulo={`Deletar ${excluindo?.nome ?? ''}`} texto={<>Você tem certeza que deseja deletar o grupo <strong>{excluindo?.nome}</strong>?</>} rotuloConfirmar="Deletar"
      onFechar={() => setExcluindo(null)} onConfirmar={() => { if (excluindo) { excluirGrupo(excluindo.id); avisarCentral({ tipo: 'positivo', titulo: 'Grupo deletado!' }) } setExcluindo(null) }} />
    <DialogoSucesso aberto={!!sucesso} onFechar={() => setSucesso(null)} titulo={sucesso ?? ''} botaoOk />
  </>
}

/** Abas em chips e a lista de cartões; também usada na escolha do grupo da Nova transmissão (`selecionado`/`onSelecionar`). */
export function Lista({ grupos, categoria, onCategoria, onVer, onEditar, onExcluir, selecionado, onSelecionar, rotuloPersonalizado }: {
  /** Troca o rótulo da aba "Seus grupos" (Operador DR: "Grupos personalizados"). */
  rotuloPersonalizado?: string
  grupos: GrupoTransmissao[]; categoria: CategoriaGrupo; onCategoria: (c: CategoriaGrupo) => void; onVer?: (g: GrupoTransmissao) => void
  onEditar?: (g: GrupoTransmissao) => void; onExcluir?: (g: GrupoTransmissao) => void; selecionado?: string; onSelecionar?: (g: GrupoTransmissao) => void
}) {
  const [busca, setBusca] = useState('')
  const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const daAba = grupos.filter((g) => g.categoria === categoria && (!busca.trim() || normalizar(g.nome).includes(normalizar(busca.trim()))))
  return <div className="flex flex-col gap-6">
    <div className="flex flex-wrap gap-2">{categoriasGrupo.map((c) => <ChipPilulaFiltro key={c.id} rotulo={c.id === 'personalizado' && rotuloPersonalizado ? rotuloPersonalizado : c.rotulo} selecionado={categoria === c.id} onClick={() => onCategoria(c.id)} />)}</div>
    <BarraBusca valor={busca} onChange={setBusca} placeholder="Buscar grupo" className="h-12" />
    {daAba.length === 0
      ? <div className="flex flex-col items-center gap-4 py-8 text-center"><Ilustracao nome="vazio-pessoa" tamanho={150} /><p className="text-base leading-6 text-[#444655]">{busca.trim() ? 'Nenhum grupo encontrado' : categoria === 'personalizado' ? 'Nenhum grupo personalizado foi cadastrado' : 'Nenhum grupo encontrado'}</p></div>
      : <div className="flex flex-col gap-3">{daAba.map((g) => <CartaoGrupo key={g.id} grupo={g} onVer={onVer} onEditar={onEditar} onExcluir={onExcluir} selecionado={selecionado === g.id} onSelecionar={onSelecionar} />)}</div>}
  </div>
}

function CartaoGrupo({ grupo, onVer, onEditar, onExcluir, selecionado, onSelecionar }: { grupo: GrupoTransmissao; onVer?: (g: GrupoTransmissao) => void; onEditar?: (g: GrupoTransmissao) => void; onExcluir?: (g: GrupoTransmissao) => void; selecionado?: boolean; onSelecionar?: (g: GrupoTransmissao) => void }) {
  return <div className={selecionado ? 'flex overflow-hidden rounded-xl border-2 border-[var(--edu-p-600)]' : 'flex overflow-hidden rounded-xl border border-[#E1E7F8]'}>
    <div className="m-2 grid w-[78px] shrink-0 place-items-center rounded-lg bg-[#E1E7F8]"><Ilustracao nome="grupo" tamanho={64} /></div>
    <div className="flex min-w-0 flex-1 flex-col gap-1 py-3 pr-4 pl-2">
      <div className="flex items-start gap-2"><p className="min-w-0 flex-1 text-xl leading-7 font-medium text-[#15161F]">{grupo.nome}</p>{onSelecionar && <CaixaSelecao marcado={!!selecionado} onChange={() => onSelecionar(grupo)} rotulo={`Selecionar ${grupo.nome}`} />}</div>
      {grupo.descricao && <p className="text-base leading-6 text-[#444655]">{grupo.descricao}</p>}
      <p className="mt-auto pt-3 text-base leading-6 text-[#444655]">Participantes: {grupo.participantes.length}</p>
      {(onVer || onEditar || onExcluir) && <div className="flex items-center gap-2 pt-2">
        {onVer && <BotaoContorno icone={<IconGrupo aria-hidden />} onClick={() => onVer(grupo)} className="flex-1">Ver grupo</BotaoContorno>}
        {onEditar && <BotaoIcone rotulo={`Editar ${grupo.nome}`} onClick={() => onEditar(grupo)} icone={<IconEditar aria-hidden />} />}
        {onExcluir && <BotaoIcone rotulo={`Deletar ${grupo.nome}`} onClick={() => onExcluir(grupo)} icone={<IconExcluir aria-hidden />} />}
      </div>}
    </div>
  </div>
}

export function VerGrupo({ grupo }: { grupo: GrupoTransmissao }) {
  const linhas: [string, string][] = [['Entidade', traco(grupo.entidade)], ['Unidade', traco(grupo.unidade)], ['Modalidade', traco(grupo.modalidade)], ['Modalidade DN', traco(grupo.modalidadeDN)],
    ['Envio para responsáveis', grupo.enviarResponsaveis === undefined ? '—' : grupo.enviarResponsaveis ? 'Sim' : 'Não']]
  return <div className="flex flex-col gap-6">
    <div className="flex flex-col gap-2"><h2 className="text-[28px] leading-9 !font-medium !text-[#15161F]">{grupo.nome}</h2>{grupo.descricao && <p className="text-base leading-6 text-[#15161F]">{grupo.descricao}</p>}</div>
    <section aria-label="Detalhes do grupo" className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] px-4 py-3">
      <h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Detalhes do grupo</h3>
      <dl className="flex flex-col gap-1">{linhas.map(([r, v]) => <div key={r} className="flex justify-between gap-4 text-sm leading-6"><dt className="text-[#757687]">{r}</dt><dd className="text-[#15161F]">{v}</dd></div>)}</dl>
    </section>
    <section aria-label="Participantes do grupo" className="flex flex-col gap-3">
      <div className="flex items-center justify-between"><h3 className="text-xl leading-7 !font-normal !text-[#15161F]">Participantes do grupo</h3><span className="grid h-7 min-w-10 place-items-center rounded-full bg-[var(--edu-p-600)] px-2 text-base leading-6 text-white">{grupo.participantes.length}</span></div>
      {grupo.participantes.length === 0 ? <p className="text-sm leading-5 text-[#444655]">Nenhum participante encontrado</p>
        : <ul className="flex flex-col">{grupo.participantes.map((p, i) => <li key={`${p.nome}-${i}`} className="flex flex-col border-b border-[#E1E7F8] py-2"><span className="text-base leading-6 text-[#15161F]">{p.nome}</span><span className="text-xs leading-4 text-[#444655]">{p.turma ?? 'Sem subgrupo'}</span></li>)}</ul>}
    </section>
  </div>
}

function FormularioGrupo({ aberto, grupo, onSair, onConcluir }: { aberto: boolean; grupo?: GrupoTransmissao; onSair: () => void; onConcluir: (g: GrupoTransmissao) => void }) {
  const editar = !!grupo
  const total = editar ? 2 : 3
  const [etapa, setEtapa] = useState(1)
  const [filtros, setFiltros] = useState<FiltrosGrupo>({ entidade: grupo?.entidade, unidade: grupo?.unidade, modalidade: grupo?.modalidade, modalidadeDN: grupo?.modalidadeDN })
  const [turmas, setTurmas] = useState<string[]>(grupo?.turmas ?? [])
  const [responsaveis, setResponsaveis] = useState(grupo?.enviarResponsaveis ?? false)
  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState(grupo?.descricao ?? '')
  const etapaDestinatarios = editar ? 1 : 2
  const podeAvancar = etapa === 1 && !editar ? !!filtros.modalidadeDN : etapa === etapaDestinatarios ? turmas.length > 0 : editar || nome.trim() !== ''
  const concluir = () => onConcluir({
    id: grupo?.id ?? novoIdGrupo(), categoria: grupo?.categoria ?? 'personalizado', nome: editar ? (nome.trim() || grupo.nome) : nome.trim(), descricao: descricao.trim() || undefined,
    participantes: participantesDasTurmas(turmas), ...filtros, enviarResponsaveis: responsaveis, turmas,
  })
  const rodape = <div className="flex items-center gap-4">
    <BotaoRodape onClick={etapa === 1 ? onSair : () => setEtapa(etapa - 1)}>{etapa === 1 ? 'Cancelar' : 'Voltar'}</BotaoRodape>
    <BarraEtapas atual={etapa} total={total} rotulo="Etapas do grupo de transmissão" className="flex-1" />
    <BotaoRodape cheio desativado={!podeAvancar} onClick={() => etapa < total ? setEtapa(etapa + 1) : concluir()}>{etapa < total ? 'Próximo' : 'Concluir'}</BotaoRodape>
  </div>
  return <GavetaCentral aberto={aberto} onFechar={onSair} titulo={editar ? 'Grupo de avisos' : 'Grupo de Transmissão'} rodape={rodape}>
    {etapa === 1 && !editar && <EtapaFiltros filtros={filtros} onChange={setFiltros} />}
    {etapa === etapaDestinatarios && <EtapaDestinatarios filtros={filtros} titulo={editar ? 'Editar grupo de avisos' : 'Criar novo grupo de transmissão'} turmas={turmas} onTurmas={setTurmas} responsaveis={responsaveis} onResponsaveis={setResponsaveis} />}
    {etapa === total && <div className="flex flex-col gap-4">
      <h2 className="text-[28px] leading-9 !font-medium !text-[#15161F]">{editar ? 'Editar grupo de avisos' : 'Criar novo grupo de transmissão'}</h2>
      {editar && <p className="text-base leading-6 text-[#444655]">Nome: {grupo.nome}</p>}
      <p className="text-base leading-6 font-medium text-[#15161F]">{editar ? 'Trocar nome para o grupo' : 'Adicionar nome para o grupo'} <span className="font-normal text-[#444655]">{editar ? '(opcional)' : '(obrigatório)'}</span></p>
      <CampoRotulado rotulo="Nome do grupo" valor={nome} onChange={(v) => setNome(v.slice(0, 60))} placeholder="Digite aqui..." />
      <CampoTextoLongo rotulo="Descrição (opcional)" valor={descricao} onChange={setDescricao} placeholder="Informe uma breve descrição sobre o grupo" limite={150} rotuloFixo />
    </div>}
  </GavetaCentral>
}

function EtapaFiltros({ filtros, onChange }: { filtros: FiltrosGrupo; onChange: (f: FiltrosGrupo) => void }) {
  const rotulos = { entidade: 'Entidade', unidade: 'Unidade', modalidade: 'Modalidade', modalidadeDN: 'Modalidade DN' }
  const campos = camposFiltroGrupo.map((c) => [c, rotulos[c]] as const)
  const encontradas = turmasDoFiltro(filtros).length
  return <div className="flex flex-col gap-4">
    <h2 className="text-[28px] leading-9 !font-medium !text-[#15161F]">Criar novo grupo de transmissão</h2>
    {campos.map(([chave, rotulo], i) => {
      const liberado = i === 0 || !!filtros[campos[i - 1][0]]
      return <div key={chave} className={i > 0 ? 'flex flex-col gap-3 border-t border-[#E1E7F8] pt-4' : 'flex flex-col gap-3'}>
        <h3 className={liberado ? 'text-lg leading-6 !font-medium !text-[#15161F]' : 'text-lg leading-6 !font-medium !text-[#8B8B97]'}>{rotulo}</h3>
        <CampoSuspenso rotulo={rotulo} valor={filtros[chave]} placeholder="Selecione" desabilitado={!liberado}>
          {(fechar) => opcoesFiltroGrupo(chave, filtros).map((o) => <OpcaoSuspensa key={o} rotulo={o} selecionada={filtros[chave] === o} onClick={() => {
            // Trocar um filtro limpa os que vêm depois (o app recarrega as opções seguintes)
            const novo = { ...filtros, [chave]: o }
            campos.slice(i + 1).forEach(([c]) => { novo[c] = undefined })
            onChange(novo); fechar()
          }} />)}
        </CampoSuspenso>
      </div>
    })}
    <p aria-live="polite" className="text-sm leading-5 text-[#444655]">{encontradas === 1 ? '1 turma encontrada' : `${encontradas} turmas encontradas`}</p>
  </div>
}

function EtapaDestinatarios({ filtros, titulo, turmas, onTurmas, responsaveis, onResponsaveis }: { filtros: FiltrosGrupo; titulo: string; turmas: string[]; onTurmas: (t: string[]) => void; responsaveis: boolean; onResponsaveis: (v: boolean) => void }) {
  const [turma, setTurma] = useState<string>()
  const [busca, setBusca] = useState('')
  const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  // Só as turmas que batem com os filtros da etapa 1 (Entidade, Unidade, Modalidade e Modalidade DN)
  const doFiltro = useMemo(() => turmasDoFiltro(filtros), [filtros])
  const visiveis = useMemo(() => doFiltro.filter((t) => (!turma || t.id === turma) && (!busca.trim() || normalizar(t.nome).includes(normalizar(busca.trim())))), [doFiltro, turma, busca])
  const todas = visiveis.length > 0 && visiveis.every((t) => turmas.includes(t.id))
  const alternar = (id: string) => onTurmas(turmas.includes(id) ? turmas.filter((x) => x !== id) : [...turmas, id])
  return <div className="flex flex-col gap-4">
    <h2 className="text-[28px] leading-9 !font-medium !text-[#15161F]">{titulo}</h2>
    <div className="flex flex-col gap-3"><h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Turma</h3>
      <CampoSuspenso rotulo="Turma" valor={doFiltro.find((t) => t.id === turma)?.nome} placeholder="Selecione">
        {(fechar) => [{ id: '', nome: 'Todas as turmas' }, ...doFiltro].map((t) => <OpcaoSuspensa key={t.id} rotulo={t.nome} selecionada={(turma ?? '') === t.id} onClick={() => { setTurma(t.id || undefined); fechar() }} />)}
      </CampoSuspenso></div>
    <BarraBusca valor={busca} onChange={setBusca} placeholder="Buscar" className="h-12" />
    <div className="flex items-center justify-between gap-3 px-1">
      <TituloListaConversas titulo="Marcar todas as turmas" numero={visiveis.length} semRecuo />
      <CaixaSelecao marcado={todas} onChange={(v) => onTurmas(v ? [...new Set([...turmas, ...visiveis.map((t) => t.id)])] : turmas.filter((x) => !visiveis.some((t) => t.id === x)))} rotulo="Marcar todas as turmas" />
    </div>
    <div className="flex flex-col gap-2">{visiveis.map((t) => <label key={t.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E1E7F8] px-4 py-3">
      <span className="flex min-w-0 flex-1 flex-col"><span className="text-base leading-6 text-[#15161F]">{t.nome}</span><span className="text-xs leading-4 text-[#444655]">{t.estudantes.length} estudantes</span></span>
      <CaixaSelecao marcado={turmas.includes(t.id)} onChange={() => alternar(t.id)} rotulo={t.nome} />
    </label>)}</div>
    <div className="flex items-center gap-3 rounded-xl border border-[#E1E7F8] px-4 py-3">
      <span className="flex min-w-0 flex-1 flex-col"><span className="text-base leading-6 font-medium text-[#15161F]">Enviar para responsáveis</span><span className="text-xs leading-4 text-[#444655]">Todos os responsáveis cadastrados receberam os avisos</span></span>
      <InterruptorEduca ligado={responsaveis} onChange={onResponsaveis} rotulo="Enviar para responsáveis" />
    </div>
  </div>
}
