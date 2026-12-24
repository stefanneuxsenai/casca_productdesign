import { useMemo, useState } from 'react'
import { avisarCentral } from './feedback-central'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import IconVer from '~icons/material-symbols/visibility-outline-rounded'
import IconEditar from '~icons/material-symbols/edit-rounded'
import IconExcluir from '~icons/material-symbols/delete-rounded'
import IconGrupo from '~icons/material-symbols/group-outline-rounded'
import { BotaoIcone } from '../../design-system/componentes/acoes'
import { CampoFiltroSelecao } from '../../design-system/componentes/agenda-busca'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { BarraBusca } from '../../design-system/componentes/busca-educaui'
import { CampoTextoLongo, EnvioArquivo } from '../../design-system/componentes/campos'
import { BotaoCheio, BotaoContorno, Etiqueta, type EsquemaEtiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { CampoHorario } from '../../design-system/componentes/medicamentos'
import { ModalConfirmarDesktop, TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import { CampoData } from '../../design-system/componentes/requerimentos-servico'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { dataBr, deletarTransmissao, rotuloStatusTransmissao, salvarTransmissao, useGruposTransmissao, useTransmissoes, type CategoriaGrupo, type StatusTransmissao, type Transmissao } from '../dados/transmissao'
import { BotaoRodape, GavetaCentral } from './gavetas'
import { useDR } from '../dr'
import { Lista as ListaGrupos, VerGrupo } from './grupos-transmissao'
import { formatosAnexoCentral } from './transferir-conversa'

// Lista de transmissão (app real: operador/lista_transmissao, coordenador/lista_transmissao e shared/transmissao; não aparece no homolog para a
// conta de teste, então segue o código). Página de até 1164px: cabeçalho com voltar, "Lista de transmissão" e "Adicionar transmissão" (só o
// Operador; o Gestor vê a lista de um operador, com o perfil dele embaixo do título), "Buscar transmissão", Exibir (Todos, Programado,
// Enviado, Deletado), "TRANSMISSÕES n" e a tabela: Ação (Visualizar; Editar e Deletar só em programadas), ID, Grupo de Transmissão,
// Participantes, Mensagem, Data, Hora e Status.
// Gavetas de 570: Nova/Editar transmissão (grupo escolhido entre as 4 abas, só um por vez; mensagem, anexo, data e hora de envio) e
// Visualizar (grupo, Detalhes de envio, mensagem e participantes). Deletar pede confirmação e a transmissão passa a "Deletado".

const esquemaStatus: Record<StatusTransmissao, EsquemaEtiqueta> = { programado: 'info', enviado: 'positivo', deletado: 'perigo' }
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function ListaTransmissao({ autor, onVoltar, podeAdicionar, perfil }: { autor: string; onVoltar: () => void; podeAdicionar?: boolean; perfil?: { nome: string; setores: string[] } }) {
  const todas = useTransmissoes()
  const [busca, setBusca] = useState('')
  const [exibir, setExibir] = useState<StatusTransmissao | 'todos'>('todos')
  const [gaveta, setGaveta] = useState<{ tipo: 'nova' } | { tipo: 'editar' | 'ver'; t: Transmissao } | null>(null)
  const [excluindo, setExcluindo] = useState<Transmissao | null>(null)
  const lista = useMemo(() => todas.filter((t) => t.autor === autor && (exibir === 'todos' || t.status === exibir)
    && (!busca.trim() || [String(t.id), t.grupoNome, t.mensagem].some((c) => normalizar(c).includes(normalizar(busca.trim().replace(/^#/, '')))))), [todas, autor, exibir, busca])
  return <div className="mx-auto flex w-full max-w-[1164px] flex-col gap-6 p-8">
    <section className="flex flex-col gap-4 rounded-2xl bg-white px-8 py-6">
      <div className="flex items-center gap-4">
        <BotaoIcone rotulo="Voltar" tamanho="medio" onClick={onVoltar} icone={<IconVoltar aria-hidden />} />
        <h1 className="flex-1 text-[28px] leading-9 !font-normal !text-[#15161F]">Lista de transmissão</h1>
        {podeAdicionar && <BotaoCheio onClick={() => setGaveta({ tipo: 'nova' })} className="gap-1 [&_svg]:size-[18px]"><IconAdicionar aria-hidden />Adicionar transmissão</BotaoCheio>}
      </div>
      {perfil && <div className="flex items-center gap-4 border-t border-[#E1E7F8] pt-4"><AvatarEdu tamanho="bg" tipo="usuario" /><div><p className="text-xl leading-7 text-[#15161F]">{perfil.nome}</p><p className="text-sm leading-5 text-[#444655]">{perfil.setores.join(' • ') || 'Sem setor'}</p></div></div>}
    </section>
    <div className="flex items-center justify-between gap-4">
      <BarraBusca valor={busca} onChange={setBusca} placeholder="Buscar transmissão" grande className="h-12 max-w-[590px] border border-[#757687]" />
      <CampoFiltroSelecao rotulo="Exibir" valor={exibir} opcoes={[{ id: 'todos', rotulo: 'Todos' }, { id: 'programado', rotulo: 'Programado' }, { id: 'enviado', rotulo: 'Enviado' }, { id: 'deletado', rotulo: 'Deletado' }]} onChange={(v) => setExibir(v as typeof exibir)} className="w-[246px]" />
    </div>
    <TituloListaConversas titulo="Transmissões" numero={lista.length} semRecuo />
    {lista.length === 0
      ? <div className="flex flex-col items-center gap-4 rounded-xl bg-white py-12"><Ilustracao nome="vazio-registro" tamanho={164} /><p className="text-base leading-6 text-[#444655]">Nenhuma transmissão cadastrada</p></div>
      : <TabelaTransmissoes transmissoes={lista} onVer={(t) => setGaveta({ tipo: 'ver', t })} onEditar={(t) => setGaveta({ tipo: 'editar', t })} onDeletar={setExcluindo} />}
    <GavetaTransmissao key={gaveta?.tipo === 'editar' ? `e${gaveta.t.id}` : gaveta?.tipo ?? 'x'} aberto={gaveta?.tipo === 'nova' || gaveta?.tipo === 'editar'} transmissao={gaveta?.tipo === 'editar' ? gaveta.t : undefined} autor={autor} onFechar={() => setGaveta(null)} />
    <GavetaVisualizarTransmissao transmissao={gaveta?.tipo === 'ver' ? gaveta.t : null} onFechar={() => setGaveta(null)} />
    <ModalConfirmarDesktop estreito aberto={!!excluindo} titulo={`Deletar transmissão #${excluindo?.id ?? ''}`} texto={<>Você tem certeza que deseja deletar a transmissão para o grupo <strong>{excluindo?.grupoNome}</strong>?</>} rotuloConfirmar="Deletar"
      onFechar={() => setExcluindo(null)} onConfirmar={() => { if (excluindo) { deletarTransmissao(excluindo.id); avisarCentral({ tipo: 'positivo', titulo: 'Transmissão deletada!' }) } setExcluindo(null) }} />
  </div>
}

function TabelaTransmissoes({ transmissoes, onVer, onEditar, onDeletar }: { transmissoes: Transmissao[]; onVer: (t: Transmissao) => void; onEditar: (t: Transmissao) => void; onDeletar: (t: Transmissao) => void }) {
  const th = 'px-4 py-4 text-left text-base leading-6 font-medium text-[#15161F]'
  return <div className="overflow-hidden rounded-t-xl">
    <table className="w-full table-fixed border-collapse">
      <colgroup><col className="w-[15%]" /><col className="w-[8%]" /><col className="w-[17%]" /><col className="w-[10%]" /><col className="w-[22%]" /><col className="w-[10%]" /><col className="w-[7%]" /><col className="w-[11%]" /></colgroup>
      <thead className="bg-[#E1E7F8]"><tr>{['Ação', 'ID', 'Grupo de Transmissão', 'Participantes', 'Mensagem', 'Data', 'Hora', 'Status'].map((c) => <th key={c} scope="col" className={th}>{c}</th>)}</tr></thead>
      <tbody>{transmissoes.map((t) => <tr key={t.id} className="border-b border-[#E1E7F8] bg-[#F8FAFC] text-base leading-6 text-[#15161F]">
        <td className="px-4 py-3"><div className="flex gap-2">
          <BotaoIcone rotulo={`Visualizar transmissão #${t.id}`} onClick={() => onVer(t)} icone={<IconVer aria-hidden />} />
          {t.status === 'programado' && <><BotaoIcone rotulo={`Editar transmissão #${t.id}`} onClick={() => onEditar(t)} icone={<IconEditar aria-hidden />} /><BotaoIcone rotulo={`Deletar transmissão #${t.id}`} onClick={() => onDeletar(t)} icone={<IconExcluir aria-hidden />} /></>}
        </div></td>
        <td className="px-4 py-3"><Etiqueta esquema="marca" tamanho="md" className="!font-normal">#{t.id}</Etiqueta></td>
        <td className="truncate px-4 py-3">{t.grupoNome}</td>
        <td className="px-4 py-3 tabular-nums">{t.participantes}</td>
        <td className="truncate px-4 py-3">{t.mensagem}</td>
        <td className="px-4 py-3 tabular-nums">{dataBr(t.data)}</td>
        <td className="px-4 py-3 tabular-nums">{t.hora}</td>
        <td className="px-4 py-3"><Etiqueta esquema={esquemaStatus[t.status]} tamanho="md" className="!font-normal">{rotuloStatusTransmissao[t.status]}</Etiqueta></td>
      </tr>)}</tbody>
    </table>
  </div>
}

function CartaoGrupoEscolhido({ nome, participantes, onVer }: { nome: string; participantes: number; onVer?: () => void }) {
  return <div className="flex items-center gap-3 rounded-xl border border-[#E1E7F8] p-3">
    <div className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#E1E7F8]"><Ilustracao nome="grupo" tamanho={44} /></div>
    <div className="min-w-0 flex-1"><p className="truncate text-base leading-6 font-medium text-[#15161F]">{nome}</p><p className="text-sm leading-5 text-[#444655]">Participantes: {participantes}</p></div>
    {onVer && <BotaoContorno icone={<IconGrupo aria-hidden />} onClick={onVer}>Visualizar Grupo</BotaoContorno>}
  </div>
}

function GavetaTransmissao({ aberto, transmissao, autor, onFechar }: { aberto: boolean; transmissao?: Transmissao; autor: string; onFechar: () => void }) {
  const grupos = useGruposTransmissao()
  const dr = useDR()
  const editar = !!transmissao
  const [tela, setTela] = useState<'form' | 'escolher' | 'ver-grupo'>('form')
  const [grupoId, setGrupoId] = useState(transmissao?.grupoId)
  const [rascunhoGrupo, setRascunhoGrupo] = useState(transmissao?.grupoId)
  const [categoria, setCategoria] = useState<CategoriaGrupo>('personalizado')
  const [mensagem, setMensagem] = useState(transmissao?.mensagem ?? '')
  const [data, setData] = useState(transmissao?.data ?? '')
  const [hora, setHora] = useState(transmissao?.hora ?? '')
  const grupo = grupos.find((g) => g.id === grupoId)
  const pronto = !!grupo && mensagem.trim() !== '' && !!data && !!hora
  const salvar = () => {
    if (!grupo) return
    salvarTransmissao({ id: transmissao?.id, grupoId: grupo.id, grupoNome: grupo.nome, participantes: grupo.participantes.length, mensagem: mensagem.trim(), data, hora, status: 'programado', autor })
    avisarCentral({ tipo: 'positivo', titulo: editar ? 'Transmissão atualizada!' : 'Transmissão salva!' })
    onFechar()
  }
  const titulo = editar ? 'Editar transmissão' : 'Nova transmissão'
  if (tela === 'escolher') return <GavetaCentral aberto={aberto} onFechar={() => setTela('form')} titulo="Grupo de Transmissão"
    rodape={<div className="flex"><BotaoRodape cheio desativado={!rascunhoGrupo} onClick={() => { setGrupoId(rascunhoGrupo); setTela('form') }}>Salvar</BotaoRodape></div>}>
    <div className="flex flex-col gap-4">
      <div className="rounded-xl bg-[#D6EDFF] px-4 py-3 text-sm leading-5 text-[#003C6B]"><p className="font-medium">Seleção limitada a um grupo</p><p>Você pode selecionar somente um grupo, mesmo navegando entre diferentes abas.</p></div>
      <ListaGrupos rotuloPersonalizado={dr ? 'Grupos personalizados' : undefined} grupos={grupos} categoria={categoria} onCategoria={setCategoria} selecionado={rascunhoGrupo} onSelecionar={(g) => setRascunhoGrupo(g.id)} />
    </div>
  </GavetaCentral>
  if (tela === 'ver-grupo' && grupo) return <GavetaCentral aberto={aberto} onFechar={() => setTela('form')} titulo="Visualizar Grupo"><VerGrupo grupo={grupo} /></GavetaCentral>
  return <GavetaCentral aberto={aberto} onFechar={onFechar} titulo={titulo}
    rodape={<div className="flex gap-2"><BotaoRodape onClick={onFechar}>Cancelar</BotaoRodape><BotaoRodape cheio desativado={!pronto} onClick={salvar}>Salvar</BotaoRodape></div>}>
    <div className="flex flex-col gap-6">
      <h2 className="text-[28px] leading-9 !font-medium !text-[#15161F]">{editar ? 'Editar transmissão' : 'Criar nova transmissão'}</h2>
      <section aria-label="Grupo de transmissão" className="flex flex-col gap-3">
        <h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Grupo de transmissão</h3>
        {grupo ? <CartaoGrupoEscolhido nome={grupo.nome} participantes={grupo.participantes.length} onVer={() => setTela('ver-grupo')} />
          : <p className="text-sm leading-5 text-[#444655]">Selecione um grupo de personalizado, turma, diário ou do agrupador</p>}
        <BotaoContorno icone={<IconGrupo aria-hidden />} onClick={() => { setRascunhoGrupo(grupoId); setTela('escolher') }} className="w-full">{grupo ? 'Trocar grupo' : 'Selecionar grupo'}</BotaoContorno>
      </section>
      <section aria-label="Mensagem" className="flex flex-col gap-3">
        <h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Configure a mensagem para a transmissão</h3>
        <CampoTextoLongo rotulo="Mensagem" valor={mensagem} onChange={setMensagem} placeholder="Digite aqui..." limite={500} rotuloFixo />
      </section>
      <section aria-label="Anexo" className="flex flex-col gap-3">
        <h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Inserir Anexo (opcional)</h3>
        <EnvioArquivo rotuloBotao="Escolher arquivo" formatos={formatosAnexoCentral} multiplos={false} />
      </section>
      <section aria-label="Data de envio" className="grid grid-cols-2 gap-4">
        <CampoData rotulo="Data de envio" valor={data} onChange={setData} />
        <CampoHorario rotulo="Hora" valor={hora} onChange={setHora} />
      </section>
    </div>
  </GavetaCentral>
}

function GavetaVisualizarTransmissao({ transmissao, onFechar }: { transmissao: Transmissao | null; onFechar: () => void }) {
  const grupos = useGruposTransmissao()
  const grupo = transmissao && grupos.find((g) => g.id === transmissao.grupoId)
  return <GavetaCentral aberto={!!transmissao} onFechar={onFechar} titulo={`#${transmissao?.id ?? ''} Transmissão`}>
    {transmissao && <div className="flex flex-col gap-6">
      <section aria-label="Grupo de Transmissão" className="flex flex-col gap-3"><h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Grupo de Transmissão</h3><CartaoGrupoEscolhido nome={transmissao.grupoNome} participantes={transmissao.participantes} /></section>
      <section aria-label="Detalhes de envio" className="flex flex-col gap-2 rounded-xl border border-[#E1E7F8] px-4 py-3">
        <div className="flex items-center justify-between"><h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Detalhes de envio</h3><Etiqueta esquema={esquemaStatus[transmissao.status]}>{rotuloStatusTransmissao[transmissao.status]}</Etiqueta></div>
        <dl className="flex flex-col gap-1 text-sm leading-6"><div className="flex justify-between"><dt className="text-[#757687]">Data</dt><dd>{dataBr(transmissao.data)}</dd></div><div className="flex justify-between"><dt className="text-[#757687]">Horário</dt><dd>{transmissao.hora}</dd></div></dl>
      </section>
      <section aria-label="Mensagem" className="flex flex-col gap-2"><h3 className="text-lg leading-6 !font-medium !text-[#15161F]">Mensagem</h3><p className="rounded-lg bg-[#F2F4F6] px-3 py-2 text-base leading-6 whitespace-pre-wrap text-[#15161F]">{transmissao.mensagem}</p></section>
      {grupo && <section aria-label="Participantes do grupo" className="flex flex-col gap-2">
        <div className="flex items-center justify-between"><h3 className="text-xl leading-7 !font-normal !text-[#15161F]">Participantes do grupo</h3><span className="grid h-7 min-w-10 place-items-center rounded-full bg-[var(--edu-p-600)] px-2 text-base leading-6 text-white">{grupo.participantes.length}</span></div>
        <ul>{grupo.participantes.map((p, i) => <li key={`${p.nome}-${i}`} className="flex flex-col border-b border-[#E1E7F8] py-2"><span className="text-base leading-6 text-[#15161F]">{p.nome}</span><span className="text-xs leading-4 text-[#444655]">{p.turma ?? 'Sem turma'}</span></li>)}</ul>
      </section>}
    </div>}
  </GavetaCentral>
}
