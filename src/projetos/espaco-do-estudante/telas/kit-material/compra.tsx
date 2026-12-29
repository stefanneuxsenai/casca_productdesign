import { modoMobile } from '@/hooks/use-mobile'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import { CartaoMaterialSelecionavel, ResumoCompraKit } from '../../design-system/componentes/kit-material'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { EtapaKit } from './etapa'
import { useEstadoPreviewKit } from './estado-preview'
import { definirCompraKit, marcarMaterialKit, resumoCompraKit, turmaKit, useCompraKit, useDisponiveisKit } from './compra-estado'
import { moeda } from './dados'
// Passo 1 da compra de Kit Material: "Selecione o material" (Figma ↳ Kit Material, desktop "KIT MATERIAIS - Compra 1" 98911:128116 e
// mobile "MOBILE - KIT MATERIAIS - Compra 1" 98941:197122). Um cartão por material disponível (o tocado na lista já vem marcado), resumo com o
// total e a barra Cancelar / progresso / Próximo (cinza sem nenhum material marcado). Cancelar volta à lista.
export default function CompraKit() {
  const navegar = useNavegarComTransicao()
  const compra = useCompraKit()
  const disponiveis = useDisponiveisKit()
  const r = resumoCompraKit(compra)
  // Variações no seletor de estado: um material marcado, dois ou nenhum
  useEstadoPreviewKit((s) => definirCompraKit({ selecionados: s === 'sem-selecao' ? [] : s === 'dois-materiais' ? ['marco', 'matheus-artes'] : ['marco'] }))
  return <EtapaKit passo={1} rotuloEsquerda="Cancelar" onEsquerda={() => navegar(rotasEstudante.kitMaterial, 'sair')}
    rodape={<>
      <ResumoCompraKit linhas={r.linhas.map((l) => ({ ...l, valor: moeda(l.valor) }))} total={moeda(r.total)} />
      <BarraRematricula plana={!modoMobile} rotuloEsquerda="Cancelar" onEsquerda={() => navegar(rotasEstudante.kitMaterial, 'sair')} progresso={0}
        desativado={r.linhas.length === 0} onProximo={() => navegar(rotasEstudante.kitMaterialPagamento, 'entrar')} rotuloProgresso="Progresso da compra" />
    </>}>
    <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Selecione o material</h2>
    <div className="flex flex-col gap-2">
      {disponiveis.map((i) => <CartaoMaterialSelecionavel key={i.id} dependente={i.dependente} matricula={turmaKit[i.id]?.matricula ?? ''} turma={turmaKit[i.id]?.turma ?? ''}
        titulo={i.titulo} descricao={i.descricao} subtotal={moeda(i.valor)} marcado={compra.selecionados.includes(i.id)} onChange={(v) => marcarMaterialKit(i.id, v)} />)}
    </div>
  </EtapaKit>
}
