import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { PaginaDesktop } from '../pagina-desktop'
import { modoMobile } from '@/hooks/use-mobile'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CabecalhoEdital, DetalheConfirmadoDesktop, DialogoExcluirRematricula, SecaoAssinatura, SecaoContrato, SecaoFormaPagamento, SecaoResponsaveis, SecaoTermoCompromisso, SecaoUnidades } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { cancelarEdital, editaisApp, useEditais } from './dados'
import { useScreenStatus } from '@/hooks/use-screen-status'
// Detalhe do edital (Figma ↳ Rematricula - NOVO: em andamento 46864, aprovado 46808): topo na cor principal com o curso, o
// edital, o aluno e o status (recolhível); cartões Unidades Curriculares, Responsáveis pelo pagamento, Contrato e Forma
// de pagamento. "Cancelar" (só em andamento e em aprovação) abre a confirmação (Modal_Delete) e, ao excluir, o edital
// vira "Cancelado" e aparece a confirmação. Endereço: /rematricula/edital?id=<id>. Voltar sai pela direita para os editais.
export default function EditalRematricula() {
  const navegar = useNavegarComTransicao()
  const editais = useEditais()
  const [params] = useSearchParams()
  const status = useScreenStatus()
  const e = [...editais, ...editaisApp].find((x) => x.id === params.get('id')) ?? (status === 'responsavel-pj' ? editaisApp[0] : editais[1])
  const aguardandoAssinatura = e.situacao === 'Aguardando assinatura/aceite'
  const [excluir, setExcluir] = useState(false)
  const [aviso, setAviso] = useState(false)
  const podeCancelar = e.situacao === 'Em andamento' || e.situacao === 'Em aprovação'
  const desktop = !modoMobile
  const titulo = e.situacao === 'Aprovado' ? 'Rematrícula' : `Edital ${e.edital}`
  const voltar = () => navegar(rotasEstudante.rematricula, 'sair')
  const secoes = <>
    <SecaoUnidades periodos={e.periodos} total={e.total} cargaMinima={e.cargaMinima} cargaTotal={e.cargaTotal} />
    {/* App (rematricula_payment_*): os responsáveis e a forma de pagamento ficam em "Informações do Financeiro" */}
    <h2 className="px-1 text-base leading-6 !font-bold !text-[#15161F]">Informações do Financeiro</h2>
    <SecaoResponsaveis responsaveis={e.responsaveis} colunas={desktop} />
    <SecaoContrato tamanho={e.contrato} />
    <SecaoFormaPagamento pagamento={e.pagamento} />
    {aguardandoAssinatura && <SecaoAssinatura responsaveis={e.responsaveis} pj={status === 'responsavel-pj'} colunas={desktop} />}
    {e.termo && <SecaoTermoCompromisso tamanho="100 KB" />}
    {podeCancelar && <div className={desktop ? 'flex justify-end' : undefined}><Button variant="destructive-outline" onClick={() => setExcluir(true)} className={desktop ? 'px-6' : 'w-full'}>Cancelar</Button></div>}
  </>
  const dialogos = <>
    <DialogoExcluirRematricula aberto={excluir} onFechar={() => setExcluir(false)} edital={e.edital} turma={e.turma} onExcluir={() => { cancelarEdital(e.id); setExcluir(false); setAviso(true) }} />
    <DialogoSucesso aberto={aviso} onFechar={() => setAviso(false)} titulo="Rematrícula cancelada" />
  </>
  // Desktop (app: rematricula_details_screen com !isXs): o cabeçalho do edital entra no corpo num cartão branco; responsáveis e
  // assinaturas em duas colunas; Cancelar à direita
  // Homolog: com a rematrícula confirmada a página se chama "Rematrícula" e mostra só contrato, assinatura e o aviso do financeiro
  if (desktop && e.situacao === 'Rematrícula confirmada') return <PaginaDesktop semDescricao ativo="rematricula" titulo="Rematrícula" onVoltar={voltar}>
    <DetalheConfirmadoDesktop curso={e.curso} edital={e.edital} turma={e.turma} aluno={e.aluno} cpf={e.responsaveis[0]?.cpf ?? ''} situacao={e.situacao}
      dataAssinatura={(e.status[1]?.data ?? '').replace(' às', '')} />
  </PaginaDesktop>
  if (desktop) return <PaginaDesktop ativo="rematricula" titulo={titulo} onVoltar={voltar}>
    <CabecalhoEdital desktop curso={e.curso} edital={e.edital} turma={e.turma} aluno={e.aluno} status={e.status} />
    {secoes}
    {dialogos}
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo={titulo} cor="inversa" onVoltar={voltar} />
      <CabecalhoEdital curso={e.curso} edital={e.edital} turma={e.turma} aluno={e.aluno} status={e.status} />
      <div className="flex flex-col gap-4 p-4">{secoes}</div>
    </TelaMobile>
    {dialogos}
  </>
}