import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { AbasPrimarias, BarraTopoApp, DialogoPeriodo, SeletorPeriodo } from '../../design-system/componentes/desempenho'
import { BotaoContorno, ItemInfo, ListaInfo, VisualizadorBoletim } from '../../design-system/componentes/desempenho-conteudo'
import { LinhaDoTempo } from '../../design-system/componentes/etapas'
import { CartaoFicha } from '../../design-system/componentes/desempenho-aprendiz'
import { CartaoInstrumento } from '../../design-system/componentes/desempenho-regime'
import { BlocoCapacidades } from '../../design-system/componentes/desempenho-indice'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import imagemBoletim from '../../design-system/ilustracoes/img/desempenho/boletim.png'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { DesempenhoNiveisDesktop } from './competencia-desktop'
import { complementares, descricaoCapacidade, instrumentos, historicoStatusUc, niveisDesempenho, significadoNiveis, registrosPedagogicos, ucsCompetencia, type Instrumento } from './dados-tecnico'
// Avaliação por competência (Figma ↳ Estudante › Desempenho › seção "Avaliação por competência AI" 98487:131570, perfil
// Aprendizagem Industrial; antes eram as seções "Avaliação por competência (AI)", "Níveis de desempenho" e "Registros Pedagógicos"):
//   AbaNiveis    = Níveis de desempenho (96807): período, "Baixar Relatório" (Modal - Período 93015 e o relatório) e as UCs
//                  com o desempenho; UC sem registro fica desativada. A UC entra pela direita em /desempenho/niveis.
//   AbaRegistros = Registros Pedagógicos (98687): registros com situação e período.
//   DesempenhoNiveis = Níveis de desempenho da UC (97018): topo branco com a UC, situação e docentes, abas Instrumento
//                  Avaliativo / Complementar e os instrumentos; "Visualizar" abre a folha Níveis de desempenho (93611).
const esquema = (nivel: string) => niveisDesempenho[nivel] ?? 'info'

export function AbaNiveis({ periodo, periodos, onPeriodo }: { periodo?: string; periodos: string[]; onPeriodo: () => void }) {
  const navegar = useNavegarComTransicao()
  const [escolher, setEscolher] = useState(false)
  const [relatorio, setRelatorio] = useState<string | null>(null)
  return <div className="flex flex-col gap-4">
    <div className="flex h-8 items-center justify-between gap-4">
      <SeletorPeriodo rotulo={periodo ?? 'Período'} onClick={onPeriodo} />
      <BotaoContorno className="h-8 px-4 py-1.5" onClick={() => setEscolher(true)}>Baixar Relatório </BotaoContorno>
    </div>
    <ListaInfo>{ucsCompetencia.map((u) => u.desempenho
      ? <ItemInfo key={u.id} titulo={u.nome} apoio={`Desempenho: ${u.desempenho}`} onClick={() => navegar(`${rotasEstudante.desempenhoNiveis}?uc=${u.id}`, 'entrar')} />
      : <ItemInfo key={u.id} titulo={u.nome} apoio="Nenhum registro encontrado" desativado />)}</ListaInfo>
    <DialogoPeriodo aberto={escolher} onFechar={() => setEscolher(false)} periodos={periodos} onEscolher={(p) => { setEscolher(false); setRelatorio(p) }} />
    <VisualizadorBoletim aberto={!!relatorio} onFechar={() => setRelatorio(null)} titulo={relatorio ? `Relatório - ${relatorio}` : ''} imagem={imagemBoletim} />
  </div>
}

export function AbaRegistros() {
  return <div className="flex flex-col gap-4">
    {registrosPedagogicos.map((r) => <CartaoFicha key={r.id} titulo={r.titulo} situacao={r.situacao} esquema={esquema(r.situacao)} linhas={[{ rotulo: 'Período', valor: r.periodo }]} />)}
  </div>
}

