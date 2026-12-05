import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconSeta from '~icons/material-symbols/arrow-drop-down'
import IconTipo from '~icons/material-symbols/fact-check-rounded'
import IconPeriodo from '~icons/material-symbols/calendar-month-rounded'
import IconHorario from '~icons/material-symbols/schedule-rounded'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraAcoes } from '../../design-system/componentes/desempenho-conteudo'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { CampoTextoLongo } from '../../design-system/componentes/campos'
import { CaixaSelecao } from '../../design-system/componentes/caixa-selecao'
import { InterruptorEduca } from '../../design-system/componentes/perfil'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { SeletorDataModal } from '../../design-system/componentes/seletor-data-modal'
import { BotaoAdicionarNovo, CartaoRegistro, DialogoExcluir, EstadoVazioRegistro, ImagemRegistro } from '../../design-system/componentes/dependentes'
import { CampoHorario } from '../../design-system/componentes/medicamentos'
import imagemSaida from '../../design-system/ilustracoes/img/responsavel/saida-antecipada.png'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { rotasEstudante } from '../rotas-estudante'
import { guardarSaidas, saidasDe, useDependenteAtual, type SaidaAntecipada } from './dados'
// Saída antecipada do dependente (Figma 96910:72432). Lista de cartões (ou o estado vazio) e "Adicionar novo"; o cartão
// abre "Detalhes" (tipo, período, horário e justificativa) com Deletar e Editar. O formulário tem os dias da semana
// (com "Todos os dias"), o tipo de saída (Recorrente ou Eventual), o período (Início e Fim; no recorrente o Fim só abre
// depois do Início), o horário da saída e a justificativa de até 200 caracteres. "Salvar" confirma "Saída cadastrada!".
const nomesDia = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const ordemDias = [1, 2, 3, 4, 5, 6, 0]
const data = (v: string) => { if (!v) return ''; const [a, m, d] = v.split('-'); return `${d}/${m}/${a}` }
const dataCurta = (v: string) => { if (!v) return ''; const [, m, d] = v.split('-'); return `${d}/${m}` }
const diasTexto = (dias: number[]) => ordemDias.filter((d) => dias.includes(d)).map((d) => nomesDia[d]).join(' • ')
type Form = { id?: string; dias: number[]; tipo?: 'recorrente' | 'eventual'; inicio: string; fim: string; horario: string; justificativa: string }
const vazio = (): Form => ({ dias: [], inicio: '', fim: '', horario: '', justificativa: '' })
const titulo = (t: string) => <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">{t}</h2>
function CampoPeriodo({ rotulo, valor, desativado, onClick }: { rotulo: string; valor: string; desativado?: boolean; onClick: () => void }) {
  return <button type="button" disabled={desativado} onClick={onClick} className={cn('flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-lg bg-[#F2F4F6] px-3 py-1.5 text-left', desativado && 'opacity-60')}>
    <span className="flex min-w-0 flex-1 flex-col">
      {valor && <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span>}
      <span className={cn('truncate text-base leading-6 tracking-[0.5px]', valor ? 'text-[#15161F]' : 'text-[#444655]')}>{valor || rotulo}</span>
    </span>
    <IconSeta className="size-6 shrink-0 text-[#444655]" aria-hidden />
  </button>
}
function Opcao({ rotulo, marcado, onClick }: { rotulo: string; marcado: boolean; onClick: () => void }) {
  return <button type="button" role="radio" aria-checked={marcado} onClick={onClick} className="flex items-center gap-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">
    <span aria-hidden className={cn('grid size-6 place-items-center rounded-full border-2', marcado ? 'border-[var(--edu-p-600)]' : 'border-[#444655]')}>{marcado && <span className="size-3 rounded-full bg-[var(--edu-p-600)]" />}</span>{rotulo}
  </button>
}
export default function SaidaAntecipadaTela() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [d] = useDependenteAtual()
  const [lista, setLista] = useState(() => saidasDe(d.id))
  const [form, setForm] = useState<Form | undefined>()
  const [detalhe, setDetalhe] = useState<SaidaAntecipada | undefined>()
  const [excluir, setExcluir] = useState<SaidaAntecipada | undefined>()
  const [calendario, setCalendario] = useState<'inicio' | 'fim' | undefined>()
  const [aviso, setAviso] = useState<string | undefined>()
  const nome = d.curto.split(' ')[0]
  const gravar = (nova: SaidaAntecipada[]) => { setLista(nova); guardarSaidas(d.id, nova) }
  const mudar = (parcial: Partial<Form>) => setForm((f) => (f ? { ...f, ...parcial } : f))
  const abrirForm = (s?: SaidaAntecipada) => {
    setDetalhe(undefined)
    comTransicao('entrar', () => setForm(s ? { id: s.id, dias: s.dias, tipo: s.tipo, inicio: s.inicio, fim: s.fim, horario: s.horario, justificativa: s.justificativa } : vazio()))
  }
  const voltar = () => {
    if (form) { comTransicao('sair', () => setForm(undefined)); return }
    if (history.length > 1) comTransicao('sair', () => navigate(-1)); else navegar(rotasEstudante.dependentesPerfil, 'sair')
  }
  const valido = !!form && form.dias.length > 0 && !!form.tipo && !!form.inicio && !!form.fim && form.fim >= form.inicio && !!form.horario && !!form.justificativa.trim()
  const salvar = () => {
    if (!form || !valido || !form.tipo) return
    const registro: SaidaAntecipada = { id: form.id ?? crypto.randomUUID(), dias: form.dias, tipo: form.tipo, inicio: form.inicio, fim: form.fim, horario: form.horario, justificativa: form.justificativa.trim() }
    gravar(form.id ? lista.map((s) => (s.id === form.id ? registro : s)) : [...lista, registro])
    setAviso(form.id ? 'Saída atualizada!' : 'Saída cadastrada!')
  }
  return <>
    {!modoMobile && <PageHeader title="Saída antecipada" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName={form ? 'bg-white' : 'bg-[#F2F4F6]'}
      rodape={form ? <BarraAcoes><Button disabled={!valido} onClick={salvar} semTooltip>Salvar</Button></BarraAcoes> : undefined}>
      <BarraTopoApp titulo="Saída antecipada" cor={form ? 'branca' : 'clara'} onVoltar={voltar} />
      {form
        ? <div className="flex flex-col items-center gap-6 px-4 pt-3 pb-6">
          <ImagemRegistro src={imagemSaida} />
          <div className="flex w-full flex-col gap-6">
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">{titulo('Dias da semana')}<label className="flex items-center gap-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">Todos os dias<InterruptorEduca rotulo="Todos os dias" ligado={form.dias.length === 7} onChange={(v) => mudar({ dias: v ? [0, 1, 2, 3, 4, 5, 6] : [] })} /></label></div>
              <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Selecione os dias da semana para a saída antecipada.</p>
              <div className="flex flex-wrap gap-x-2 gap-y-1 py-1">
                {ordemDias.map((n) => <label key={n} className="flex items-center gap-1.5 text-base leading-6 tracking-[0.5px] text-[#15161F]"><CaixaSelecao rotulo={nomesDia[n]} marcado={form.dias.includes(n)} onChange={(v) => mudar({ dias: v ? [...form.dias, n] : form.dias.filter((x) => x !== n) })} className="m-2" />{nomesDia[n]}</label>)}
              </div>
            </section>
            <section className="flex flex-col gap-3" role="radiogroup" aria-label="Tipo de saída">
              {titulo('Tipo de saída')}
              <div className="flex items-center gap-8"><Opcao rotulo="Recorrente" marcado={form.tipo === 'recorrente'} onClick={() => mudar({ tipo: 'recorrente' })} /><Opcao rotulo="Eventual" marcado={form.tipo === 'eventual'} onClick={() => mudar({ tipo: 'eventual' })} /></div>
            </section>
            <section className="flex flex-col gap-3">
              {titulo('Qual o período?')}
              <div className="flex gap-4"><CampoPeriodo rotulo="Início" valor={data(form.inicio)} onClick={() => setCalendario('inicio')} /><CampoPeriodo rotulo="Fim" valor={data(form.fim)} desativado={form.tipo === 'recorrente' && !form.inicio} onClick={() => setCalendario('fim')} /></div>
            </section>
            <section className="flex flex-col gap-3">
              {titulo('Horário da saída')}
              <div className="w-1/2"><CampoHorario valor={form.horario} onChange={(v) => mudar({ horario: v })} /></div>
            </section>
            <CampoTextoLongo rotulo="Justificativa" placeholder="Informe o motivo da saída antecipada" valor={form.justificativa} onChange={(v) => mudar({ justificativa: v })} limite={200} linhas={6} rotuloFixo />
          </div>
        </div>
        : lista.length === 0
          ? <div className="flex min-h-[560px] flex-col"><EstadoVazioRegistro imagem={imagemSaida} texto={`Nenhuma saída antecipada foi cadastrada para o ${nome} ainda`} rotuloBotao="Adicionar saída antecipada" onAdicionar={() => abrirForm()} /></div>
          : <div className="flex flex-col gap-2 p-4">
            {lista.map((s) => <CartaoRegistro key={s.id} imagem={imagemSaida} titulo={`Dias: ${diasTexto(s.dias)}`} apoio={`Horário: ${s.horario}`} descricao={s.justificativa} onClick={() => setDetalhe(s)} />)}
            <BotaoAdicionarNovo onClick={() => abrirForm()} />
          </div>}
    </TelaMobile>
    <FolhaModal aberto={!!detalhe} onFechar={() => setDetalhe(undefined)} titulo="Detalhes" divisoria
      rodape={detalhe && <div className="flex gap-4 px-4 pt-2 pb-4">
        <button type="button" onClick={() => { setExcluir(detalhe); setDetalhe(undefined) }} className="h-10 flex-1 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[#D41F1F] active:bg-[#F9FAFB]">Deletar</button>
        <button type="button" onClick={() => abrirForm(detalhe)} className="h-10 flex-1 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Editar</button>
      </div>}>
      {detalhe && <div className="flex flex-col gap-4 px-4 pt-4 pb-2">
        <div className="flex items-center gap-4">
          <ImagemRegistro src={imagemSaida} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{diasTexto(detalhe.dias)}</p>
            {[{ i: IconTipo, r: 'Tipo', v: detalhe.tipo === 'recorrente' ? 'Recorrente' : 'Eventual' }, { i: IconPeriodo, r: 'Período', v: `${dataCurta(detalhe.inicio)} Até ${dataCurta(detalhe.fim)}` }, { i: IconHorario, r: 'Horário', v: detalhe.horario }].map(({ i: Icone, r, v }) =>
              <p key={r} className="flex items-center gap-2 text-sm leading-5 tracking-[0.25px] text-[#8B8B97]"><Icone className="size-4" aria-hidden />{r}<span className="ml-auto text-[#15161F]">{v}</span></p>)}
          </div>
        </div>
        <div className="rounded-xl border border-[#E1E7F8] px-3 py-2"><p className="text-xs leading-4 tracking-[0.4px] text-[#444655]">Justificativa</p><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{detalhe.justificativa}</p></div>
      </div>}
    </FolhaModal>
    <SeletorDataModal aberto={!!calendario} onFechar={() => setCalendario(undefined)} valor={(calendario && form ? form[calendario] : '') || undefined} onConfirmar={(v) => { if (v.inicio && calendario) mudar({ [calendario]: v.inicio }); setCalendario(undefined) }} />
    <DialogoExcluir aberto={!!excluir} titulo="Deletar saída antecipada" texto={<>Você tem certeza que deseja deletar a <strong className="font-bold">saída antecipada</strong>?</>} onFechar={() => setExcluir(undefined)}
      onExcluir={() => { if (excluir) gravar(lista.filter((s) => s.id !== excluir.id)); setExcluir(undefined) }} />
    <DialogoConfirmacao aberto={!!aviso} titulo={aviso ?? ''} onFechar={() => { setAviso(undefined); comTransicao('sair', () => setForm(undefined)) }} />
  </>
}
