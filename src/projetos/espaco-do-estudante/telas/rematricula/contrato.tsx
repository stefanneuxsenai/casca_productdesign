import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { ItemMenuAjuda, MenuSelecaoAjuda } from '../../design-system/componentes/central-ajuda-contato'
import { BarraRematricula, EnvioArquivoDesconto, LinhaMetodoContrato, PassosRematricula, ResumoCargaHoraria } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarContrato, brl, cargaMaxima, cargaMinima, divisaoResponsaveis, opcoesParcelas, politicasDesconto, quantidadeParcelas, reiniciarWizard, resumoWizard, usaCartao, useWizardRematricula, vencimentos } from './dados'
// Passo 3 da Rematrícula: "Informações de Contrato" (Figma ↳ Rematricula - NOVO: Passo 3.1 `47027` a `47073`, com o método `47257` / `47278`, com
// política e arquivo `47301` / `47443`, Passo 4 `47163`). Vencimento e Parcelas são menus; "Método de Pagamento" abre a escolha do método
// (Boleto, Pix ou cartão); a Política de Desconto é opcional e, ao escolher, pede o arquivo (formatos e 2 MB validados) e mostra o aviso
// da análise escolar. Próximo só libera com vencimento e método (e arquivo, se houver política). No Figma o "Passo 4" repete esta tela com o
// stepper em 4: tratado como o estado final do Passo 3 (stepper em 3). Próximo leva à assinatura (fase 5).
export default function ContratoRematricula() {
  const navegar = useNavegarComTransicao()
  const w = useWizardRematricula()
  const c = w.contrato
  const r = resumoWizard(w)
  const principal = divisaoResponsaveis(w)[0]
  const total = r.valor || 594
  const meu = (total * principal.porcentagem) / 100
  const n = quantidadeParcelas(c)
  const valorMetodo = c.metodo ? `${n}x ${brl(meu / n)}` : undefined
  const completo = !!c.vencimento && !!c.metodo && (!c.politica || !!c.arquivo)
  // App (informacoes_contrato_component): o Próximo valida e avisa por toast; o método exige o vencimento antes
  const proximo = () => {
    if (!c.vencimento || !c.metodo) { toast.error('Erro ao avançar', { description: 'Preencha todas as informações do contrato.' }); return }
    if (c.politica && !c.arquivo) { toast.error('Anexo obrigatório', { description: 'Anexe o comprovante para a política de desconto selecionada.' }); return }
    navegar(rotasEstudante.rematriculaAssinatura, 'entrar')
  }
  const escolherMetodo = () => {
    if (!c.vencimento) { toast.error('Erro ao avançar', { description: 'Selecione a data de vencimento e a quantidade de parcelas antes de escolher o método de pagamento.' }); return }
    navegar(rotasEstudante.rematriculaMetodo, 'entrar')
  }
  const rotulo = (t: string) => <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{t}</p>
  return <>
    {!modoMobile && <PageHeader title="Rematrícula · Informações de Contrato" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white"
      rodape={<><ResumoCargaHoraria minima={`${cargaMinima} horas`} maxima={`${cargaMaxima} horas`} total={`${r.horas || 300} horas`} valor={brl(meu)} />
        <BarraRematricula rotuloEsquerda="Voltar" onEsquerda={() => navegar(rotasEstudante.rematriculaResponsavel, 'sair')} onProximo={proximo} progresso={completo ? 0.75 : 0.6} /></>}>
      <div data-barra-topo className="sticky top-0 z-20 bg-white pt-1 pb-2 shadow-[0_1px_0_#FFFFFF]">
        <div className="relative">
          <Button variant="ghost" size="sm" onClick={() => { reiniciarWizard(); navegar(rotasEstudante.rematricula, 'sair') }} className="absolute top-0 left-4 text-primary">Cancelar</Button>
          <h1 className="py-1 text-center text-base leading-6 !font-normal !text-[#15161F]">Rematrícula</h1>
        </div>
        <PassosRematricula atual={3} />
      </div>
      <div className="flex flex-col gap-4 px-4 pt-3 pb-4">
        <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Informações de Contrato</h2>
        <div className="flex flex-col gap-2">
          {rotulo(usaCartao(c.metodo) ? 'Data de vencimento da sua fatura.' : 'Data de Vencimento da sua Fatura')}
          <MenuSelecaoAjuda rotulo="Vencimento" valor={c.vencimento}>{(fechar) => vencimentos.map((v) => <ItemMenuAjuda key={v} rotulo={v} selecionado={v === c.vencimento} onClick={() => { atualizarContrato({ vencimento: v }); fechar() }} />)}</MenuSelecaoAjuda>
        </div>
        {!usaCartao(c.metodo) && <div className="flex flex-col gap-2">
          {rotulo('Quantidade de Parcelas')}
          <MenuSelecaoAjuda rotulo="Parcelas" valor={c.parcelas}>{(fechar) => opcoesParcelas.map((p) => <ItemMenuAjuda key={p} rotulo={p} selecionado={p === c.parcelas} onClick={() => { atualizarContrato({ parcelas: p }); fechar() }} />)}</MenuSelecaoAjuda>
        </div>}
        <div className="flex flex-col gap-2">
          <h3 className="text-base leading-6 !font-bold !text-[#15161F]">Método de Pagamento</h3>
          <LinhaMetodoContrato metodo={c.metodo} valor={valorMetodo} onClick={escolherMetodo} />
          <p className="text-xs leading-4 tracking-[0.4px] text-[#444655]">Se preferir utilizar outra forma de pagamento, por favor, entre em contato com a nossa Central de Atendimento: Telefone 0800-644-1646, WhatsApp (48) 3332-3230.</p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-base leading-6 !font-bold !text-[#15161F]">Política de Desconto</h3>
          <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Caso queira solicitar um desconto de acordo com nossas <span className="text-[var(--edu-p-700)]">políticas de desconto</span>, selecione abaixo qual política se adequa a sua situação.</p>
          <MenuSelecaoAjuda rotulo="Selecionar" valor={c.politica}>{(fechar) => politicasDesconto.map((p) => <ItemMenuAjuda key={p} rotulo={p} selecionado={p === c.politica} onClick={() => { atualizarContrato({ politica: p, arquivo: p === c.politica ? c.arquivo : undefined }); fechar() }} />)}</MenuSelecaoAjuda>
        </div>
        {c.politica && <EnvioArquivoDesconto arquivo={c.arquivo} onChange={(a) => atualizarContrato({ arquivo: a })} />}
      </div>
    </TelaMobile>
  </>
}
