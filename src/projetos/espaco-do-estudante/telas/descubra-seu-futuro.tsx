import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
import { CartaoCursoRecomendado, type CursoRecomendado } from '../design-system/componentes/curso'
import quadradosTopo from '../design-system/ilustracoes/img/descubra/quadrados-topo.svg'
import quadradosBase from '../design-system/ilustracoes/img/descubra/quadrados-base.svg'
import cuponsInicio from '../design-system/ilustracoes/img/descubra/cupons-inicio.svg'
import logo74 from '../design-system/ilustracoes/img/descubra/logo-74.svg'
import logo53 from '../design-system/ilustracoes/img/descubra/logo-53.svg'
import resultadoQuadrados from '../design-system/ilustracoes/img/descubra/resultado-quadrados.svg'
import resultadoCupons from '../design-system/ilustracoes/img/descubra/resultado-cupons.svg'
import { FolhaCurso } from './home-extras'
import IconSetaEsq from '~icons/material-symbols/arrow-back-ios-new-rounded'
import IconSetaDir from '~icons/material-symbols/arrow-forward-ios-rounded'
import { CabecalhoDesktop } from '../design-system/componentes/cabecalhos'
import { ModoDesktop } from '../design-system/componentes/modo-desktop'
import { BarraTopoDesktop } from './pagina-desktop'
import { TelaCheiaDesktop } from './tela-cheia-desktop'
import { areasRecomendadas } from './cursos-recomendados'
import { rotasEstudante } from './rotas-estudante'
import { comTransicao, useNavegarComTransicao } from './transicao'
// "Descubra as possibilidades do seu futuro" (Figma ↳ Estudante › Home › seção "Sugestão de curso", nó 98405:58550):
// Perguntas (início) → Perguntas 1…6 (3 perguntas, cada uma sem e com resposta) → Perguntas - Analisando (1 s) →
// Perguntas - Resultados. Abre pelo banner "OfertasCursos" da Home do estudante novo, entrando pela direita (300ms).
// Navegação do protótipo: Sair → Home - Main e Voltar (Resultados) → Home depois do teste, saindo pela direita;
// "Refazer teste" → 1ª pergunta, entrando pela direita; entre as perguntas a troca é instantânea, como no Figma.
// Posições absolutas tiradas do quadro de 360x800 do Figma, descontando os 44px da barra de status da casca.
const Y = (figma: number) => figma - 44
const perguntas = [
  { titulo: 'Qual dessas áreas te interessa mais?', topo: 188, botao: 'Continuar', opcoes: [['💻', 'Tecnologia'], ['🏥', 'Saúde'], ['💼', 'Negócios'], ['🎨', 'Artes e Design'], ['🔬', 'Ciências Humanas']] },
  { titulo: 'Qual seu objetivo com um novo curso?', topo: 222, botao: 'Concluir', opcoes: [['💼', 'Preparação para o mercado de trabalho'], ['📚', 'Melhorar notas'], ['⚒️', 'Desenvolver novas habilidades']] },
  { titulo: 'Quantas horas por semana você tem para estudar?', topo: 232, botao: 'Enviar', opcoes: [['🕑', 'Menos de 1 hora'], ['🕑', '1-3 horas'], ['🕑', 'Mais de 3 horas']] },
]
// Raios das 3 barras de progresso (Figma: 16/2/2/16, 2, 2/16/16/2)
const raiosProgresso = ['16px 2px 2px 16px', '2px', '2px 16px 16px 2px']
const fundoAzul: CSSProperties = { background: 'linear-gradient(to bottom, #86C9FF 0%, var(--edu-pal-blue-baby-700) 63%)' }
/** Logo do app (Figma "Logo" 74px: Surface #F2F4F6, raio 18, sombra 0 6 10 4 preto 15%), exportado com a sombra. */
const Logo = ({ x, y }: { x: number; y: number }) => <img src={logo74} alt="Espaço do Estudante" draggable={false} className="pointer-events-none absolute size-[102px] max-w-none" style={{ left: x - 14, top: y - 8 }} />
/** Botão Sair/Voltar do topo (Header/ButtonBack): seta arrow_back_ios de 18px e rótulo 14/20 Medium branco. */
function BotaoVoltar({ rotulo, onClick, className }: { rotulo: string; onClick: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={cn('absolute left-0 z-10 flex h-8 items-center rounded-full text-sm leading-5 font-medium tracking-[0.1px] text-white active:bg-white/10', rotulo === 'Sair' ? 'py-1.5 pr-2 pl-2' : 'gap-1 px-4 py-1.5', className)}>
    <IconVoltar className="size-[18px]" aria-hidden />{rotulo}
  </button>
}
/** Tela azul de 360x800 do teste, com os quadradinhos no topo e (nas perguntas) na base. */
function TelaAzul({ base, children }: { base?: boolean; children: ReactNode }) {
  return <div className={cn('relative overflow-hidden', modoMobile ? 'min-h-[calc(100dvh-var(--safe-top,0px))]' : 'h-[756px]')} style={fundoAzul}>
    <img src={quadradosTopo} alt="" aria-hidden draggable={false} className="pointer-events-none absolute left-[2px] mix-blend-overlay h-[128px] w-[357px] max-w-none" style={{ top: Y(0) }} />
    {base && <img src={quadradosBase} alt="" aria-hidden draggable={false} className="pointer-events-none absolute bottom-0 left-[2px] mix-blend-overlay h-[128px] w-[357px] max-w-none" />}
    {children}
  </div>
}
type Etapa = 'inicio' | 0 | 1 | 2 | 'analisando' | 'resultado'
/** Faixa de quadradinhos do Figma Desktop: o bloco de 357x128 repetido na horizontal (Frame 1000007713). */
const Quadrados = ({ src, className }: { src: string; className?: string }) => <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 top-0 h-[128px] mix-blend-overlay', className)} style={{ backgroundImage: `url(${src})`, backgroundSize: '357px 128px', backgroundRepeat: 'repeat-x' }} />
/** Linha de cursos de uma área com as setas de rolagem (Figma Desktop, Cursos - tecnologia). */
function CarrosselArea({ area, cursos, onCurso }: { area: string; cursos: CursoRecomendado[]; onCurso: (c: CursoRecomendado) => void }) {
  const faixa = useRef<HTMLDivElement>(null)
  const rolar = (d: number) => faixa.current?.scrollBy({ left: d * 274, behavior: 'smooth' })
  const seta = 'grid size-[30px] place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] hover:bg-[#F8FAFC] active:bg-[#F2F4F6] [&_svg]:size-[14px]'
  return <section className="flex flex-col gap-3">
    <div className="flex items-center justify-between"><h2 className="text-base leading-6 font-bold tracking-[0.2px] !text-[#15161F]">{area}</h2>
      <div className="flex gap-2"><button type="button" aria-label="Anterior" onClick={() => rolar(-1)} className={seta}><IconSetaEsq aria-hidden /></button><button type="button" aria-label="Próximo" onClick={() => rolar(1)} className={seta}><IconSetaDir aria-hidden /></button></div></div>
    <div ref={faixa} className="flex snap-x snap-mandatory gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{cursos.map((c, i) => <CartaoCursoRecomendado key={i} curso={c} onClick={() => onCurso(c)} />)}</div>
  </section>
}
export default function DescubraSeuFuturo() {
  const navegar = useNavegarComTransicao()
  const [etapa, setEtapa] = useState<Etapa>('inicio')
  const [respostas, setRespostas] = useState<(string | null)[]>([null, null, null])
  const [curso, setCurso] = useState<CursoRecomendado | null>(null)
  const [cursoAberto, setCursoAberto] = useState(false)
  // Perguntas - Analisando: depois de 1 s vai sozinho para os Resultados (Figma: After delay 1000ms, instantâneo)
  useEffect(() => {
    if (etapa !== 'analisando') return
    const t = window.setTimeout(() => setEtapa('resultado'), 1000)
    return () => window.clearTimeout(t)
  }, [etapa])
  const sair = () => navegar(rotasEstudante.inicio, 'sair')
  const pergunta = typeof etapa === 'number' ? perguntas[etapa] : null
  const escolhida = typeof etapa === 'number' ? respostas[etapa] : null
  const avancar = () => { if (typeof etapa === 'number') setEtapa(etapa < perguntas.length - 1 ? ((etapa + 1) as Etapa) : 'analisando') }
  const refazer = () => comTransicao('entrar', () => { setRespostas([null, null, null]); setEtapa(0) })
  const altura = modoMobile ? undefined : 'h-[800px]'
  // Desktop (Figma 96934:127822, Home › Perguntas): página azul com a barra do topo do Estudante; início, 3 perguntas e análise sobre o degradê, resultado em coluna de 692px
  if (!modoMobile) {
    const logo = <img src={logo74} alt="Espaço do Estudante" draggable={false} className="pointer-events-none -my-[14px] size-[102px] max-w-none" />
    const azul = (filho: ReactNode, base?: boolean) => <div className="relative flex flex-1 flex-col items-center overflow-clip pb-10" style={fundoAzul}><Quadrados src={quadradosTopo} />{base && <Quadrados src={quadradosBase} className="top-auto bottom-0" />}{filho}</div>
    return <ModoDesktop.Provider value><TelaCheiaDesktop className="flex flex-col">
      <BarraTopoDesktop ativo="inicio" />
      {etapa === 'inicio' && azul(<>
        <div className="relative mt-[188px] flex w-[389px] flex-col items-center gap-8">{logo}
          <h1 className="text-center text-[28px] leading-9 font-bold !text-white">Descubra as possibilidade do seu futuro!</h1>
          <button type="button" onClick={() => setEtapa(0)} className="h-[44px] w-full rounded-2xl bg-white text-base leading-6 font-bold tracking-[0.5px] text-[#15161F] shadow-[0_4px_0_rgb(255_255_255/0.5)] active:translate-y-0.5 active:shadow-none">Iniciar</button>
          <p className="text-center text-sm leading-5 font-medium tracking-[0.1px] text-white/60">Participe e tenha a chance de ganhar até 50%Off na sua primeira parcela</p></div>
        {/* Cupons: ficam no fluxo, abaixo do texto (nunca por cima dele); no fim da página aparecem cortados pela borda, como no Figma */}
        <div className="mt-auto -mb-10 pt-6"><div aria-hidden className="pointer-events-none relative h-[210px] w-[292px] overflow-hidden"><img src={cuponsInicio} alt="" draggable={false} className="absolute top-0 left-0 h-[277px] w-[292px] max-w-none" /></div></div>
      </>)}
      {pergunta && azul(<div className="relative mt-[196px] flex flex-col items-center gap-8">{logo}
        <div className="flex w-[402px] flex-col items-center gap-8 rounded-2xl bg-white p-4">
          <div className="flex w-full flex-col gap-4">
            <div className="flex gap-0.5" role="progressbar" aria-label="Progresso do teste" aria-valuemin={1} aria-valuemax={perguntas.length} aria-valuenow={(etapa as number) + 1}>{perguntas.map((_, i) => <span key={i} className="h-2.5 flex-1" style={{ borderRadius: raiosProgresso[i], background: i <= (etapa as number) ? '#27862C' : '#EAEFF3' }} />)}</div>
            <h2 className="text-center text-base leading-6 font-bold tracking-[0.5px] !text-[#15161F]">{pergunta.titulo}</h2></div>
          <div role="radiogroup" aria-label={pergunta.titulo} className="flex w-full flex-col gap-1">{pergunta.opcoes.map(([emoji, texto]) => { const ativa = escolhida === texto; return <button key={texto} type="button" role="radio" aria-checked={ativa} onClick={() => setRespostas((r) => r.map((v, i) => (i === etapa ? texto : v)))} className={cn('flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border-[3px] px-4 text-center text-sm leading-5 tracking-[0.3px] text-[#15161F] hover:border-[#C0C6FE]', ativa ? 'border-[#27862C] bg-[#D0FFD2] hover:border-[#27862C]' : 'border-[#E1E7F8] bg-[#EAEFF3]')}><span aria-hidden>{emoji}</span>{texto}</button> })}</div>
          <button type="button" disabled={!escolhida} onClick={avancar} className="h-[46px] w-full rounded-2xl bg-[var(--edu-p-600)] text-base leading-6 font-bold tracking-[0.5px] text-white shadow-[0_4px_0_var(--edu-p-700)] disabled:opacity-30">{pergunta.botao}</button>
        </div></div>)}
      {etapa === 'analisando' && azul(<div role="status" className="relative mt-[337px] flex flex-col items-center gap-6">{logo}<p className="text-center text-base leading-6 font-bold tracking-[0.5px] text-white">Analisando suas preferências</p></div>)}
      {etapa === 'resultado' && <div className="flex-1 bg-[#F2F4F6] pb-12">
        <div className="relative h-[106px] overflow-hidden" style={{ background: 'linear-gradient(to bottom, var(--edu-pal-blue-baby-700) 37%, #86C9FF 100%)' }}><Quadrados src={resultadoQuadrados} className="-top-[40px]" /></div>
        <div className="relative z-10 mx-auto -mt-[30px] flex w-fit"><img src={logo53} alt="Espaço do Estudante" draggable={false} className="pointer-events-none size-[81px] max-w-none -translate-y-[0px]" style={{ margin: '-8px -14px' }} /></div>
        <div className="mx-auto mt-3 flex w-[692px] max-w-full flex-col gap-6">
          <CabecalhoDesktop titulo="Pronto para o próximo passo no seu futuro?" onVoltar={() => navegar(`?status=pos-teste`, 'sair')} />
          <div className="relative h-[90px] rounded-2xl bg-white"><div className="absolute top-[11px] left-[23px] flex h-[68px] flex-col justify-center gap-1 tracking-[0.4px] text-[#444655]"><p className="text-sm leading-5">Não perca essa oportunidade de investir no seu futuro!</p><p className="text-xs leading-4">Valido até 24/12</p></div><img src={resultadoCupons} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[-18px] right-[44px] h-[108px] w-[131px] max-w-none" /></div>
          {areasRecomendadas.map((g) => <CarrosselArea key={g.area} area={g.area} cursos={g.cursos} onCurso={(c) => { setCurso(c); setCursoAberto(true) }} />)}
          <div className="flex gap-2"><Button variant="outline" onClick={refazer} className="flex-1">Refazer teste</Button><Button variant="outline" className="flex-1">Entrar em contato</Button></div>
        </div></div>}
      <FolhaCurso aberto={cursoAberto} curso={curso} onFechar={() => setCursoAberto(false)} />
    </TelaCheiaDesktop></ModoDesktop.Provider>
  }

  if (etapa === 'resultado') return <TelaMobile barraSuperior={false} semMargem alturaClassName={altura} conteudoClassName="bg-[#F2F4F6]">
    {/* Topo (Frame 451): degradê #107CD1 → #86C9FF, quadradinhos e logo de 53px que avança sobre o conteúdo */}
    <div className="relative h-[92px]">
      <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(to bottom, var(--edu-pal-blue-baby-700) 37%, #86C9FF 100%)' }}>
        <img src={resultadoQuadrados} alt="" aria-hidden draggable={false} className="pointer-events-none absolute left-[2px] mix-blend-overlay h-[128px] w-[357px] max-w-none" style={{ top: Y(-40) }} />
      </div>
      <BotaoVoltar rotulo="Voltar" onClick={() => navegar(`${rotasEstudante.inicio}?status=pos-teste`, 'sair')} className="top-[5px]" />
      <img src={logo53} alt="Espaço do Estudante" draggable={false} className="pointer-events-none absolute z-10 size-[81px] max-w-none" style={{ left: 154 - 14, top: Y(106) - 8 }} />
    </div>
    <div className="flex flex-col gap-8 px-4 pt-8 pb-4">
      <div className="flex flex-col gap-6">
        <h1 className="text-center text-[22px] leading-7 font-bold !text-[#15161F]">Pronto para o próximo passo no seu futuro?</h1>
        <div className="relative h-[90px] rounded-2xl bg-white">
          <div className="absolute top-[11px] left-[23px] flex h-[68px] w-[141px] flex-col justify-center gap-1 tracking-[0.4px] text-[#444655]">
            <p className="text-xs leading-4">Não perca essa oportunidade de investir no seu futuro!</p>
            <p className="text-xsmall">Valido até 24/12</p>
          </div>
          <img src={resultadoCupons} alt="" aria-hidden draggable={false} className="pointer-events-none absolute top-[-18px] left-[181px] h-[108px] w-[131px] max-w-none" />
        </div>
        {areasRecomendadas.map((g) => <section key={g.area} className="flex flex-col gap-3">
          <h2 className="text-base leading-6 font-bold tracking-[0.2px] !text-[#15161F]">{g.area}</h2>
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
            {g.cursos.map((c, i) => <CartaoCursoRecomendado key={i} curso={c} onClick={() => { setCurso(c); setCursoAberto(true) }} />)}
          </div>
        </section>)}
      </div>
      <div className="flex flex-col gap-2">
        <Button variant="outline" onClick={refazer} className="w-full">Refazer teste</Button>
        <Button variant="outline" className="w-full">Entrar em contato</Button>
      </div>
    </div>
    <FolhaCurso aberto={cursoAberto} curso={curso} onFechar={() => setCursoAberto(false)} />
  </TelaMobile>

  return <TelaMobile barraSuperior={false} semMargem alturaClassName={altura}>
    {/* Perguntas (início) */}
    {etapa === 'inicio' && <TelaAzul>
      <BotaoVoltar rotulo="Sair" onClick={sair} className="top-[15px]" />
      <div className="absolute left-[30px] flex w-[301px] flex-col items-center gap-8" style={{ top: Y(256) }}>
        <span className="relative size-[74px]"><Logo x={0} y={0} /></span>
        <h1 className="w-[260px] text-center text-[28px] leading-9 font-bold !text-white">Descubra as possibilidade do seu futuro!</h1>
        <button type="button" onClick={() => setEtapa(0)} className="h-[42px] w-full rounded-2xl bg-white text-base leading-6 font-bold tracking-[0.5px] text-[#15161F] shadow-[0_4px_0_rgb(255_255_255/0.5)] active:translate-y-0.5 active:shadow-none">Iniciar</button>
      </div>
      <p className="absolute left-[51px] w-[260px] text-center text-sm leading-5 font-medium tracking-[0.1px] text-white/60" style={{ top: Y(596) }}>Participe e tenha a chance de ganhar até 50%Off na sua primeira parcela</p>
      <img src={cuponsInicio} alt="" aria-hidden draggable={false} className="pointer-events-none absolute h-[243px] w-[254px] max-w-none" style={{ left: 75.3 - 12, top: Y(647) }} />
    </TelaAzul>}
    {/* Perguntas 1–6: cartão branco centralizado, progresso verde, opções e botão (30% de opacidade sem resposta) */}
    {pergunta && <TelaAzul base>
      <BotaoVoltar rotulo="Sair" onClick={sair} className="top-[15px]" />
      <Logo x={143.5} y={Y(88)} />
      <div className="absolute left-[30px] flex w-[301px] flex-col items-center gap-8 rounded-2xl bg-white p-4" style={{ top: Y(pergunta.topo) }}>
        <div className="flex w-full flex-col gap-4">
          <div className="flex gap-0.5" role="progressbar" aria-label="Progresso do teste" aria-valuemin={1} aria-valuemax={perguntas.length} aria-valuenow={(etapa as number) + 1}>
            {perguntas.map((_, i) => <span key={i} className="h-2.5 flex-1" style={{ borderRadius: raiosProgresso[i], background: i <= (etapa as number) ? '#27862C' : '#EAEFF3' }} />)}
          </div>
          <h2 className="text-center text-base leading-6 font-bold tracking-[0.5px] !text-[#15161F]">{pergunta.titulo}</h2>
        </div>
        <div role="radiogroup" aria-label={pergunta.titulo} className="flex w-full flex-col gap-2">
          {pergunta.opcoes.map(([emoji, texto]) => { const ativa = escolhida === texto; return <button key={texto} type="button" role="radio" aria-checked={ativa} onClick={() => setRespostas((r) => r.map((v, i) => (i === etapa ? texto : v)))}
            className={cn('flex min-h-9 w-full items-center justify-center gap-2 rounded-lg border-[3px] px-4 py-2 text-center text-sm leading-5 tracking-[0.3px] text-[#15161F]', ativa ? 'border-[#27862C] bg-[#D0FFD2]' : 'border-[#E1E7F8] bg-[#EAEFF3]')}
            style={{ paddingBlock: 5 }}><span aria-hidden>{emoji}</span>{texto}</button> })}
        </div>
        <button type="button" disabled={!escolhida} onClick={avancar} className="h-[42px] w-full rounded-2xl bg-[var(--edu-p-600)] text-base leading-6 font-bold tracking-[0.5px] text-white shadow-[0_4px_0_var(--edu-p-700)] disabled:opacity-30">{pergunta.botao}</button>
      </div>
    </TelaAzul>}
    {/* Perguntas - Analisando */}
    {etapa === 'analisando' && <TelaAzul base>
      <div role="status">
        <Logo x={143} y={Y(363)} />
        <p className="absolute left-[50px] w-[260px] text-center text-base leading-6 font-bold tracking-[0.5px] text-white" style={{ top: Y(462) }}>Analisando suas preferências</p>
      </div>
    </TelaAzul>}
  </TelaMobile>
}
