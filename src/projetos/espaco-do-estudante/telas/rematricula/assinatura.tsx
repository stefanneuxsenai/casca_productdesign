import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { toast } from 'sonner'
import { Alerta } from '@/components/ui/alert'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { CaixaSelecao } from '../../design-system/componentes/financeiro'
import { BarraRematricula, PassosRematricula } from '../../design-system/componentes/rematricula'
import termo from '../../design-system/ilustracoes/img/rematricula/termo-rematricula.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { useCartoes } from '../financeiro/cartoes'
import { concluirRematricula, reiniciarWizard, useWizardRematricula } from './dados'
// Passo 4/5 da Rematrícula: "Assinatura do Contrato" (Figma ↳ Rematricula - NOVO: Passo 5 `47185`): termo de aceite, Baixar e Enviar via e-mail
// (simulados, com confirmação), a caixa "Aceito os termos e condições da rematrícula aqui descritos.*" e Concluir (cinza até aceitar).
// Concluir grava a rematrícula no edital 2025/1 (Em aprovação) e abre a conclusão. Voltar leva às Informações de Contrato; Cancelar, aos editais.
export default function AssinaturaRematricula() {
  const navegar = useNavegarComTransicao()
  const w = useWizardRematricula()
  const cartoes = useCartoes()
  const [aceito, setAceito] = useState(false)
  const status = useScreenStatus()
  const pj = status === 'responsavel-pj'
  const [aviso, setAviso] = useState<string>()
  const cartao = [...cartoes.senai, ...cartoes.sesi].find((c) => c.id === w.contrato.cartaoId)
  const baixar = () => {
    const a = document.createElement('a')
    a.href = termo
    a.download = 'termo-de-aceite-rematricula.png'
    document.body.appendChild(a)
    a.click()
    a.remove()
    toast.success('Arquivo Salvo', { description: 'O Arquivo foi salvo com sucesso em Downloads' })
  }
  // App (assinatura_contrato_component): sem aceite o Concluir avisa; responsável PJ imprime o contrato e entrega na secretaria
  const concluir = () => {
    if (!pj && !aceito) { toast.error('Erro', { description: 'Você precisa aceitar os termos e condições.' }); return }
    if (status === 'erro-assinatura') { toast.error('Erro', { description: 'Erro ao assinar o contrato.' }); return }
    concluirRematricula('2025-1', cartao?.final); navegar(rotasEstudante.rematriculaConcluida, 'entrar', { replace: true })
  }
  return <>
    {!modoMobile && <PageHeader title="Rematrícula · Assinatura do Contrato" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white"
      rodape={<BarraRematricula rotuloEsquerda="Voltar" onEsquerda={() => navegar(rotasEstudante.rematriculaContrato, 'sair')} onProximo={concluir} progresso={1} proximoRotulo="Concluir" />}>
      <div data-barra-topo className="sticky top-0 z-20 bg-white pt-1 pb-2 shadow-[0_1px_0_#FFFFFF]">
        <div className="relative">
          <Button variant="ghost" size="sm" onClick={() => { reiniciarWizard(); navegar(rotasEstudante.rematricula, 'sair') }} className="absolute top-0 left-4 text-primary">Cancelar</Button>
          <h1 className="py-1 text-center text-base leading-6 !font-normal !text-[#15161F]">Rematrícula</h1>
        </div>
        <PassosRematricula atual={4} />
      </div>
      <div className="flex flex-col gap-4 px-4 pt-3 pb-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-base leading-6 !font-bold !text-[#15161F]">Assinatura do Contrato</h2>
          <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Após ler o contrato, aceite os termos para encaminhar a rematrícula para análise.</p>
        </div>
        <div className="-mx-4 bg-[#F2F4F6] p-4"><div className="h-[325px] overflow-hidden rounded bg-white"><img src={termo} alt="Termo de aceite da rematrícula" draggable={false} className="-mt-[144px] block w-full" /></div></div>
        <div className="flex gap-4"><Button variant="outline" onClick={baixar} className="flex-1">Baixar</Button><Button variant="outline" onClick={() => setAviso('Contrato enviado por e-mail')} className="flex-1">Enviar via e-mail</Button></div>
        {pj && <Alerta tipo="warning" titulo="A rematrícula tem responsável(is) financeiro(s) PJ.">Por favor, imprima o contrato e entregue-o na Secretaria Acadêmica/Escolar, juntamente com a autorização de faturamento devidamente assinada pelas pessoas responsáveis.</Alerta>}
        {!pj && <label className="flex cursor-pointer items-start gap-3 text-base leading-6 tracking-[0.5px] text-[#15161F]"><CaixaSelecao marcado={aceito} onChange={setAceito} rotulo="Aceito os termos e condições da rematrícula" /><span>Aceito os termos e condições da rematrícula aqui descritos.*</span></label>}
      </div>
    </TelaMobile>
    <DialogoSucesso aberto={!!aviso} onFechar={() => setAviso(undefined)} titulo={aviso ?? ''} />
  </>
}
