import { useState } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconMais from '~icons/material-symbols/add-rounded'
import { PageHeader, TelaMobile } from '@/components/wf'
import { Button } from '@/components/ui/button'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { DialogoCentral } from '../../design-system/componentes/assinaturas'
import { BarraRematricula, CartaoResponsavelFinanceiro, FolhaResponsaveis, PassosRematricula, ResumoCargaHoraria } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { brl, definirPercentual, divisaoResponsaveis, marcarEmAndamento, reiniciarWizard, resumoWizard, responsaveisCadastrados, salvarResponsaveis, useWizardRematricula } from './dados'
// Passo 2 da Rematrícula: "Responsável financeiro" (Figma ↳ Rematricula - NOVO: Passo 2 `47012`, só um responsável `47000`; estudante que
// não é responsável: Passo 20 `13030`, Passo 21 `13043`, confirmação `13095`). O responsável principal escolhe a própria porcentagem
// (barra de 10 em 10) e os demais dividem o restante; a lixeira remove um responsável adicionado; "Adicionar Responsável" abre a folha
// com os responsáveis cadastrados. Próximo segue para o contrato (fase 4). No estado de preview "nao-responsavel", Próximo pede a confirmação
// de que a forma de pagamento será definida pelo responsável e leva à tela "Atenção!" (o edital passa a "Em andamento").
export default function ResponsavelRematricula() {
  const navegar = useNavegarComTransicao()
  const naoResponsavel = useScreenStatus() === 'nao-responsavel'
  const w = useWizardRematricula()
  const r = resumoWizard(w)
  const divisao = divisaoResponsaveis(w)
  const [folha, setFolha] = useState(false)
  const [confirmar, setConfirmar] = useState(false)
  const total = r.valor || 594
  const principal = divisao[0]
  const valorDe = (p: number) => brl((total * p) / 100)
  const cancelar = () => { reiniciarWizard(); navegar(rotasEstudante.rematricula, 'sair') }
  const proximo = () => (naoResponsavel ? setConfirmar(true) : navegar(rotasEstudante.rematriculaContrato, 'entrar'))
  return <>
    {!modoMobile && <PageHeader title="Rematrícula · Responsável financeiro" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white"
      rodape={<>{divisao.length > 1 && <ResumoCargaHoraria minima="300 horas" total={`${r.horas || 300} horas`} porcentagem={`-${100 - principal.porcentagem}%`} valor={brl(total)} pagar={valorDe(principal.porcentagem)} />}
        <BarraRematricula rotuloEsquerda="Voltar" onEsquerda={() => navegar(rotasEstudante.rematriculaUcs, 'sair')} onProximo={proximo} progresso={0.5} /></>}>
      <div data-barra-topo className="sticky top-0 z-20 bg-white pt-1 pb-2 shadow-[0_1px_0_#FFFFFF]">
        <div className="relative">
          <Button variant="ghost" size="sm" onClick={cancelar} className="absolute top-0 left-4 text-primary">Cancelar</Button>
          <h1 className="py-1 text-center text-base leading-6 !font-bold !text-[#15161F]">Rematrícula</h1>
        </div>
        <PassosRematricula atual={2} />
      </div>
      <div className="flex flex-col gap-4 px-4 pt-3 pb-4">
        <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Responsável financeiro</h2>
        <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Defina a porcentagem de responsabilidade financeira para cada responsável. O valor será cobrado proporcionalmente conforme configurado.</p>
        <div className="flex flex-col gap-3">
          {divisao.map((d) => <CartaoResponsavelFinanceiro key={d.id} nome={d.nome} cpf={d.cpf} porcentagem={d.porcentagem} total={valorDe(d.porcentagem)} editavel={d.principal} mostrarControle={divisao.length > 1}
            onChange={d.principal ? definirPercentual : undefined} onRemover={d.principal ? undefined : () => salvarResponsaveis(w.adicionais.filter((x) => x !== d.id))} />)}
        </div>
        <Button variant="outline" onClick={() => setFolha(true)} className="w-full gap-2"><IconMais className="size-5" aria-hidden />Adicionar Responsável</Button>
      </div>
    </TelaMobile>
    <FolhaResponsaveis aberto={folha} onFechar={() => setFolha(false)} opcoes={responsaveisCadastrados} marcados={w.adicionais} onSalvar={(ids) => { salvarResponsaveis(ids); setFolha(false) }} />
    <DialogoCentral aberto={confirmar} onFechar={() => setConfirmar(false)} titulo="A forma de pagamento deverá ser definida pelo responsável">
      <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">A forma de pagamento será definida pelo responsável financeiro. Em seguida, assine o contrato.</DialogPrimitive.Description>
      <div className="flex flex-col gap-2">
        <Button onClick={() => { setConfirmar(false); marcarEmAndamento('2025-1'); navegar(`${rotasEstudante.rematriculaConcluida}?status=nao-responsavel`, 'entrar', { replace: true }) }} className="w-full">Estou ciente</Button>
        <Button variant="destructive-outline" onClick={() => setConfirmar(false)} className="w-full">Cancelar</Button>
      </div>
    </DialogoCentral>
  </>
}
