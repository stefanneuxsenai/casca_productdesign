import { useState } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { ErroCarregar } from '../../design-system/componentes/home-desktop'
import IconVoltar from '~icons/material-symbols/chevron-left-rounded'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { AbasPilula } from '../../design-system/componentes/abas'
import { DialogoBaixar, DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { VisualizadorArquivo } from '../../design-system/componentes/documentos'
import { CampoBuscaRequerimentos, CartaoRequerimento, IconeRequerimentos } from '../../design-system/componentes/requerimentos'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import boleto from '../../design-system/ilustracoes/img/requerimentos/boleto.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { baixarComprovante } from './arquivos'
import { filtrosRequerimentos, useRequerimentos, type Requerimento } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { PaginaDesktop } from '../pagina-desktop'
// Lista de Requerimentos (Figma ↳ Requerimento - NOVO: lista 51405, vazio 51741, boleto vencido 56990): ícone, título e subtítulo,
// busca por ID ou título, filtros em pílula, cartões (toque abre o detalhe) e o botão fixo "Novo requerimento". No cartão, o botão
// de código de barras abre o boleto e o de documento baixa o resultado. Voltar sai pela direita para a Home.
const semAcento = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
export default function ListaRequerimentos() {
  const navegar = useNavegarComTransicao()
  const todos = useRequerimentos()
  const [filtro, setFiltro] = useState('todos')
  const [busca, setBusca] = useState('')
  const status = useScreenStatus()
  const [verBoleto, setVerBoleto] = useState<Requerimento>()
  const [baixando, setBaixando] = useState<Requerimento>()
  const [aviso, setAviso] = useState<string>()
  const situacoes = filtrosRequerimentos.find((f) => f.id === filtro)?.situacoes
  const termo = semAcento(busca.trim())
  const lista = todos.filter((r) => (!situacoes || situacoes.includes(r.situacao)) && (!termo || r.id.includes(termo) || semAcento(r.titulo).includes(termo)))
  const abrir = (r: Requerimento) => navegar(`${rotasEstudante.requerimentoDetalhe}?id=${r.id}`, 'entrar')
  const novo = () => navegar(rotasEstudante.requerimentoNovo, 'entrar')
  const sobreposicoes = <>
    <VisualizadorArquivo arquivo={verBoleto && { titulo: `Boleto ${verBoleto.id}`, imagem: boleto, nomeDownload: `boleto-${verBoleto.id}.png` }} ajuste="contain" onFechar={() => setVerBoleto(undefined)}
      aoBaixar={() => setAviso('Arquivo baixado!')} acao={{ rotulo: 'Enviar por e-mail', onClick: () => { setVerBoleto(undefined); setAviso(`Boleto enviado para ${verBoleto?.contato ?? ''}`) } }} />
    <DialogoBaixar aberto={!!baixando} onFechar={() => setBaixando(undefined)} onConcluir={() => baixando && baixarComprovante(baixando)} />
    <DialogoSucesso aberto={!!aviso} onFechar={() => setAviso(undefined)} titulo={aviso ?? ''} />
  </>
  const conteudo = status === 'carregando'
    ? <div role="status" aria-label="Carregando" className="flex flex-col gap-2">{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-[132px] w-full rounded-xl bg-[#DADBDD]" />)}</div>
    : status === 'erro' ? <ErroCarregar className="p-8" />
    : lista.length === 0
    ? <div className="flex flex-col items-center gap-3 px-8 pt-10"><Ilustracao nome="vazio-arquivo" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum requerimento</p></div>
    : <div className="flex flex-col gap-2">{lista.map((r) => <CartaoRequerimento desktop={!modoMobile} key={r.id} id={r.id} titulo={r.titulo} situacao={r.situacao} contato={r.contato} solicitadoEm={r.solicitadoEm}
        resultado={r.resultado} boletoVencido={r.boleto === 'vencido'} naoLidas={r.naoLidas} onClick={() => abrir(r)} onBoleto={() => setVerBoleto(r)} onDocumento={() => setBaixando(r)} />)}</div>
  // Desktop (app: requests_screen `_buildWebBody` + requests_list_component com cabeçalho fixo em 692): busca compacta e, na mesma
  // linha, "Novo requerimento" (abre o assistente na gaveta de 500, ./etapa.tsx); filtros e cartões embaixo.
  if (!modoMobile) return <PaginaDesktop ativo="requerimentos" titulo="Requerimentos" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    <p className="mt-1.5 text-base leading-6 tracking-[0.5px] text-[#15161F]">Acompanhe e solicite documentos e serviços</p>
    <FaixaContexto />
    <div className="flex items-center justify-between gap-4"><div className="w-[360px] max-w-full"><CampoBuscaRequerimentos compacto valor={busca} onChange={setBusca} /></div>
      <button type="button" onClick={novo} className="h-10 shrink-0 rounded-full bg-[var(--edu-p-600)] px-6 text-sm leading-5 font-medium tracking-[0.1px] text-white hover:bg-[var(--edu-p-500)] active:bg-[var(--edu-p-800)]">Novo requerimento</button></div>
    <AbasPilula abas={filtrosRequerimentos.map((f) => ({ id: f.id, rotulo: f.rotulo }))} valor={filtro} onChange={setFiltro} rotulo="Situação do requerimento" />
    {conteudo}
    {sobreposicoes}
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]"
      rodape={<div className="bg-[#F2F4F6] px-2.5 py-2"><button type="button" onClick={novo} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Novo requerimento</button></div>}>
      <div className="flex flex-col gap-4 pb-3">
        <div className="px-2 pt-4"><button type="button" onClick={() => navegar(rotasEstudante.inicio, 'sair')} className="flex h-10 items-center gap-1 pr-3 pl-1 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)]"><IconVoltar className="size-6" aria-hidden />Voltar</button></div>
        <FaixaContexto />
        <div className="flex flex-col items-center gap-3 px-4 text-center">
          <IconeRequerimentos />
          <h1 className="text-[22px] leading-7 !font-normal !text-[#15161F]">Requerimentos</h1>
          <p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Acompanhe e solicite documentos e serviços</p>
        </div>
        <div className="px-4"><CampoBuscaRequerimentos valor={busca} onChange={setBusca} /></div>
        <AbasPilula abas={filtrosRequerimentos.map((f) => ({ id: f.id, rotulo: f.rotulo }))} valor={filtro} onChange={setFiltro} rotulo="Situação do requerimento" className="px-4" />
      </div>
      <div className="px-4 pb-4">{conteudo}</div>
    </TelaMobile>
    {sobreposicoes}
  </>
}
