import { useState } from 'react'
import { Bell, FileText, GraduationCap, Home, Mail, Menu, Wallet } from '@/components/icons'
import { Bloco } from '@/pages/vitrine-ui'
import { IconeEduca } from '../icones/icone-educa'
import { BarraNavegacao, GavetaNavegacao, TrilhoNavegacao, type ItemNavegacao } from './navegacao-app'
import { Carrossel, ItemCarrossel } from './carrossel'
import { GrupoImagens } from './grupo-imagens'
import { MenuServicos } from './menu-servicos'
import { CartaoCursoRecomendado } from './curso'
import { areasRecomendadas } from '../../telas/cursos-recomendados'
import { SeletorHorario } from './horario'
import { IconeCabecalho } from './cabecalhos'

// Seções da vitrine: navegação do app (barra inferior, Rail, Drawer), carrossel e seletor de horário.
const barra: ItemNavegacao[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconeEduca nome="menu-home" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-home-filled" tamanho={20} /> },
  { id: 'agenda', rotulo: 'Agenda digital', icone: <IconeEduca nome="menu-note" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-note-filled" tamanho={20} /> },
  { id: 'mensagens', rotulo: 'Mensagens', icone: <IconeEduca nome="menu-chat" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-chat-filled" tamanho={20} />, contador: 2 },
  { id: 'financeiro', rotulo: 'Financeiro', icone: <IconeEduca nome="menu-money" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-money-filled" tamanho={20} /> },
  { id: 'perfil', rotulo: 'Perfil', icone: <IconeEduca nome="menu-user" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-user-filled" tamanho={20} /> },
]
const trilho: ItemNavegacao[] = [
  { id: 'inicio', rotulo: 'Início', icone: <Home /> },
  { id: 'notas', rotulo: 'Notas', icone: <GraduationCap /> },
  { id: 'avisos', rotulo: 'Avisos', icone: <Bell />, contador: 3 },
  { id: 'financeiro', rotulo: 'Financeiro', icone: <Wallet /> },
]

export function VitrineNavegacaoApp() {
  const [a, setA] = useState('inicio')
  const [b, setB] = useState('notas')
  const [c, setC] = useState('mensagens')
  const [menu, setMenu] = useState<false | 'lista' | 'busca'>(false)
  return <div className="space-y-6">
    <Bloco titulo="BarraNavegacao (Nav_Bar_Base)" nota="barra inferior do app; ícones do Menu Icons do EducaUI (contorno e preenchido)">
      <div className="w-[360px] overflow-hidden rounded-xl bg-white"><BarraNavegacao itens={barra} ativo={a} onSelect={setA} /></div>
    </Bloco>
    <div className="flex flex-wrap items-start gap-6">
      <Bloco titulo="TrilhoNavegacao (Navigation Rail)" nota="desktop e tablet">
        <div className="h-[420px] overflow-hidden rounded-xl"><TrilhoNavegacao itens={trilho} ativo={b} onSelect={setB} topo={<IconeCabecalho rotulo="Menu"><Menu /></IconeCabecalho>} className="h-full" /></div>
      </Bloco>
      <Bloco titulo="GavetaNavegacao (Navigation Drawer)" nota="seções, item ativo na cor principal e contador">
        <GavetaNavegacao ativo={c} onSelect={setC} secoes={[{ titulo: 'Secretaria', itens: [{ id: 'mensagens', rotulo: 'Mensagens', icone: <Mail />, contador: 24 }, { id: 'documentos', rotulo: 'Documentos', icone: <FileText /> }] }, { itens: [{ id: 'financeiro', rotulo: 'Financeiro', icone: <Wallet /> }] }]} />
      </Bloco>
    </div>
    <Bloco titulo="MenuServicos (Nav-Mobile_Menu_Line)" nota="menu de serviços centralizado sobre scrim 50%; busca com Pesquisa ativa (Cancelar e Em alta)">
      <div className="flex gap-3">
        <button type="button" onClick={() => setMenu('lista')} className="rounded-full border border-[#E1E7F8] bg-white px-4 py-2 text-sm text-[#15161F]">Abrir menu</button>
        <button type="button" onClick={() => setMenu('busca')} className="rounded-full border border-[#E1E7F8] bg-white px-4 py-2 text-sm text-[#15161F]">Abrir na pesquisa ativa</button>
      </div>
      <MenuServicos key={menu || 'fechado'} aberto={!!menu} buscaAtiva={menu === 'busca'} onFechar={() => setMenu(false)} onSelecionar={() => setMenu(false)}
        servicos={[{ id: 'docs', rotulo: 'Documentos', apoio: 'Manual, calendário acadêmico e mais', icone: FileText }, { id: 'fin', rotulo: 'Financeiro', apoio: 'Boletos, IRFF e seus cartões', icone: Wallet }, { id: 'msg', rotulo: 'Mensagens', apoio: 'Avisos da escola', icone: Mail }]}
        emAlta={[{ id: 'a', rotulo: 'Atestado de frequências' }]} />
    </Bloco>
  </div>
}

const cores = ['var(--edu-p-500)', '#F86EAB', '#27862C', '#D7641D', '#6F3FCF']
export function VitrineCarrossel() {
  return <div className="space-y-6">
    <Bloco titulo='Carrossel layout="multiplo" com pontos' nota="itens de 184px, raio 28, encaixe ao rolar; PontosSlide (Dots_Slide)">
      <div className="w-[360px] rounded-xl bg-white py-2"><Carrossel pontos altura={160}>{cores.map((c, i) => <div key={c} className="grid h-full place-items-center text-2xl font-bold text-white" style={{ background: c }}>{i + 1}</div>)}</Carrossel></div>
    </Bloco>
    <Bloco titulo='Carrossel layout="destaque"' nota="item grande (85%) e a ponta do próximo">
      <div className="w-[360px] rounded-xl bg-white py-2"><Carrossel layout="destaque" pontos altura={180}>{cores.slice(0, 3).map((c, i) => <div key={c} className="grid h-full place-items-center text-2xl font-bold text-white" style={{ background: c }}>Destaque {i + 1}</div>)}</Carrossel></div>
    </Bloco>
    <Bloco titulo='Carrossel layout="tela-cheia" com ItemCarrossel' nota="Carousel - Full screen: um item por vez, sem raio; texto do item (Carousel-item-text) opcional">
      <div className="w-[360px] rounded-xl bg-white"><Carrossel layout="tela-cheia" pontos altura={200}>{cores.slice(0, 3).map((c, i) => <ItemCarrossel key={c} rotulo={`Item ${i + 1}`} apoio="Texto de apoio"><div className="size-full" style={{ background: c }} /></ItemCarrossel>)}</Carrossel></div>
    </Bloco>
    <Bloco titulo="GrupoImagens (Group_Image)" nota="1, 2, 3, mais de 3 (+N) e vídeo; miniaturas de 124px, raio 8">
      <div className="flex flex-col gap-4 rounded-xl bg-white p-4">
        <GrupoImagens imagens={[{}]} />
        <GrupoImagens imagens={[{}, {}]} />
        <GrupoImagens imagens={[{}, {}, {}]} />
        <GrupoImagens imagens={[{}, {}, {}, {}, {}, {}, {}, {}]} />
        <GrupoImagens imagens={[{}]} video />
      </div>
    </Bloco>
    <Bloco titulo="CartaoCursoRecomendado (Card_Body_CourseRecommendation)" nota="266x141, foto de fundo, faixa e título na cor da área; em fila que desliza">
      <div className="flex w-[360px] gap-2 overflow-x-auto rounded-xl bg-[#F2F4F6] p-4 [scrollbar-width:none]">{areasRecomendadas.map((g) => <CartaoCursoRecomendado key={g.area} curso={g.cursos[0]} />)}</div>
    </Bloco>
  </div>
}

export function VitrineHorario() {
  const [horario, setHorario] = useState('08:30')
  return <Bloco titulo="SeletorHorario (Keyboard picker, 24 horas)" nota={`use dentro de Dialog ou folha · último valor confirmado: ${horario}`}>
    <div className="rounded-xl bg-[#F2F4F6] p-4"><SeletorHorario valor={horario} onConfirmar={setHorario} onCancelar={() => {}} /></div>
  </Bloco>
}
