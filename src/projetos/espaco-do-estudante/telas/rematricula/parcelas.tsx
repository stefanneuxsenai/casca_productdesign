import { EtapaRematricula } from './etapa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CartaoParcelas, ResumoMetodoParcelas } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { useCartoes } from '../financeiro/cartoes'
import { brl, brlSemEspaco, divisaoResponsaveis, proximoVencimento, quantidadeParcelas, resumoWizard, useWizardRematricula } from './dados'
// Visualizar parcelas (Figma ↳ Rematricula - NOVO: Boleto `47129`, Pix `47204`, cartão `47118`, recorrente `47140`): o método (e o cartão
// escolhido) e, para cada responsável, a tabela Parcela, Vencimento e Total com a parcela de cada um. Confirmar volta às Informações de Contrato
// com o método escolhido. O vencimento é o dia escolhido a partir do próximo mês.
export default function ParcelasRematricula() {
  const navegar = useNavegarComTransicao()
  const w = useWizardRematricula()
  const cartoes = useCartoes()
  const c = w.contrato
  const metodo = c.metodo ?? 'boleto'
  const cartao = [...cartoes.senai, ...cartoes.sesi].find((x) => x.id === c.cartaoId)
  const n = quantidadeParcelas(c)
  const total = resumoWizard(w).valor || 594
  const venc = proximoVencimento(c.vencimento)
  return <>
    <EtapaRematricula conteudoClassName="bg-white"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" onClick={() => navegar(rotasEstudante.rematriculaContrato, 'sair')} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Confirmar</button></div>}>
      <BarraTopoApp titulo="Visualizar parcelas" cor="branca" onVoltar={() => navegar(rotasEstudante.rematriculaMetodo, 'sair')} />
      <div className="flex flex-col gap-3 p-4">
        <ResumoMetodoParcelas metodo={metodo} cartao={cartao} />
        {divisaoResponsaveis(w).map((d) => { const parte = (total * d.porcentagem) / 100; return <CartaoParcelas key={d.id} nome={d.nome} parcela={`${n}x ${brlSemEspaco(parte / n)}`} vencimento={venc} total={brl(parte)} /> })}
      </div>
    </EtapaRematricula>
  </>
}