export default function DesempenhoNiveis() {
  const [params] = useSearchParams()
  return modoMobile ? <DesempenhoNiveisMobile /> : <DesempenhoNiveisDesktop ucId={params.get('uc')} />
}
function DesempenhoNiveisMobile() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const uc = ucsCompetencia.find((u) => u.id === params.get('uc') && u.desempenho) ?? ucsCompetencia[0]
  const [aba, setAba] = useState('instrumentos')
  const [aberto, setAberto] = useState<Instrumento | undefined>()
  const [info, setInfo] = useState(false)
  const [ultimo, setUltimo] = useState<Instrumento>(instrumentos[0])
  const lista = aba === 'instrumentos' ? instrumentos : complementares
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(`${rotasEstudante.desempenhoCurso}?curso=jovem-aprendiz&aba=niveis`, 'sair'))
  return <>
    {!modoMobile && <PageHeader title={`Níveis de desempenho · ${uc.nome}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="Níveis de desempenho" cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-1.5 bg-white px-4 pt-4">
        <CartaoFicha titulo={uc.nome} situacao={uc.desempenho ?? ''} esquema={esquema(uc.desempenho ?? '')} linhas={[{ rotulo: 'Docentes', valor: uc.docentes, empilhado: true }]} onInfo={() => setInfo(true)} />
        <LinhaDoTempo recolhivel linhaUnica rotulo="Histórico de status" className="pt-2" itens={historicoStatusUc.map((h) => ({ titulo: h.titulo, destaque: h.destaque && { texto: h.destaque.texto, cor: significadoNiveis.find((s) => s.nivel === h.destaque?.nivel)?.cor ?? '#15161F' }, data: h.data, situacao: h.situacao }))} />
        <AbasPrimarias cor="clara" compacta abas={[{ id: 'instrumentos', rotulo: `Instrumento Avaliativo (${instrumentos.length})` }, { id: 'complementar', rotulo: `Complementar (${complementares.length})` }]} valor={aba} onChange={setAba} rotulo="Tipos de avaliação" />
      </div>
      <div className="flex flex-col gap-4 p-4">
        {lista.map((i) => <CartaoInstrumento key={i.id} titulo={i.titulo} tipo={i.tipo} datas={[{ rotulo: 'Data', valor: i.data }]} onVisualizar={() => { setUltimo(i); setAberto(i) }} />)}
      </div>
    </TelaMobile>
    {/* Modal sheet - Informação (98610:206140): botão de informação do card da UC; título, fechar e o significado de cada nível */}
    <FolhaModal aberto={info} onFechar={() => setInfo(false)} titulo="Informações importantes" divisoria>
      <div className="flex flex-col gap-1.5 px-4 py-2 pb-6">
        <p className="text-base leading-6 font-medium tracking-[0.2px] text-[#15161F]">Os dados ainda podem ser atualizados até o encerramento da Unidade Curricular</p>
        <ul className="list-disc pl-6 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{significadoNiveis.map((s) => <li key={s.nivel}><b>{s.nivel}:</b> {s.texto}</li>)}</ul>
      </div>
    </FolhaModal>
    {/* Modal sheet - Níveis de desempenho (98487:133688): só a alça, sem botão de fechar (fecha tocando fora); instrumento com o nível e as capacidades avaliadas */}
    <FolhaModal semFechar aberto={!!aberto} onFechar={() => setAberto(undefined)} rotulo={`Níveis de desempenho de ${ultimo.titulo}`}>
      <div className="flex items-center gap-4 border-b border-[#E1E7F8] px-4 py-3"><p className="min-w-0 flex-1 text-base leading-6 font-medium tracking-[0.2px] text-[#15161F]">{ultimo.titulo}</p></div>
      <div className="max-h-[472px] overflow-y-auto p-4">
        <BlocoCapacidades plano titulo="Capacidades avaliadas" capacidades={ultimo.capacidades.map((c) => ({ titulo: c.titulo, situacao: c.nivel, esquema: esquema(c.nivel), texto: descricaoCapacidade, data: ultimo.data }))} />
      </div>
    </FolhaModal>
  </>
}
