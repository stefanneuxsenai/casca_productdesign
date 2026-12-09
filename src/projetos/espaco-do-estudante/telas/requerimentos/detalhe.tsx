import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { AvisoInfo } from '../../design-system/componentes/financeiro'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { ErroCarregar } from '../../design-system/componentes/home-desktop'
import { Fragment, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { BolhaMensagem, CampoMensagem, MarcaConversa } from '../../design-system/componentes/central-ajuda-conversa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { VisualizadorArquivo } from '../../design-system/componentes/documentos'
import { AnexoMensagem, CabecalhoAtendimento, CabecalhoRequerimento, FolhaCancelarRequerimento, FolhaTipoArquivo, SecaoAnexos, SecaoDetalhesSolicitacao, SecaoObservacao, SecaoUcsSelecionadas, type TipoArquivo } from '../../design-system/componentes/requerimentos'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import boleto from '../../design-system/ilustracoes/img/requerimentos/boleto.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { cancelarRequerimento, enviarMensagemRequerimento, marcarLidas, podeCancelarRequerimento, useRequerimentos } from './dados'
// Detalhes do requerimento (Figma ↳ Requerimento - NOVO: aguardando retorno 51425, aguardando secretaria 51476, concluído com
// boleto 51520 e 51564, vencido 51714, mensagens 51660, 51680 e vazio 51564; modais 51657, 51765 e 56836). Topo azul com ID (copiar),
// curso, matrícula, status recolhível e Valor (Ver boleto abre o boleto, com baixar e enviar por e-mail). Abas Geral e Mensagens: Geral
// mostra Detalhes, Unidades Curriculares, Observação e Anexos, e Cancelar (pede o motivo e o requerimento vira Cancelado); Mensagens
// é o chat "Atendimento de Trâmites" (o "+" abre o Tipo do arquivo). Endereço: /requerimentos/detalhe?id=<id>[&aba=mensagens].
const aceita: Record<TipoArquivo, { accept: string; capture?: 'environment' }> = { camera: { accept: 'image/*', capture: 'environment' }, imagem: { accept: 'image/*' }, video: { accept: 'video/*' }, pdf: { accept: 'application/pdf' } }
const tamanho = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`)
export default function DetalheRequerimento() {
  const navegar = useNavegarComTransicao()
  const lista = useRequerimentos()
  const [params] = useSearchParams()
  const r = lista.find((x) => x.id === params.get('id')) ?? lista[0]
  const [aba, setAba] = useState<'geral' | 'mensagens'>(params.get('aba') === 'mensagens' ? 'mensagens' : 'geral')
  const [verBoleto, setVerBoleto] = useState(false)
  const [tipoArquivo, setTipoArquivo] = useState(false)
  const [cancelar, setCancelar] = useState(false)
  const [cancelamentoEnviado, setCancelamentoEnviado] = useState(false)
  const status = useScreenStatus()
  // App (mensagem_input_widget): requerimento encerrado não aceita mensagens
  const [aviso, setAviso] = useState<string>()
  const entrada = useRef<HTMLInputElement>(null)
  const fim = useRef<HTMLDivElement>(null)
  const total = r.mensagens.length
  const temNaoLidas = r.naoLidas > 0
  useEffect(() => { if (aba === 'mensagens') marcarLidas(r.id) }, [aba, r.id])
  useEffect(() => {
    if (aba !== 'mensagens') return
    const rolavel = fim.current?.closest('[data-component="tela-mobile"]')?.firstElementChild as HTMLElement | null
    if (rolavel) rolavel.scrollTop = rolavel.scrollHeight
  }, [total, aba])
  const escolherArquivo = (t: TipoArquivo) => {
    setTipoArquivo(false)
    const el = entrada.current
    if (!el) return
    el.accept = aceita[t].accept
    if (aceita[t].capture) el.setAttribute('capture', aceita[t].capture)
    else el.removeAttribute('capture')
    el.value = ''
    el.click()
  }
  const enviarArquivo = (f?: File) => { if (f) enviarMensagemRequerimento(r.id, { arquivo: { nome: f.name, tamanho: tamanho(f.size) } }) }
  const baixarNaMensagem = () => setAviso('Arquivo baixado!')
  const chat = aba === 'mensagens'
  const semEnvio = r.situacao === 'Cancelado' || r.situacao === 'Reprovado'
  return <>
    {!modoMobile && <PageHeader title={`Requerimento ${r.id}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]"
      rodape={chat && r.mensagens.length > 0 ? (semEnvio ? <p role="note" className="bg-white px-4 py-3 text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Não é possível enviar mensagens para este requerimento.</p> : <CampoMensagem onEnviar={(texto) => enviarMensagemRequerimento(r.id, { texto })} onAnexar={() => setTipoArquivo(true)} />) : undefined}>
      <BarraTopoApp titulo="Detalhes do requerimento" cor="inversa" onVoltar={() => navegar(rotasEstudante.requerimentos, 'sair')} />
      <CabecalhoRequerimento titulo={r.titulo} id={r.id} curso={r.curso} matricula={r.matricula} historico={r.historico} valor={r.valor} boleto={r.boleto === 'vencido' ? undefined : r.boleto}
        alerta={r.boleto === 'vencido' ? <><b className="block">Boleto vencido ou cancelado</b>Para dar continuidade à solicitação, realize um novo requerimento para gerar um novo boleto.</> : undefined}
        aba={aba} onAba={setAba} mensagensNovas={temNaoLidas} onBoleto={() => setVerBoleto(true)} />
      {status === 'carregando'
        ? <div role="status" aria-label="Carregando" className="flex flex-col gap-3 p-4">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-24 w-full rounded-xl bg-[#DADBDD]" />)}</div>
        : status === 'erro' ? <ErroCarregar className="p-8" />
        : !chat
        ? <div className="flex flex-col gap-4 p-4">
            <SecaoDetalhesSolicitacao solicitadoEm={r.solicitadoEmDetalhe} email={r.contato} extras={r.detalhes} />
            {r.periodos.length > 0 && <SecaoUcsSelecionadas periodos={r.periodos} />}
            {r.observacao && <SecaoObservacao texto={r.observacao} />}
            {r.anexos.length > 0 && <SecaoAnexos anexos={r.anexos} />}
            {podeCancelarRequerimento(r)
              ? <Button variant="destructive-outline" onClick={() => setCancelar(true)} className="w-full">Cancelar</Button>
              : <AvisoInfo esquema="aviso" titulo="Cancelamento não permitido" texto="Este requerimento não pode ser cancelado." />}
          </div>
        : r.mensagens.length === 0
          ? <div className="flex flex-col items-center gap-3 px-8 pt-16"><Ilustracao nome="vazio-mensagem" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhuma mensagem</p></div>
          : <div className="flex flex-col gap-4 pb-4">
              <CabecalhoAtendimento />
              {status === 'aviso-importante' && <div className="px-4"><AvisoInfo esquema="aviso" titulo="Aviso importante: Documento pendente" texto="Envie o documento solicitado pela secretaria para dar continuidade." /></div>}
              <div className="flex flex-col gap-4 px-4">
                {r.mensagens.map((m, i) => <Fragment key={m.id}>
                  {(i === 0 || r.mensagens[i - 1].dia !== m.dia) && <MarcaConversa cor="dia">{m.dia}</MarcaConversa>}
                  <BolhaMensagem de={m.de} nome={m.nome} setor={m.setor} hora={m.hora}>{m.arquivo ? <AnexoMensagem nome={m.arquivo.nome} tamanho={m.arquivo.tamanho} onBaixar={baixarNaMensagem} /> : m.texto}</BolhaMensagem>
                </Fragment>)}
                <div ref={fim} />
              </div>
            </div>}
    </TelaMobile>
    <input ref={entrada} type="file" hidden aria-hidden tabIndex={-1} onChange={(e) => enviarArquivo(e.target.files?.[0])} />
    <FolhaTipoArquivo aberto={tipoArquivo} onFechar={() => setTipoArquivo(false)} onEscolher={escolherArquivo} />
    <FolhaCancelarRequerimento aberto={cancelar} onFechar={() => setCancelar(false)} onCancelar={(motivo) => { cancelarRequerimento(r.id, motivo); setCancelar(false); setCancelamentoEnviado(true) }} />
    <DialogoConfirmacao aberto={cancelamentoEnviado} onFechar={() => setCancelamentoEnviado(false)} titulo="Solicitação enviada" texto="A solicitação de cancelamento foi enviada com sucesso." />
    <VisualizadorArquivo arquivo={verBoleto ? { titulo: `Boleto ${r.id}`, imagem: boleto, nomeDownload: `boleto-${r.id}.png` } : undefined} ajuste="contain" onFechar={() => setVerBoleto(false)}
      aoBaixar={() => setAviso('Arquivo baixado!')} acao={{ rotulo: 'Enviar por e-mail', onClick: () => { setVerBoleto(false); setAviso(`Boleto enviado para ${r.contato}`) } }} />
    <DialogoSucesso aberto={!!aviso} onFechar={() => setAviso(undefined)} titulo={aviso ?? ''} />
  </>
}
