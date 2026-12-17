import type { CSSProperties } from 'react'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-new-rounded'
import { cn } from '@/lib/utils'
import fotoPadrao from '../ilustracoes/img/foto-estudante.png'
import fundoSesi from '../ilustracoes/img/identificacao/fundo-sesi.svg'
import fundoSenai from '../ilustracoes/img/identificacao/fundo-senai.svg'
import fundoSenaiEscuro from '../ilustracoes/img/identificacao/fundo-senai-escuro.svg'
import fundoUni from '../ilustracoes/img/identificacao/fundo-unisenai.svg'
import fundoUniEscuro from '../ilustracoes/img/identificacao/fundo-unisenai-escuro.svg'
import codigoBarras from '../ilustracoes/img/identificacao/codigo-barras.png'
import logoClube from '../ilustracoes/img/identificacao/logo-clube.svg'
import logoUni from '../ilustracoes/img/identificacao/logo-unisenai.svg'
import logoEscolaSesi from '../marca/svg/escola-sesi.svg'
import logoSenai from '../marca/svg/senai-preto.svg'
import type { Instituicao } from './instituicao'

// Identificação Estudantil (Figma ↳ Estudante › Identificação estudantil, nó 96862:8264):
//   CarteirinhaEstudante = Card_ID_SESI / Card_ID_SENAI / Card_ID_UNISENAI (312×546, raio 24): vidro branco 30% (escuro: preto
//                          30%) com desfoque de fundo 100, sombra interna branca 30% (30) e sombra 0 10 34 preta 30%. Topo a
//                          24/16: curso 14/20, nome 28/36 Bold, matrícula 14/20 e a linha CPF / validade (gap 4); anel 202px
//                          (Grafismo Identificação: 4 quartos na cor da instituição, gira sem parar) com a foto de 175px no
//                          centro; rodapé a 24/405: logos (SESI: Escola SESI 150×56 + clube 55×34; SENAI; UNI SENAI) e o
//                          código de barras 224×45.
//   `etapa` reproduz a animação (fase 2): 0 = abertura (vidro pequeno 220×356), 1 = vidro (Variante 1), 2 = conteúdo
//   (Variante 2, anel de 52px), 3 = completa (Variante 3).
//   FundoIdentificacao   = grafismo grande de cada instituição na posição do quadro (SESI: Grafismo_Escola 890px a −265/−45;
//                          SENAI e UNI SENAI: "Formas" a −53/17).

export type DadosCarteirinha = { curso: string; nome: string; matricula: string; cpf: string; validade: string; foto?: string }

const aneis: Record<Instituicao, [string, string, string, string]> = { // quartos: superior direito, inferior direito, inferior esquerdo, superior esquerdo
  sesi: ['#CD4135', '#05BDCD', '#F0B52F', '#32B04A'],
  senai: ['#D7641D', '#6F3FCF', '#2196F3', '#29AD91'],
  unisenai: ['#005CA9', '#2196F3', '#005CA9', '#2196F3'],
}

export function AnelIdentificacao({ instituicao, tamanho = 202, className, style }: { instituicao: Instituicao; tamanho?: number; className?: string; style?: CSSProperties }) {
  const [a, b, c, d] = aneis[instituicao]
  return <span aria-hidden data-anel-identificacao className={cn('block rounded-full animate-[girar-anel_20s_linear_infinite] motion-reduce:animate-none', className)}
    style={{ width: tamanho, height: tamanho, background: `conic-gradient(${a} 0 25%, ${b} 0 50%, ${c} 0 75%, ${d} 0)`, ...style }} />
}

const logos: Record<Instituicao, { src: string; largura: number; altura: number; rotulo: string; branco?: boolean }[]> = {
  sesi: [{ src: logoEscolaSesi, largura: 150, altura: 56, rotulo: 'Escola SESI', branco: true }, { src: logoClube, largura: 55, altura: 34, rotulo: 'Clube SESI' }],
  senai: [{ src: logoSenai, largura: 106, altura: 28, rotulo: 'SENAI' }],
  unisenai: [{ src: logoUni, largura: 144, altura: 24, rotulo: 'UniSENAI' }],
}

