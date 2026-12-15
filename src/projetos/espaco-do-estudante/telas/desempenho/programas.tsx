import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraAcoes, BlocoTexto, BotaoCheio } from '../../design-system/componentes/desempenho-conteudo'
import { CaixaCiencia, CaixaDatas, CartaoAtividade, DialogoConfirmacao, linhasRegistro, TopoRegistro } from '../../design-system/componentes/desempenho-regime'
import { toast } from 'sonner'
import { CampoTextoLongo, DocumentoAnexado, EnvioArquivo } from '../../design-system/componentes/campos'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { SideSheetModal } from '../../design-system/componentes/sheets'
import { PaginaDesktop } from '../pagina-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { disciplinasRegime, registroAcompanhamento, respostasRegime } from './abas-ensino-medio'
import { loremLongo } from './dados-tecnico'
// Telas internas dos programas do ensino médio, abertas entrando pela direita (barra do topo branca; Voltar sai pela
// direita):
//   Atividade do Regime Domiciliar (10869; respondida 10994): atividade completa e "Responder" (folha "Responder Tarefa",
//   11004). Salvar mostra "Resposta enviada" (11164) e acrescenta "Histórico de Respostas (01)", cujo "Visualizar" abre
//   a folha Histórico de Respostas (11182). Endereço: /desempenho/regime?disciplina=<id>&atividade=<id>
//   Registro do Acompanhamento pedagógico (10876 / 10942 / 10968): confirmar sem marcar a ciência mostra o aviso 11176;
//   marcada, confirma (11170) e o registro passa a "Visualizado", sem o botão. Endereço: /desempenho/acompanhamento
const voltarPara = (navigate: ReturnType<typeof useNavigate>, navegar: ReturnType<typeof useNavegarComTransicao>, aba: string) =>
  history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(`${rotasEstudante.desempenhoCurso}?curso=ensino-medio&aba=${aba}`, 'sair')

