import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraAcoes, Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { DialogoReprovacao, EscolherArquivos, esquemaDocumento, FolhaHistoricoStatus, LinhaDoTempoStatus, SelecaoTipo, type EventoStatus } from '../../design-system/componentes/pendencias'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { cursosPendencia } from './dados'
import { enviarDocumento, historicoDe, justificativa, tiposDocumento } from './historico'
import { PaginaDesktop } from '../pagina-desktop'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconDocente from '~icons/material-symbols/badge-rounded'
// Detalhe do documento (Figma ↳ Estudante › Pendência de Documentação: Doc Pendente 2 77182 / 77249, 3 77312, 3.1 77446,
// 77379). Topo branco com o documento e a situação, Histórico de status (ver mais/menos; o olho abre a folha do evento),
// "Enviar Documento" (tipo, arquivos) e a barra "Enviar documento". O envio só fica liberado com o documento pendente e
// com tipo e arquivo escolhidos; envia, mostra "Documento enviado" (77535) e passa o documento a "Em análise".
// Entrar num documento reprovado abre o "Alerta de reprovação" (77516).
// Endereço: /pendencia-documentacao/documento?curso=<id>&doc=<id>
export default function PendenciaDocumento() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const curso = cursosPendencia.find((x) => x.id === params.get('curso')) ?? cursosPendencia[0]
  const doc = curso.documentos.find((x) => x.id === params.get('doc')) ?? curso.documentos[0]
  const [historico, setHistorico] = useState(() => historicoDe(curso.id, doc))
  const [situacao, setSituacao] = useState(doc.situacao)
  const [alerta, setAlerta] = useState(!!doc.reprovacoes)
  const [evento, setEvento] = useState<EventoStatus | undefined>()
  const [tipo, setTipo] = useState<string | undefined>()
  const [arquivos, setArquivos] = useState<{ nome: string; tamanho: string }[]>([])
  const [enviado, setEnviado] = useState(false)
  const liberado = situacao === 'Pendente'
  const pronto = liberado && !!tipo && arquivos.length > 0
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(`${rotasEstudante.pendenciasCurso}?curso=${curso.id}`, 'sair'))
  const enviar = () => { if (!tipo) return; enviarDocumento(curso.id, doc, tipo, arquivos[0].nome); setHistorico(historicoDe(curso.id, doc)); setSituacao('Em análise'); setTipo(undefined); setArquivos([]); setEnviado(true) }
  const rotulo = situacao === 'Aprovado' ? 'Concluído' : situacao
  const dialogos = <>
    <FolhaHistoricoStatus evento={evento} onFechar={() => setEvento(undefined)} />
    <DialogoReprovacao aberto={alerta} onFechar={() => setAlerta(false)} justificativa={justificativa} />
    <DialogoConfirmacao aberto={enviado} onFechar={() => setEnviado(false)} titulo="Documento enviado" />
  </>
  // Desktop (Figma "Doc Pendente 2"): cartão do documento (situação, disciplina, docente e histórico) e cartão "Enviar Documento" com o botão
  // no canto; o histórico e o alerta de reprovação abrem como diálogos (432/570 px)
  if (!modoMobile) return <PaginaDesktop ativo="pendencias" titulo="Pendência de Documentação" onVoltar={voltar}>
    <section className="flex flex-col gap-2 rounded-2xl bg-white p-6 text-[#15161F]">
      <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{doc.titulo}</h2>
      <div><Etiqueta tamanho="md" esquema={esquemaDocumento[rotulo] ?? 'neutro'}>{rotulo}</Etiqueta></div>
      {[{ icone: <IconEscola />, texto: 'Disciplina: {nome completo da disciplina}' }, { icone: <IconDocente />, texto: 'Docente: {nome do docente}' }].map((l) => <span key={l.texto} className="flex items-center gap-2 text-sm leading-5 tracking-[0.25px]">
        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-[#FFE0EE] text-[#F86EAB] [&_svg]:size-4">{l.icone}</span>{l.texto}</span>)}
      <LinhaDoTempoStatus key={historico.length} eventos={historico} onVer={setEvento} />
    </section>
    <section className="flex flex-col gap-4 rounded-2xl bg-white p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Enviar Documento</h2><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Caso o documento tenha frente e verso, anexe os dois lados.</p></div>
        <Button disabled={!pronto} onClick={enviar} semTooltip className="shrink-0">Enviar documento</Button>
      </div>
      <div className="flex flex-col gap-1.5"><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Escolha uma opção:</p><SelecaoTipo valor={tipo} opcoes={tiposDocumento} onChange={setTipo} desativado={!liberado} /></div>
      <EscolherArquivos arquivos={arquivos} onChange={setArquivos} desativado={!liberado} />
    </section>
    {dialogos}
  </PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title={doc.titulo} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]"
      rodape={<BarraAcoes><Button disabled={!pronto} onClick={enviar} semTooltip>Enviar documento</Button></BarraAcoes>}>
      <BarraTopoApp titulo="Pendência de Documentação" cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-2 bg-white px-4 py-3">
        <div className="flex flex-col gap-1"><h1 className="text-base leading-6 !font-medium tracking-[0.15px] !text-[#15161F]">{doc.titulo}</h1><Etiqueta tamanho="md" esquema={esquemaDocumento[rotulo] ?? 'neutro'}>{rotulo}</Etiqueta></div>
        <LinhaDoTempoStatus key={historico.length} eventos={historico} onVer={setEvento} />
      </div>
      <div className="p-4">
        <section className="flex flex-col gap-4 rounded-xl bg-white px-4 py-3">
          <div className="flex flex-col gap-0.5"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Enviar Documento</h2><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Caso o documento tenha frente e verso, anexe os dois lados.</p></div>
          <div className="flex flex-col gap-1.5"><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Escolha uma opção:</p><SelecaoTipo valor={tipo} opcoes={tiposDocumento} onChange={setTipo} desativado={!liberado} /></div>
          <EscolherArquivos arquivos={arquivos} onChange={setArquivos} desativado={!liberado} />
        </section>
      </div>
    </TelaMobile>
    <FolhaHistoricoStatus evento={evento} onFechar={() => setEvento(undefined)} />
    <DialogoReprovacao aberto={alerta} onFechar={() => setAlerta(false)} justificativa={justificativa} />
    <DialogoConfirmacao aberto={enviado} onFechar={() => setEnviado(false)} titulo="Documento enviado" />
  </>
}
