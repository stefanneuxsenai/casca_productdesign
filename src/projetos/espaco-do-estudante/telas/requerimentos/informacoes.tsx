import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EtapaRequerimento, TopoNovoRequerimento } from './etapa'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import { CampoSuspenso, OpcaoSuspensa } from '../../design-system/componentes/requerimentos-novo'
import { AlertaVermelho, AvisoLaranja, CampoArquivo, CampoArquivosMultiplos, CampoData, CampoLeituraFlutuante, CampoObservacao, CampoResponsavel, CampoTextoFlutuante, FolhaResponsavelUnico, GrupoRadio, LinhaUcsSelecionadas, RodapeResumo, RodapeValor, RotuloCampo, TituloServico } from '../../design-system/componentes/requerimentos-servico'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarRascunho, brlReq, coordenadorAac, motivoAjus, submotivosAjus, dadosCadastrais, dataFinalJustificativa, definirCampo, escolherTipo, fimContrato, extrasPrincipais, informacoesExtras, justificativasFalta, matriculas, mesesFrequencia, tiposDesconto, modalidadesAac, motivosDesistencia, motivosTrancamento, passoCompleto, polosTransferencia, primeiroEmail, reiniciarRascunho, responsavelDo, responsaveisRequerimento, retornoValido, tipoDo, tiposAtividadeAac, tiposRequerimento, ucsMarcadas, ucsRequerimento, useRascunhoRequerimento, valorDoServico } from './novo'
// Novo requerimento, "Informações" dos serviços (Figma ↳ Requerimento - NOVO). Cada tipo tem os seus passos (?p=1, 2…); aqui estão todos os blocos: responsável
// financeiro (folha "Responsáveis"), unidades curriculares e dados cadastrais (telas próprias), motivo da desistência, histórico e ementa, observação com anexo
// (opcional ou obrigatório), justificativa de falta (tipo, motivo e período), AAC (modalidade, tipo, datas e coordenador) e anexos, trancamento (motivo e
// data de retorno), polo de transferência. A faixa de Valor (ou o resumo dos dados) fica em cima da barra; o Próximo só libera com o passo preenchido.
// Depois do último passo vêm os Termos. Aberta direto, usa o Apressamento de Registro de Diplomas.
const dataBr = (iso?: string) => (iso ? iso.split('-').reverse().join('/') : '')
export default function InformacoesRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const [params] = useSearchParams()
  const [folha, setFolha] = useState(false)
  const tipo = tipoDo(r)
  useEffect(() => {
    if (tipo?.servico) return
    const t = tiposRequerimento.find((x) => x.id === 'Apressamento de Registro de Diplomas')
    if (!t) return
    escolherTipo(t)
    atualizarRascunho({ matriculaId: matriculas[0].id, email: primeiroEmail() })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const passos = tipo?.servico?.passos ?? []
  const p = Math.min(Math.max(Number(params.get('p') ?? 1), 1), Math.max(passos.length, 1))
  const passo = passos[p - 1]
  const resp = responsavelDo(r)
  const valor = valorDoServico(r)
  const comValor = !!(tipo?.servico?.valor || tipo?.servico?.valorUc)
  const c = r.campos
  const rota = (n: number) => `${rotasEstudante.requerimentoInformacoes}?p=${n}`
  const cancelar = () => { reiniciarRascunho(); navegar(rotasEstudante.requerimentos, 'sair') }
  const voltar = () => (p > 1 ? navegar(rota(p - 1), 'sair') : navegar(rotasEstudante.requerimentoNovo, 'sair'))
  const proximo = () => (p < passos.length ? navegar(rota(p + 1), 'entrar') : navegar(rotasEstudante.requerimentoTermos, 'entrar'))
  const linhas = tipo?.servico?.valorUc ? ucsMarcadas(r).map((u): [string, string] => [`P${u.periodo} - ${u.nome}`, brlReq(tipo.servico?.valorUc ?? 0)]) : undefined
  const final = dataFinalJustificativa(c.inicio, c.dias)
  const retornoInvalido = !!c.dataRetorno && !retornoValido(c.dataRetorno)
  const bloco = (rotulo: string, apoio: string | undefined, conteudo: React.ReactNode, obrigatorio = true) => <div className="flex flex-col gap-3"><RotuloCampo obrigatorio={obrigatorio} apoio={apoio}>{rotulo}</RotuloCampo>{conteudo}</div>
  const opcoes = (chave: string, lista: string[], placeholder = 'Selecione', flutuante = false) => <CampoSuspenso rotulo={chave} valor={c[chave]} placeholder={placeholder} rotuloFlutuante={flutuante}>{(fechar) => <>{lista.map((o) => <OpcaoSuspensa key={o} rotulo={o} selecionada={c[chave] === o} onClick={() => { definirCampo(chave, o); fechar() }} />)}</>}</CampoSuspenso>
  const responsavel = bloco('Responsável Financeiro', undefined, <CampoResponsavel nome={resp?.nome} cpf={resp?.cpf} onClick={() => setFolha(true)} />)
  const ucs = bloco('Seleção de Unidade Curricular', undefined, <LinhaUcsSelecionadas rotulo="Unidade Curricular" contador={`${r.ucs.length}/${ucsRequerimento.length}`} completo={r.ucs.length > 0} onClick={() => navegar(rotasEstudante.requerimentoUcs, 'entrar')} />)
  const observacao = (obrigatoria: boolean) => bloco('Observação', 'Informe o motivo ou detalhes adicionais sobre a solicitação', <CampoObservacao valor={r.observacao} onChange={(v) => atualizarRascunho({ observacao: v })} obrigatoria={obrigatoria} />, obrigatoria)
  return <>
    <EtapaRequerimento conteudoClassName="bg-white"
      rodape={<>{comValor && <RodapeValor rotulo={tipo?.servico?.valorUc ? 'Valor total' : 'Valor'} total={brlReq(valor ?? 0)} linhas={linhas} email={r.email} />}
        {tipo?.servico?.passos.includes('dados-cadastrais') && r.dados.length > 0 && <RodapeResumo itens={r.dados} />}
        {!modoMobile && tipo?.servico?.passos.includes('extras') && extrasPrincipais(r.extras).length > 0 && <RodapeResumo itens={extrasPrincipais(r.extras)} />}
        <BarraRematricula rotuloEsquerda="Voltar" onEsquerda={voltar} onProximo={proximo} progresso={passos.length ? p / (passos.length + 1) : 0} desativado={!passo || !passoCompleto(r, passo)} plana={!modoMobile} /></>}>
      {!modoMobile && <TopoNovoRequerimento />}
      {modoMobile && <div data-barra-topo className="sticky top-0 z-20 grid h-12 grid-cols-[1fr_auto_1fr] items-center bg-white shadow-[0_1px_0_#FFFFFF]">
        <Button variant="ghost" onClick={cancelar} className="justify-self-start text-primary">Cancelar</Button>
        <h1 className="text-base leading-6 !font-bold !text-[#15161F]">Novo requerimento</h1><span />
      </div>}
      <div className="flex flex-col gap-6 px-4 pt-3 pb-6">
        <TituloServico>{tipo?.servico?.titulo ?? tipo?.nome}</TituloServico>
        {passo === 'desistencia' && <AvisoLaranja>Se houver valores pendentes, aguarde o contato da equipe financeira.</AvisoLaranja>}
        {(passo === 'responsavel' || passo === 'responsavel-ucs' || passo === 'desistencia' || passo === 'trancamento') && responsavel}
        {(passo === 'responsavel-ucs' || passo === 'ucs') && ucs}
        {passo === 'desistencia' && bloco('Motivo da desistência', 'Selecione o motivo da desistência que corresponde à sua situação.', <CampoSuspenso rotulo="Motivo da desistência" valor={r.motivo} placeholder="Selecione">{(fechar) => <>{motivosDesistencia.map((m) => <OpcaoSuspensa key={m} rotulo={m} selecionada={r.motivo === m} onClick={() => { atualizarRascunho({ motivo: m }); fechar() }} />)}</>}</CampoSuspenso>)}
        {passo === 'dados-cadastrais' && bloco('Dados Cadastrais', 'Selecione os dados que deseja alterar', <LinhaUcsSelecionadas rotulo="Dados Cadastrais" contador={`${r.dados.length}/${dadosCadastrais.length}`} completo={r.dados.length > 0} onClick={() => navegar(rotasEstudante.requerimentoDados, 'entrar')} />)}
        {passo === 'historico' && <>
          {bloco('Inserir Histórico Escolar', undefined, <CampoArquivo rotulo="Histórico escolar" arquivo={r.historico} onChange={(a) => atualizarRascunho({ historico: a })} limiteMb={2} />)}
          {bloco('Inserir Ementa', undefined, <CampoArquivo rotulo="Ementa" arquivo={r.ementa} onChange={(a) => atualizarRascunho({ ementa: a })} limiteMb={10} />)}</>}
        {passo === 'justificativa' && <>
          {bloco('Qual tipo de Justificativa de Falta você deseja realizar?', undefined, <GrupoRadio rotulo="Tipo de justificativa" opcoes={['Justificativa', 'Abono']} valor={c.tipoJf} onChange={(v) => definirCampo('tipoJf', v)} />)}
          {bloco('Escolha qual motivo', undefined, <CampoSuspenso rotulo="motivoJf" valor={c.motivoJf} placeholder="Selecione" rotuloFlutuante>{(fechar) => <>{justificativasFalta.map((o) => <OpcaoSuspensa key={o} rotulo={o} selecionada={c.motivoJf === o} onClick={() => { definirCampo('motivoJf', o); if (o !== motivoAjus) definirCampo('submotivoJf'); fechar() }} />)}</>}</CampoSuspenso>)}
          {c.motivoJf === motivoAjus && bloco('Escolha o submotivo', undefined, opcoes('submotivoJf', submotivosAjus))}
          {bloco('Qual o período?', undefined, <div className="flex flex-col gap-3"><CampoData rotulo="Inicio" valor={c.inicio} onChange={(v) => definirCampo('inicio', v)} />
            <CampoTextoFlutuante rotulo="Quantidade de dias" valor={c.dias} sufixo={Number(c.dias) === 1 ? 'dia' : 'dias'} placeholder="Ex.: 3" onChange={(v) => definirCampo('dias', v)} />
            <CampoLeituraFlutuante rotulo="Final" valor={dataBr(final)} /></div>)}</>}
        {passo === 'aac' && <>
          {bloco('Modalidade da AAC', undefined, opcoes('modalidade', modalidadesAac))}
          {bloco('Tipo de Atividade', undefined, opcoes('tipoAtividade', tiposAtividadeAac))}
          <div className="grid grid-cols-2 gap-4">
            {bloco('Data de Início', undefined, <CampoData rotulo="dd/mm/aaaa" valor={c.dataInicio} onChange={(v) => definirCampo('dataInicio', v)} />)}
            {bloco('Data de Término', undefined, <CampoData rotulo="dd/mm/aaaa" valor={c.dataFim} min={c.dataInicio} onChange={(v) => definirCampo('dataFim', v)} />)}</div>
          {bloco('Coordenador Responsável', undefined, <CampoLeituraFlutuante rotulo="Coordenador" valor={coordenadorAac} />, false)}</>}
        {passo === 'aac-anexo' && <>
          {bloco('Inserir Anexo', 'Anexe até 2 arquivos comprobatórios', <CampoArquivosMultiplos rotulo="Anexo comprobatório" arquivos={r.anexosAac} onChange={(a) => atualizarRascunho({ anexosAac: a })} max={2} limiteMb={15} />)}
          {observacao(false)}</>}
        {passo === 'trancamento' && <>
          {bloco('Motivo do trancamento', 'Selecione o motivo do trancamento que corresponde à sua situação.', opcoes('motivoTrancamento', motivosTrancamento))}
          {bloco('Data de retorno', 'Informe a data em que vai retornar para o curso.', <CampoData rotulo="dd/mm/aaaa" valor={c.dataRetorno} min={new Date().toISOString().slice(0, 10)} max={fimContrato} onChange={(v) => definirCampo('dataRetorno', v)} />)}
          {retornoInvalido && <AlertaVermelho>A data de retorno deve ser posterior a hoje e até o fim do contrato vigente ({dataBr(fimContrato)}).</AlertaVermelho>}
          <AvisoLaranja>{tipo?.servico?.segundaVez ? 'A data de retorno informada passará por validação e poderá ser alterada conforme as regras institucionais.' : 'Caso não haja retorno após o período de trancamento, sua matrícula poderá ser rescindida conforme normativas da Instituição.'}</AvisoLaranja></>}
        {passo === 'anexo-opcional' && bloco('Inserir Anexo (opcional)', undefined, <CampoArquivo rotulo="Anexo" arquivo={r.anexo} onChange={(a) => atualizarRascunho({ anexo: a })} limiteMb={2} />, false)}
        {passo === 'extras' && bloco('Informações extras', 'Indique que outras informações você gostaria de adicionar no documento', <LinhaUcsSelecionadas rotulo="Informações extras" contador={`${extrasPrincipais(r.extras).length}/${informacoesExtras.length}`} completo={r.extras.length > 0} onClick={() => navegar(rotasEstudante.requerimentoExtras, 'entrar')} />, false)}
        {passo === 'data-frequencia' && bloco('Data da Frequência', undefined, opcoes('mesFrequencia', mesesFrequencia, 'Mês', true))}
        {passo === 'data-emissao' && bloco('Data para Emissão da Declaração', 'Indique o dia do comparecimento que deve constar no documento.', <CampoData rotulo="dd/mm/aaaa" valor={c.dataEmissao} onChange={(v) => definirCampo('dataEmissao', v)} />)}
        {passo === 'desconto' && bloco('Tipos de desconto', 'Selecione o desconto que corresponde à sua situação.', opcoes('tipoDesconto', tiposDesconto))}
        {passo === 'polo' && bloco('Polo para transferência', 'Selecione um polo para realizar a solicitação de transferência', opcoes('polo', polosTransferencia))}
        {(passo === 'observacao' || passo === 'observacao-anexo') && <>
          {observacao(true)}
          {bloco(passo === 'observacao-anexo' ? 'Inserir Anexo' : 'Inserir Anexo (opcional)', undefined, <CampoArquivo rotulo="Anexo" arquivo={r.anexo} onChange={(a) => atualizarRascunho({ anexo: a })} limiteMb={2} />, passo === 'observacao-anexo')}</>}
      </div>
    <FolhaResponsavelUnico aberto={folha} onFechar={() => setFolha(false)} opcoes={responsaveisRequerimento} selecionado={r.responsavelId} onSalvar={(id) => { atualizarRascunho({ responsavelId: id }); setFolha(false) }} />
    </EtapaRequerimento>
  </>
}