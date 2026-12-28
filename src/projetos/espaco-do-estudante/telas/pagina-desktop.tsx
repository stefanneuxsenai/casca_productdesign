import { useEffect, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { definirOrigemAjuda } from './origem-ajuda'
import { useAcessosAdministrador } from './administrador/acesso'
import { useDadosAcessados } from './administrador/dados'
import { SeletorTipoPerfil } from '../design-system/componentes/administrador'
import { useProfile } from '@/journey/profile'
import { cn } from '@/lib/utils'
import { CabecalhoDesktop } from '../design-system/componentes/cabecalhos'
import { DialogoDetalheAviso, DialogoNoticiasDesktop, PainelNotificacoesDesktop, type NoticiaDesktop } from '../design-system/componentes/home-desktop'
import { NavTopoEE, RodapeInstitucional } from '../design-system/componentes/nav-desktop'
import { ModoDesktop } from '../design-system/componentes/modo-desktop'
import { SideSheetModal } from '../design-system/componentes/sheets'
import avatarEstudante from '../design-system/ilustracoes/img/avatar-talya.png'
import avatarResponsavel from '../design-system/ilustracoes/img/responsavel/avatar-thays.png'
import fotoNoticia from '../design-system/ilustracoes/img/blog-clube-leitura.png'
import { ConteudoCentralAjuda } from './central-ajuda/central-ajuda'
import { MenuMaisOpcoes } from './home-extras'
import { ConteudoIdentificacao } from './identificacao/identificacao'
import { itensTopoEstudante, itensTopoMonitor, itensTopoResponsavel } from './itens-topo-desktop'
import { monitor } from './monitor/dados'
import { ConteudoNotificacoes } from './notificacoes'
import { rotasEstudante } from './rotas-estudante'
import { TelaCheiaDesktop } from './tela-cheia-desktop'

// Base das telas Desktop do Espaço do Estudante, como o app real na web (ui/appbar/tab_navigation.dart e
// nav_menu_ontap_mixin.dart; relatório .agents/tasks/comparativo-app-real/13-desktop-por-area.md):
//   BarraTopoDesktop = NavTopoEE do perfil (Estudante ou Responsável) com a navegação do topo inteira:
//     "Mais opções" abre o diálogo de 705x466 com todos os serviços; Notificações abre a gaveta de 432px;
//     Central de ajuda (570px) e Identificação estudantil (432px) abrem como gaveta sobre a página atual, pelo topo
//     ou pelo menu. Enquanto uma gaveta está aberta, o item dela fica marcado no topo (activeDrawerMenuType do app).
//   PaginaDesktop    = TelaCheiaDesktop + BarraTopoDesktop + coluna central de 692px (maxContentWidth do app) com o
//     cabeçalho de página (CabecalhoDesktop: voltar circular e título 22/28) + RodapeInstitucional claro.
type Gaveta = 'notificacoes' | 'ajuda' | 'identificacao'
const gavetas: string[] = ['notificacoes', 'ajuda', 'identificacao'] satisfies Gaveta[]

/** Barra do topo das telas Desktop. `onNotificacoes`: a tela cuida do painel de notificações (a Home abre o mesmo painel
 *  pelo "Ver tudo" dos avisos); sem ele, a barra abre o próprio painel. `responsavel`: força a barra do Responsável (Mensagens
 *  só existe nesse perfil); sem ele, segue o perfil ativo da casca. */
export function BarraTopoDesktop({ ativo, onNotificacoes, responsavel: forcarResponsavel }: { ativo: string; onNotificacoes?: () => void; responsavel?: boolean }) {
  const navigate = useNavigate()
  const perfil = useProfile()
  const admin = useAcessosAdministrador()
  const dadosAcessados = useDadosAcessados()
  const responsavel = forcarResponsavel || perfil === 'Responsável'
  const eMonitor = perfil === 'Monitor'
  const [menu, setMenu] = useState(false)
  const [gaveta, setGaveta] = useState<Gaveta | null>(null)
  const [aviso, setAviso] = useState<{ titulo: string; quando: string; texto?: string } | null>(null)
  const [noticia, setNoticia] = useState<NoticiaDesktop | null>(null)
  // Fora da Central de ajuda, a página de origem guardada para o fundo da gaveta deixa de valer
  const { pathname } = useLocation()
  useEffect(() => { if (!pathname.startsWith('/central-ajuda')) definirOrigemAjuda(undefined) }, [pathname])
  const abrirGaveta = (id: string) => {
    if (!gavetas.includes(id)) return false
    if (id === 'notificacoes' && onNotificacoes) onNotificacoes()
    else setGaveta(id as Gaveta)
    return true
  }
  const ir = (id: string) => {
    if (id === 'mais') return setMenu(true)
    if (abrirGaveta(id)) return
    const rota = (rotasEstudante as Record<string, string>)[id]
    if (rota) navigate(rota)
  }
  const fechar = () => setGaveta(null)
  return <>
    <NavTopoEE itens={eMonitor ? itensTopoMonitor : responsavel ? itensTopoResponsavel : itensTopoEstudante} onSair={eMonitor ? () => navigate(rotasEstudante.entrar) : undefined} ativo={gaveta ?? ativo} onSelect={ir} onLogo={() => navigate(rotasEstudante.inicio)}
      usuario={{ src: eMonitor ? monitor.foto : responsavel ? avatarResponsavel : dadosAcessados?.foto ?? avatarEstudante, ...(eMonitor ? { nome: monitor.nome } : {}), onClick: () => navigate(rotasEstudante.perfil),
        // Administrador (visão de Estudante ou Login disfarce): mostra o nome e o seletor "Perfil: Estudante ▾" no topo
        ...(admin.visivel ? { nome: dadosAcessados?.nome, seletorPerfil: <SeletorTipoPerfil atual={admin.atual} onEscolher={admin.escolher} dica /> } : {}) }} />
    <MenuMaisOpcoes key={menu ? 'aberto' : 'fechado'} desktop aberto={menu} onFechar={() => setMenu(false)} responsavel={responsavel} onDestino={abrirGaveta} />
    <PainelNotificacoesDesktop aberto={gaveta === 'notificacoes'} onFechar={fechar}>
      <ConteudoNotificacoes semCabecalho onConfigurar={() => navigate(rotasEstudante.configNotificacoes)}
        onAbrirAviso={(a) => setAviso({ titulo: a.titulo, quando: a.quando, texto: a.texto })}
        onAbrirNoticia={(n) => setNoticia({ id: n.id, titulo: n.titulo, data: n.quando, imagem: fotoNoticia })} />
    </PainelNotificacoesDesktop>
    <DialogoDetalheAviso aviso={aviso} onFechar={() => setAviso(null)} />
    {noticia && <DialogoNoticiasDesktop key={noticia.id} aberto noticias={[noticia]} onFechar={() => setNoticia(null)} />}
    <SideSheetModal aberto={gaveta === 'ajuda'} onFechar={fechar} titulo="Central de ajuda" largura={570} semCabecalho>
      <ConteudoCentralAjuda onFechar={fechar} />
    </SideSheetModal>
    <SideSheetModal aberto={gaveta === 'identificacao'} onFechar={fechar} titulo="Identificação Estudantil" largura={432} semCabecalho>
      <ConteudoIdentificacao gaveta onVoltar={fechar} />
    </SideSheetModal>
  </>
}

/** Página Desktop de uma área: barra do topo, coluna de 692px com voltar e título, e o rodapé claro. */
export function PaginaDesktop({ ativo, titulo, onVoltar, acoes, rodape = false, comportamentoApp = true, largura = 692, semDescricao, fundo, className, children }: {
  /** Item do topo marcado (id de itensTopoEstudante/itensTopoResponsavel). */
  ativo: string
  titulo: string
  onVoltar?: () => void
  /** Botões à direita do título. */
  acoes?: ReactNode
  /** Rodapé institucional SESI/SENAI: no Desktop só a Home mostra (home-estudante-desktop); as demais páginas ficam sem. */
  rodape?: boolean
  /** Liga o comportamento Desktop do app nos componentes de dentro (ModoDesktop: folhas viram diálogo, abas mudam).
   *  Desligado nas telas que vieram do Figma Desktop (Avaliação por competência). */
  comportamentoApp?: boolean
  /** Largura da coluna: 692 (maxContentWidth do app) ou 900 (Quadro de horários). */
  largura?: 608 | 660 | 692 | 900
  /** Telas sem texto de descrição abaixo do título (só filtros/abas): o homolog sobe o título para y=100 (com descrição fica em 119). */
  semDescricao?: boolean
  /** Cor de fundo da página no lugar do cinza padrão (ex.: 'bg-white', como a lista de Memórias do Figma). */
  fundo?: string
  className?: string
  children: ReactNode
}) {
  return <ModoDesktop.Provider value={comportamentoApp}><TelaCheiaDesktop className={cn('flex flex-col', fundo)}>
    <BarraTopoDesktop ativo={ativo} />
    <main className={cn('mx-auto flex max-w-full flex-1 flex-col gap-4 pb-12', semDescricao ? 'pt-[13px]' : 'pt-8', largura === 900 ? 'w-[900px]' : largura === 660 ? 'w-[660px]' : largura === 608 ? 'w-[608px]' : 'w-[692px]', className)}>
      <CabecalhoDesktop titulo={titulo} onVoltar={onVoltar} acoes={acoes} />
      {children}
    </main>
    {rodape && <RodapeInstitucional variante="claro" />}
  </TelaCheiaDesktop></ModoDesktop.Provider>
}
