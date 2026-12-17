import { useState } from 'react'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { AbasPilula } from '../../design-system/componentes/abas'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CartaoEdital, FolhaAjustes } from '../../design-system/componentes/rematricula'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { Skeleton } from '@/components/ui/skeleton'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { ErroCarregar } from '../../design-system/componentes/home-desktop'
import { editaisApp, filtrosEditais, filtrosEditaisDesktop, useEditais, type Edital } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { PaginaDesktop } from '../pagina-desktop'
// Editais da Rematrícula (Figma ↳ Rematricula - NOVO: 46766 com os 5 editais, 46781 vazio, 46798 concluídos): título
// "Editais", filtros em pílula por situação e os cartões dos editais. "Aguardando rematrícula" abre o passo a passo (fase 2);
// "Em ajustes" abre a folha "Ajustes necessários"; os demais abrem o detalhe. Voltar sai pela direita para a Home.
export default function EditaisRematricula() {
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  // Preview "situacoes-app": acrescenta as situações que só existem no app (aguardando assinatura/aceite, confirmada, em elaboração)
  // Desktop (homolog): a lista já traz as situações do app (confirmada, elaboração, assinatura) e os filtros seguem a ordem do homolog
  const desktop = !modoMobile
  const editais = [...useEditais(), ...(desktop || status === 'situacoes-app' ? editaisApp : [])]
  const filtros = desktop ? filtrosEditaisDesktop : filtrosEditais
  const [filtro, setFiltro] = useState('todos')
  const [ajustes, setAjustes] = useState<Edital>()
  const situacao = filtros.find((f) => f.id === filtro)?.situacao
  const lista = editais.filter((e) => !situacao || e.situacao === situacao)
  const abrir = (e: Edital) => {
    if (e.situacao === 'Aguardando rematrícula') navegar(rotasEstudante.rematriculaUcs, 'entrar')
    else if (e.situacao === 'Em ajustes') setAjustes(e)
    else navegar(`${rotasEstudante.rematriculaEdital}?id=${e.id}`, 'entrar')
  }
  const conteudo = status === 'carregando'
    ? <div role="status" aria-label="Carregando" className="flex flex-col gap-2">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full rounded-xl bg-[#DADBDD]" />)}</div>
    : status === 'erro' ? <ErroCarregar className="p-8" />
    : lista.length === 0
    ? <div className="flex flex-col items-center gap-3 px-8 pt-8"><Ilustracao nome="vazio-arquivo" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhuma rematrícula disponível</p></div>
    : <div className="flex flex-col gap-2">{lista.map((e) => <CartaoEdital key={e.id} desktop={desktop} edital={e.edital} situacao={e.situacao} curso={e.curso} turma={e.turma} onClick={() => abrir(e)} />)}</div>
  const folhaAjustes = <FolhaAjustes aberto={!!ajustes} onFechar={() => setAjustes(undefined)} orientacoes={ajustes?.orientacoes}
    onConfirmar={() => { const e = ajustes; setAjustes(undefined); if (e) navegar(`${rotasEstudante.rematriculaEdital}?id=${e.id}`, 'entrar') }} />
  // Desktop (app: list_rematricula_screen com isXl): página "Rematrícula" sem o título "Editais" no corpo, filtros e cartões
  // com o selo à direita; "Aguardando rematrícula" abre o passo a passo na gaveta de 500 (./etapa.tsx)
  if (desktop) return <PaginaDesktop semDescricao ativo="rematricula" titulo="Rematrícula" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    <FaixaContexto />
    <AbasPilula abas={filtros.map((f) => ({ id: f.id, rotulo: f.rotulo }))} valor={filtro} onChange={setFiltro} rotulo="Situação do edital" />
    {conteudo}
    {folhaAjustes}
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <div className="bg-white pb-3">
        <BarraTopoApp titulo="Rematrícula" cor="branca" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
        <FaixaContexto />
        <h1 className="px-4 pt-4 pb-3 text-[22px] leading-7 !font-bold !text-[#15161F]">Editais</h1>
        <AbasPilula abas={filtrosEditais.map((f) => ({ id: f.id, rotulo: f.rotulo }))} valor={filtro} onChange={setFiltro} rotulo="Situação do edital" className="px-4" />
      </div>
      <div className="p-4">{conteudo}</div>
    </TelaMobile>
    {folhaAjustes}
  </>
}
