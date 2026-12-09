import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import IconBusca from '~icons/material-symbols/search-rounded'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CartaoUnidadeCurricular, DialogoCargaHoraria, FolhaAtividades } from '../../design-system/componentes/rematricula'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { brl, cargaMaxima, cargaMinima, gruposDe, resumoWizard, salvarSelecao, useWizardRematricula } from './dados'
// Lista de Unidades Curriculares de um grupo (Figma ↳ Rematricula - NOVO: Passo 23 `46952`, Passo 24 `47000`, vazios
// `98403:57794`, `98405:58401`, `98405:58475`): busca, resumo (Carga Horária Mínima, Máxima e Valor Total das marcadas),
// contador N/N, cartões marcáveis e Salvar, que grava a seleção e volta ao Passo 1. Sem opções, mostra o vazio com o
// aviso para falar com a secretaria. Voltar descarta o que não foi salvo. Endereço: /rematricula/ucs/lista?grupo=turma
const semAcento = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
export default function ListaUcsRematricula() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const basica = params.get('status') === 'educacao-basica'
  const grupos = gruposDe(basica ? 'basica' : 'padrao')
  const g = grupos.find((x) => x.id === params.get('grupo')) ?? grupos[0]
  const w = useWizardRematricula()
  const [confirmarCarga, setConfirmarCarga] = useState(false)
  const [marcadas, setMarcadas] = useState<string[]>(w.selecao[g.id])
  const [busca, setBusca] = useState('')
  const [atividades, setAtividades] = useState<{ titulo: string; itens: string[] }>()
  const voltar = () => navegar(basica ? `${rotasEstudante.rematriculaUcs}?status=educacao-basica` : rotasEstudante.rematriculaUcs, 'sair')
  const salvar = () => { salvarSelecao(g.id, marcadas); voltar() }
  // Carga total = o que já está salvo nos outros grupos + o que está marcado neste (acima do máximo pede confirmação).
  const outrasHoras = resumoWizard({ ...w, selecao: { ...w.selecao, [g.id]: [] } }, grupos).horas
  const horasTotais = outrasHoras + g.ucs.filter((u) => marcadas.includes(u.id)).reduce((s, u) => s + Number(u.ch.replace(/\D/g, '')), 0)
  const visiveis = g.ucs.filter((u) => !busca.trim() || semAcento(u.nome).includes(semAcento(busca.trim())))
  const marcadasUcs = g.ucs.filter((u) => marcadas.includes(u.id))
  const valor = marcadasUcs.reduce((s, u) => s + Number(u.valor.replace(/[^\d,]/g, '').replace(',', '.')), 0)
  const linha = (r: string, v: string) => <div key={r} className="flex justify-between text-xs leading-4 tracking-[0.5px] text-[#15161F]"><span>{r}</span><span>{v}</span></div>
  const contador = <span className={`rounded-full px-2 py-0.5 text-xs leading-4 font-medium tracking-[0.4px] ${g.ucs.length > 0 && marcadas.length === g.ucs.length ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#E1E7F8] text-[#444655]'}`}>{marcadas.length}/{g.contadorTotal}</span>
  const vazio = g.ucs.length === 0
  return <>
    {!modoMobile && <PageHeader title={`Rematrícula · ${g.tituloLista}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white"
      rodape={vazio ? undefined : <div className="bg-white px-2.5 py-2"><button type="button" onClick={() => (horasTotais > cargaMaxima ? setConfirmarCarga(true) : salvar())} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Salvar</button></div>}>
      <BarraTopoApp titulo="Unidades curriculares" cor="branca" onVoltar={voltar} />
      {vazio
        ? <div className="flex flex-col gap-4 px-4 pt-3">
            <div className="flex items-center justify-between gap-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>{g.tituloLista}</span>{contador}</div>
            <div className="flex flex-col items-center gap-4 px-4 pt-4 text-center"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Não há unidades curriculares disponíveis para rematrícula no momento. Para mais informações, entre em contato com a Secretaria Acadêmica do seu Campus.</p></div>
          </div>
        : <>
            <div className="px-4 pt-3 pb-2">
              <label className="flex h-10 items-center gap-3 rounded-full bg-[#E8EDF2] px-4"><IconBusca className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
                <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar" aria-label="Buscar unidade curricular" className="min-w-0 flex-1 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#444655] [&::-webkit-search-cancel-button]:hidden" /></label>
            </div>
            <div className="flex flex-col gap-1 px-5 pb-2">{linha('Carga Horária Mínima', `${cargaMinima} horas`)}{linha('Carga Horária Máxima', `${cargaMaxima} horas`)}{linha('Valor Total', brl(valor))}</div>
            <div className="flex items-center justify-between gap-2 border-y border-[#E1E7F8] px-4 py-3 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>{g.tituloLista}</span>{contador}</div>
            <div className="flex flex-col gap-3 p-4">
              {visiveis.length === 0 && <p className="py-6 text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhuma unidade curricular encontrada.</p>}
              {visiveis.map((u) => <CartaoUnidadeCurricular key={u.id} uc={u} marcada={marcadas.includes(u.id)} onChange={(v) => setMarcadas((m) => (v ? [...m, u.id] : m.filter((x) => x !== u.id)))}
                onAtividades={u.atividades ? () => setAtividades({ titulo: u.nome, itens: u.atividades ?? [] }) : undefined} />)}
            </div>
          </>}
    </TelaMobile>
    <DialogoCargaHoraria aberto={confirmarCarga} onFechar={() => setConfirmarCarga(false)} onConfirmar={() => { setConfirmarCarga(false); salvar() }} horas={cargaMaxima} />
    <FolhaAtividades aberto={!!atividades} onFechar={() => setAtividades(undefined)} titulo={atividades?.titulo ?? ''} atividades={atividades?.itens ?? []} />
  </>
}
