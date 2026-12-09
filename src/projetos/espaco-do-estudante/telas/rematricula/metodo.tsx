import { useState } from 'react'
import { toast } from 'sonner'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { FolhaNovoCartao } from '../../design-system/componentes/financeiro'
import { ListaMetodosPagamento, type MetodoPagamentoId } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { salvarCartoes, useCartoes } from '../financeiro/cartoes'
import { atualizarContrato, divisaoResponsaveis, useWizardRematricula } from './dados'
// Método de pagamento (Figma ↳ Rematricula - NOVO: Passo 3.2 `47096`, cartões salvos `47108`, recorrente `47151`): Boleto e Pix seguem para
// "Visualizar parcelas"; Cartão de Crédito e Cartão de Crédito Recorrente expandem "Meus cartões" (os mesmos do Financeiro; "Novo cartão"
// abre a folha e o cartão novo também passa a aparecer lá) e escolher um cartão segue para as parcelas. Voltar não altera a escolha.
export default function MetodoRematricula() {
  const navegar = useNavegarComTransicao()
  const cartoes = useCartoes()
  const w = useWizardRematricula()
  const [aberto, setAberto] = useState<MetodoPagamentoId | undefined>(w.contrato.metodo === 'cartao' || w.contrato.metodo === 'recorrente' ? w.contrato.metodo : undefined)
  const [novo, setNovo] = useState(false)
  const [vez, setVez] = useState(0)
  const irParaParcelas = () => navegar(rotasEstudante.rematriculaParcelas, 'entrar')
  return <>
    {!modoMobile && <PageHeader title="Rematrícula · Método de pagamento" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white">
      <BarraTopoApp titulo="Método de pagamento" cor="branca" onVoltar={() => navegar(rotasEstudante.rematriculaContrato, 'sair')} />
      <div className="flex flex-col gap-3 p-4">
        {!aberto && <h2 className="text-base leading-6 !font-bold !text-[#15161F]">Selecione</h2>}
        <ListaMetodosPagamento cartoes={cartoes.senai} aberto={aberto} cartaoIndisponivel={divisaoResponsaveis(w).length > 1} onAbrir={setAberto}
          onMetodo={(m) => { atualizarContrato({ metodo: m, cartaoId: undefined }); irParaParcelas() }}
          onCartao={(m, c) => { atualizarContrato({ metodo: m, cartaoId: c.id }); irParaParcelas() }}
          onNovoCartao={() => { setVez((v) => v + 1); setNovo(true) }} />
      </div>
    </TelaMobile>
    <FolhaNovoCartao key={vez} aberto={novo} onFechar={() => setNovo(false)} onSalvar={(c) => { salvarCartoes({ ...cartoes, senai: [...cartoes.senai, { id: `n${Date.now()}`, ...c }] }); setNovo(false); toast.success('Cartão salvo', { description: 'Seu cartão foi adicionado com sucesso.' }) }} />
  </>
}