export function CarteirinhaEstudante({ instituicao, dados, escuro, etapa = 3, className, ampla }: { instituicao: Instituicao; dados: DadosCarteirinha; escuro?: boolean; etapa?: 0 | 1 | 2 | 3; className?: string; /** Painel do Desktop (homolog): a carteirinha se estica até a altura do painel, com o anel de 232px, a foto de 200px e o número do código de barras. */ ampla?: boolean }) {
  const texto = escuro ? 'text-[#F8FAFC]' : 'text-[#15161F]'
  const conteudo = etapa >= 2
  if (ampla) return <div role="img" aria-label={`Carteirinha de ${dados.nome}, ${dados.curso}, matrícula ${dados.matricula}, validade ${dados.validade}`}
    className={cn('relative flex h-full w-full max-w-[362px] flex-col overflow-hidden rounded-3xl backdrop-blur-[50px]', escuro ? 'bg-black/30' : 'bg-white/30', className)}
    style={{ boxShadow: 'inset 0 0 30px rgba(255,255,255,0.3), 0 10px 34px rgba(0,0,0,0.3)' }}>
    <div className={cn('flex flex-col gap-1 px-6 pt-6', texto)}>
      <p className="truncate text-sm leading-5 tracking-[0.25px]">{dados.curso}</p>
      <p className="text-[28px] leading-9 font-bold">{dados.nome}</p>
      <div className="flex flex-col gap-1 text-sm leading-5 tracking-[0.25px]"><p>{dados.matricula}</p><p className="flex justify-between"><span>{dados.cpf}</span><span>{dados.validade}</span></p></div>
    </div>
    <div className="grid flex-1 place-items-center py-4">
      <AnelIdentificacao instituicao={instituicao} tamanho={232} style={{ gridArea: '1 / 1' }} />
      <img src={dados.foto ?? fotoPadrao} alt="" className="relative z-10 size-[200px] max-w-none rounded-full object-cover" style={{ gridArea: '1 / 1' }} />
    </div>
    <div className="flex flex-col items-center gap-2 px-6 pb-6">
      <div className={cn('flex h-14 items-center', instituicao === 'sesi' ? 'gap-4' : 'justify-center')}>{logos[instituicao].map((l) => <img key={l.rotulo} src={l.src} alt="" style={{ width: l.largura, height: l.altura }} className={cn('object-contain', l.branco ? !escuro && 'brightness-0' : escuro && 'invert')} />)}</div>
      <img src={codigoBarras} alt="" className={cn('h-[52px] w-[262px] object-fill', escuro && 'invert')} />
      <p className={cn('text-xs leading-4 tracking-[0.4px]', texto)}>{dados.cpf.replace(/\D/g, '')}</p>
    </div>
  </div>
  return <div role="img" aria-label={`Carteirinha ${logos[instituicao].map((l) => l.rotulo).join(' ')} de ${dados.nome}, ${dados.curso}, matrícula ${dados.matricula}, validade ${dados.validade}`}
    data-etapa={etapa}
    className={cn('relative overflow-hidden backdrop-blur-[50px] transition-all duration-[740ms] ease-[cubic-bezier(0.2,0.9,0.3,1)]',
      escuro ? 'bg-black/30' : 'bg-white/30',
      etapa === 0 ? 'h-[356px] w-[220px] rounded-[17px]' : 'h-[546px] w-[312px] rounded-3xl', className)}
    style={{ boxShadow: `inset 0 0 ${etapa === 0 ? 21 : 30}px rgba(255,255,255,0.3), 0 ${etapa === 0 ? 7 : 10}px ${etapa === 0 ? 24 : 34}px rgba(0,0,0,0.3)` }}>
    {/* topo: vem de cima (y −80, transparente) na Variante 1 */}
    <div className={cn('absolute inset-x-6 flex flex-col gap-1 transition-all duration-[740ms] ease-[cubic-bezier(0.2,0.9,0.3,1)]', conteudo ? 'top-4 opacity-100' : '-top-20 opacity-0', texto)}>
      <p className="text-sm leading-5 tracking-[0.25px]">{dados.curso}</p>
      <p className="text-[28px] leading-9 font-bold">{dados.nome}</p>
      <div className="flex flex-col gap-1 text-sm leading-5 tracking-[0.25px]">
        <p>{dados.matricula}</p>
        <p className="flex justify-between"><span>{dados.cpf}</span><span>{dados.validade}</span></p>
      </div>
    </div>
    {/* anel (52px na Variante 2, 202px na 3) e a foto (41px invisível → 175px) */}
    <div className="absolute top-[293px] left-[157px]">
      <AnelIdentificacao instituicao={instituicao} tamanho={202} className={cn('absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-[scale,opacity] duration-[740ms] ease-[cubic-bezier(0.2,0.9,0.3,1)]', etapa >= 3 ? 'scale-100' : 'scale-[0.26]', etapa >= 2 ? 'opacity-100' : 'opacity-0')} />
      <img src={dados.foto ?? fotoPadrao} alt="" className={cn('absolute top-0 left-0 size-[175px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full object-cover transition-[scale,opacity] duration-[740ms] ease-[cubic-bezier(0.2,0.9,0.3,1)]', conteudo ? 'scale-100 opacity-100' : 'scale-[0.234] opacity-0')} />
    </div>
    {/* rodapé: sobe de baixo (y 460, transparente) na Variante 1 */}
    <div className={cn('absolute inset-x-6 flex flex-col gap-4 transition-all duration-[740ms] ease-[cubic-bezier(0.2,0.9,0.3,1)]', conteudo ? 'top-[405px] opacity-100' : 'top-[460px] opacity-0')}>
      <div className={cn('flex h-14 items-center', instituicao === 'sesi' ? 'gap-4 pl-[22px]' : 'justify-center')}>
        {logos[instituicao].map((l) => <img key={l.rotulo} src={l.src} alt="" style={{ width: l.largura, height: l.altura }} className={cn('object-contain', l.branco ? !escuro && 'brightness-0' : escuro && 'invert')} />)}
      </div>
      <img src={codigoBarras} alt="" className={cn('mx-auto h-[45px] w-[224px] object-fill', escuro && 'invert')} />
    </div>
  </div>
}

