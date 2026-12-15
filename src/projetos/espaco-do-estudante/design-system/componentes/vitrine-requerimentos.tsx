import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { VisualizadorArquivo } from './documentos'
import imagemAnexo from '../ilustracoes/img/requerimentos/anexo.svg'
import { AnexoMensagem, AvisoBoletoVencido, CabecalhoAtendimento, CabecalhoRequerimento, CampoBuscaRequerimentos, CartaoRequerimento, FolhaCancelarRequerimento, FolhaTipoArquivo, SecaoAnexos, SecaoDetalhesSolicitacao, SecaoObservacao, SecaoUcsSelecionadas } from './requerimentos'
import { CaixaMarcar, DialogoLimiteMensal, DialogoProximosPassos, FolhaTiposRequerimento, LinhaSelecaoRequerimento } from './requerimentos-novo'
import { AcordeaoPeriodo, CampoArquivo, CampoObservacao, CartaoMarcavel, GrupoRadio, LinhaUcsSelecionadas, RodapeValor } from './requerimentos-servico'
// Seção da vitrine: componentes de Requerimentos, mobile e desktop (registrada em src/projetos/vitrines.ts).
const historico = [{ titulo: 'Aguardando Retorno', data: '18/09/2024 às 18:30', situacao: 'atual' as const }, { titulo: 'Requerimento Criado', data: '18/09/2024 às 18:20', situacao: 'concluida' as const }]
const tipos = [{ id: 'a', nome: 'Atestado de frequência', subtitulo: 'Documento', categoria: 'Documentos' }, { id: 'b', nome: 'Aproveitamento de estudos', subtitulo: 'Serviço', categoria: 'Serviços' }]
const fundo = 'flex flex-col gap-3 rounded-xl bg-[#F2F4F6] p-4'
export function VitrineRequerimentos() {
  const [busca, setBusca] = useState('')
  const [aba, setAba] = useState<'geral' | 'mensagens'>('geral')
  const [aberto, setAberto] = useState<'tipo' | 'cancelar' | 'tipos' | 'limite' | 'passos' | 'anexo'>()
  const fechar = () => setAberto(undefined)
  const [obs, setObs] = useState('')
  const [arquivo, setArquivo] = useState<{ nome: string; tamanho: string }>()
  const [periodo, setPeriodo] = useState(true)
  const [marcado, setMarcado] = useState(true)
  const [caixa, setCaixa] = useState(false)
  const [radio, setRadio] = useState<string>()
  return <div className="flex flex-col gap-6">
    <Bloco titulo="Lista" nota="CampoBuscaRequerimentos (normal e compacto, desktop) e CartaoRequerimento (aguardando, com boleto e vencido)">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[360px]`}>
          <CampoBuscaRequerimentos valor={busca} onChange={setBusca} />
          <CartaoRequerimento id="618542" titulo="Validação de Competências" situacao="Aguardando Retorno" contato="estudante@gmail.com" solicitadoEm="18/09/2024" naoLidas={2} />
          <CartaoRequerimento id="618120" titulo="Atestado de frequência" situacao="Aprovado" contato="estudante@gmail.com" solicitadoEm="10/09/2024" resultado={{ boleto: true, documento: 'Atestado' }} />
          <CartaoRequerimento id="617990" titulo="Segunda via de diploma" situacao="Cancelado" contato="estudante@gmail.com" solicitadoEm="02/09/2024" resultado={{ boleto: true }} boletoVencido />
        </div>
        <div className={`${fundo} w-[340px]`}><CampoBuscaRequerimentos compacto valor={busca} onChange={setBusca} /></div>
      </div>
    </Bloco>
    <Bloco titulo="Detalhe" nota="CabecalhoRequerimento (mobile e desktop), seções da aba Geral, SecaoAnexos (abre o visualizador), AvisoBoletoVencido, CabecalhoAtendimento e AnexoMensagem">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[360px]`}>
          <CabecalhoRequerimento titulo="Validação de Competências" id="618542" curso="Técnico em Desenvolvimento de Sistemas" matricula="1809590" historico={historico} valor="R$ 45,00" boleto="disponivel" aba={aba} onAba={setAba} mensagensNovas />
          <SecaoDetalhesSolicitacao solicitadoEm="18/09 às 18:30" email="estudante@gmail.com" />
          <SecaoUcsSelecionadas periodos={[{ periodo: 'Período 1', ucs: [{ nome: 'Lógica de programação', horas: '60h' }, { nome: 'Banco de dados', horas: '40h' }] }]} />
          <SecaoObservacao texto="Solicito a validação das competências adquiridas no estágio." />
          <SecaoAnexos anexos={[{ nome: 'Atestado', tamanho: '100 KB' }]} onAbrir={() => setAberto('anexo')} />
          <AvisoBoletoVencido />
        </div>
        <div className={`${fundo} w-[692px] max-w-full`}>
          <CabecalhoRequerimento desktop titulo="Validação de Competências" id="618542" curso="Técnico em Desenvolvimento de Sistemas" matricula="1809590" historico={historico} valor="R$ 45,00" boleto="indisponivel" aba={aba} onAba={setAba} mensagensNovas />
          <div className="rounded-xl bg-white pb-3"><CabecalhoAtendimento /></div>
          <div className="w-[300px] rounded-xl bg-[var(--edu-p-600)] p-3 text-white"><AnexoMensagem nome="comprovante.pdf" tamanho="120 KB" onBaixar={() => {}} /></div>
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Novo requerimento" nota="LinhaSelecaoRequerimento, CaixaMarcar e os campos dos serviços: LinhaUcsSelecionadas, AcordeaoPeriodo, CartaoMarcavel, GrupoRadio, CampoObservacao, CampoArquivo e RodapeValor">
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <LinhaSelecaoRequerimento rotulo="Tipo de requerimento" pergunta="Qual requerimento você quer fazer?" valor="Atestado de frequência" etiqueta="Documentos" onClick={() => setAberto('tipos')} />
          <LinhaSelecaoRequerimento rotulo="Matrícula" pergunta="Para qual matrícula?" desabilitado onClick={() => {}} ultimo />
          <CaixaMarcar rotulo="Li e concordo com os termos" marcada={caixa} onChange={setCaixa} />
          <LinhaUcsSelecionadas rotulo="Unidades curriculares" contador="2 selecionadas" completo onClick={() => {}} />
          <AcordeaoPeriodo rotulo="Período 1" aberto={periodo} onClick={() => setPeriodo(!periodo)}>
            <CartaoMarcavel rotulo="Lógica de programação" marcado={marcado} onChange={setMarcado} />
          </AcordeaoPeriodo>
          <GrupoRadio rotulo="Modalidade" opcoes={['Presencial', 'A distância']} valor={radio} onChange={setRadio} />
        </div>
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <CampoObservacao valor={obs} onChange={setObs} />
          <CampoArquivo rotulo="Anexo" arquivo={arquivo} onChange={setArquivo} />
          <RodapeValor rotulo="Valor" total="R$ 45,00" linhas={[['Taxa', 'R$ 45,00']]} email="estudante@gmail.com" />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Folhas e diálogos" nota="Tipo do arquivo, Cancelar requerimento, Tipos de requerimento, Limite mensal e Próximos passos (nas telas desktop, dentro do ModoDesktop, as folhas viram diálogo de 500px)">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setAberto('tipo')}>Tipo do arquivo</Button>
        <Button variant="outline" onClick={() => setAberto('cancelar')}>Cancelar requerimento</Button>
        <Button variant="outline" onClick={() => setAberto('tipos')}>Tipos de requerimento</Button>
        <Button variant="outline" onClick={() => setAberto('limite')}>Limite mensal</Button>
        <Button variant="outline" onClick={() => setAberto('passos')}>Próximos passos</Button>
      </div>
      <FolhaTipoArquivo aberto={aberto === 'tipo'} onFechar={fechar} onEscolher={fechar} />
      <FolhaCancelarRequerimento aberto={aberto === 'cancelar'} onFechar={fechar} onCancelar={fechar} />
      <FolhaTiposRequerimento aberto={aberto === 'tipos'} onFechar={fechar} tipos={tipos} selecionado="a" onEscolher={fechar} />
      <DialogoLimiteMensal aberto={aberto === 'limite'} onFechar={fechar} />
      <DialogoProximosPassos aberto={aberto === 'passos'} onFechar={fechar} />
      <VisualizadorArquivo arquivo={aberto === 'anexo' ? { titulo: 'Atestado', imagem: imagemAnexo, nomeDownload: 'Atestado.svg' } : undefined} ajuste="contain" onFechar={fechar} />
    </Bloco>
  </div>
}
