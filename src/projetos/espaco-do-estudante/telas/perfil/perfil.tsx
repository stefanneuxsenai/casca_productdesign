import { useState } from 'react'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useProfile } from '@/journey/profile'
import { useDadosAcessados } from '../administrador/dados'
import { monitor } from '../monitor/dados'
import { useScreenStatus } from '@/hooks/use-screen-status'
import IconConta from '~icons/material-symbols/account-circle'
import IconChat from '~icons/material-symbols/chat-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconEndereco from '~icons/material-symbols/fact-check-rounded'
import IconCadeado from '~icons/material-symbols/lock-rounded'
import IconDocumento from '~icons/material-symbols/description-rounded'
import IconLua from '~icons/material-symbols/dark-mode-rounded'
import IconSair from '~icons/material-symbols/logout-rounded'
import IconGrupo from '~icons/material-symbols/group-rounded'
import { BotaoLinkPerfil } from '../../design-system/componentes/acoes'
import { CabecalhoPerfil, FolhaTexto, GrupoLinks, LinhaInterruptor, LinksPerfil, type LinkPerfil } from '../../design-system/componentes/perfil'
import avatar from '../../design-system/ilustracoes/img/perfil/avatar-talya.png'
import { RodapeEstudante } from '../navegacao-estudante'
import { PaginaDesktop } from '../pagina-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { avisoLegal, politicaDePrivacidade, termosDeUso } from './textos'
// Perfil (Figma ↳ Estudante › Perfil 6967; com responsável: Especificações › Perfil 7157). Topo na cor principal com o
// avatar, nome, e-mail e as matrículas (copiar); grupos de links que entram pela direita nas telas internas; Termos de
// uso, Política de privacidade e (no perfil Responsável) Aviso legal sobem em folhas; Tema escuro só liga/desliga por
// enquanto; Sair fica sem ação até a tela de login. O perfil Responsável da casca troca Polo EaD por Responsáveis.
const cor = 'text-[#15161F]'
let temaEscuro = false
/** Interruptor "Tema escuro" do Perfil (guardado enquanto o protótipo está aberto). Por enquanto só a Identificação
 *  Estudantil usa (decisão do plano-identificacao); o tema escuro do app inteiro fica para depois. */
export const temaEscuroLigado = () => temaEscuro
export default function Perfil() {
  const navegar = useNavegarComTransicao()
  const perfilAtivo = useProfile()
  const responsavel = perfilAtivo === 'Responsável'
  // Monitor (Figma ↳ Monitor › Perfil): sem matrículas nem Polo EAD, com o avatar e o nome dele; Sair volta ao login
  const eMonitor = perfilAtivo === 'Monitor'
  const acessado = useDadosAcessados()
  const status = useScreenStatus()
  const [folha, setFolha] = useState<'termos' | 'politica' | 'aviso' | undefined>()
  const [ultima, setUltima] = useState<'termos' | 'politica' | 'aviso'>('termos')
  const [escuro, setEscuro] = useState(temaEscuro)
  const abrir = (f: 'termos' | 'politica' | 'aviso') => { setUltima(f); setFolha(f) }
  const ir = (rota: string) => () => navegar(rota, 'entrar')
  const conta: LinkPerfil[] = [
    { id: 'dados', rotulo: 'Dados Pessoais', icone: <IconConta className={cor} />, onClick: ir(rotasEstudante.perfilDados) },
    { id: 'contato', rotulo: 'Contato e e-mail', icone: <IconChat className={cor} />, onClick: ir(rotasEstudante.perfilContato) },
    ...(eMonitor ? [] : [responsavel
      ? { id: 'responsaveis', rotulo: 'Responsáveis', icone: <IconGrupo className={cor} />, onClick: ir(rotasEstudante.perfilResponsaveis) }
      : { id: 'polo', rotulo: 'Polo EAD', icone: <IconEscola className={cor} />, onClick: ir(rotasEstudante.perfilPolo) }]),
    { id: 'endereco', rotulo: 'Endereço', icone: <IconEndereco className={cor} />, onClick: ir(rotasEstudante.perfilEndereco) },
    { id: 'senha', rotulo: 'Alterar Senha', icone: <IconCadeado className={cor} />, onClick: ir(rotasEstudante.perfilSenha) },
  ]
  // Figma 7157: no perfil com responsável a ordem é Dados pessoais, Contato, Endereço, Responsáveis, Alterar senha
  if (responsavel) conta.splice(2, 2, conta[3], conta[2])
  const documentos: LinkPerfil[] = [
    { id: 'termos', rotulo: 'Termos de uso', icone: <IconDocumento className={cor} />, onClick: () => abrir('termos') },
    ...(responsavel ? [{ id: 'aviso', rotulo: 'Aviso legal', icone: <IconDocumento className={cor} />, onClick: () => abrir('aviso') }] : []),
    { id: 'politica', rotulo: 'Política de privacidade', icone: <IconDocumento className={cor} />, onClick: () => abrir('politica') },
  ]
  const textos = { termos: { titulo: 'Termos de uso', paragrafos: termosDeUso }, politica: { titulo: 'Política de privacidade', paragrafos: politicaDePrivacidade }, aviso: { titulo: 'Aviso Legal - Download de fotos', paragrafos: avisoLegal } }[ultima]
  const desktop = !modoMobile
  const cabecalho = <CabecalhoPerfil desktop={desktop} nome={eMonitor ? monitor.nome : acessado?.nome ?? 'Talya Fernandes'} email={eMonitor ? monitor.email : acessado?.email ?? 'talya.fernandes@sc.senai.br'} avatar={eMonitor ? monitor.foto : acessado?.foto ?? avatar} semMatriculas={eMonitor} estado={status === 'carregando' ? 'carregando' : status === 'erro' ? 'erro' : 'ok'} matriculas={acessado ? acessado.matriculas.map((m) => ({ curso: m.curso, numero: m.id })) : [{ curso: 'Técnico em Desenvolvimento de Sistemas', numero: '1809590' }, { curso: 'Ensino médio', numero: '1744484' }]} />
  const grupos = <>
    <LinksPerfil links={conta} />
    <LinksPerfil links={documentos} />
    <GrupoLinks><LinhaInterruptor rotulo="Tema escuro" icone={<IconLua className={cor} />} ligado={escuro} onChange={(v) => { temaEscuro = v; setEscuro(v) }} /></GrupoLinks>
    <GrupoLinks><BotaoLinkPerfil rotulo="Sair" icone={<IconSair className={cor} />} semSeta onClick={eMonitor ? () => navegar(rotasEstudante.entrar, 'sair') : undefined} /></GrupoLinks>
    <p className="text-center text-sm leading-5 font-medium tracking-[0.1px] text-[#8B8B97]">Versão 1.0.0</p>
  </>
  const folhaTexto = <FolhaTexto aberto={!!folha} onFechar={() => setFolha(undefined)} titulo={textos.titulo} paragrafos={textos.paragrafos} />
  // Desktop (app: profile_screen com !isXs): página "Perfil" com o cartão do topo (CabecalhoPerfil desktop) e os grupos de links;
  // os formulários abrem na gaveta de 500 sobre esta página (./cadastro.tsx, TelaCadastro)
  if (desktop) return <PaginaDesktop ativo="perfil" titulo="Perfil" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    {cabecalho}
    {grupos}
    {folhaTexto}
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="perfil" />}>
      {cabecalho}
      <div className="flex flex-col gap-4 p-4">{grupos}</div>
    </TelaMobile>
    {folhaTexto}
  </>
}
