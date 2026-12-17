import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { DialogoBaixar } from '../../design-system/componentes/assinaturas'
import { SnackbarAgenda } from '../../design-system/componentes/agenda-feed'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { FiltroMesMemorias, SecaoMemorias, TelaPreMemorias } from '../../design-system/componentes/memorias'
import { VisualizadorMemorias } from '../../design-system/componentes/modais-extras'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { useDependenteAtual } from '../dependentes/dados'
import { PaginaDesktop } from '../pagina-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { agruparPorMes, alterarPublicacao, introMemoriasVista, marcarIntroMemorias, memoriasDe, nasMemorias, useEstadosAgenda, type ItemMemoria } from './dados'
// Memórias da Agenda digital (app: memories_screen e pre_memories_screen). Endereço: /agenda-digital/memorias[?intro=1].
// Na primeira vez da sessão abre por cima a abertura "Apresentamos Memórias" (Acessar mostra a lista; o X volta para a agenda).
// Lista: filtro de mês à direita, e cada mês com as fotos (desktop: 3 colunas 16:10; mobile: 2 colunas). A foto abre o visualizador
// com Adicionar/Remover das memórias, Enviar por e-mail e Baixar; "Nova" some depois de aberta. Sem fotos: "Nenhuma memória encontrada".
export default function MemoriasAgenda() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const [dependente] = useDependenteAtual()
  const estados = useEstadosAgenda()
  const vazio = useScreenStatus() === 'vazio'
  const [intro, setIntro] = useState(params.get('intro') === '1' || !introMemoriasVista())
  const [mes, setMes] = useState('todos')
  const [vendo, setVendo] = useState<ItemMemoria | null>(null)
  const [baixando, setBaixando] = useState(false)
  const [aviso, setAviso] = useState<string | null>(null)
  const avisar = (texto: string) => { setAviso(texto); setTimeout(() => setAviso(null), 2500) }
  const desktop = !modoMobile
  const itens = vazio ? [] : memoriasDe(dependente.id, estados)
  const grupos = agruparPorMes(itens)
  const mesAtual = grupos.some((g) => g.chave === mes) ? mes : 'todos'
  const visiveis = mesAtual === 'todos' ? grupos : grupos.filter((g) => g.chave === mesAtual)
  const voltar = () => navegar(rotasEstudante.agendaDigital, 'sair')
  const abrir = (chave: string) => {
    const m = itens.find((x) => x.chave === chave)
    if (!m) return
    alterarPublicacao(m.chave, (a) => ({ ...a, memoriaVista: true }))
    setVendo(m)
  }
  const naMemoria = vendo ? nasMemorias(estados[vendo.chave], vendo.id) : false
  const alternar = () => {
    if (!vendo) return
    alterarPublicacao(vendo.chave, (a) => ({ ...a, memoria: !naMemoria }))
    avisar(naMemoria ? 'Memória removida com sucesso!' : 'Memória adicionada com sucesso!')
  }
  const filtro = <FiltroMesMemorias valor={mesAtual} opcoes={[{ id: 'todos', rotulo: 'Todos' }, ...grupos.map((g) => ({ id: g.chave, rotulo: g.mes }))]} onChange={setMes} />
  const lista = itens.length === 0
    ? <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 p-4"><Ilustracao nome="vazio-foto" tamanho={106} /><p className="text-sm leading-5 text-[#8B8B97]">Nenhuma memória encontrada</p></div>
    : <div className="flex flex-col gap-6">
      {!desktop && <div className="flex justify-end">{filtro}</div>}
      {visiveis.map((g, i) => <SecaoMemorias key={g.chave} mes={g.mes} desktop={desktop} acao={desktop && i === 0 ? filtro : undefined} itens={g.itens.map(({ chave, imagem, titulo, nova }) => ({ chave, imagem, titulo, nova }))} onAbrir={abrir} />)}
    </div>
  const sobreposicoes = <>
    {intro && <TelaPreMemorias desktop={desktop} imagens={Array.from(new Set(memoriasDe(dependente.id, {}).map((m) => m.imagem)))} onFechar={voltar} onAcessar={() => { marcarIntroMemorias(); setIntro(false) }} />}
    <VisualizadorMemorias aberto={!!vendo} onFechar={() => setVendo(null)} titulo={vendo?.titulo ?? ''} imagem={vendo?.imagem} naMemoria={naMemoria} onAlternarMemoria={alternar}
      onEnviarEmail={() => avisar('Imagem enviada por e-mail')} onBaixar={() => setBaixando(true)} dispositivo={desktop ? 'desktop' : 'mobile'} />
    <DialogoBaixar aberto={baixando} onFechar={() => setBaixando(false)} />
    {aviso && <div className="pointer-events-none fixed inset-x-4 bottom-[calc(5rem+var(--safe-bottom,0px))] z-[60] mx-auto flex max-w-[360px] justify-center"><SnackbarAgenda texto={aviso} /></div>}
  </>
  // Desktop (app: memories_screen com isLg): página "Memórias" na coluna de 692, as fotos direto sobre o fundo
  if (desktop) return <PaginaDesktop ativo="agendaDigital" titulo="Memórias" largura={900} fundo="bg-white" onVoltar={voltar}>{lista}{sobreposicoes}</PaginaDesktop>
  return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]">
    <BarraTopoApp titulo="Memórias" cor="branca" onVoltar={voltar} />
    <div className="min-h-[640px] bg-white p-4">{lista}</div>
    {sobreposicoes}
  </TelaMobile>
}
