import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { AvisoUcsPendentes, BarraRematricula, CabecalhoEdital, CartaoEdital, CartaoParcelas, CartaoResponsavelFinanceiro, CartaoUnidadeCurricular, DialogoCargaHoraria, DialogoExcluirRematricula, LinhaGrupoUc, LinhaMetodoContrato, PassosRematricula, ResumoCargaHoraria, SecaoAssinatura, SecaoContrato, SecaoFormaPagamento, SecaoResponsaveis, SecaoTermoCompromisso, SecaoUnidades, type ResponsavelPagamento, type UnidadeCurricular } from './rematricula'
// Seção da vitrine: componentes da Rematrícula, mobile e desktop (registrada em src/projetos/vitrines.ts).
const status = [{ titulo: 'Em andamento', data: '10/01/2025 às 09:00', situacao: 'atual' as const }, { titulo: 'Aguardando rematrícula', data: '05/01/2025 às 08:00', situacao: 'concluida' as const }]
const responsaveis: ResponsavelPagamento[] = [{ nome: 'Talya Fernandes', cpf: '123.456.789-00', porcentagem: '60%', papel: 'Estudante' }, { nome: 'Marcos Fernandes', cpf: '987.654.321-00', porcentagem: '40%', papel: 'Responsável financeiro' }]
const uc: UnidadeCurricular = { id: 'uc1', nome: 'Lógica de programação', tipo: 'Regular', turma: 'TDS-2025-1', ch: '60h', periodo: 'Período 2', turno: 'Noturno', prerequisito: 'Nenhum', valor: 'R$ 320,00', atividades: ['Aula prática', 'Projeto integrador'] }
const fundo = 'flex flex-col gap-3 rounded-xl bg-[#F2F4F6] p-4'
export function VitrineRematricula() {
  const [aberto, setAberto] = useState<'excluir' | 'carga'>()
  const fechar = () => setAberto(undefined)
  const [marcada, setMarcada] = useState(true)
  const [proporcao, setProporcao] = useState(60)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="Edital" nota="CartaoEdital e CabecalhoEdital, mobile e desktop">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[360px]`}>
          <CartaoEdital edital="Edital 01/2025" situacao="Aguardando rematrícula" curso="Técnico em Desenvolvimento de Sistemas" turma="TDS-2025-1" />
          <CartaoEdital edital="Edital 02/2025" situacao="Rematrícula confirmada" curso="Técnico em Eletrotécnica" turma="ELT-2025-1" />
          <CabecalhoEdital curso="Técnico em Desenvolvimento de Sistemas" edital="Edital 01/2025" turma="TDS-2025-1" aluno="Talya Fernandes" status={status} />
        </div>
        <div className={`${fundo} w-[692px] max-w-full`}>
          <CartaoEdital desktop edital="Edital 01/2025" situacao="Em andamento" curso="Técnico em Desenvolvimento de Sistemas" turma="TDS-2025-1" />
          <CabecalhoEdital desktop curso="Técnico em Desenvolvimento de Sistemas" edital="Edital 01/2025" turma="TDS-2025-1" aluno="Talya Fernandes" status={status} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Resumo do edital" nota="SecaoUnidades, SecaoResponsaveis e SecaoAssinatura (uma coluna e duas colunas no desktop), SecaoContrato, SecaoFormaPagamento e SecaoTermoCompromisso">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[360px]`}>
          <SecaoUnidades periodos={[{ periodo: 'Período 2', ucs: [{ nome: 'Lógica de programação', valor: 'R$ 320,00' }, { nome: 'Banco de dados', valor: 'R$ 280,00' }] }]} total="R$ 600,00" cargaMinima="100h" cargaTotal="100h" />
          <SecaoResponsaveis responsaveis={responsaveis} />
          <SecaoContrato tamanho="320 KB" />
          <SecaoFormaPagamento pagamento={{ metodo: 'cartao', parcelas: '6x de R$ 100,00', titular: 'Talya Fernandes', final: '4321', situacao: 'Pagamento aprovado', porcentagem: '60%', total: 'R$ 600,00', pagar: 'R$ 360,00' }} />
          <SecaoAssinatura responsaveis={responsaveis} />
          <SecaoTermoCompromisso tamanho="210 KB" />
        </div>
        <div className={`${fundo} w-[692px] max-w-full`}>
          <SecaoResponsaveis colunas responsaveis={responsaveis} />
          <SecaoAssinatura colunas responsaveis={responsaveis} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Etapas da rematrícula" nota="PassosRematricula, LinhaGrupoUc, CartaoUnidadeCurricular, AvisoUcsPendentes, ResumoCargaHoraria, CartaoResponsavelFinanceiro, LinhaMetodoContrato, CartaoParcelas e BarraRematricula">
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <PassosRematricula atual={2} />
          <LinhaGrupoUc titulo="Unidades regulares" contador="1 de 2" onClick={() => {}} />
          <CartaoUnidadeCurricular uc={uc} marcada={marcada} onChange={setMarcada} />
          <AvisoUcsPendentes />
          <ResumoCargaHoraria minima="100h" maxima="400h" total="160h" valor="R$ 600,00" porcentagem="60%" pagar="R$ 360,00" />
        </div>
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <CartaoResponsavelFinanceiro nome="Talya Fernandes" cpf="123.456.789-00" porcentagem={proporcao} total="R$ 600,00" editavel mostrarControle onChange={setProporcao} />
          <LinhaMetodoContrato metodo="pix" valor="R$ 360,00" onClick={() => {}} />
          <CartaoParcelas nome="Talya Fernandes" parcela="6x de R$ 60,00" vencimento="Todo dia 10" total="R$ 360,00" />
          <BarraRematricula rotuloEsquerda="Voltar" onEsquerda={() => {}} onProximo={() => {}} progresso={50} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Diálogos" nota="Excluir rematrícula e Carga horária">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setAberto('excluir')}>Excluir rematrícula</Button>
        <Button variant="outline" onClick={() => setAberto('carga')}>Carga horária</Button>
      </div>
      <DialogoExcluirRematricula aberto={aberto === 'excluir'} onFechar={fechar} onExcluir={fechar} edital="Edital 01/2025" turma="TDS-2025-1" />
      <DialogoCargaHoraria aberto={aberto === 'carga'} onFechar={fechar} onConfirmar={fechar} horas={100} />
    </Bloco>
  </div>
}
