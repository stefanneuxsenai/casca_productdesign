import { BotaoIcone } from '../design-system/componentes/acoes'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconFactCheck from '~icons/material-symbols/fact-check-rounded'
import IconDeveloperGuide from '~icons/material-symbols/developer-guide-rounded'
import IconSignature from '~icons/material-symbols/signature-rounded'
import IconMoreVert from '~icons/material-symbols/more-vert'
import IconCard from '~icons/material-symbols/credit-card'
import IconContract from '~icons/material-symbols/contract-rounded'
import IconSchool from '~icons/material-symbols/school-rounded'
import IconMail from '~icons/material-symbols/mail-rounded'
import IconBook from '~icons/material-symbols/book-rounded'
import IconChat from '~icons/material-symbols/chat-rounded'
import IconArrowDropDown from '~icons/material-symbols/arrow-drop-down-rounded'
import IconArrowForward from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconRadio from '~icons/material-symbols/radio-button-unchecked'
import IconRadioChecked from '~icons/material-symbols/radio-button-checked'
import { IconeDestaque, IconeEduca } from '../design-system/icones/icone-educa'
import { RodapeEstudante } from './navegacao-estudante'
import { FolhaNoticia } from './folha-noticia'
import { MenuMaisOpcoes } from './home-extras'
import { GrupoQuadroHorario } from '../design-system/componentes/quadro-horario'
import { instituicaoDoTema } from '../design-system/componentes/instituicao'
import { profileOf } from '@/journey/profiles'
import { useProfile } from '@/journey/profile'
import { rotasEstudante, type DestinoEstudante } from './rotas-estudante'
import { SecaoComprarMaterial } from '../design-system/componentes/kit-material'
import { moeda } from './kit-material/dados'
import { useItensKit } from './kit-material/compra-estado'
import { definirMatriculaResponsavel, definirViaDependente } from './dependentes/dados'
import { IconeBusca, Secao, aulas, posts } from './home-estudante-mobile'
import avatarThays from '../design-system/ilustracoes/img/responsavel/avatar-thays.png'
import dependente1 from '../design-system/ilustracoes/img/responsavel/dependente-1.png'
import dependente2 from '../design-system/ilustracoes/img/responsavel/dependente-2.png'
import dependente3 from '../design-system/ilustracoes/img/responsavel/dependente-3.png'
import grafismoResponsavel from '../design-system/ilustracoes/img/responsavel/grafismo-responsavel.svg'
import grafismoAva from '../design-system/ilustracoes/img/grafismo-ava.svg'
import fotoJorge from '../design-system/ilustracoes/img/foto-estudante.png'

// Home do Responsável (Figma Espaço do Estudante - EducaUI, ↳ Responsável, seção Início, nó 96910:71681). Quatro variações,
// escolhidas no seletor de estado da casca ou na lista de matrículas do cabeçalho:
//   resp (Thays, 96910:71682) · resp-estudante (Jorge F., 96910:71700) · resp-sem-agenda (96910:71737, estudante sem Agenda
//   Digital, barra do estudante) · resp-sem-atualizacoes (96910:71726, Agenda digital sem novidades).
// O cartão do AVA segue o quadro da Home (azul); o quadro "Cores - Perfis" mostra verde.
type Variacao = 'resp' | 'estudante' | 'sem-agenda' | 'sem-atualizacoes'
const deStatus = (s?: string): Variacao => s === 'resp-estudante' ? 'estudante' : s === 'resp-sem-agenda' ? 'sem-agenda' : s === 'resp-sem-atualizacoes' ? 'sem-atualizacoes' : 'resp'
const matriculas = [{ id: 'resp', numero: 'Responsável', curso: '' }, { id: 'estudante', numero: '123321', curso: 'Técnico em Desenvolvimento de Sistemas' }]
const atalhosResponsavel = [
  { id: 'financeiro' as DestinoEstudante | 'mais', rotulo: 'Financeiro', icone: IconCard },
  { id: 'rematricula' as DestinoEstudante | 'mais', rotulo: 'Rematrícula', icone: IconContract },
  { id: 'assinaturas' as DestinoEstudante | 'mais', rotulo: 'Assinaturas', icone: IconSignature },
  { id: 'mais' as DestinoEstudante | 'mais', rotulo: 'Mais opções', icone: IconMoreVert },
]
const atalhosEstudante = [
  { id: 'requerimentos' as DestinoEstudante | 'mais', rotulo: 'Requerimentos', icone: IconFactCheck },
  { id: 'certificados' as DestinoEstudante | 'mais', rotulo: 'Certificados', icone: IconDeveloperGuide },
  { id: 'assinaturas' as DestinoEstudante | 'mais', rotulo: 'Assinaturas', icone: IconSignature },
  { id: 'mais' as DestinoEstudante | 'mais', rotulo: 'Mais opções', icone: IconMoreVert },
]
const novidades = [
  { rotulo: 'Alimentação', total: '1 nova', cor: '#D7641D', icone: 'agenda-alimentacao' as const, sessao: 'alimentacao' },
  { rotulo: 'Banheiro', total: '2 novos', cor: '#6F3FCF', icone: 'agenda-banheiro' as const, sessao: 'banheiro' },
  { rotulo: 'Sono', total: '1 nova', cor: '#C243B5', icone: 'agenda-sono' as const, sessao: 'sono' },
]
const dependentes = [dependente1, dependente2, dependente3]

