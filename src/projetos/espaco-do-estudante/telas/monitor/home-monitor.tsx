import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { AvisosMonitor, BlocoAcompanhamento } from '../../design-system/componentes/monitor'
import { BannerOfertasCursos, ItemBlogDesktop, TituloSecaoDesktop } from '../../design-system/componentes/home-desktop'
import { NavTopoEE, RodapeInstitucional } from '../../design-system/componentes/nav-desktop'
import ofertasQuadrados from '../../design-system/ilustracoes/img/descubra/ofertas-quadrados.svg'
import ofertasCupons from '../../design-system/ilustracoes/img/descubra/ofertas-cupons.svg'
import { FolhaNoticia } from '../folha-noticia'
import { Secao, posts } from '../home-estudante-mobile'
import { itensTopoMonitor } from '../itens-topo-desktop'
import { RodapeEstudante } from '../navegacao-estudante'
import { rotasEstudante } from '../rotas-estudante'
import { TelaCheiaDesktop } from '../tela-cheia-desktop'
import { alunosCotista, avisosMonitor, estudantesAcompanhamentoHome, fichasPendentes, monitor } from './dados'
// Home do Monitor (Figma ↳ Monitor, seção Home: mobile "Home Monitor" 96800:108731 e desktop 96799:20224). O Monitor acompanha estudantes cotistas
// (Jovem Aprendiz): avisos no cabeçalho, bloco Acompanhamento com os estudantes que têm ficha avaliativa ou ocorrência pendente ("Ver mais" abre o
// Acompanhamento de cotista), banner de ofertas e Blog SESI SENAI. Mobile: barra inferior Início, Jovem Aprendiz, Notificações e Perfil.
// Desktop: o mesmo conteúdo em duas colunas, com as últimas notificações no cabeçalho. Dados fictícios.
const blog = 'https://blog.sesisenai.org.br/'
function BannerOfertas({ onClick }: { onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="relative block h-[90px] w-full overflow-hidden rounded-xl text-left active:scale-[0.99]" style={{ background: 'linear-gradient(to left, #D6EDFF, var(--edu-pal-blue-baby-700))' }}>
    <img src={ofertasQuadrados} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-0 left-[177px] h-[89px] w-[150px] max-w-none mix-blend-overlay" />
    <span className="absolute top-5 left-[15px] w-[158px] text-xs leading-4 font-bold tracking-[0.4px] text-white">Descubra as possibilidades do seu futuro, e ganhe até 30% de desconto</span>
    <img src={ofertasCupons} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[-18px] left-[191px] h-[108px] w-[131px] max-w-none" />
  </button>
}
// Abre o aluno do bloco Acompanhamento direto no detalhe (na aba com a pendência: ocorrência ou ficha)
function useAbrirEstudante() {
  const navigate = useNavigate()
  return (id: string) => {
    const aluno = alunosCotista.find((a) => a.id === id)
    if (!aluno) return navigate(rotasEstudante.acompanhamento)
    const pendeFicha = fichasPendentes(aluno) > 0
    navigate(`${rotasEstudante.acompanhamentoAluno}?curso=${aluno.curso}&aluno=${aluno.id}&aba=${pendeFicha ? 'fichas' : 'ocorrencias'}`)
  }
}
function HomeMonitorMobile() {
  const navigate = useNavigate()
  const abrirEstudante = useAbrirEstudante()
  const [aviso, setAviso] = useState(0)
  const [post, setPost] = useState<(typeof posts)[number] | null>(null)
  const indice = post ? posts.indexOf(post) : -1
  return <>
    <TelaMobile barraSuperior={false} classeTopo="bg-[var(--edu-p-600)]" semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="inicio" />}>
      {/* Cabeçalho (Header_Home_Mobile, User=Monitor): Schemes/Primary, raio 16 embaixo; avatar, nome 22 Bold, "Sair" e os avisos */}
      <header data-barra-topo className="space-y-4 rounded-b-2xl bg-[var(--edu-p-600)] px-4 pt-1 pb-4 text-white">
        <div className="flex items-center gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <img src={monitor.foto} alt="" className="size-10 shrink-0 rounded-full border-2 border-[#E1E7F8] object-cover" />
            <p className="min-w-0 flex-1 truncate text-[22px] leading-7 font-bold">{monitor.nome}</p>
          </div>
          <button type="button" onClick={() => navigate(rotasEstudante.entrar)} className="shrink-0 rounded px-4 text-sm leading-5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-white">Sair</button>
        </div>
        <AvisosMonitor avisos={avisosMonitor} atual={aviso} onSelecionar={setAviso} />
      </header>
      <div className="flex flex-col gap-6 p-4">
        <BlocoAcompanhamento estudantes={estudantesAcompanhamentoHome} onVerMais={() => navigate(rotasEstudante.acompanhamento)} onAbrir={abrirEstudante} />
        <BannerOfertas />
      </div>
      <Secao titulo="Blog SESI SENAI" className="pb-6">
        <ul className="space-y-4 px-4">
          {posts.map((p) => <li key={p.id}><button type="button" onClick={() => setPost(p)} className="flex w-full items-center gap-4 text-left active:opacity-80">
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="flex justify-between gap-1 text-xs leading-4 tracking-[0.4px]"><span className="font-bold text-[var(--edu-p-600)]">{p.categoria}</span><span className="text-[#8B8B97]">{p.quando}</span></span>
              <span className="line-clamp-4 text-sm leading-5 tracking-[0.3px] text-[#15161F]">{p.titulo}</span>
            </span>
            <img src={p.imagem} alt="" className="size-[76px] shrink-0 rounded-lg object-cover" />
          </button></li>)}
        </ul>
      </Secao>
    </TelaMobile>
    <FolhaNoticia noticia={post} onFechar={() => setPost(null)} paginacao={post ? { atual: indice + 1, total: posts.length, onAnterior: () => setPost(posts[indice - 1] ?? post), onProxima: () => setPost(posts[indice + 1] ?? post) } : undefined} />
  </>
}
function HomeMonitorDesktop() {
  const navigate = useNavigate()
  const abrirEstudante = useAbrirEstudante()
  const ir = (id: string) => { const rota = (rotasEstudante as Record<string, string>)[id]; if (rota) navigate(rota) }
  return <TelaCheiaDesktop>
    <NavTopoEE itens={itensTopoMonitor} ativo="inicio" onSelect={ir} onLogo={() => navigate(rotasEstudante.inicio)} onSair={() => navigate(rotasEstudante.entrar)}
      usuario={{ nome: monitor.nome, src: monitor.foto, onClick: () => navigate(rotasEstudante.perfil) }} />
    {/* Cabeçalho azul: boas-vindas à esquerda e as últimas notificações à direita */}
    <header className="bg-[var(--edu-p-600)] pb-12 text-white">
      <div className="mx-auto grid w-full max-w-[1296px] gap-12 px-6 pt-8 lg:grid-cols-[minmax(0,1fr)_475px]">
        <h1 className="text-[40px] leading-[48px] font-bold !text-white">Bem-vindo(a) ao<br />Espaço do Estudante</h1>
        <section aria-label="Últimas notificações" className="flex flex-col gap-3">
          <div className="flex items-center justify-between"><h2 className="text-sm leading-5 font-bold !text-white">Últimas notificações</h2><button type="button" onClick={() => navigate(rotasEstudante.notificacoes)} className="rounded px-1 text-xs leading-4 font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-white">Ver tudo</button></div>
          <AvisosMonitor avisos={avisosMonitor.slice(0, 1)} atual={0} onSelecionar={() => undefined} className="[&>div]:hidden" />
        </section>
      </div>
    </header>
    <main className="mx-auto grid w-full max-w-[1296px] gap-12 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_475px]">
      <div className="flex min-w-0 flex-col gap-8">
        <BlocoAcompanhamento titulo="Acompanhamento de Cotista" estudantes={estudantesAcompanhamentoHome} onVerMais={() => navigate(rotasEstudante.acompanhamento)} onAbrir={abrirEstudante} />
        <BannerOfertasCursos />
      </div>
      <TituloSecaoDesktop titulo="Blog SESI SENAI" hrefVerMais={blog}>
        <ul className="flex flex-col gap-4">{posts.map((p) => <li key={p.id}><ItemBlogDesktop categoria={p.categoria} tempo={p.quando} titulo={p.titulo} imagem={p.imagem} href={blog} /></li>)}</ul>
      </TituloSecaoDesktop>
    </main>
    <RodapeInstitucional variante="claro" />
  </TelaCheiaDesktop>
}
export default function HomeMonitor() {
  return modoMobile ? <HomeMonitorMobile /> : <HomeMonitorDesktop />
}
