import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconCasa from '~icons/material-symbols/home-rounded'
import IconSino from '~icons/material-symbols/notifications-rounded'
import IconDoc from '~icons/material-symbols/description-rounded'
import IconCartao from '~icons/material-symbols/credit-card-rounded'
import IconGrafico from '~icons/material-symbols/bar-chart-rounded'
import IconAssina from '~icons/material-symbols/draw-rounded'
import IconAjuda from '~icons/material-symbols/help-rounded'
import IconMais from '~icons/material-symbols/more-vert-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconEmail from '~icons/material-symbols/mail-rounded'
import IconLivro from '~icons/material-symbols/book-rounded'
import { NavTopoEE, RodapeInstitucional, type ItemTopo } from '../design-system/componentes/nav-desktop'
import { AreaBanners, BannerOfertasCursos, CabecalhoHomeEE, CartaoNoticiaData, CartaoNotasDesktop, ItemBlogDesktop, NavegadorSimulado, TituloSecaoDesktop, WidgetCalendarioEventos, type AtalhoAcesso, type AvisoHome } from '../design-system/componentes/home-desktop'
import fotoAvatar from '../design-system/ilustracoes/img/avatar-talya.png'
import { FolhaNoticia, type Noticia } from './folha-noticia'
import { MenuMaisOpcoes } from './home-extras'
import { aulas, matriculas, notas, posts } from './home-estudante-mobile'
import { rotasEstudante } from './rotas-estudante'
import { useNavegarComTransicao } from './transicao'
// Home do Estudante na versão desktop (Figma ↳ Estudante, seção Home, quadro "Home Padrão - Main" 96934:130053). Fica visível quando o
// protótipo não está no modo mobile (`!modoMobile`, ver home-inicio.tsx). Navegador simulado + NavTopoEE (Início ativo) + cabeçalho com
// boas-vindas, "Acessar" e "Últimos avisos"; coluna de 604 px (calendário, notas, oferta de cursos, banners) e de 371 px (notícias, blog).
// A cor principal e os acentos vêm dos tokens do perfil (data-tema). Dados fictícios.
const itensTopo: ItemTopo[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconCasa /> }, { id: 'notificacoes', rotulo: 'Notificações', icone: <IconSino />, aviso: true }, { id: 'requerimentos', rotulo: 'Requerimentos', icone: <IconDoc /> },
  { id: 'financeiro', rotulo: 'Financeiro', icone: <IconCartao /> }, { id: 'desempenho', rotulo: 'Desempenho', icone: <IconGrafico /> }, { id: 'assinaturas', rotulo: 'Assinaturas', icone: <IconAssina /> },
  { id: 'ajuda', rotulo: 'Central de Ajuda', icone: <IconAjuda /> }, { id: 'mais', rotulo: 'Mais opções', icone: <IconMais /> },
]
const avisos: AvisoHome[] = [
  { id: 'a1', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/10', tempo: '1 dia' },
  { id: 'a2', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/10', tempo: '1 dia' },
  { id: 'a3', titulo: 'Atualização do Aplicativo Espaço do Estudante', tempo: '1 dia' },
]
const noticias = [
  { id: 'n1', mes: 'Out', dia: '14', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', tempo: 'Há 3 horas' },
  { id: 'n2', mes: 'Out', dia: '16', titulo: 'Participe do Estudo de Usuários da Rede de Bibliotecas SESI e SENAI SC!', tempo: 'Há 6 horas' },
  { id: 'n3', mes: 'Out', dia: '13', titulo: 'Edital de Seleção de Estudantes do Programa Oportuniza Nº 001/2024', tempo: 'Há 1 dia' },
]
export function HomeEstudanteDesktop() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [matricula, setMatricula] = useState(matriculas[0].id)
  const [menu, setMenu] = useState(false)
  const [aberta, setAberta] = useState<Noticia | null>(null)
  const ir = (id: string) => {
    if (id === 'mais') return setMenu(true)
    const rota = (rotasEstudante as Record<string, string>)[id]
    if (rota) navigate(rota)
  }
  const atalhos: AtalhoAcesso[] = [
    { id: 'ava', rotulo: 'Ambiente virtual de aprendizagem (AVA)', icone: <IconEscola aria-hidden /> },
    { id: 'email', rotulo: 'E-mail estudantil', icone: <IconEmail aria-hidden /> },
    { id: 'biblioteca', rotulo: 'Biblioteca', icone: <IconLivro aria-hidden /> },
  ]
  // Tela inteira: cobre o menu lateral e o topo do sistema (AppShell), como as outras telas desktop do Espaço do Estudante.
  // `[&>*]:!mb-0` anula a margem de 20px que o educaui.css põe nos filhos de [data-screen-content] > *.
  return <div className="fixed inset-0 z-40 overflow-y-auto bg-[#F2F4F6] [&>*]:!mb-0">
    <NavegadorSimulado />
    <NavTopoEE itens={itensTopo} ativo="inicio" onSelect={ir} usuario={{ src: fotoAvatar }} />
    <CabecalhoHomeEE nome="Seu nome aqui" foto={fotoAvatar} matriculas={matriculas} matricula={matricula} onMatricula={setMatricula} atalhos={atalhos} avisos={avisos}
      onVerTudo={() => ir('notificacoes')} />
    <main className="mx-auto grid w-full max-w-[1120px] gap-12 px-6 py-8 lg:grid-cols-[604px_371px] lg:justify-center">
      <div className="flex min-w-0 flex-col gap-8">
        <WidgetCalendarioEventos mes={new Date(2026, 5, 1)} selecionado={22} eventos={aulas} extras={2} />
        <CartaoNotasDesktop disciplinas={notas} />
        <BannerOfertasCursos onClick={() => navegar(rotasEstudante.descubra, 'entrar')} />
        <AreaBanners total={4} />
      </div>
      <div className="flex min-w-0 flex-col gap-8">
        <TituloSecaoDesktop titulo="Notícias" onVerMais={() => ir('notificacoes')}>
          <ul className="flex flex-col gap-2">{noticias.map((n) => <li key={n.id}><CartaoNoticiaData mes={n.mes} dia={n.dia} titulo={n.titulo} tempo={n.tempo} onClick={() => setAberta({ id: n.id, titulo: n.titulo, quando: n.tempo })} /></li>)}</ul>
        </TituloSecaoDesktop>
        <TituloSecaoDesktop titulo="Blog SESI SENAI">
          <ul className="flex flex-col gap-4">{posts.map((p) => <li key={p.id}><ItemBlogDesktop categoria={p.categoria} tempo={p.quando} titulo={p.titulo} imagem={p.imagem} onClick={() => setAberta(p)} /></li>)}</ul>
        </TituloSecaoDesktop>
      </div>
    </main>
    <RodapeInstitucional variante="claro" className="mt-8" />
    <MenuMaisOpcoes key={menu ? 'aberto' : 'fechado'} aberto={menu} onFechar={() => setMenu(false)} />
    <FolhaNoticia noticia={aberta} onFechar={() => setAberta(null)} />
  </div>
}