export function DesempenhoRegimeAtividade() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const disciplina = disciplinasRegime.find((d) => d.id === params.get('disciplina')) ?? disciplinasRegime[0]
  const atividade = disciplina.atividades.find((a) => a.id === params.get('atividade')) ?? disciplina.atividades[0]
  const chave = `${disciplina.id}/${atividade.id}`
  const [resposta, setResposta] = useState(respostasRegime.get(chave))
  const [responder, setResponder] = useState(false)
  const [descricao, setDescricao] = useState('')
  const [enviada, setEnviada] = useState(false)
  const [historico, setHistorico] = useState(false)
  const [anexos, setAnexos] = useState(0)
  // App (home_study_activity_resolution_component): descrição e anexo são obrigatórios; os erros saem como toast
  const salvar = () => {
    if (!descricao.trim()) { toast.error('Erro', { description: 'Descrição inválida.' }); return }
    if (!anexos) { toast.error('Erro', { description: 'É obrigatório adicionar um anexo' }); return }
    respostasRegime.set(chave, descricao); setResposta(descricao); setResponder(false); setDescricao(''); setAnexos(0); setEnviada(true)
  }
  const voltar = () => voltarPara(navigate, navegar, 'regime')
  const linhaHistorico = resposta !== undefined && <div className="flex h-9 items-center justify-between gap-4 rounded-xl bg-white px-4 py-2">
    <p className="text-sm leading-5 font-bold tracking-[0.3px] text-[#444655]">Histórico de Respostas (01)</p>
    <Button variant="link" onClick={() => setHistorico(true)} className="h-auto px-0 hover:no-underline">Visualizar</Button>
  </div>
  const campos = (classe: string) => <div className={classe}>
    <CampoTextoLongo rotulo="Descrição da resolução" valor={descricao} onChange={setDescricao} placeholder="Digite aqui" limite={1000} />
    <div className="flex flex-col gap-3">
      <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">Anexo (Obrigatório)</p>
      <EnvioArquivo formatos="doc, docx, rtf, txt, pdf, wps, jpg, jpeg, png, odt, ods,xls,xlsx. Tamanho máximo permitido é de 10 MB Máximo de 3 arquivos selecionados" rotuloBotao="Escolher arquivo" onChange={(a) => setAnexos(a.length)} />
    </div>
  </div>
  const historicoConteudo = <article className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4">
    <div className="rounded-xl border border-[#E1E7F8]"><CaixaDatas linhas={[{ rotulo: 'Data de Entrega', valor: atividade.entrega }]} /></div>
    <BlocoTexto titulo="Descrição da Resolução">{resposta || loremLongo}</BlocoTexto>
    <DocumentoAnexado nome="Minha Resposta" tamanho="100 MB" />
  </article>
  // Desktop (app: home_study_tab no Desktop): página da área; Responder e o Histórico de Respostas em gavetas de 570
  if (!modoMobile) return <PaginaDesktop ativo="desempenho" titulo={disciplina.nome} onVoltar={voltar}>
    <CartaoAtividade atividade={atividade} completo descricao={loremLongo} />
    {linhaHistorico}
    <div className="flex justify-end"><BotaoCheio onClick={() => setResponder(true)}>Responder</BotaoCheio></div>
    <SideSheetModal aberto={responder} onFechar={() => setResponder(false)} titulo="Responder Tarefa" largura={570} acoes={{ salvar: 'Salvar', onSalvar: salvar }}>{campos('flex flex-col gap-3 py-2')}</SideSheetModal>
    <SideSheetModal aberto={historico} onFechar={() => setHistorico(false)} titulo="Histórico de Respostas" largura={570}><div className="py-2">{historicoConteudo}</div></SideSheetModal>
    <DialogoConfirmacao aberto={enviada} onFechar={() => setEnviada(false)} titulo="Resposta enviada" />
  </PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title={`${atividade.titulo} · ${disciplina.nome}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]"
      rodape={<BarraAcoes><BotaoCheio onClick={() => setResponder(true)}>Responder</BotaoCheio></BarraAcoes>}>
      <BarraTopoApp titulo={disciplina.nome} cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-4 p-4">
        <CartaoAtividade atividade={atividade} completo descricao={loremLongo} />
        {linhaHistorico}
      </div>
    </TelaMobile>
    {/* Modal sheet - resposta (11004 / 11084) */}
    <FolhaModal aberto={responder} onFechar={() => setResponder(false)} titulo="Responder Tarefa" divisoria className="rounded-t-2xl"
      rodape={<BarraAcoes><BotaoCheio onClick={salvar}>Salvar resposta</BotaoCheio></BarraAcoes>}>
      {campos('flex flex-col gap-3 p-4')}
    </FolhaModal>
    {/* Modal sheet - Histórico de Respostas (11182) */}
    <FolhaModal aberto={historico} onFechar={() => setHistorico(false)} titulo="Histórico de Respostas" divisoria className="rounded-t-2xl">
      <div className="p-4">{historicoConteudo}</div>
    </FolhaModal>
    <DialogoConfirmacao aberto={enviada} onFechar={() => setEnviada(false)} titulo="Resposta enviada" />
  </>
}

export function DesempenhoAcompanhamento() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const r = registroAcompanhamento
  const [visualizado, setVisualizado] = useState(r.visualizado)
  const [ciente, setCiente] = useState(r.visualizado)
  const [aviso, setAviso] = useState<'confirmado' | 'falta-ciencia' | undefined>()
  const confirmar = () => {
    if (!ciente) return setAviso('falta-ciencia')
    r.visualizado = true
    setVisualizado(true)
    setAviso('confirmado')
  }
  const rodape = visualizado ? undefined : <BarraAcoes>{ciente
    ? <BotaoCheio onClick={confirmar}>Confirmar visualização</BotaoCheio>
    : <Button onClick={confirmar} aria-disabled className="bg-[#1A1B23]/[0.12] text-[#15161F] hover:bg-[#1A1B23]/[0.12]">Confirmar visualização</Button>}</BarraAcoes>
  const topo = <TopoRegistro titulo={r.disciplina} situacao={visualizado ? 'Visualizado' : 'Pendente'} esquema={visualizado ? 'positivo' : 'aviso'} linhas={linhasRegistro(r.responsavel, r.data)} />
  const registro = <>
    <article className="flex flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
      <h3 className="text-base leading-6 !font-normal tracking-[0.5px] !text-[#15161F]">{r.motivo}</h3>
      <div className="flex flex-col gap-0.5 rounded-lg bg-[#F2F4F6] p-2 text-xs leading-4"><p className="tracking-[0.4px] text-[#444655]">Ocorrências</p><p className="font-medium tracking-[0.5px] text-[#15161F]">{loremLongo}</p></div>
      <BlocoTexto titulo="Ação">{loremLongo}</BlocoTexto>
      <DocumentoAnexado nome="Anexo" tamanho="100 MB" />
    </article>
    <CaixaCiencia marcado={ciente} onChange={setCiente} desativado={visualizado}>Declaro estar ciente e ter conhecimento do registro pedagógico e de sua descrição.</CaixaCiencia>
  </>
  const dialogos = <>
    <DialogoConfirmacao aberto={aviso === 'confirmado'} onFechar={() => setAviso(undefined)} titulo="Registro pedagógico visualizado!" />
    <DialogoConfirmacao aberto={aviso === 'falta-ciencia'} onFechar={() => setAviso(undefined)} tipo="negativo" titulo="Para continuar, é necessário confirmar a visualização do registro pedagógico!" />
  </>
  const voltar = () => voltarPara(navigate, navegar, 'acompanhamento')
  // Desktop (app: pedagogical_support_screen em 692): página da área; o topo do registro num cartão e "Confirmar visualização" no fim
  if (!modoMobile) return <PaginaDesktop ativo="desempenho" titulo="Acompanhamento" onVoltar={voltar}>
    <div className="overflow-hidden rounded-2xl">{topo}</div>
    {registro}
    {!visualizado && <div className="flex justify-end">{ciente
      ? <BotaoCheio onClick={confirmar}>Confirmar visualização</BotaoCheio>
      : <Button onClick={confirmar} aria-disabled className="bg-[#1A1B23]/[0.12] text-[#15161F] hover:bg-[#1A1B23]/[0.12]">Confirmar visualização</Button>}</div>}
    {dialogos}
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={rodape}>
      <BarraTopoApp titulo="Acompanhamento" cor="branca" onVoltar={voltar} />
      {topo}
      <div className="flex flex-col gap-4 p-4">{registro}</div>
    </TelaMobile>
    {dialogos}
  </>
}