export function FundoIdentificacao({ instituicao, escuro }: { instituicao: Instituicao; escuro?: boolean }) {
  const src = instituicao === 'sesi' ? fundoSesi : instituicao === 'senai' ? (escuro ? fundoSenaiEscuro : fundoSenai) : (escuro ? fundoUniEscuro : fundoUni)
  return <img src={src} alt="" aria-hidden draggable={false}
    className={cn('pointer-events-none absolute max-w-none select-none', instituicao === 'sesi' ? '-top-[89px] left-[calc(50%-445px)] size-[890px]' : '-top-[27px] left-[calc(50%-233px)]')} /> // posições do quadro de 360px, centradas em outras larguras
}

/** Topo transparente sobre o grafismo: Voltar e "Identificação Estudantil" (16 Bold), em branco no modo escuro. */
export function TopoIdentificacao({ escuro, onVoltar }: { escuro?: boolean; onVoltar: () => void }) {
  return <div className="relative z-10 flex h-8 items-center justify-center px-4">
    <button type="button" onClick={onVoltar} className={cn('absolute top-0 left-0 flex h-8 items-center rounded-full px-2 py-1.5 text-sm leading-5 font-medium tracking-[0.1px]', escuro ? 'text-white active:bg-white/10' : 'text-[#15161F] active:bg-black/5')}><IconVoltar className="size-[18px]" aria-hidden />Voltar</button>
    <h1 className={cn('w-[198px] truncate text-center text-base leading-6 !font-bold', escuro ? '!text-white' : '!text-[#15161F]')}>Identificação Estudantil</h1>
  </div>
}