export default function HomeResponsavel() {
  const status = useScreenStatus()
  // A escolha na lista de matrículas vale até o estado do seletor mudar (a chave recria o componente)
  return <HomeResponsavelTela key={status} inicial={deStatus(status)} />
}

function HomeResponsavelTela({ inicial }: { inicial: Variacao }) {
  const [variacao, setVariacao] = useState<Variacao>(inicial)
  const aluno = variacao === 'estudante' || variacao === 'sem-agenda'
  // Contexto para as áreas do Estudante (estado vazio ou alerta de redirecionamento): a Home é a origem fora do hub Meus dependentes
  useEffect(() => { definirViaDependente(false); definirMatriculaResponsavel(aluno ? 'estudante' : 'responsavel') }, [aluno])
  const [post, setPost] = useState<(typeof posts)[number] | null>(null)
  const indice = post ? posts.indexOf(post) : -1
  const [menu, setMenu] = useState<false | 'menu' | 'busca'>(false)
  const navigate = useNavigate()
  const itensKit = useItensKit()
  const ir = (destino: DestinoEstudante) => navigate(rotasEstudante[destino])
  const instituicao = instituicaoDoTema(profileOf(useProfile()).tema)
  const atalhos = aluno ? atalhosEstudante : atalhosResponsavel
  const matriculaAtual = aluno ? matriculas[1] : matriculas[0]
  return (
    <>
      {!modoMobile && <>
        <PageHeader title="Home do Responsável" />
        <p className="mb-6 rounded-xl border border-dashed p-4 text-sm text-muted-foreground"><strong className="text-foreground">Home do app do Responsável</strong> (Figma ↳ Responsável, seção Início). Troque a variação no seletor de estado ou na lista de matrículas do cabeçalho. Dados fictícios.</p>
      </>}
      <TelaMobile barraSuperior={false} classeTopo="bg-[var(--edu-p-600)]" semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]"
        rodape={<RodapeEstudante ativo="inicio" variante={variacao === 'sem-agenda' ? 'estudante' : 'responsavel'} />}>
        {/* Cabeçalho (Header_Home_Mobile, User=Responsavel): Schemes/Primary, raio 16 embaixo, grafismo de círculos no canto */}
        <header className="relative space-y-4 overflow-hidden rounded-b-2xl bg-[var(--edu-p-600)] px-4 pt-1 pb-4 text-white">
          {!aluno && <img src={grafismoResponsavel} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[-154px] right-0 size-[206px] max-w-none" />}
          <div className="relative flex items-center gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <img src={aluno ? fotoJorge : avatarThays} alt="" className="size-10 shrink-0 rounded-full border-2 border-[#E1E7F8] object-cover" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className={cn('truncate font-bold', aluno ? 'text-2xl leading-8' : 'text-[22px] leading-7')}>{aluno ? 'Jorge F.' : 'Thays Medeiros'}</p>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<button type="button" className="inline-flex h-4 w-fit items-center gap-1 text-xs leading-4 font-normal tracking-[0.4px] text-white" />}>
                    Matrícula: {matriculaAtual.numero}<IconArrowDropDown className="size-4" aria-hidden />
                  </DropdownMenuTrigger>
                  {/* Dropdown matrícula (Figma 96910:71786): Responsável e a matrícula do curso, com radio */}
                  <DropdownMenuContent align="start" className="w-[280px] rounded-lg bg-white p-0 py-2 shadow-(--edu-elevacao-1) ring-0">
                    {matriculas.map((m) => {
                      const sel = m === matriculaAtual
                      return <DropdownMenuItem key={m.id} onClick={() => setVariacao(m.id === 'resp' ? 'resp' : 'estudante')} className="items-center gap-4 rounded-none px-4 py-2">
                        <span className="min-w-0 flex-1">
                          {m.curso ? <><span className="block text-xs leading-4 font-medium text-[#444655]">{m.numero}</span><span className="block text-sm leading-5 text-[#15161F]">{m.curso}</span></> : <span className="block text-sm leading-5 text-[#15161F]">{m.numero}</span>}
                        </span>
                        {sel ? <IconRadioChecked className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-label="Selecionada" /> : <IconRadio className="size-6 shrink-0 text-[#444655]" aria-hidden />}
                      </DropdownMenuItem>
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            <button type="button" onClick={() => ir('ajuda')} className="flex shrink-0 items-center text-sm leading-5 tracking-[0.3px]">Ajuda<span className="grid size-[30px] place-items-center rounded-full"><IconChat className="size-[18px]" aria-hidden /></span></button>
          </div>
          <button type="button" onClick={() => setMenu('busca')} className="relative flex h-9 w-full items-center gap-3 rounded-[28px] bg-black/20 px-3 py-2 text-left">
            <IconeBusca />
            <span className="min-w-0 flex-1 truncate text-sm leading-5 tracking-[0.3px] text-white/60">Não achou algo? Busque aqui!</span>
          </button>
          <nav aria-label="Atalhos" className="relative flex justify-between gap-3">
            {atalhos.map((a) => <button key={a.rotulo} type="button" onClick={() => (a.id === 'mais' ? setMenu('menu') : ir(a.id))} className="flex min-w-[73px] flex-col items-center gap-2 active:scale-95">
              <span className="grid h-12 w-full place-items-center rounded-full bg-black/10 p-3"><a.icone className="size-6" aria-hidden /></span>
              <span className="text-[11px] leading-4 font-medium tracking-[0.5px] whitespace-nowrap">{a.rotulo}</span>
            </button>)}
          </nav>
        </header>
        <div className="space-y-6 py-4">
          {aluno && <GrupoQuadroHorario diaSemana="Qua" dia="23" aulas={aulas} totalEventos={4} instituicao={instituicao} onAbrirQuadro={() => ir('quadro')} onAbrirIdentificacao={() => ir('identificacao')} />}
          {/* Comprar Material (Figma Kit Material, MOBILE - Home Responsável - KIT 98941:201977): pendências de material dos dependentes */}
          <SecaoComprarMaterial mobile itens={itensKit.pendencias.map((i) => ({ ...i, valor: moeda(i.valor), ate: i.situacao === 'aguardando-outro' ? undefined : i.ate }))} onAbrir={() => ir('kitMaterial')} />
          {/* Group-Home_Dependent_Kids_Action: cartão branco em pílula com 3 fotos de 40px e botão de seta */}
          <section className="space-y-2">
            <div className="px-4">
              <h2 className="text-base leading-6 font-bold tracking-[0.2px] !text-[#15161F]">Meus dependentes</h2>
              <p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Editar dados, medicamentos, financeiro, acessar notas e mais</p>
            </div>
            <div className="mx-4 flex items-center justify-between rounded-full bg-white p-2">
              <div className="flex items-center gap-2">{dependentes.map((foto, i) => <img key={i} src={foto} alt="" className="size-10 rounded-full border-2 border-[#E1E7F8] object-cover" />)}</div>
              <BotaoIcone rotulo="Ver dependentes" onClick={() => ir('dependentes')} icone={<IconArrowForward aria-hidden />} />
            </div>
          </section>
          {/* Group-Home_AgendaDigital: 3 colunas com borda à direita (#F2F4F6); sem novidades, uma linha de aviso */}
          {variacao !== 'sem-agenda' && <section className="space-y-3">
            <div className="space-y-1 px-4">
              <div className="flex items-center justify-between"><h2 className="text-base leading-6 font-bold tracking-[0.2px] !text-[#15161F]">Agenda digital</h2>
                <button type="button" onClick={() => ir('agendaDigital')} className="text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)]">Acessar</button></div>
              <p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Acompanhe o dia a dia dos seus dependentes</p>
            </div>
            {variacao === 'sem-atualizacoes'
              ? <p className="mx-4 flex items-center gap-3 rounded-xl bg-white px-3 py-3 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><span aria-hidden className="text-base">😊</span>Sem atualizações disponíveis hoje</p>
              : <div className="mx-4 flex rounded-xl bg-white">
                {novidades.map((n, i) => <button type="button" key={n.rotulo} onClick={() => navigate(`${rotasEstudante.agendaDigital}?sessao=${n.sessao}`)} className={cn('flex flex-1 flex-col gap-1 p-3 text-left', i < 2 && 'border-r border-[#F2F4F6]')}>
                  <span className="flex items-center gap-1 text-xs leading-4 tracking-[0.4px]" style={{ color: n.cor }}><IconeEduca nome={n.icone} tamanho={16} />{n.rotulo}</span>
                  <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{n.total}</span>
                </button>)}
              </div>}
          </section>}
          {aluno && <Secao titulo="Acessar">
            <div className="grid grid-cols-[177fr_143fr] gap-2 px-4">
              <button type="button" className="relative flex h-[168px] flex-col justify-between gap-3 overflow-hidden rounded-xl p-4 text-left text-white active:scale-[0.98]" style={{ background: 'linear-gradient(160deg, #1E3BD3, #1F9BF7)' }}>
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
          </Secao>}
          <Secao titulo="Blog SESI SENAI">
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
        </div>
      </TelaMobile>
      <MenuMaisOpcoes key={menu || 'fechado'} aberto={!!menu} focarBusca={menu === 'busca'} responsavel onFechar={() => setMenu(false)} />
      <FolhaNoticia noticia={post} onFechar={() => setPost(null)} paginacao={post ? { atual: indice + 1, total: posts.length, onAnterior: () => setPost(posts[indice - 1] ?? post), onProxima: () => setPost(posts[indice + 1] ?? post) } : undefined} />
    </>
  )
}
