import { useState, type ReactNode } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { BotaoContorno } from './desempenho-conteudo'
import { MenuServicos } from './menu-servicos'
import { NavTopoED, NavTopoEE, RodapeInstitucional, type ItemTopo } from './nav-desktop'
import { BotaoIconeComMenu, CampoComMenu, ItemMenu, ListagemDropdown, MenuSuspenso, type OpcaoMenu } from './menu-suspenso'
import { AvatarPerfilSeletor, CabecalhoDependentes, CabecalhoDesempenhoDesktop, CabecalhoHomeDesktop, CabecalhoHomeMobile, CabecalhoMensagem, CabecalhoPerfil, CabecalhoRequerimento, TrocarDependente } from './cabecalhos-produto'
import { BotaoRolagem, CabecalhoAgenda, CabecalhoAgendaDesktop, ItemSessaoAgenda, LinhaSessaoAgenda, PulsoAviso, sessoesAgenda } from './cabecalho-agenda'
import type { CategoriaAgenda } from '../icones/agenda-categorias'
import IconCasa from '~icons/material-symbols/home-rounded'
import IconSino from '~icons/material-symbols/notifications-rounded'
import IconDoc from '~icons/material-symbols/description-rounded'
import IconCartao from '~icons/material-symbols/credit-card-rounded'
import IconGrafico from '~icons/material-symbols/bar-chart-rounded'
import IconAjuda from '~icons/material-symbols/help-rounded'
import IconMais from '~icons/material-symbols/more-vert-rounded'
import IconChapeu from '~icons/material-symbols/school-rounded'
import IconPasta from '~icons/material-symbols/folder-rounded'
import IconMsg from '~icons/material-symbols/chat-rounded'
import IconPessoas from '~icons/material-symbols/groups-rounded'
import IconTesoura from '~icons/material-symbols/content-cut-rounded'
import IconCasaRapida from '~icons/material-symbols/dashboard-rounded'
import IconLivro from '~icons/material-symbols/menu-book-rounded'
import IconEmail from '~icons/material-symbols/mail-rounded'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconAssina from '~icons/material-symbols/draw-rounded'
const itensEE: ItemTopo[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconCasa /> }, { id: 'notificacoes', rotulo: 'Notificações', icone: <IconSino />, aviso: true }, { id: 'req', rotulo: 'Requerimentos', icone: <IconDoc /> },
  { id: 'fin', rotulo: 'Financeiro', icone: <IconCartao /> }, { id: 'des', rotulo: 'Desempenho', icone: <IconGrafico /> }, { id: 'ass', rotulo: 'Assinaturas', icone: <IconAssina /> },
  { id: 'ajuda', rotulo: 'Ajuda', icone: <IconAjuda /> }, { id: 'mais', rotulo: 'Mais opções', icone: <IconMais /> },
]
const itensResp: ItemTopo[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconCasa /> }, { id: 'notificacoes', rotulo: 'Notificações', icone: <IconSino />, aviso: true }, { id: 'agenda', rotulo: 'Agenda digital', icone: <IconLivro /> },
  { id: 'dep', rotulo: 'Meus Dependentes', icone: <IconPessoas /> }, { id: 'msg', rotulo: 'Mensagens', icone: <IconMsg /> }, { id: 'ajuda', rotulo: 'Ajuda', icone: <IconAjuda /> }, { id: 'mais', rotulo: 'Mais opções', icone: <IconMais /> },
]
const itensED: ItemTopo[] = [{ id: 'pub', rotulo: 'Publicações', icone: <IconPasta /> }, { id: 'msg', rotulo: 'Mensagens', icone: <IconMsg /> }, { id: 'not', rotulo: 'Notificações', icone: <IconSino /> }]
const servicos = [
  { id: 'ass', rotulo: 'Assinatura de documentos', apoio: 'Acesse e assine seus documentos', icone: IconAssina }, { id: 'fin', rotulo: 'Financeiro', apoio: 'Boletos, IRFF e seus cartões', icone: IconCartao },
  { id: 'doc', rotulo: 'Documentos', apoio: 'Manual, calendário acadêmico e mais', icone: IconPasta }, { id: 'req', rotulo: 'Requerimentos', apoio: 'Solicitações de documentos e serviços', icone: IconDoc },
  { id: 'ajuda', rotulo: 'Central de ajuda', apoio: 'Entrar em contato e manuais', icone: IconMsg }, { id: 'des', rotulo: 'Desempenho', apoio: 'Boletim, notas e frequência', icone: IconGrafico },
]
const opcoesMenu: OpcaoMenu[] = [{ id: 'a', rotulo: 'Menu item', icone: <IconTesoura />, submenu: true, divisoria: true }, { id: 'b', rotulo: 'Menu item', icone: <IconTesoura />, submenu: true, divisoria: true }, { id: 'c', rotulo: 'Menu item', icone: <IconTesoura />, submenu: true, selecionado: true }, { id: 'd', rotulo: 'Menu item', icone: <IconTesoura />, desativado: true }]
function Faixa({ children }: { children: ReactNode }) { return <div className="space-y-3 overflow-x-auto rounded-xl bg-[#F2F4F6] p-3">{children}</div> }
export function VitrineNavDesktop() {
  const [a1, setA1] = useState('inicio')
  const [a2, setA2] = useState('inicio')
  const [a3, setA3] = useState('pub')
  const [menu, setMenu] = useState<null | 'lista' | 'busca'>(null)
  const [campo, setCampo] = useState('')
  return <div className="space-y-6">
    <Bloco titulo="NavTopoEE (Nav_HomeEE_Top_Desktop)" nota="estudante, responsável (verde) e com nome e sair; o ponto vermelho marca novidades">
      <Faixa><div className="min-w-[1100px] space-y-3"><NavTopoEE itens={itensEE} ativo={a1} onSelect={setA1} />
        <NavTopoEE tema="responsavel" itens={itensResp} ativo={a2} onSelect={setA2} />
        <NavTopoEE itens={itensEE.slice(0, 3)} ativo={a1} onSelect={setA1} usuario={{ nome: 'Thiago Day' }} onSair={() => {}} />
        <NavTopoEE itens={itensEE.slice(0, 3)} ativo={a1} onSelect={setA1} usuario={{ nome: 'Thiago Day', perfil: 'Gestor(a)' }} onSair={() => {}} /></div></Faixa>
    </Bloco>
    <Bloco titulo="NavTopoED (Nav_HomeED_Top_Desktop)" nota="barra branca, ativo azul sobre #F2F4F6">
      <Faixa><div className="min-w-[900px]"><NavTopoED itens={itensED} ativo={a3} onSelect={setA3} /></div></Faixa>
    </Bloco>
    <Bloco titulo="MenuServicos desktop (Nav-Desktop_Menu_Line)" nota="cartão de 520px com os serviços em duas colunas, busca e Em alta">
      <div className="flex gap-3 rounded-xl bg-white p-4"><BotaoContorno onClick={() => setMenu('lista')}>Abrir menu</BotaoContorno><BotaoContorno onClick={() => setMenu('busca')}>Abrir na pesquisa</BotaoContorno></div>
      <MenuServicos key={menu || 'x'} desktop aberto={!!menu} buscaAtiva={menu === 'busca'} onFechar={() => setMenu(null)} onSelecionar={() => setMenu(null)} servicos={servicos} emAlta={[{ id: 'a', rotulo: 'Atestado de frequências' }, { id: 'b', rotulo: 'Documentos de rematrícula' }]} />
    </Bloco>
    <Bloco titulo="RodapeInstitucional (Footer)" nota="variantes azul e clara"><div className="space-y-3 overflow-x-auto"><div className="min-w-[1100px] space-y-3"><RodapeInstitucional /><RodapeInstitucional variante="claro" /></div></div></Bloco>
    <Bloco titulo="Menu (Nav/Menu)" nota="MenuSuspenso nas densidades 0, -2 e -4, ItemMenu, ListagemDropdown, CampoComMenu e BotaoIconeComMenu">
      <div className="flex flex-wrap items-start gap-6 rounded-xl bg-white p-6">
        {([0, -2, -4] as const).map((d) => <MenuSuspenso key={d} densidade={d} opcoes={[{ id: 'a', rotulo: 'Menu item' }, { id: 'b', rotulo: 'Menu item', selecionado: true }, { id: 'c', rotulo: 'Menu item', desativado: true }]} />)}
        <div className="w-[216px] bg-white">{opcoesMenu.map((o) => <ItemMenu key={o.id} opcao={o} />)}</div>
        <ItemMenu opcao={{ id: 'x', rotulo: '', icone: <IconTesoura />, submenu: true, atalho: '⌘C' }} />
      </div>
      <div className="mt-3 flex flex-wrap items-start gap-6 rounded-xl bg-white p-6 pb-72">
        <CampoComMenu rotulo="Label" valor={campo} onChange={setCampo} opcoes={[{ id: '1', rotulo: 'Menu item 1' }, { id: '2', rotulo: 'Menu item 2' }, { id: '3', rotulo: 'Menu item 3' }]} />
        <CampoComMenu rotulo="Label" valor={campo} onChange={setCampo} iconeInicio={<IconCasaRapida />} opcoes={[{ id: '1', rotulo: 'Menu item 1' }, { id: '2', rotulo: 'Menu item 2' }]} />
        <BotaoIconeComMenu icone={<IconMais />} rotulo="Mais" opcoes={[{ id: '1', rotulo: 'Menu item' }, { id: '2', rotulo: 'Menu item' }]} />
        <div className="w-[200px] rounded bg-[#EDEFF1] py-2"><ListagemDropdown texto="{texto}" icone={<IconInfo />} fim={<IconMais className="size-6" />} divisoria /><ListagemDropdown texto="{texto}" icone={<IconInfo />} /></div>
      </div>
    </Bloco>
  </div>
}
export function VitrineCabecalhosProduto() {
  const [aba, setAba] = useState('Geral')
  const [abaM, setAbaM] = useState('Mostrar tudo')
  const [dep, setDep] = useState('luisa')
  const [sessao, setSessao] = useState<CategoriaAgenda>('alimentacao')
  const [abaD, setAbaD] = useState('PPE')
  const atalhos = [{ id: 'req', rotulo: 'Requerimentos', icone: <IconDoc /> }, { id: 'cert', rotulo: 'Certificados', icone: <IconChapeu /> }, { id: 'ass', rotulo: 'Assinaturas', icone: <IconAssina /> }, { id: 'mais', rotulo: 'Mais opções', icone: <IconMais /> }]
  const notif = [{ id: '1', texto: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/10', tempo: '1 dia' }, { id: '2', texto: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/10', tempo: '1 dia' }]
  const status = [{ rotulo: 'Aguardando Secretária', data: '18/09/2024 às 18:30' }, { rotulo: 'Requerimento Criado', data: '18/09/2024 às 18:30' }]
  return <div className="space-y-6">
    <Bloco titulo="Home mobile e perfil" nota="CabecalhoHomeMobile (estudante, responsável e simples) e CabecalhoPerfil (vertical e horizontal)">
      <Faixa><div className="flex flex-wrap items-start gap-4">
        <CabecalhoHomeMobile nome="Jorge F." matricula="Matrícula: 123321" atalhos={atalhos} aviso="Seu termo de rematrícula já está disponível para assinatura" />
        <CabecalhoHomeMobile tema="responsavel" nome="Thiago Day" matricula="Matrícula: Responsável" atalhos={atalhos} />
        <CabecalhoHomeMobile simples nome="Jorge F." aviso="Seu termo de rematrícula já está disponível para assinatura" />
        <CabecalhoPerfil nome="Jaqueline de S. Nunes" email="jaqueline.nunes@sc.senai.br" perfil="Administrador" tag="Administrador" matriculas={[{ curso: 'Técnico em Desenvolvimento', codigo: '1809590' }, { curso: 'Ensino médio', codigo: '1744464' }]} />
        <CabecalhoPerfil layout="horizontal" nome="Jaqueline de S. Nunes" email="jaqueline.nunes@sc.senai.br" matriculas={[{ curso: 'Técnico em Desenvolvimento de Sistemas', codigo: '1809590' }]} />
      </div></Faixa>
    </Bloco>
    <Bloco titulo="Requerimento e desempenho" nota="CabecalhoRequerimento (mobile e desktop, com valor ou aviso) e CabecalhoDesempenhoDesktop">
      <Faixa><div className="flex flex-wrap items-start gap-4">
        <CabecalhoRequerimento titulo="{Nome do Requerimento}" codigo="{codigo}" tipo="{Curso}" matricula="{Matricula}" status={status.slice(0, 1)} valor={{ texto: 'R$ 37,00' }} aba={aba} onAba={setAba} mensagensNovas />
        <CabecalhoRequerimento titulo="{Nome do Requerimento}" codigo="{codigo}" tipo="{Curso}" matricula="{Matricula}" status={status.slice(0, 1)} avisoBoleto={{ titulo: 'Boleto vencido ou cancelado', texto: 'Para dar continuidade à solicitação, realize um novo requerimento para gerar um novo boleto.' }} aba={aba} onAba={setAba} />
        <CabecalhoRequerimento modo="desktop" className="w-[560px]" titulo="{Requerimento}" codigo="38GSAV2IJF0K" tipo="{tipo}" matricula="{xxxxxxx}" status={status} valor={{ texto: 'R$ 45,00', indisponivel: true }} aba={aba} onAba={setAba} mensagensNovas />
        <CabecalhoDesempenhoDesktop className="w-[420px]" situacao="Matriculado" curso="{Curso}" linhas={[{ icone: <IconInfo />, texto: '{turma}' }, { icone: <IconChapeu />, texto: '{tipo}' }, { icone: <IconPessoa />, texto: '{matricula}' }]} abas={['Boletim', 'Notas', 'Frequência', 'PPE']} aba={abaD} onAba={setAbaD} link={{ rotulo: 'Especificações do RA' }} />
      </div></Faixa>
    </Bloco>
    <Bloco titulo="Mensagens e dependentes" nota="CabecalhoMensagem (escuro, claro e busca ativa), CabecalhoDependentes, TrocarDependente e AvatarPerfilSeletor">
      <Faixa><div className="flex flex-wrap items-start gap-4">
        <CabecalhoMensagem escuro turma="Todas turmas" abas={['Mostrar tudo', 'Não lidas']} aba={abaM} onAba={setAbaM} />
        <CabecalhoMensagem disponibilidade="Configurar disponibilidade" turma="Todas turmas" acao={{ rotulo: 'Mensagem automática' }} abas={['Mostrar tudo', 'Não lidas']} aba={abaM} onAba={setAbaM} />
        <CabecalhoMensagem escuro buscaAtiva busca="Estudante, responsável ou CPF" />
        <div className="flex flex-col gap-3"><CabecalhoDependentes dependentes={[{ id: 'luisa', nome: 'Luisa M.' }, { id: 'marco', nome: 'Marco A.' }, { id: 'mateus', nome: 'Mateus A.' }]} ativo={dep} onSelect={setDep} />
          <CabecalhoDependentes desktop className="w-[420px]" dependentes={[{ id: 'luisa', nome: 'Luisa M.' }, { id: 'marco', nome: 'Marco A.' }, { id: 'mateus', nome: 'Mateus A.' }]} ativo={dep} onSelect={setDep} />
          <div className="flex items-center gap-4 rounded-xl bg-white p-3"><TrocarDependente /><TrocarDependente grupo /><AvatarPerfilSeletor selecionado /><AvatarPerfilSeletor /><AvatarPerfilSeletor selecionado tamanho="md" /></div></div>
      </div></Faixa>
    </Bloco>
    <Bloco titulo="Home desktop" nota="CabecalhoHomeDesktop (estudante com atalhos, uma notificação e responsável)">
      <Faixa><div className="min-w-[1100px] space-y-3">
        <CabecalhoHomeDesktop nome="Thiago Day" matriculas notificacoes={notif} atalhos={[{ id: 'ava', rotulo: 'Ambiente virtual de aprendizagem (AVA)', icone: <IconChapeu /> }, { id: 'em', rotulo: 'E-mail estudantil', icone: <IconEmail /> }, { id: 'bib', rotulo: 'Biblioteca', icone: <IconLivro /> }]} />
        <CabecalhoHomeDesktop notificacoes={[{ id: '1', texto: 'Você tem um novo aluno cotista na turma XXXXXXXXX', tempo: '1 dia' }]} />
        <CabecalhoHomeDesktop tema="responsavel" nome="Thiago Day" notificacoes={notif} /></div></Faixa>
    </Bloco>
    <Bloco titulo="Agenda Digital" nota="CabecalhoAgenda (mobile, uma cor por sessão), CabecalhoAgendaDesktop, ItemSessaoAgenda, LinhaSessaoAgenda, PulsoAviso e BotaoRolagem">
      <Faixa><div className="flex flex-wrap items-start gap-4">
        <CabecalhoAgenda sessao={sessao} onSessao={setSessao} novo />
        <CabecalhoAgenda sessao="ocorrencias" onSessao={setSessao} />
        <div className="flex flex-col gap-3"><CabecalhoAgendaDesktop className="w-[640px]" sessao={sessao} onSessao={setSessao} /><CabecalhoAgendaDesktop className="w-[640px]" sessao="banheiro" /></div>
        <div className="rounded-xl bg-white p-3"><LinhaSessaoAgenda ativo={sessao} onSelect={setSessao} /></div>
        <div className="flex items-center gap-4 rounded-xl bg-white p-3"><PulsoAviso /><BotaoRolagem direcao="cima" /><BotaoRolagem direcao="baixo" />{sessoesAgenda.slice(0, 3).map((s) => <ItemSessaoAgenda key={s.id} sessao={s.id} />)}</div>
      </div></Faixa>
    </Bloco>
  </div>
}
