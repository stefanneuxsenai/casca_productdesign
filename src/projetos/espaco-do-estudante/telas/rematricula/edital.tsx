import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CabecalhoEdital, DialogoExcluirRematricula, SecaoContrato, SecaoFormaPagamento, SecaoResponsaveis, SecaoUnidades } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { cancelarEdital, useEditais } from './dados'
// Detalhe do edital (Figma ↳ Rematricula - NOVO: em andamento 46864, aprovado 46808): topo na cor principal com o curso, o
// edital, o aluno e o status (recolhível); cartões Unidades Curriculares, Responsáveis pelo pagamento, Contrato e Forma
// de pagamento. "Cancelar" (só em andamento e em aprovação) abre a confirmação (Modal_Delete) e, ao excluir, o edital
// vira "Cancelado" e aparece a confirmação. Endereço: /rematricula/edital?id=<id>. Voltar sai pela direita para os editais.
export default function EditalRematricula() {
  const navegar = useNavegarComTransicao()
  const editais = useEditais()
  const [params] = useSearchParams()
  const e = editais.find((x) => x.id === params.get('id')) ?? editais[1]
  const [excluir, setExcluir] = useState(false)
  const [aviso, setAviso] = useState(false)
  const podeCancelar = e.situacao === 'Em andamento' || e.situacao === 'Em aprovação'
  return <>
    {!modoMobile && <PageHeader title={`Edital ${e.edital}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo={e.situacao === 'Aprovado' ? 'Rematrícula' : `Edital ${e.edital}`} cor="inversa" onVoltar={() => navegar(rotasEstudante.rematricula, 'sair')} />
      <CabecalhoEdital curso={e.curso} edital={e.edital} turma={e.turma} aluno={e.aluno} status={e.status} />
      <div className="flex flex-col gap-4 p-4">
        <SecaoUnidades periodos={e.periodos} total={e.total} cargaMinima={e.cargaMinima} cargaTotal={e.cargaTotal} />
        <SecaoResponsaveis responsaveis={e.responsaveis} />
        <SecaoContrato tamanho={e.contrato} />
        <SecaoFormaPagamento pagamento={e.pagamento} />
        {podeCancelar && <Button variant="destructive-outline" onClick={() => setExcluir(true)} className="w-full">Cancelar</Button>}
      </div>
    </TelaMobile>
    <DialogoExcluirRematricula aberto={excluir} onFechar={() => setExcluir(false)} edital={e.edital} turma={e.turma} onExcluir={() => { cancelarEdital(e.id); setExcluir(false); setAviso(true) }} />
    <DialogoSucesso aberto={aviso} onFechar={() => setAviso(false)} titulo="Rematrícula cancelada" />
  </>
}
