import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { storageKey } from '@/lib/storage-key'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconFactCheck from '~icons/material-symbols/fact-check-rounded'
import IconDeveloperGuide from '~icons/material-symbols/developer-guide-rounded'
import IconSignature from '~icons/material-symbols/signature-rounded'
import IconMoreVert from '~icons/material-symbols/more-vert'
import IconSchool from '~icons/material-symbols/school-rounded'
import IconMail from '~icons/material-symbols/mail-rounded'
import IconBook from '~icons/material-symbols/book-rounded'
import IconChart from '~icons/material-symbols/bar-chart-rounded'
import IconChat from '~icons/material-symbols/chat-rounded'
import IconArrowDropDown from '~icons/material-symbols/arrow-drop-down-rounded'
import IconRadio from '~icons/material-symbols/radio-button-unchecked'
import IconRadioChecked from '~icons/material-symbols/radio-button-checked'
import { IconeDestaque } from '../design-system/icones/icone-educa'
import { RodapeEstudante } from './navegacao-estudante'
import { FolhaNoticia, type Noticia } from './folha-noticia'
import { FolhaCurso, MenuMaisOpcoes } from './home-extras'
import { Carrossel } from '../design-system/componentes/carrossel'
import { BotaoSuporte } from '../design-system/componentes/flutuantes'
import { totalNaoLidas, useConversas } from './central-ajuda/conversas'
import { GrupoQuadroHorario } from '../design-system/componentes/quadro-horario'
import { instituicaoDoTema } from '../design-system/componentes/instituicao'
import { profileOf } from '@/journey/profiles'
import { useProfile } from '@/journey/profile'
import { rotasEstudante, type DestinoEstudante } from './rotas-estudante'
import fotoAvatar from '../design-system/ilustracoes/img/avatar-talya.png'
import fotoBanner from '../design-system/ilustracoes/img/banner-home.png'
import fotoBlog1 from '../design-system/ilustracoes/img/blog-clube-leitura.png'
import fotoBlog2 from '../design-system/ilustracoes/img/blog-saude.png'
import fotoBlog3 from '../design-system/ilustracoes/img/blog-apple.png'
import grafismoAva from '../design-system/ilustracoes/img/grafismo-ava.svg'
import fotoJorge from '../design-system/ilustracoes/img/foto-estudante.png'
import fotoThiago from '../design-system/ilustracoes/img/descubra/avatar-thiago.png'
import ofertasQuadrados from '../design-system/ilustracoes/img/descubra/ofertas-quadrados.svg'
import ofertasCupons from '../design-system/ilustracoes/img/descubra/ofertas-cupons.svg'
import { CartaoCursoRecomendado, type CursoRecomendado } from '../design-system/componentes/curso'
import { areasRecomendadas } from './cursos-recomendados'
import { useNavegarComTransicao } from './transicao'
import { useAcessosAdministrador } from './administrador/acesso'
import { useDadosAcessados } from './administrador/dados'
import { SeletorTipoPerfil } from '../design-system/componentes/administrador'
// Home do Estudante (Figma Espaço do Estudante - EducaUI, ↳ Estudante, seção Home, quadro "Home" nó 96862:8748), montada
// com os componentes do EducaUI e as medidas do Figma. A cor principal acompanha o tema do curso (subperfil do Estudante
// na casca). Dados fictícios; fotos exportadas do Figma. O botão de suporte fixo vem do quadro "Home - Main" (nó 96898:55965):
// 14px da direita e 9px acima da barra inferior, leva à Central de ajuda - Atendimento.
// No Figma o cabeçalho mostra "Matrícula: 123321" e o dropdown lista 1141766 e 123123; aqui o primeiro item usa 123321.
export const matriculas = [{ id: '123321', curso: 'Técnico em Desenvolvimento de Sistemas' }, { id: '123123', curso: 'Ensino Médio' }]
const atalhos = [
  { id: 'requerimentos' as DestinoEstudante | 'mais', rotulo: 'Requerimentos', icone: IconFactCheck },
  { id: 'certificados' as DestinoEstudante | 'mais', rotulo: 'Certificados', icone: IconDeveloperGuide },
  { id: 'assinaturas' as DestinoEstudante | 'mais', rotulo: 'Assinaturas', icone: IconSignature },
  { id: 'mais' as DestinoEstudante | 'mais', rotulo: 'Mais opções', icone: IconMoreVert },
]
// Avisos em destaque (Figma "Modal sheet - Aviso"): abrem uma vez por sessão ao entrar na Home, com 1/N e setas.
const avisos: Noticia[] = [
  { id: 'v1', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', quando: 'Há 3 horas' },
  { id: 'v2', titulo: 'Meia-entrada só com o legítimo Documento do Estudante', quando: 'Há 1 dia', texto: <p>A Carteira de Estudante padronizada pelas entidades nacionais garante a meia-entrada. Solicite pelo app.</p> },
  { id: 'v3', titulo: 'Rematrícula aberta até 15/12', quando: 'Há 2 dias', texto: <p>Renove sua matrícula pelo app, no menu Rematrícula.</p> },
]
// O Figma tem uma imagem de banner (marcador de imagem quadriculado) e 4 pontos: a mesma imagem nos 4 slides.
const banners = [1, 2, 3, 4]
const chaveAviso = storageKey('home-estudante:avisos-vistos')
const avisosJaVistos = () => { try { return sessionStorage.getItem(chaveAviso) === '1' } catch { return true } }
export const aulas = [
  { titulo: 'Ciências Humanas e Sociais Aplicadas I', horario: '07:10', sala: 'TJ - LABINFO - 01 OK', cor: '#C73F9E' },
  { titulo: 'Matemática e suas Tecnologias I', horario: '08:10', sala: 'TJ - LABINFO - 01 OK', cor: '#58A04A' },
  { titulo: 'Mundo do Trabalho', horario: '09:10', sala: 'TJ - LABINFO - 01 OK', cor: 'var(--edu-realce)' },
]
// Card - Detalhado do Card_Widget_Grades_Chart: etiqueta com a cor da disciplina a 8% (sufixo hex 14)
export const notas = [
  { disciplina: 'Mundo do Trabalho', media: '5,00', faltas: '3', cor: '#5C3FC7' },
  { disciplina: 'Matemática e suas Tecnologias I', media: '5,00', faltas: '3', cor: '#58A04A' },
  { disciplina: 'Ciências Humanas e Sociais Aplicadas I', media: '5,00', faltas: '10', cor: '#C73F9E' },
]
export const posts: (Noticia & { categoria: string; imagem: string })[] = [
  { id: 'b1', categoria: 'Tecnologia', quando: 'Há 3 horas', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', imagem: fotoBlog1 },
  { id: 'b2', categoria: 'Saúde', quando: 'Há 1 dia', titulo: 'Avanços na Saúde: Novas Inovações Transformam Cuidados Médicos', imagem: fotoBlog2 },
  { id: 'b3', categoria: 'Tecnologia', quando: 'Há 1 dia', titulo: 'Apple oferece tecnologias ainda mais poderosas aos desenvolvedores para melhorar a experiência dos apps', imagem: fotoBlog3 },
]
// Ícones: Material Symbols Rounded preenchidos, como no Figma (atalhos do topo, Ajuda e Acessar).
// Título de seção: 16/24 Bold, espaçamento 0,2, 12px acima do conteúdo
export function Secao({ titulo, apoio, children, className }: { titulo: string; apoio?: string; children: ReactNode; className?: string }) {
  return <section className={cn('space-y-3', className)}>
    <h2 className="px-4 text-base leading-6 font-bold tracking-[0.2px] !text-[#15161F]">{titulo}{apoio && <span className="ml-3 font-medium text-[#8B8B97]">{apoio}</span>}</h2>
    {children}
  </section>
}
// Ícone de busca do Figma (flowbite:search-outline, traço 2px)
export const IconeBusca = () => <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4 shrink-0"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="2" /><path d="M14 14l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
export function HomeEstudante() {
  // Administrador acessando outro usuário (Login disfarce): nome, foto, matrículas, horário e notas dele; e o seletor "Perfil: …" do Administrador
  const acessado = useDadosAcessados()
  const admin = useAcessosAdministrador()
  const listaMatriculas = acessado?.matriculas ?? matriculas
  const [matriculaEscolhida, setMatricula] = useState(matriculas[0].id)
  const matricula = listaMatriculas.some((m) => m.id === matriculaEscolhida) ? matriculaEscolhida : listaMatriculas[0].id
  const aulasDoDia = acessado?.aulas ?? aulas
  const notasDoEstudante = acessado?.notas ?? notas
  const [post, setPost] = useState<(typeof posts)[number] | null>(null)
  const indice = post ? posts.indexOf(post) : -1
  // Estados de preview (seção "Sugestão de curso" do Figma): "sem-notas" = estudante novo (quadro Home 96862:8806), sem Notas
  // e com o banner OfertasCursos; "pos-teste" = Home depois do teste (96862:8872), com "Oportunidades de Aprendizado".
  const status = useScreenStatus()
  const posTeste = status === 'pos-teste'
  const semNotas = status === 'sem-notas' || posTeste
  // Pessoa de cada quadro do Figma: Talya (Home), Jorge F. (estudante novo, nome 24/32) e Thiago Day (depois do teste)
  const pessoa = acessado ? { nome: acessado.nome, foto: acessado.foto, classe: 'text-[22px] leading-7' } : posTeste ? { nome: 'Thiago Day', foto: fotoThiago, classe: 'text-[22px] leading-7' } : semNotas ? { nome: 'Jorge F.', foto: fotoJorge, classe: 'text-2xl leading-8' } : { nome: 'Talya Fernandes', foto: fotoAvatar, classe: 'text-[22px] leading-7' }
  const navegar = useNavegarComTransicao()
  const [cursoAberto, setCursoAberto] = useState(false)
  const [curso, setCurso] = useState<CursoRecomendado | null>(null)
  const navigate = useNavigate()
  // Cartão de identificação da instituição do curso escolhido na casca (Padrão = SESI)
  const instituicao = instituicaoDoTema(profileOf(useProfile()).tema)
  const naoLidasSuporte = totalNaoLidas(useConversas())
  const ir = (destino: DestinoEstudante) => navigate(rotasEstudante[destino])
  // Menu de serviços: aberto pelo atalho "Mais opções" ou pela busca (no Figma, a busca abre o mesmo menu)
  const [menu, setMenu] = useState<false | 'menu' | 'busca'>(false)
  const [aviso, setAviso] = useState<number | null>(() => avisosJaVistos() ? null : 0)
  const fecharAviso = () => { setAviso(null); try { sessionStorage.setItem(chaveAviso, '1') } catch { /* sem armazenamento */ } }
  return (
    <>
      {!modoMobile && <>
        <PageHeader title="Home do Estudante" />
        <p className="mb-6 rounded-xl border border-dashed p-4 text-sm text-muted-foreground"><strong className="text-foreground">Home do app</strong> do Figma (Espaço do Estudante - EducaUI, seção Home, quadro <code>Home</code>), com os componentes do EducaUI. Troque o curso no subperfil do Estudante para ver o tema. Dados fictícios.</p>
      </>}
      <TelaMobile barraSuperior={false} classeTopo="bg-[var(--edu-p-600)]" semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="inicio" />}
        flutuante={!semNotas && <BotaoSuporte contador={naoLidasSuporte || undefined} onClick={() => ir('atendimento')} className="top-[7px] -left-0.5" />}>
        {/* Cabeçalho (Figma "User=Estudante"): Schemes/Primary, raio 16 embaixo, 16px de margem e 16px entre blocos */}
        <header className="space-y-4 rounded-b-2xl bg-[var(--edu-p-600)] px-4 pt-1 pb-4 text-white">
          <div className="flex items-center gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <img src={pessoa.foto} alt="" className="size-10 shrink-0 rounded-full border-2 border-[#E1E7F8] object-cover" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className={cn('truncate font-bold', pessoa.classe)}>{pessoa.nome}</p>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<button type="button" className={cn('inline-flex w-fit items-center text-xs leading-4 font-normal tracking-[0.4px] text-white', semNotas ? 'h-4 gap-1' : 'h-8 gap-1 rounded-full bg-black/10 py-2 pr-2 pl-3')} />}>
                    Matrícula: {matricula}<IconArrowDropDown className="size-4" aria-hidden />
                  </DropdownMenuTrigger>
                  {/* Dropdown matricula (Figma): 280px, raio 8, sombra M3 nível 1, itens de lista com radio */}
                  <DropdownMenuContent align="start" className="w-[280px] rounded-lg bg-white p-0 py-2 shadow-(--edu-elevacao-1) ring-0">
                    {listaMatriculas.map((m) => {
                      const sel = m.id === matricula
                      return <DropdownMenuItem key={m.id} onClick={() => setMatricula(m.id)} className="items-center gap-4 rounded-none px-4 py-2">
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs leading-4 font-medium text-[#444655]">{m.id}</span>
                          <span className="block text-sm leading-5 text-[#15161F]">{m.curso}</span>
                        </span>
                        {sel ? <IconRadioChecked className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-label="Selecionada" /> : <IconRadio className="size-6 shrink-0 text-[#444655]" aria-hidden />}
                      </DropdownMenuItem>
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-end">
              <button type="button" onClick={() => ir('ajuda')} className="flex shrink-0 items-center text-sm leading-5 tracking-[0.3px]">Ajuda<span className="grid size-[30px] place-items-center rounded-full"><IconChat className="size-[18px]" aria-hidden /></span></button>
              {admin.visivel && <SeletorTipoPerfil atual={admin.atual} onEscolher={admin.escolher} dica />}
            </div>
          </div>
          <button type="button" onClick={() => setMenu('busca')} className="flex h-9 w-full items-center gap-3 rounded-[28px] bg-black/20 px-3 py-2 text-left">
            <IconeBusca />
            <span className="min-w-0 flex-1 truncate text-sm leading-5 tracking-[0.3px] text-white/60">Não achou algo? Busque aqui!</span>
          </button>
          <nav aria-label="Atalhos" className="flex justify-between gap-3">
            {atalhos.map((a) => <button key={a.rotulo} type="button" onClick={() => (a.id === 'mais' ? setMenu('menu') : ir(a.id))} className="flex min-w-[73px] flex-col items-center gap-2 active:scale-95">
              <span className="grid h-12 w-full place-items-center rounded-full bg-black/10 p-3"><a.icone className="size-6" aria-hidden /></span>
              <span className="text-[11px] leading-4 font-medium tracking-[0.5px] whitespace-nowrap">{a.rotulo}</span>
            </button>)}
          </nav>
        </header>
        <div className="space-y-6 py-4">
          <GrupoQuadroHorario diaSemana="Qua" dia="23" aulas={aulasDoDia} totalEventos={acessado ? aulasDoDia.length : 4} instituicao={instituicao} onAbrirQuadro={() => ir('quadro')} onAbrirIdentificacao={() => ir('identificacao')} />
          {/* Group_Home_Links_Interactive_Mobile: destaque de 177px (Surface Primary Tint) e dois cartões de 143x80 */}
          <Secao titulo="Acessar">
            <div className="grid grid-cols-[177fr_143fr] gap-2 px-4">
              <button type="button" className="relative flex h-[168px] flex-col justify-between gap-3 overflow-hidden rounded-xl bg-[var(--edu-ava)] p-4 text-left text-white active:scale-[0.98]">
                <img src={grafismoAva} alt="" aria-hidden className="pointer-events-none absolute top-0 right-0 h-[108px] w-[92px] mix-blend-overlay" />
                <IconeDestaque icone={IconSchool} hierarquia="neutra" tamanho="md" className="relative self-start" />
                <span className="relative flex flex-col gap-1">
                  <span className="text-sm leading-5 font-bold tracking-[0.3px]">Ambiente Virtual de Aprendizagem (AVA)</span>
                  <span className="text-xs leading-4 tracking-[0.4px]">Atividades, trabalhos, avaliações e mais</span>
                </span>
              </button>
              <div className="flex flex-col gap-2">
                {[{ rotulo: 'E-mail estudantil', icone: IconMail }, { rotulo: 'Biblioteca', icone: IconBook }].map((l) => <button key={l.rotulo} type="button" className="flex h-20 flex-col items-start gap-2 rounded-xl bg-white p-3 text-left active:scale-[0.98]">
                  <IconeDestaque icone={l.icone} hierarquia="neutra" tamanho="sm" />
                  <span className="text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">{l.rotulo}</span>
                </button>)}
              </div>
            </div>
          </Secao>
          {/* OfertasCursos (estudante novo): 328x90, raio 12, degradê #107CD1 → #D6EDFF; os cupons passam da borda de cima.
              Abre o teste "Descubra seu futuro" entrando pela direita (300ms, Ease out). */}
          {semNotas && !posTeste && <button type="button" onClick={() => navegar(rotasEstudante.descubra, 'entrar')} className="relative mx-4 block h-[90px] w-[calc(100%-32px)] rounded-xl text-left active:scale-[0.99]" style={{ background: 'linear-gradient(to left, #D6EDFF, var(--edu-pal-blue-baby-700))' }}>
            <img src={ofertasQuadrados} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-0 left-[177px] mix-blend-overlay h-[89px] w-[150px] max-w-none" />
            <span className="absolute top-5 left-[15px] w-[158px] text-xs leading-4 font-bold tracking-[0.4px] text-white">Descubra as possibilidades do seu futuro, e ganhe até 30% de desconto</span>
            <img src={ofertasCupons} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[-18px] left-[191px] h-[108px] w-[131px] max-w-none" />
          </button>}
          {/* Depois do teste: "Oportunidades de Aprendizado" com os cursos recomendados (Card_Body_CourseRecommendation) */}
          {posTeste && <section className="flex flex-col gap-3">
            <div className="flex items-center gap-4 px-4">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h2 className="text-base leading-6 font-bold tracking-[0.2px] !text-[#15161F]">Oportunidades de Aprendizado</h2>
                <p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">Cursos com base no seu perfil</p>
              </div>
              <button type="button" className="shrink-0 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)]">Ver mais</button>
            </div>
            <div className="flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
              {areasRecomendadas[0].cursos.map((c, i) => <CartaoCursoRecomendado key={i} curso={c} onClick={() => { setCurso(c); setCursoAberto(true) }} />)}
            </div>
          </section>}
          {/* Group_Home_Widget_Grades_Chart_Mobile: cartão branco (12/16) com cartões de 192px que deslizam (6px entre eles) */}
          {!semNotas && <Secao titulo="Notas">
            <div className="mx-4 rounded-xl bg-white px-4 py-3">
              <div className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
                {notasDoEstudante.map((n) => <article key={n.disciplina} className="flex w-[192px] shrink-0 snap-start flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white p-2">
                  <p className="flex h-6 items-center gap-2 rounded-lg px-2 py-1" style={{ background: `color-mix(in srgb, ${n.cor} 8%, transparent)` }}>
                    <IconChart className="size-4 shrink-0" style={{ color: n.cor }} aria-hidden />
                    <span className="truncate text-xs leading-4 font-bold tracking-[0.5px] text-[#15161F]">{n.disciplina}</span>
                  </p>
                  <dl className="flex items-center justify-center gap-2">
                    <div className="flex w-[79.5px] flex-col-reverse items-center gap-0.5 px-2"><dt className="text-xsmall whitespace-nowrap text-[#8B8B97]">Média parcial</dt><dd className="text-base leading-6 font-bold tracking-[0.2px] text-[#15161F]">{n.media}</dd></div>
                    <span aria-hidden className="h-[38px] w-px rounded-lg bg-[#E1E7F8]" />
                    <div className="flex w-[79.5px] flex-col-reverse items-center gap-0.5 px-2"><dt className="text-xsmall text-[#8B8B97]">Faltas</dt><dd className="text-base leading-6 font-bold tracking-[0.2px] text-[#15161F]">{n.faltas}</dd></div>
                  </dl>
                </article>)}
              </div>
            </div>
          </Secao>}
          {!semNotas && <Carrossel layout="destaque" variante="banner" larguraItem={328} altura={131} pontos rotulo="Destaques">
            {banners.map((b) => <img key={b} src={fotoBanner} alt={`Destaque ${b}`} className="size-full object-cover" draggable={false} />)}
          </Carrossel>}
          {/* Group_Home_Blog: texto de 236px centralizado ao lado da imagem de 76px (raio 8), 16px entre os itens */}
          <Secao titulo="Blog SESI SENAI">
            <ul className="space-y-4 px-4">
              {posts.map((p) => <li key={p.id}><button type="button" onClick={() => setPost(p)} className="flex w-full items-center gap-4 text-left active:opacity-80">
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex justify-between gap-1 text-xs leading-4 tracking-[0.4px]"><span className="font-bold text-[var(--edu-realce)]">{p.categoria}</span><span className="text-[#8B8B97]">{p.quando}</span></span>
                  <span className="line-clamp-4 text-sm leading-5 tracking-[0.3px] text-[#15161F]">{p.titulo}</span>
                </span>
                <img src={p.imagem} alt="" className="size-[76px] shrink-0 rounded-lg object-cover" />
              </button></li>)}
            </ul>
          </Secao>
        </div>
      </TelaMobile>
      <FolhaCurso aberto={cursoAberto} curso={curso} onFechar={() => setCursoAberto(false)} />
      <MenuMaisOpcoes key={menu || 'fechado'} aberto={!!menu} focarBusca={menu === 'busca'} onFechar={() => setMenu(false)} />
      <FolhaNoticia noticia={aviso !== null ? avisos[aviso] : null} onFechar={fecharAviso} paginacao={aviso !== null ? { atual: aviso + 1, total: avisos.length, onAnterior: () => setAviso(Math.max(0, aviso - 1)), onProxima: () => setAviso(Math.min(avisos.length - 1, aviso + 1)) } : undefined} />
      <FolhaNoticia noticia={post} onFechar={() => setPost(null)} paginacao={post ? { atual: indice + 1, total: posts.length, onAnterior: () => setPost(posts[indice - 1] ?? post), onProxima: () => setPost(posts[indice + 1] ?? post) } : undefined} />
    </>
  )
}
