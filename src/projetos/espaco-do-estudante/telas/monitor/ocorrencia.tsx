import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconCodigo from '~icons/material-symbols/info-rounded'
import IconData from '~icons/material-symbols/calendar-month-rounded'
import { VisualizadorArquivo, type ArquivoVisualizado } from '../../design-system/componentes/documentos'
import { CampoAnexos, CampoDescricao, CartaoAlunoFicha, FolhaCancelarOcorrencia, PerguntaSimNao, SelecaoMotivo, type ArquivoAnexo } from '../../design-system/componentes/monitor'
import { Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import imagemAnexo from '../../design-system/ilustracoes/img/desempenho/boletim.png'
import { rotasEstudante } from '../rotas-estudante'
import { TelaMonitor } from './acompanhamento'
import { alunosCotista, cancelarOcorrencia, cursosCotista, motivosOcorrencia, ocorrenciasDe, salvarOcorrencia, tituloMotivo, useDadosMonitor, type MotivoOcorrencia } from './dados'
// Ocorrências do Monitor (Figma ↳ Monitor, "Acompanhamento de cotista › Ocorrências": Ocorrência 01/02, Editar, Atitude/Frequência, Modal visualizar e Cancelamento de Ocorrência).
//   Formulário (/acompanhamento/ocorrencia/nova, com ?id= para editar): motivo (Atitude, Aprendizagem, Frequência), descrição até 1000, Acompanhamento Pedagógico
//     (Sim abre uma 2ª descrição), Publicar no Espaço do Estudante e anexos opcionais (até 2 arquivos de 2 MB). "Salvar ocorrência" libera com motivo, descrição e a
//     publicação respondidos.
//   Detalhe (/acompanhamento/ocorrencia): título, "Gerar PDF", situação, código (copiável) e data de criação, as respostas e os anexos; "Editar" abre o formulário e
//     "Cancelar" abre a folha com o motivo do cancelamento (a ocorrência passa a "Cancelado" e sai dos contadores). Dados fictícios.
const arquivoDe = (a: ArquivoAnexo): ArquivoVisualizado => ({ titulo: a.nome, imagem: imagemAnexo, nomeDownload: `${a.nome.replace(/\.[^.]+$/, '')}.png` })
function useContexto() {
  const [params] = useSearchParams()
  const curso = cursosCotista.find((c) => c.id === params.get('curso')) ?? cursosCotista[0]
  const aluno = alunosCotista.find((a) => a.id === params.get('aluno')) ?? alunosCotista[0]
  const id = params.get('id') ?? undefined
  return { curso, aluno, id, ocorrencia: id ? ocorrenciasDe(aluno.id).find((o) => o.id === id) : undefined }
}
const botaoRodape = 'w-full rounded-full'
/** Nova ocorrência e Editar ocorrência. */
export function OcorrenciaFormulario() {
  useDadosMonitor()
  const navigate = useNavigate()
  const { curso, aluno, id, ocorrencia } = useContexto()
  const [motivo, setMotivo] = useState<MotivoOcorrencia | undefined>(ocorrencia?.motivo)
  const [descricao, setDescricao] = useState(ocorrencia?.descricao ?? '')
  const [acompanhamento, setAcompanhamento] = useState(ocorrencia?.acompanhamento ?? false)
  const [descricaoAcomp, setDescricaoAcomp] = useState(ocorrencia?.descricaoAcompanhamento ?? '')
  const [publicar, setPublicar] = useState<boolean | undefined>(ocorrencia?.publicar)
  const [anexos, setAnexos] = useState<ArquivoAnexo[]>(ocorrencia?.anexos ?? [])
  const [aberto, setAberto] = useState<ArquivoVisualizado>()
  const editando = !!ocorrencia
  const valido = !!motivo && descricao.trim() !== '' && publicar !== undefined && (!acompanhamento || descricaoAcomp.trim() !== '')
  const detalhe = (idOcorrencia: string) => `${rotasEstudante.ocorrencia}?curso=${curso.id}&aluno=${aluno.id}&id=${idOcorrencia}`
  const voltar = () => navigate(editando ? detalhe(id as string) : `${rotasEstudante.acompanhamentoAluno}?curso=${curso.id}&aluno=${aluno.id}&aba=ocorrencias`, { replace: true })
  const salvar = () => {
    if (!valido || !motivo || publicar === undefined) return
    const salvo = salvarOcorrencia(aluno.id, { motivo, descricao: descricao.trim(), acompanhamento, descricaoAcompanhamento: acompanhamento ? descricaoAcomp.trim() : '', publicar, anexos }, ocorrencia?.id)
    toast.success(editando ? 'Ocorrência atualizada' : 'Ocorrência salva')
    navigate(editando ? detalhe(salvo) : `${rotasEstudante.acompanhamentoAluno}?curso=${curso.id}&aluno=${aluno.id}&aba=ocorrencias`, { replace: true })
  }
  return <TelaMonitor titulo={editando ? 'Editar ocorrência' : 'Nova ocorrência'} fundo="branco" onVoltar={voltar} rodapePlano
    rodape={<div className="bg-white px-4 pt-2 pb-2"><button type="button" disabled={!valido} onClick={salvar} className="h-12 w-full rounded-full bg-[var(--edu-p-600)] text-base font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:bg-[#E1E3E5] disabled:text-[#8B8B97]">Salvar ocorrência</button></div>}>
    <div className="flex flex-col gap-6 px-4 py-3 pb-6">
      <CartaoAlunoFicha nome={aluno.nome} matricula={aluno.matricula} />
      <section aria-label="Motivo" className="flex flex-col gap-3">
        <h2 className="text-base leading-6 font-bold tracking-[0.15px] text-[#15161F]">Motivo</h2>
        <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Qual o motivo da ocorrência?</p>
        <SelecaoMotivo valor={motivo} opcoes={motivosOcorrencia} onChange={(v) => setMotivo(v as MotivoOcorrencia)} />
        <CampoDescricao valor={descricao} onChange={setDescricao} />
      </section>
      <PerguntaSimNao titulo="Acompanhamento Pedagógico" valor={acompanhamento} onChange={setAcompanhamento} ajuda={acompanhamento ? 'Um colaborador será responsável por acompanhar o caso do aluno.' : undefined}>
        {acompanhamento && <CampoDescricao valor={descricaoAcomp} onChange={setDescricaoAcomp} />}
      </PerguntaSimNao>
      <PerguntaSimNao titulo="Publicar ocorrência no Espaço do Estudante?" valor={publicar} onChange={setPublicar} />
      <section aria-label="Anexo" className="flex flex-col gap-3">
        <h2 className="text-base leading-6 font-bold tracking-[0.15px] text-[#15161F]">Anexo (opcional)</h2>
        <CampoAnexos arquivos={anexos} onChange={setAnexos} onAbrir={(a) => setAberto(arquivoDe(a))} />
      </section>
    </div>
    <VisualizadorArquivo arquivo={aberto} onFechar={() => setAberto(undefined)} />
  </TelaMonitor>
}
/** Detalhe da ocorrência. */
export function OcorrenciaDetalhe() {
  useDadosMonitor()
  const navigate = useNavigate()
  const { curso, aluno, ocorrencia } = useContexto()
  const [aberto, setAberto] = useState<ArquivoVisualizado>()
  const [cancelando, setCancelando] = useState(false)
  const voltar = () => navigate(`${rotasEstudante.acompanhamentoAluno}?curso=${curso.id}&aluno=${aluno.id}&aba=ocorrencias`, { replace: true })
  if (!ocorrencia) return <TelaMonitor titulo="Ocorrência" onVoltar={voltar}><p className="mx-4 rounded-xl bg-white p-6 text-center text-sm leading-5 text-[#8B8B97]">Ocorrência não encontrada.</p></TelaMonitor>
  const cancelada = ocorrencia.situacao === 'cancelada'
  const copiar = async () => {
    try { await navigator.clipboard.writeText(ocorrencia.codigo) } catch { /* sem permissão da área de transferência */ }
    toast.success('Código copiado')
  }
  const gerarPdf = () => setAberto({ titulo: 'Ocorrência', imagem: imagemAnexo, nomeDownload: `ocorrencia-${ocorrencia.codigo}.png` })
  const editar = `${rotasEstudante.novaOcorrencia}?curso=${curso.id}&aluno=${aluno.id}&id=${ocorrencia.id}`
  return <TelaMonitor titulo="Ocorrência" onVoltar={voltar}
    rodape={!cancelada ? <div className="flex flex-col gap-2">
      <Button size="lg" className={botaoRodape} onClick={() => navigate(editar)}>Editar</Button>
      <button type="button" onClick={() => setCancelando(true)} className="h-10 w-full rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium text-[#D41F1F] outline-none focus-visible:ring-2 focus-visible:ring-[#D41F1F] active:bg-[#F2F4F6]">Cancelar</button>
    </div> : undefined}>
    <div className="flex flex-col gap-3 px-4 pb-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-start gap-4"><h1 className="min-w-0 flex-1 text-base leading-5 font-bold !text-[#15161F]">{tituloMotivo[ocorrencia.motivo]}</h1>
          <button type="button" onClick={gerarPdf} className="shrink-0 rounded text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Gerar PDF</button></div>
        {cancelada ? <Etiqueta esquema="perigo">Cancelado</Etiqueta> : <Etiqueta esquema="aviso">Em acompanhamento</Etiqueta>}
        <p className="flex items-center gap-2 text-xs leading-4 text-[#15161F]"><span aria-hidden className="grid size-5 place-items-center rounded-full bg-[#F9E0F1] text-[#8F0041] [&>svg]:size-3"><IconCodigo /></span>Código: <strong className="font-bold">{ocorrencia.codigo}</strong>
          <button type="button" aria-label="Copiar código" onClick={copiar} className="grid size-5 place-items-center rounded text-[#444655] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><IconCopiar className="size-3.5" aria-hidden /></button></p>
        <p className="flex items-center gap-2 text-xs leading-4 text-[#15161F]"><span aria-hidden className="grid size-5 place-items-center rounded-full bg-[#F9E0F1] text-[#8F0041] [&>svg]:size-3"><IconData /></span>Data de criação: <strong className="font-bold">{ocorrencia.criadaEm}</strong></p>
      </header>
      <CartaoAlunoFicha nome={aluno.nome} matricula={aluno.matricula} />
      <article className="flex flex-col gap-3 rounded-xl bg-white px-4 py-3">
        <h2 className="text-base leading-6 font-bold tracking-[0.15px] text-[#15161F]">{tituloMotivo[ocorrencia.motivo]}</h2>
        <CampoDescricao leitura valor={ocorrencia.descricao} />
      </article>
      <article className={cn('rounded-xl bg-white px-4 py-3')}>
        <PerguntaSimNao leitura titulo="Acompanhamento Pedagógico" valor={ocorrencia.acompanhamento}>
          {ocorrencia.acompanhamento && <CampoDescricao leitura valor={ocorrencia.descricaoAcompanhamento} />}
        </PerguntaSimNao>
      </article>
      <article className="rounded-xl bg-white px-4 py-3"><PerguntaSimNao leitura titulo="Publicar ocorrência no Espaço do Estudante?" valor={ocorrencia.publicar} /></article>
      {ocorrencia.anexos.length > 0 && <article className="flex flex-col gap-2 rounded-xl bg-white px-4 py-3">
        <h2 className="text-base leading-6 font-bold tracking-[0.15px] text-[#15161F]">Anexo</h2>
        <CampoAnexos somenteLeitura arquivos={ocorrencia.anexos} onAbrir={(a) => setAberto(arquivoDe(a))} />
      </article>}
      {cancelada && ocorrencia.motivoCancelamento && <article className="rounded-xl bg-white px-4 py-3"><CampoDescricao leitura rotulo="Motivo do cancelamento" valor={ocorrencia.motivoCancelamento} /></article>}
    </div>
    <FolhaCancelarOcorrencia aberto={cancelando} onFechar={() => setCancelando(false)} aluno={aluno}
      onCancelar={(motivo) => { cancelarOcorrencia(aluno.id, ocorrencia.id, motivo); setCancelando(false); toast.success('Ocorrência cancelada') }} />
    <VisualizadorArquivo arquivo={aberto} onFechar={() => setAberto(undefined)} />
  </TelaMonitor>
}
