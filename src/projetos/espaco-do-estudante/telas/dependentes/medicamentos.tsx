import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EtapaDependente, TopoDependente } from './etapa'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraAcoes } from '../../design-system/componentes/desempenho-conteudo'
import { AvisoInfo } from '../../design-system/componentes/financeiro'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { CampoTextoLongo } from '../../design-system/componentes/campos'
import { CaixaSelecao } from '../../design-system/componentes/caixa-selecao'
import { InterruptorEduca } from '../../design-system/componentes/perfil'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { SeletorDataModal } from '../../design-system/componentes/seletor-data-modal'
import { BotaoAdicionarNovo, CampoAnexo, DialogoExcluir, EstadoVazioRegistro, ImagemRegistro, type AnexoRegistro } from '../../design-system/componentes/dependentes'
import { BotaoTexto, CalendarioMes, CampoHorario, CampoToque, CartaoMedicamento, LinhaDose, OpcaoPeriodicidade, RodapeAssistente, type SituacaoMedicamento } from '../../design-system/componentes/medicamentos'
import imagemMedicamento from '../../design-system/ilustracoes/img/responsavel/medicamento.png'
import IconLixeira from '~icons/material-symbols/delete-rounded'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { rotasEstudante } from '../rotas-estudante'
import { guardarMedicamentos, medicamentosDe, useDependenteAtual, type Medicamento, type UsoMedicamento } from './dados'
// Medicamentos do dependente (Figma 96910:73232). Lista de cartões (ou o estado vazio), "Adicionar novo", Histórico de
// administração (calendário de dois meses com o Detalhamento de data) e o assistente "Novo medicamento" em uma folha:
//   1 Identificação (nome*, dosagem* e o laudo anexado) → 2 Periodicidade (contínuo, eventual ou diário) →
//   3 contínuo: horários (todos os dias) · eventual: observação · diário: dias da semana e horários → 4 Data final.
// "Próximo" fica cinza até a etapa estar preenchida; "Concluir" confirma "Medicamento cadastrado!". Editar abre o mesmo
// assistente já preenchido. Os medicamentos ficam guardados por dependente enquanto o protótipo está aberto.
const hoje = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const curto = (v: string) => { const [a, m, d] = v.split('-'); return `${d}/${m}/${a.slice(2)}` }
const completo = (v: string) => { const [a, m, d] = v.split('-'); return `${d}/${m}/${a}` }
const nomesDia = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const ordemDias = [1, 2, 3, 4, 5, 6, 0]
const rotuloUso: Record<UsoMedicamento, string> = { continuo: 'Uso contínuo', eventual: 'Uso eventual', diario: 'Uso diário' }
const periodicidades: { id: UsoMedicamento; titulo: string; descricao: string }[] = [
  { id: 'continuo', titulo: 'Uso contínuo', descricao: 'Medicamento de uso prolongado, sem interrupções, por tempo indeterminado ou até nova orientação médica.' },
  { id: 'eventual', titulo: 'Uso eventual', descricao: 'Medicamento administrado apenas em situações específicas ou conforme necessário (Ex.: febre, dor).' },
  { id: 'diario', titulo: 'Uso diário', descricao: 'Medicamento que precisa ser administrado diariamente, seguindo um horário regular.' },
]
const situacao = (m: Medicamento): SituacaoMedicamento => m.desativado ? 'Desativado' : m.dataFinal < iso(hoje()) ? 'Expirado' : 'Ativo'
const diasTexto = (m: Medicamento) => m.uso === 'eventual' ? 'Quando necessário' : m.uso === 'continuo' || m.dias.length === 7 ? 'Todos os dias' : ordemDias.filter((d) => m.dias.includes(d)).map((d) => nomesDia[d]).join(' • ')
// Dias com dose no mês (até hoje e até a data final): contínuo todos os dias; diário nos dias escolhidos; eventual em dias esparsos.
function diasComDose(m: Medicamento, ano: number, mes: number) {
  const conjunto = new Set<number>()
  const limite = iso(hoje()) < m.dataFinal ? iso(hoje()) : m.dataFinal
  for (let dia = 1; dia <= new Date(ano, mes + 1, 0).getDate(); dia++) {
    const data = new Date(ano, mes, dia)
    if (iso(data) > limite) break
    const marcado = m.uso === 'continuo' || (m.uso === 'diario' && m.dias.includes(data.getDay())) || (m.uso === 'eventual' && dia % 6 === 2)
    if (marcado) conjunto.add(dia)
  }
  return conjunto
}
type Vazio = { nome: string; dosagem: string; anexos: AnexoRegistro[]; uso?: UsoMedicamento; observacao: string; dias: number[]; horarios: string[]; dataFinal: string }
const vazio = (): Vazio => ({ nome: '', dosagem: '', anexos: [], observacao: '', dias: [], horarios: [''], dataFinal: '' })
type Etapa = 'identificacao' | 'periodicidade' | 'horarios' | 'observacao' | 'dias' | 'dataFinal'
const etapasDe = (uso?: UsoMedicamento): Etapa[] => ['identificacao', 'periodicidade', ...(uso === 'continuo' ? ['horarios' as const] : uso === 'eventual' ? ['observacao' as const] : uso === 'diario' ? ['dias' as const] : ['horarios' as const]), 'dataFinal']
const titulo = (t: string) => <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">{t}</h2>
function Horarios({ horarios, onChange }: { horarios: string[]; onChange: (h: string[]) => void }) {
  return <section className="flex flex-col gap-3">
    {titulo('Horário de administração')}
    {horarios.map((h, i) => <div key={i} className="flex items-center gap-3">
      <CampoHorario valor={h} onChange={(v) => onChange(horarios.map((x, j) => (j === i ? v : x)))} />
      {horarios.length > 1 && <button type="button" aria-label="Remover horário" onClick={() => onChange(horarios.filter((_, j) => j !== i))} className="grid size-10 shrink-0 place-items-center rounded-full border border-[#E1E7F8] text-[var(--edu-p-600)] active:bg-[#F9FAFB]"><IconLixeira className="size-5" aria-hidden /></button>}
    </div>)}
    <BotaoTexto onClick={() => onChange([...horarios, ''])}>Novo horário</BotaoTexto>
  </section>
}
export default function Medicamentos() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [d] = useDependenteAtual()
  const [lista, setLista] = useState(() => medicamentosDe(d.id))
  const [historico, setHistorico] = useState<Medicamento | undefined>()
  const [dia, setDia] = useState<{ ano: number; mes: number; dia: number } | undefined>()
  const [excluir, setExcluir] = useState<Medicamento | undefined>()
  const [aberto, setAberto] = useState(false)
  const [editando, setEditando] = useState<string | undefined>()
  const [form, setForm] = useState<Vazio>(vazio)
  const [passo, setPasso] = useState(0)
  const [calendario, setCalendario] = useState(false)
  const [aviso, setAviso] = useState<string | undefined>()
  const nome = d.curto.split(' ')[0]
  const gravar = (nova: Medicamento[]) => { setLista(nova); guardarMedicamentos(d.id, nova) }
  const etapas = etapasDe(form.uso)
  const etapa = etapas[passo]
  const atualizar = (parcial: Partial<Vazio>) => setForm((f) => ({ ...f, ...parcial }))
  const abrirAssistente = (m?: Medicamento) => {
    setEditando(m?.id)
    setForm(m ? { nome: m.nome, dosagem: m.dosagem, anexos: m.anexos, uso: m.uso, observacao: m.observacao, dias: m.dias, horarios: m.horarios.length ? m.horarios : [''], dataFinal: m.dataFinal } : vazio())
    setPasso(0)
    setAberto(true)
  }
  const horariosOk = form.horarios.length > 0 && form.horarios.every(Boolean)
  const valido = { identificacao: !!form.nome.trim() && !!form.dosagem.trim(), periodicidade: !!form.uso, horarios: horariosOk, observacao: !!form.observacao.trim(), dias: form.dias.length > 0 && horariosOk, dataFinal: !!form.dataFinal }[etapa]
  const ultima = passo === etapas.length - 1
  const concluir = () => {
    if (!form.uso) return
    const registro: Medicamento = { id: editando ?? crypto.randomUUID(), nome: form.nome.trim(), dosagem: form.dosagem.trim(), anexos: form.anexos, uso: form.uso, observacao: form.uso === 'eventual' ? form.observacao : '', dias: form.uso === 'continuo' ? [0, 1, 2, 3, 4, 5, 6] : form.uso === 'diario' ? form.dias : [], horarios: form.uso === 'eventual' ? ['13:30'] : form.horarios, dataFinal: form.dataFinal, desativado: editando ? lista.find((m) => m.id === editando)?.desativado : undefined }
    gravar(editando ? lista.map((m) => (m.id === editando ? registro : m)) : [...lista, registro])
    setAberto(false)
    setAviso(editando ? 'Medicamento atualizado!' : 'Medicamento cadastrado!')
  }
  const voltar = () => {
    if (historico) { comTransicao('sair', () => setHistorico(undefined)); return }
    if (history.length > 1) comTransicao('sair', () => navigate(-1)); else navegar(rotasEstudante.dependentesPerfil, 'sair')
  }
  const meses = useMemo(() => { const h = hoje(); const ant = new Date(h.getFullYear(), h.getMonth() - 1, 1); return [{ ano: ant.getFullYear(), mes: ant.getMonth() }, { ano: h.getFullYear(), mes: h.getMonth() }] }, [])
  return <>
    <EtapaDependente conteudoClassName="bg-[#F2F4F6]" rodape={!modoMobile && !historico && lista.length > 0 ? <BarraAcoes><BotaoAdicionarNovo onClick={() => abrirAssistente()} /></BarraAcoes> : undefined}>
      <TopoDependente titulo={historico ? 'Histórico de administração' : 'Medicamentos'} cor={historico ? 'branca' : 'clara'} onVoltar={voltar} />
      {historico
        ? <div className="flex flex-col gap-4 pb-4">
          <p className="px-4 pt-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">{historico.nome}</p>
          {meses.map((m) => <CalendarioMes key={`${m.ano}-${m.mes}`} ano={m.ano} mes={m.mes} marcados={diasComDose(historico, m.ano, m.mes)} onDia={(dd) => setDia({ ano: m.ano, mes: m.mes, dia: dd })} />)}
        </div>
        : lista.length === 0
          ? <div className="flex min-h-[560px] flex-col"><EstadoVazioRegistro imagem={imagemMedicamento} texto={`Nenhum medicamento foi cadastrado para o ${nome} ainda`} rotuloBotao="Adicionar medicamento" onAdicionar={() => abrirAssistente()} /></div>
          : <div className="flex flex-col gap-4 p-4">
            {lista.map((m) => <CartaoMedicamento key={m.id} imagem={imagemMedicamento} nome={m.nome} uso={rotuloUso[m.uso]} situacao={situacao(m)} dosagem={m.dosagem} dias={diasTexto(m)} prazo={curto(m.dataFinal)}
              onHistorico={() => comTransicao('entrar', () => setHistorico(m))} onEditar={() => abrirAssistente(m)} onExcluir={m.desativado ? undefined : () => setExcluir(m)} />)}
            {modoMobile && <BotaoAdicionarNovo onClick={() => abrirAssistente()} />}
          </div>}
    <FolhaModal aberto={aberto} onFechar={() => setAberto(false)} titulo={editando ? 'Editar medicamento' : 'Novo medicamento'} semFechar fecharX className="h-[650px]"
      rodape={<RodapeAssistente rotuloEsquerda={passo === 0 ? 'Cancelar' : 'Voltar'} onEsquerda={() => (passo === 0 ? setAberto(false) : setPasso(passo - 1))} progresso={((passo + 1) / etapas.length) * 100}
        rotuloDireita={ultima ? 'Concluir' : 'Próximo'} desativado={!valido} onDireita={() => (ultima ? concluir() : setPasso(passo + 1))} />}>
      <div className="flex flex-col items-center gap-6 px-4 pt-3 pb-6">
        <span className="rounded-full shadow-[0_8px_16px_rgb(0_0_0/0.12)]"><ImagemRegistro src={imagemMedicamento} /></span>
        <div className="flex w-full flex-col gap-4">
          {etapa === 'identificacao' && <>
            {titulo('Identificação')}
            <CampoTexto rotulo="Nome do medicamento*" valor={form.nome} dica='Ex.: "Ibuprofeno"' onChange={(v) => atualizar({ nome: v })} />
            <CampoTexto rotulo="Dosagem*" valor={form.dosagem} dica='Ex.: "300 mg" ou "1 comprimido"' onChange={(v) => atualizar({ dosagem: v })} />
            <div className="flex flex-col gap-2">{titulo('Laudo')}<p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Anexe o laudo médico ou receita necessária para a administração do medicamento</p></div>
            <CampoAnexo anexos={form.anexos} onChange={(a) => atualizar({ anexos: a })} />
          </>}
          {etapa === 'periodicidade' && <div role="radiogroup" aria-label="Periodicidade" className="flex flex-col gap-3">
            {titulo('Periodicidade')}
            {periodicidades.map((p) => <OpcaoPeriodicidade key={p.id} titulo={p.titulo} descricao={p.descricao} selecionado={form.uso === p.id} onClick={() => atualizar({ uso: p.id })} />)}
          </div>}
          {etapa === 'horarios' && <>
            <AvisoInfo esquema="info" tituloRegular titulo="Este medicamento será administrado todos os dias da semana no horário definido." />
            <Horarios horarios={form.horarios} onChange={(h) => atualizar({ horarios: h })} />
          </>}
          {etapa === 'observacao' && <>
            <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Informe em que situação esse medicamento deve ser utilizado (Ex.: dor, febre etc.)</p>
            <CampoTextoLongo rotulo="Observação" placeholder="Ex.: Usar em caso de dor ou febre" valor={form.observacao} onChange={(v) => atualizar({ observacao: v })} limite={300} linhas={4} rotuloFixo />
          </>}
          {etapa === 'dias' && <>
            <div className="flex items-center justify-between gap-3">{titulo('Dias da semana')}<label className="flex items-center gap-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">Todos os dias<InterruptorEduca rotulo="Todos os dias" ligado={form.dias.length === 7} onChange={(v) => atualizar({ dias: v ? [0, 1, 2, 3, 4, 5, 6] : [] })} /></label></div>
            <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Selecione os dias da semana em que o medicamento deve ser administrado</p>
            <div className="flex flex-wrap gap-x-2 gap-y-1 py-1">
              {ordemDias.map((n) => <label key={n} className="flex items-center gap-1.5 text-base leading-6 tracking-[0.5px] text-[#15161F]"><CaixaSelecao rotulo={nomesDia[n]} marcado={form.dias.includes(n)} onChange={(v) => atualizar({ dias: v ? [...form.dias, n] : form.dias.filter((x) => x !== n) })} className="m-2" />{nomesDia[n]}</label>)}
            </div>
            <Horarios horarios={form.horarios} onChange={(h) => atualizar({ horarios: h })} />
          </>}
          {etapa === 'dataFinal' && <>
            {titulo('Data final do uso do medicamento')}
            <CampoToque rotulo="Data final" valor={form.dataFinal ? curto(form.dataFinal) : undefined} dica="00/00/00" onClick={() => setCalendario(true)} />
          </>}
        </div>
      </div>
    </FolhaModal>
    <SeletorDataModal aberto={calendario} onFechar={() => setCalendario(false)} valor={form.dataFinal || undefined} onConfirmar={(v) => { if (v.inicio) atualizar({ dataFinal: v.inicio }); setCalendario(false) }} />
    <FolhaModal aberto={!!dia} onFechar={() => setDia(undefined)} titulo="Detalhamento de data" divisoria>
      {dia && historico && <div className="flex flex-col gap-4 px-4 pt-3 pb-6">
        <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{completo(iso(new Date(dia.ano, dia.mes, dia.dia)))}</p>
        <div className="flex flex-col gap-3 border-t border-[#E1E7F8] pt-4">{historico.horarios.map((h, i) => <LinhaDose key={i} imagem={imagemMedicamento} hora={h} />)}</div>
      </div>}
    </FolhaModal>
    <DialogoExcluir aberto={!!excluir} titulo="Deletar o medicamento" texto={<>Deseja deletar o medicamento <strong className="font-bold">{excluir?.nome}</strong>?<br />Ao deletar, não será possível recuperá-lo.</>} onFechar={() => setExcluir(undefined)}
      onExcluir={() => { if (excluir) gravar(lista.filter((m) => m.id !== excluir.id)); setExcluir(undefined) }} />
    <DialogoConfirmacao aberto={!!aviso} titulo={aviso ?? ''} onFechar={() => setAviso(undefined)} />
    </EtapaDependente>
  </>
}
function CampoTexto({ rotulo, valor, dica, onChange }: { rotulo: string; valor: string; dica: string; onChange: (v: string) => void }) {
  return <label className="flex min-h-12 w-full flex-col justify-center rounded-lg bg-[#F2F4F6] px-3 py-1.5 focus-within:ring-2 focus-within:ring-[var(--edu-p-600)]">
    <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span>
    <input value={valor} placeholder={dica} onChange={(e) => onChange(e.target.value)} className="w-full bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#8B8B97]" />
  </label>
}
