import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconEmail from '~icons/material-symbols/mail-rounded'
import IconLivro from '~icons/material-symbols/book-rounded'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { storageKey } from '@/lib/storage-key'
import { RodapeInstitucional } from '../design-system/componentes/nav-desktop'
import { BarraTopoDesktop } from './pagina-desktop'
import {
  AreaBanners, BannerOfertasCursos, CabecalhoHomeEE, CartaoNoticiaData, CartaoNotasDesktop, DialogoDetalheAviso, DialogoNoticiasDesktop, ItemBlogDesktop,
  PainelNotificacoesDesktop, TituloSecaoDesktop, WidgetCalendarioEventos, type AtalhoAcesso, type AvisoHome, type EstadoCarga, type EventoDia, type MatriculaHome, type NoticiaDesktop,
} from '../design-system/componentes/home-desktop'
import fotoAvatar from '../design-system/ilustracoes/img/avatar-talya.png'
import avatarResponsavel from '../design-system/ilustracoes/img/responsavel/avatar-thays.png'
import { CartaoMeusDependentes } from '../design-system/componentes/dependentes'
import { definirMatriculaResponsavel, definirViaDependente, dependentes as dependentesApp, useDependenteAtual } from './dependentes/dados'
import { SecaoComprarMaterial } from '../design-system/componentes/kit-material'
import { moeda } from './kit-material/dados'
import { useItensKit } from './kit-material/compra-estado'
import fotoNoticia from '../design-system/ilustracoes/img/blog-clube-leitura.png'
import { matriculas as matriculasApp, notas, posts } from './home-estudante-mobile'
import { ConteudoNotificacoes } from './notificacoes'
import { rotasEstudante } from './rotas-estudante'
import { useDadosAcessados } from './administrador/dados'
import { TelaCheiaDesktop } from './tela-cheia-desktop'
import { BotaoSuporte } from '../design-system/componentes/flutuantes'
import { totalNaoLidas, useConversas } from './central-ajuda/conversas'
import { useNavegarComTransicao } from './transicao'
// Home do Estudante na versão desktop (Figma ↳ Estudante, seção Home, quadro "Home Padrão - Main" 96934:130053), com os
// comportamentos do app real (referencias/app-redesign-develop, home_screen_body_web.dart e appbar). Fica visível quando o protótipo
// não está no modo mobile (`!modoMobile`, ver home-inicio.tsx). A cor vem dos tokens do perfil (data-tema). Dados fictícios.
// Estados de preview (seletor da casca): sem-notas, desktop-sem-avisos, desktop-sem-eventos, desktop-sem-matricula, desktop-erro, desktop-carregando.
// Matrícula de educação básica (ensino médio) mostra os grafismos no cabeçalho, como no app.
const matriculas: MatriculaHome[] = matriculasApp.map((m) => ({ ...m, basica: /ensino m[eé]dio/i.test(m.curso) }))
// Responsável (homolog): a lista de matrículas traz "Responsável" (sem matrícula própria: só dependentes) e a do curso
const matriculasResponsavel: MatriculaHome[] = [{ id: 'Responsável', curso: '' }, matriculas[0]]
const avisos: AvisoHome[] = [
  { id: 'a1', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/10', tempo: '1 dia', data: '02/10/2025', texto: 'A biblioteca funcionará das 8h às 12h no dia 03/10. Devoluções podem ser feitas na caixa de autoatendimento.' },
  { id: 'a2', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/10', tempo: '1 dia', data: '02/10/2025', texto: 'No dia 03/10 o atendimento do balcão será das 13h às 18h.' },
  { id: 'a3', titulo: 'Atualização do Aplicativo Espaço do Estudante', tempo: '1 dia', data: '02/10/2025', texto: 'Uma nova versão do Espaço do Estudante está disponível, com melhorias no Quadro de horários e nas Notificações. Veja as novidades em blog.sesisenai.org.br.' },
]
const noticias = [
  { id: 'n1', mes: 'Out', dia: '14', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', tempo: 'Há 3 horas', data: '14/10/2025', imagem: fotoNoticia, texto: 'O Clube de Leitura online chega ao 8º encontro. Inscreva-se pela biblioteca e participe da conversa sobre o livro do mês.' },
  { id: 'n2', mes: 'Out', dia: '16', titulo: 'Participe do Estudo de Usuários da Rede de Bibliotecas SESI e SENAI SC!', tempo: 'Há 6 horas', data: '16/10/2025', texto: 'Queremos ouvir você para melhorar as bibliotecas da rede. A participação leva cerca de 10 minutos.' },
  { id: 'n3', mes: 'Out', dia: '13', titulo: 'Edital de Seleção de Estudantes do Programa Oportuniza Nº 001/2024', tempo: 'Há 1 dia', data: '13/10/2025', texto: 'Estão abertas as inscrições do Programa Oportuniza. Confira o edital e os prazos.' },
]
const noticiasDialogo: NoticiaDesktop[] = noticias.map((n) => ({ id: n.id, titulo: n.titulo, data: n.data, texto: n.texto, imagem: n.imagem }))
const eventos: EventoDia[] = [
  { titulo: 'Ciências Humanas e Sociais Aplicadas I', horario: '07:10', curso: 'Técnico em Desenvolvimento de Sistemas', cor: '#C73F9E' },
  { titulo: 'Matemática e suas Tecnologias I', horario: '08:10', curso: 'Técnico em Desenvolvimento de Sistemas', cor: '#58A04A' },
  { titulo: 'Mundo do Trabalho', horario: '09:10', curso: 'Técnico em Desenvolvimento de Sistemas', cor: 'var(--edu-realce)' },
  { titulo: 'Lógica de Programação', horario: '10:10', curso: 'Técnico em Desenvolvimento de Sistemas', cor: '#5C3FC7' },
  { titulo: 'Banco de Dados', horario: '11:10', curso: 'Técnico em Desenvolvimento de Sistemas', cor: '#107CD1' },
]
const blog = 'https://blog.sesisenai.org.br/'
const chaveNoticias = storageKey('home-desktop:noticias-vistas')
const noticiasJaVistas = () => { try { return sessionStorage.getItem(chaveNoticias) === '1' } catch { return true } }
export function HomeEstudanteDesktop({ semPopup, responsavel }: { semPopup?: boolean; /** Home do perfil Responsável: cartão Meus dependentes e sem banners (homolog). */ responsavel?: boolean } = {}) {
  const navigate = useNavigate()
  const itensKit = useItensKit()
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  const semMatricula = status === 'desktop-sem-matricula'
  const semAvisos = status === 'desktop-sem-avisos'
  const cargaGeral: EstadoCarga = status === 'desktop-erro' ? 'erro' : status === 'desktop-carregando' ? 'carregando' : 'ok'
  // Administrador acessando outro usuário (Login disfarce): nome, foto, matrículas e notas dele
  const acessado = useDadosAcessados()
  const listaMatriculas: MatriculaHome[] = acessado ? acessado.matriculas.map((m) => ({ ...m, basica: /ensino m[eé]dio/i.test(m.curso) })) : matriculas
  const [matriculaEscolhida, setMatricula] = useState(matriculas[0].id)
  const matricula = listaMatriculas.some((m) => m.id === matriculaEscolhida) ? matriculaEscolhida : listaMatriculas[0].id
  const [painel, setPainel] = useState(false)
  const semEstudo = !!responsavel && matricula === 'Responsável'
  const [, escolherDependente] = useDependenteAtual()
  // Contexto para as áreas do Estudante (estado vazio ou alerta de redirecionamento), como na Home de celular do Responsável
  useEffect(() => { if (!responsavel) return; definirViaDependente(false); definirMatriculaResponsavel(semEstudo ? 'responsavel' : 'estudante') }, [responsavel, semEstudo])
  const [aviso, setAviso] = useState<{ titulo: string; quando: string; texto?: string } | null>(null)
  // Pop-up de Notícias: abre uma vez por sessão ao entrar na Home; o clique numa notícia reabre na página dela
  const [popup, setPopup] = useState<{ inicial: number; lista: NoticiaDesktop[] } | null>(() => (semPopup || noticiasJaVistas() || semAvisos ? null : { inicial: 0, lista: noticiasDialogo }))
  const fecharPopup = () => { setPopup(null); try { sessionStorage.setItem(chaveNoticias, '1') } catch { /* sem armazenamento */ } }
  const abrirAviso = (a: AvisoHome) => {
    if (a.tipo === 'rematricula') return navigate(rotasEstudante.rematriculaEdital)
    setAviso({ titulo: a.titulo, quando: a.data ?? a.tempo, texto: a.texto })
  }
  const atalhos: AtalhoAcesso[] = [
    { id: 'ava', rotulo: 'Ambiente virtual de aprendizagem (AVA)', icone: <IconEscola aria-hidden />, href: 'http://ava.sesisenai.org.br/' },
    { id: 'email', rotulo: 'E-mail estudantil', icone: <IconEmail aria-hidden />, href: 'https://www.google.com/gmail/' },
    { id: 'biblioteca', rotulo: 'Biblioteca', icone: <IconLivro aria-hidden />, href: 'https://biblioteca.sc.senai.br' },
  ]
  const naoLidasSuporte = totalNaoLidas(useConversas())
  const listaAvisos = semAvisos ? [] : avisos
  const listaNoticias = semAvisos ? [] : noticias
  const estadoEventos: EstadoCarga = status === 'desktop-sem-eventos' ? 'vazio' : cargaGeral
  const estadoNotas: EstadoCarga = status === 'sem-notas' ? 'vazio' : cargaGeral
  return <TelaCheiaDesktop>
    <BarraTopoDesktop ativo="inicio" onNotificacoes={() => setPainel(true)} />
    <CabecalhoHomeEE nome={responsavel ? 'Thays Medeiros' : acessado?.nome ?? 'Seu nome aqui'} foto={responsavel ? avatarResponsavel : acessado?.foto ?? fotoAvatar} onPerfil={() => navigate(rotasEstudante.perfil)} carregandoMatriculas={cargaGeral === 'carregando'}
      matriculas={semMatricula ? [] : responsavel ? matriculasResponsavel : listaMatriculas} matricula={semMatricula ? undefined : matricula} onMatricula={setMatricula}
      atalhos={semEstudo ? [] : atalhos} avisos={listaAvisos} onVerTudo={() => setPainel(true)} onAviso={abrirAviso} />
    <main className="mx-auto grid w-full max-w-[1296px] gap-12 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_475px]">
      <div className="flex min-w-0 flex-col gap-8">
        {/* Quadro de horários e Notas só aparecem com matrícula (app real) */}
        {responsavel && <SecaoComprarMaterial itens={itensKit.pendencias.map((i) => ({ ...i, valor: moeda(i.valor) }))} onAbrir={() => navigate(rotasEstudante.kitMaterial)} />}
        {responsavel && <CartaoMeusDependentes dependentes={dependentesApp} onAbrir={(id) => { escolherDependente(id); navigate(rotasEstudante.dependentes) }} />}
        {!semMatricula && !semEstudo && <>
          <WidgetCalendarioEventos dia={new Date(2026, 5, 22)} eventos={eventos} estado={estadoEventos} onAbrir={() => navigate(rotasEstudante.quadro)} />
          <CartaoNotasDesktop disciplinas={acessado?.notas ?? notas} estado={estadoNotas} />
        </>}
        {!responsavel && <BannerOfertasCursos onClick={() => navegar(rotasEstudante.descubra, 'entrar')} />}
        {!responsavel && <AreaBanners total={4} />}
      </div>
      <div className="flex min-w-0 flex-col gap-8">
        {listaNoticias.length > 0 && <TituloSecaoDesktop titulo="Notícias" onVerMais={() => setPainel(true)}>
          <ul className="flex flex-col gap-2">{listaNoticias.map((n, i) => <li key={n.id}><CartaoNoticiaData mes={n.mes} dia={n.dia} titulo={n.titulo} tempo={n.tempo} onClick={() => setPopup({ inicial: i, lista: noticiasDialogo })} /></li>)}</ul>
        </TituloSecaoDesktop>}
        <TituloSecaoDesktop titulo="Blog SESI SENAI" hrefVerMais={blog}>
          <ul className="flex flex-col gap-4">{posts.map((p) => <li key={p.id}><ItemBlogDesktop categoria={p.categoria} tempo={p.quando} titulo={p.titulo} imagem={p.imagem} href={blog} /></li>)}</ul>
        </TituloSecaoDesktop>
      </div>
    </main>
    <RodapeInstitucional variante="claro" className="mt-8" />
    <PainelNotificacoesDesktop aberto={painel} onFechar={() => setPainel(false)}>
      <ConteudoNotificacoes semCabecalho semVazio={semAvisos} carregando={cargaGeral === 'carregando'} onConfigurar={() => navigate(rotasEstudante.configNotificacoes)}
        onAbrirAviso={(a) => setAviso({ titulo: a.titulo, quando: a.quando, texto: a.texto })}
        onAbrirNoticia={(n) => setPopup({ inicial: 0, lista: [{ id: n.id, titulo: n.titulo, data: n.quando, imagem: fotoNoticia }] })} />
    </PainelNotificacoesDesktop>
    {/* App na web (homolog): botão flutuante "Atendimento e suporte" no canto inferior direito da Home, com o contador de não lidas */}
    <BotaoSuporte rotulo="Atendimento e suporte" contador={naoLidasSuporte || undefined} onClick={() => navegar(rotasEstudante.atendimento, 'entrar')} className="fixed right-8 bottom-4 z-30 size-[46px] shadow-md" />
    <DialogoDetalheAviso aviso={aviso} onFechar={() => setAviso(null)} />
    {popup && <DialogoNoticiasDesktop key={`${popup.inicial}-${popup.lista.length}`} aberto noticias={popup.lista} inicial={popup.inicial} onFechar={fecharPopup} />}
  </TelaCheiaDesktop>
}
