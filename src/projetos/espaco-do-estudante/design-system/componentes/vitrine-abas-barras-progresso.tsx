import { useEffect, useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { AbasAgenda, AbasM3, AbasNeutras } from './abas-m3'
import { BarraChatDesktop, BarraChatMobile, BarraLoginDisfarce, BarraTopo, FundoGradiente, LoginDisfarceDesktop, TopAppBar } from './barras-topo'
import { ItemEtapaContainer, LoaderGrafismo, LoaderPinwheel, MarcaEtapa, ProgressoCircular, ProgressoLinear } from './progresso'
import { NavTopoEE } from './nav-desktop'
import IconVideo from '~icons/material-symbols/videocam-rounded'
import IconImagem from '~icons/material-symbols/image-rounded'
import IconMusica from '~icons/material-symbols/music-note-rounded'
import IconEstrela from '~icons/material-symbols/star-rounded'
import IconMais from '~icons/material-symbols/more-vert-rounded'
import IconMenu from '~icons/material-symbols/arrow-back-rounded'
import IconCasa from '~icons/material-symbols/home-rounded'
const comIcone = [{ id: 'v', rotulo: 'Video', icone: <IconVideo /> }, { id: 'f', rotulo: 'Photos', icone: <IconImagem /> }, { id: 'a', rotulo: 'Audio', icone: <IconMusica /> }, { id: 'e', rotulo: 'Stars', icone: <IconEstrela /> }]
const semIcone = comIcone.map(({ id, rotulo }) => ({ id, rotulo }))
const circulo = <span className="size-5 rounded-full border-2 border-[var(--edu-p-600)]" />
export function VitrineAbasBarrasProgresso() {
  const [a, setA] = useState('v')
  const [n, setN] = useState('b')
  const [ag, setAg] = useState('1')
  const [pct, setPct] = useState(30)
  useEffect(() => { const t = setInterval(() => setPct((p) => (p >= 100 ? 0 : p + 10)), 900); return () => clearInterval(t) }, [])
  return <div className="space-y-6">
    <Bloco titulo="Abas M3 (Tabs)" nota="primária e secundária, só rótulo, com ícone e rolável; clique nas abas">
      <div className="grid gap-3 rounded-xl bg-white p-4 md:grid-cols-2">
        <AbasM3 abas={semIcone.slice(0, 3)} valor={a} onChange={setA} />
        <AbasM3 abas={comIcone.slice(0, 3)} valor={a} onChange={setA} />
        <AbasM3 tipo="secundaria" abas={semIcone.slice(0, 3)} valor={a} onChange={setA} />
        <AbasM3 tipo="secundaria" abas={comIcone.slice(0, 3)} valor={a} onChange={setA} />
        <AbasM3 rolavel abas={[...comIcone, { id: 'x', rotulo: 'Mais abas', icone: <IconMais /> }]} valor={a} onChange={setA} />
        <AbasM3 rolavel tipo="secundaria" abas={semIcone} valor={a} onChange={setA} />
        <AbasM3 rolavel iconeAoLado abas={comIcone.slice(0, 2)} valor={a} onChange={setA} />
      </div>
    </Bloco>
    <Bloco titulo="AbasNeutras e AbasAgenda" nota="tab-item-container (texto com indicador) e Tab_Neutral_Base (pílula branca com aviso)">
      <div className="space-y-4 rounded-xl bg-white p-4">
        <AbasNeutras abas={[{ id: 'b', rotulo: 'Boletim' }, { id: 'n', rotulo: 'Notas' }, { id: 'f', rotulo: 'Frequência' }, { id: 'p', rotulo: 'PPE' }]} valor={n} onChange={setN} />
        <div className="w-fit rounded-xl bg-[#F2F4F6]"><AbasAgenda abas={[{ id: '1', rotulo: '{label}', aviso: true }, { id: '2', rotulo: '{label}', aviso: true }, { id: '3', rotulo: '{label}' }]} valor={ag} onChange={setAg} /></div>
      </div>
    </Bloco>
    <Bloco titulo="BarraTopo (Header_Types)" nota="voltar, cancelar, salvar, publicar, ícones, busca, subtítulo e avatar">
      <div className="grid max-w-[880px] gap-1 rounded-xl bg-[#F2F4F6] p-3 md:grid-cols-2">
        <BarraTopo voltar titulo="{headline}" publicar />
        <BarraTopo cancelar titulo="{headline}" />
        <BarraTopo voltar titulo="{headline}" salvar />
        <BarraTopo iconeInicio={circulo} titulo="{headline}" icones={[circulo]} />
        <BarraTopo tituloAEsquerda titulo="{headline}" icones={[circulo, circulo, circulo]} />
        <BarraTopo busca="Buscar" />
        <BarraTopo busca="Buscar" buscaAtiva />
        <BarraTopo voltar titulo="{headline}" subtitulo="{subheadline}" />
        <BarraTopo voltar titulo="{headline}" icones={[circulo, circulo]} />
        <BarraTopo titulo="Nome" rotuloAvatar="{label}" avatar={<span className="grid size-8 place-items-center rounded-full bg-[#E1E3E5] text-[#8B8B97]">A</span>} icones={[circulo]} />
      </div>
    </Bloco>
    <Bloco titulo="TopAppBar e FundoGradiente" nota="pequena, média e grande; com `rolando` o fundo em degradê (BG_gradient) e textos brancos">
      <div className="flex flex-wrap gap-4 rounded-xl bg-white p-4">
        <TopAppBar titulo="{title}" inicio={<IconMenu />} fim={[<IconMais key="m" />]} />
        <TopAppBar tamanho="media" titulo="{title}" inicio={<IconMenu />} fim={[<IconMais key="m" />]} />
        <TopAppBar tamanho="grande" titulo="{title}" inicio={<IconMenu />} fim={[<IconMais key="m" />]} />
        <TopAppBar rolando tamanho="media" titulo="{title}" inicio={<IconCasa />} />
        <FundoGradiente altura={120} />
      </div>
    </Bloco>
    <Bloco titulo="Login disfarce e chat" nota="BarraLoginDisfarce (mobile e desktop) e BarraChatMobile e BarraChatDesktop em todas as situações">
      <div className="space-y-3 rounded-xl bg-white p-4">
        <BarraLoginDisfarce nome="{nome}" className="w-[360px]" />
        <div className="max-w-[900px] overflow-x-auto"><div className="min-w-[800px]"><LoginDisfarceDesktop nome="caio_abel"><NavTopoEE itens={[{ id: 'i', rotulo: 'Início', icone: <IconCasa /> }]} ativo="i" onSelect={() => {}} usuario={{ nome: 'Perfil: Administrador' }} /></LoginDisfarceDesktop></div></div>
        <div className="flex flex-wrap gap-3">
          <BarraChatMobile nome="Angel Siphron" /><BarraChatMobile nome="Angel Siphron" expediente="fora" /><BarraChatMobile nome="Angel Siphron" expediente="manha" /><BarraChatMobile nome="Angel Siphron" expediente="tarde" />
        </div>
        <div className="max-w-[1000px] space-y-1 overflow-x-auto bg-white"><div className="min-w-[900px] space-y-1">
          <BarraChatDesktop nome="Pedro dos Santos" cargo="{cargo/perfil}" />
          <BarraChatDesktop nome="Pedro dos Santos" cargo="{cargo/perfil}" expediente="fora" />
          <BarraChatDesktop nome="Pedro dos Santos" cargo="{cargo/perfil}" expediente="manha" />
          <BarraChatDesktop nome="Pedro dos Santos" cargo="{cargo/perfil}" expediente="tarde" />
          <BarraChatDesktop nome="Pedro dos Santos" setor="Atendimento de Trâmites" atendimento={{ codigo: '223433', assunto: '{assunto}' }} />
        </div></div>
      </div>
    </Bloco>
    <Bloco titulo="Progresso" nota="linear e circular, determinado (anima de 10 em 10) e indeterminado">
      <div className="space-y-5 rounded-xl bg-white p-6">
        <div className="max-w-[404px] space-y-4"><ProgressoLinear valor={pct} /><ProgressoLinear valor={0} /><ProgressoLinear valor={100} /><ProgressoLinear /></div>
        <div className="flex items-center gap-6"><ProgressoCircular valor={pct} /><ProgressoCircular valor={pct} tamanho="sm" /><ProgressoCircular valor={80} /><ProgressoCircular /><ProgressoCircular tamanho="sm" /><span className="text-sm text-[#444655]">{pct}%</span></div>
      </div>
    </Bloco>
    <Bloco titulo="Etapas e loaders" nota="ItemEtapaContainer, MarcaEtapa, LoaderPinwheel e LoaderGrafismo (CSS no lugar do Lottie)">
      <div className="flex flex-wrap items-start gap-8 rounded-xl bg-white p-6">
        <div className="rounded-xl bg-[#757687] px-6 py-2"><ItemEtapaContainer titulo="Title" rotulo="Label" linhaDepois /><ItemEtapaContainer titulo="Title" rotulo="Label" linhaAntes linhaDepois /><ItemEtapaContainer estado="atual" titulo="Title" rotulo="Label" linhaAntes /></div>
        <div className="flex flex-col gap-2"><MarcaEtapa numero={1} /><MarcaEtapa numero={2} estado="concluida" /><MarcaEtapa numero={3} estado="atual" /></div>
        <LoaderPinwheel /><LoaderGrafismo tamanho={200} />
      </div>
    </Bloco>
  </div>
}
