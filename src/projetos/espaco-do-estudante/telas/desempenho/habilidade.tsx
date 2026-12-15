import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { AbasPrimarias, BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraAcoes, BotaoCheio, BotaoContorno, VisualizadorBoletim } from '../../design-system/componentes/desempenho-conteudo'
import { CartaoFicha } from '../../design-system/componentes/desempenho-aprendiz'
import { BlocoEnunciado, CampoMensagem, ConversaRa, HistoricoEnvios, ResumoEnvio, type MensagemRa } from '../../design-system/componentes/desempenho-ra'
import { CampoTextoLongo, EnvioArquivo } from '../../design-system/componentes/campos'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { SideSheetModal } from '../../design-system/componentes/sheets'
import { PaginaDesktop } from '../pagina-desktop'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import imagemEspecificacoes from '../../design-system/ilustracoes/img/desempenho/boletim.png'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { enunciadoRa, mensagensRa } from './abas-ensino-medio'
// Habilidade do RA (Figma ↳ Estudante › Desempenho: Habilidade H1 10578 "Atividade" e 10547 "Histórico de Mensagens").
// Topo branco com a atividade (situação, "Especificações do RA", diário, período e docentes) e abas claras; a troca de
// aba é instantânea. Atividade: enunciado, anexos, histórico de envios e "Enviar atividade" (folha "Responder Tarefa",
// Modal sheet - resposta 11004). Histórico de Mensagens: chat com o docente e campo de mensagem.
// Salvar a resposta leva a "Agora é só esperar!" (10643), cujo "Sair" volta ao RA.
const UC = 'Matemática e suas Tecnologias I'
export default function DesempenhoHabilidade() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const [aba, setAba] = useState(params.get('aba') === 'historico' ? 'historico' : 'atividade')
  const [especificacoes, setEspecificacoes] = useState(false)
  const [responder, setResponder] = useState(false)
  const [descricao, setDescricao] = useState('')
  const [mensagens, setMensagens] = useState<MensagemRa[]>(mensagensRa)
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(`${rotasEstudante.desempenhoCurso}?curso=ensino-medio`, 'sair'))
  const rodape = aba === 'atividade'
    ? <BarraAcoes><BotaoCheio onClick={() => setResponder(true)}>Enviar atividade</BotaoCheio></BarraAcoes>
    : <CampoMensagem onEnviar={(texto) => setMensagens((m) => [...m, { id: `e${m.length}`, texto, hora: new Date().toTimeString().slice(0, 5), lado: 'direita' }])} />
  const enviar = () => { setResponder(false); navegar(rotasEstudante.desempenhoRaEnviado, 'entrar') }
  const camposResposta = (classe: string) => <div className={classe}>
    <CampoTextoLongo rotulo="Descrição da resolução" valor={descricao} onChange={setDescricao} placeholder="Digite aqui" limite={1000} />
    <div className="flex flex-col gap-3">
      <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">Anexo (obrigatório)</p>
      <EnvioArquivo formatos="doc, docx, rtf, txt, pdf, wps, jpg, jpeg, png, odt, ods,xls,xlsx. Tamanho máximo permitido é de 10 MB Máximo de 3 arquivos selecionados" rotuloBotao="Escolher arquivo" />
    </div>
  </div>
  const ficha = <CartaoFicha titulo="Habilidade H1" situacao="Em andamento" esquema="aviso" rotuloArquivo="Especificações do RA" onVerArquivo={() => setEspecificacoes(true)}
    linhas={[{ rotulo: 'Nº do Diario:', valor: '386361' }, { rotulo: 'Período', valor: '10/09/2024 à 15/09/2024' }, { rotulo: 'Docentes', valor: 'Luiz Henrique de souza, Felipa de Moura Rocha, Angela Longuinho, Leandro Gerolim, Angel Silveira Silva.', empilhado: true }]} />
  const abas = <AbasPrimarias cor="clara" abas={[{ id: 'atividade', rotulo: 'Atividade' }, { id: 'historico', rotulo: 'Histórico de Mensagens' }]} valor={aba} onChange={setAba} rotulo="Seções da habilidade" />
  const atividade = <>
    <BlocoEnunciado titulo="O quê/Por quê/Como" texto={enunciadoRa} anexos={[{ nome: 'Aula 01', tamanho: '100 KB' }]} />
    <HistoricoEnvios envios={[{ nome: 'Projeto de números Finalizado', tamanho: '100 KB', data: '12/09/2024' }, { nome: 'Projeto de números ', tamanho: '100 KB', data: '11/09/2024' }]} />
  </>
  const enviarMensagem = (texto: string) => setMensagens((m) => [...m, { id: `e${m.length}`, texto, hora: new Date().toTimeString().slice(0, 5), lado: 'direita' }])
  // Desktop (app: ppe_detail_screen, coluna de 682 ≈ 692): cartão branco com a ficha e as abas; "Enviar atividade" no fim
  // da atividade; mensagens num cartão branco; "Responder Tarefa" numa gaveta de 570 com Salvar e Cancelar lado a lado.
  if (!modoMobile) return <PaginaDesktop ativo="desempenho" titulo={UC} onVoltar={voltar}>
    <section className="flex flex-col gap-3 rounded-2xl bg-white px-6 pt-6">{ficha}{abas}</section>
    {aba === 'atividade'
      ? <>{atividade}<div className="flex justify-end"><BotaoCheio onClick={() => setResponder(true)}>Enviar atividade</BotaoCheio></div></>
      : <section className="flex flex-col gap-4 rounded-2xl bg-white px-4 py-6"><ConversaRa mensagens={mensagens} /><div className="overflow-hidden rounded-xl border border-[#E1E7F8]"><CampoMensagem onEnviar={enviarMensagem} /></div></section>}
    <VisualizadorBoletim aberto={especificacoes} onFechar={() => setEspecificacoes(false)} titulo="Especificações do RA" imagem={imagemEspecificacoes} />
    <SideSheetModal aberto={responder} onFechar={() => setResponder(false)} titulo="Responder Tarefa" largura={570} acoes={{ salvar: 'Salvar', onSalvar: enviar }}>
      {camposResposta('flex flex-col gap-3 py-2')}
    </SideSheetModal>
  </PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title={`Habilidade H1 · ${UC}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={rodape}>
      <BarraTopoApp titulo={UC} cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-3 bg-white px-4 pt-4">
        <CartaoFicha titulo="Habilidade H1" situacao="Em andamento" esquema="aviso" rotuloArquivo="Especificações do RA" onVerArquivo={() => setEspecificacoes(true)}
          linhas={[{ rotulo: 'Nº do Diario:', valor: '386361' }, { rotulo: 'Período', valor: '10/09/2024 à 15/09/2024' }, { rotulo: 'Docentes', valor: 'Luiz Henrique de souza, Felipa de Moura Rocha, Angela Longuinho, Leandro Gerolim, Angel Silveira Silva.', empilhado: true }]} />
        <AbasPrimarias cor="clara" abas={[{ id: 'atividade', rotulo: 'Atividade' }, { id: 'historico', rotulo: 'Histórico de Mensagens' }]} valor={aba} onChange={setAba} rotulo="Seções da habilidade" />
      </div>
      {aba === 'atividade'
        ? <div className="flex flex-col gap-4 p-4">
            <BlocoEnunciado titulo="O quê/Por quê/Como" texto={enunciadoRa} anexos={[{ nome: 'Aula 01', tamanho: '100 KB' }]} />
            <HistoricoEnvios envios={[{ nome: 'Projeto de números Finalizado', tamanho: '100 KB', data: '12/09/2024' }, { nome: 'Projeto de números ', tamanho: '100 KB', data: '11/09/2024' }]} />
          </div>
        : <div className="px-4 py-2"><ConversaRa mensagens={mensagens} /></div>}
    </TelaMobile>
    <VisualizadorBoletim aberto={especificacoes} onFechar={() => setEspecificacoes(false)} titulo="Especificações do RA" imagem={imagemEspecificacoes} />
    {/* Modal sheet - resposta (11004): "Responder Tarefa", descrição, anexo obrigatório e "Salvar resposta" */}
    <FolhaModal aberto={responder} onFechar={() => setResponder(false)} titulo="Responder Tarefa" divisoria className="rounded-t-2xl"
      rodape={<BarraAcoes><BotaoCheio onClick={() => { setResponder(false); navegar(rotasEstudante.desempenhoRaEnviado, 'entrar') }}>Salvar resposta</BotaoCheio></BarraAcoes>}>
      <div className="flex flex-col gap-3 p-4">
        <CampoTextoLongo rotulo="Descrição da resolução" valor={descricao} onChange={setDescricao} placeholder="Digite aqui" limite={1000} />
        <div className="flex flex-col gap-3">
          <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">Anexo (obrigatório)</p>
          <EnvioArquivo formatos="doc, docx, rtf, txt, pdf, wps, jpg, jpeg, png, odt, ods,xls,xlsx. Tamanho máximo permitido é de 10 MB Máximo de 3 arquivos selecionados" rotuloBotao="Escolher arquivo" />
        </div>
      </div>
    </FolhaModal>
  </>
}

/** "Agora é só esperar!" (Habilidade H1 10643): confirmação do envio com o resumo e "Sair" (volta ao RA). */
export function DesempenhoRaEnviado() {
  const navegar = useNavegarComTransicao()
  const sair = () => navegar(`${rotasEstudante.desempenhoCurso}?curso=ensino-medio`, 'entrar')
  const conteudo = <>
    <Ilustracao nome="confirmacao" tamanho={240} />
    <div className="flex w-full flex-col gap-3"><h1 className="text-[22px] leading-7 !font-normal !text-[#15161F]">Agora é só esperar!</h1><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Sua atividade foi enviada para análise, acompanhe os status! </p></div>
    <ResumoEnvio linhas={[{ rotulo: 'Disciplina', valor: UC }, { rotulo: 'Habilidade', valor: 'H1' }, { rotulo: 'Enviado em', valor: new Date().toLocaleDateString('pt-BR') }]} />
    <BotaoContorno className="w-full" onClick={sair}>Sair</BotaoContorno>
  </>
  // Desktop: a confirmação num cartão branco dentro da página da área
  if (!modoMobile) return <PaginaDesktop ativo="desempenho" titulo="Atividade enviada" onVoltar={sair}>
    <section className="flex flex-col items-center gap-6 rounded-2xl bg-white p-8">{conteudo}</section>
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white">
      <div className="flex min-h-[calc(100dvh-var(--safe-top,0px)-24px)] flex-col items-center justify-center gap-6 px-4 py-3">{conteudo}</div>
    </TelaMobile>
  </>
}
