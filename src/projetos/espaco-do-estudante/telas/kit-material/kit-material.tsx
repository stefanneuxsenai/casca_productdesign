import { useEffect, useState } from 'react'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import IconCompra from '~icons/material-symbols/local-mall-rounded'
import { AbasPilula } from '../../design-system/componentes/abas'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BotaoCheio } from '../../design-system/componentes/desempenho-conteudo'
import { AlertaDisponibilidadeKit, CardMetadataKit } from '../../design-system/componentes/kit-material'
import { PaginaDesktop } from '../pagina-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { iniciarCompraKit, useItensKit } from './compra-estado'
import { moeda, type ItemKit } from './dados'
// Comprar Material do Responsável (Figma ↳ Kit Material): lista com as abas Pendências e Suas compras.
//   Desktop: "KIT MATERIAIS - Pendências" 98911:128076 e "Suas compras" 98911:128094 (coluna de 692, voltar circular, título,
//            subtítulo com o botão Comprar material e abas em pílula).
//   Mobile : "MOBILE - KIT MATERIAIS - Pendências" 98941:201389 e "Compras" 98941:201733 (Voltar + título, cabeçalho branco
//            com subtítulo e abas, cartões sobre cinza e botão Comprar material fixo na base).
// Cartão "Disponível para compra" abre o passo a passo da compra; os demais abrem o detalhe da compra.
// O alerta de disponibilidade aparece na primeira vez que se entra em Comprar Material (Figma 99048:174240 / 99048:120612); o dependente (nome completo) é fictício.
let alertaVisto = false
const dependenteAlerta = 'Marco Almeida Medeiros'
export default function KitMaterial() {
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  const [alerta, setAlerta] = useState(!alertaVisto || status === 'alerta')
  const fecharAlerta = () => { alertaVisto = true; setAlerta(false) }
  const [aba, setAba] = useState<'pendencias' | 'compras'>(status === 'compras' ? 'compras' : 'pendencias')
  // Seletor de estado da casca: aba Suas compras ou o alerta de disponibilidade aberto
  useEffect(() => { setAba(status === 'compras' ? 'compras' : 'pendencias'); if (status === 'alerta') setAlerta(true) }, [status])
  const { pendencias, compras } = useItensKit()
  const abas = [{ id: 'pendencias', rotulo: `Pendências (${pendencias.length})` }, { id: 'compras', rotulo: `Compras (${compras.length})` }]
  const lista = aba === 'pendencias' ? pendencias : compras
  const voltar = () => navegar(rotasEstudante.inicio, 'sair')
  // "Disponível para compra" abre o passo a passo com esse material marcado; os demais abrem Visualizar compra
  const abrir = (item: ItemKit) => {
    if (item.situacao === 'disponivel') { iniciarCompraKit(item.id); navegar(rotasEstudante.kitMaterialCompra, 'entrar') }
    else navegar(`${rotasEstudante.kitMaterialDetalhe}?id=${item.id}`, 'entrar')
  }
  const comprar = () => { iniciarCompraKit(); navegar(rotasEstudante.kitMaterialCompra, 'entrar') }
  const dialogo = <AlertaDisponibilidadeKit aberto={alerta} dependente={dependenteAlerta} onFechar={fecharAlerta} empilhado={modoMobile} />
  const cartoes = lista.map((item) => <CardMetadataKit key={item.id} mobile={modoMobile} dependente={item.dependente} titulo={item.titulo} situacao={item.situacao}
    valor={item.situacao === 'aguardando-outro' ? undefined : moeda(item.valor)} ate={item.situacao === 'aguardando-outro' ? undefined : item.ate}
    responsavel={item.responsavel} descricao={item.descricao} onClick={() => abrir(item)} />)
  if (!modoMobile) return <PaginaDesktop semDescricao ativo="kit-material" titulo="Comprar Material" onVoltar={voltar}>
    <div className="flex items-center justify-between gap-4">
      <p className="text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]">Material didático dos seus dependentes</p>
      <BotaoCheio pequeno onClick={comprar} className="rounded-full px-4"><IconCompra className="size-[18px]" aria-hidden />Comprar material</BotaoCheio>
    </div>
    <AbasPilula tipo="basico" abas={abas} valor={aba} onChange={(id) => setAba(id as 'pendencias' | 'compras')} rotulo="Material" />
    <div className="flex flex-col gap-2">{cartoes}</div>
    {dialogo}
  </PaginaDesktop>
  return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]"
    rodape={<div className="bg-[#F2F4F6] px-4 pt-2 pb-4"><BotaoCheio onClick={comprar} className="h-12 w-full rounded-full text-base"><IconCompra className="size-5" aria-hidden />Comprar material</BotaoCheio></div>}>
    <div className="bg-white pb-3">
      <BarraTopoApp titulo="Comprar Material" cor="branca" onVoltar={voltar} />
      <p className="px-4 pt-4 pb-3 text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]">Material didático dos seus dependentes</p>
      <AbasPilula abas={abas} valor={aba} onChange={(id) => setAba(id as 'pendencias' | 'compras')} rotulo="Material" className="px-4" />
    </div>
    <div className="flex flex-col gap-2 p-4">{cartoes}</div>
    {dialogo}
  </TelaMobile>
}
