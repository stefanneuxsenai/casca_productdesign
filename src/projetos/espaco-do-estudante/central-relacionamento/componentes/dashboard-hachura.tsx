import type { ReactNode } from 'react'
// Convenção SENAI × SESI do Dashboard (fase 6.3, Figma "Dashboard - com SENAI e SESI" 103450:14960): SENAI = sólido (linha cheia),
// SESI = hachurado (linha tracejada). A cor continua indicando setor, série ou operador; a entidade vai na textura.
const cinza = '#6B6D7B'
const limpa = (cor: string) => cor.replace('#', '')

/** Padrões SVG de hachura a 45° (uma por cor), para usar dentro de um <svg>/gráfico: fill={urlHachura(id, cor)}. */
export function Hachuras({ id, cores }: { id: string; cores: string[] }) {
  return <defs>{cores.map((cor) => <pattern key={cor} id={`${id}-${limpa(cor)}`} patternUnits="userSpaceOnUse" width={6} height={6} patternTransform="rotate(45)">
    <rect width={6} height={6} fill={cor} /><rect width={2.5} height={6} fill="#fff" fillOpacity={0.62} />
  </pattern>)}</defs>
}
export const urlHachura = (id: string, cor: string) => `url(#${id}-${limpa(cor)})`

/** Fundo CSS hachurado (barras feitas com div). */
export const fundoHachurado = (cor: string) => `repeating-linear-gradient(135deg, ${cor} 0 2px, rgba(255,255,255,0.7) 2px 4px)`

/** Amostra pequena da entidade: quadrado sólido (SENAI) ou hachurado (SESI). */
export function AmostraEntidade({ entidade, cor = cinza }: { entidade: 'SENAI' | 'SESI'; cor?: string }) {
  return <span aria-hidden className="inline-block size-2.5 shrink-0 rounded-[2px]" style={{ background: entidade === 'SENAI' ? cor : fundoHachurado(cor) }} />
}

/** Legenda de entidade: "SENAI (sólido)" e "SESI (hachurado)"; nos gráficos de linha, "linha cheia" e "tracejada". */
export function LegendaEntidade({ linha, cor = cinza }: { linha?: boolean; cor?: string }): ReactNode {
  const item = 'inline-flex items-center gap-1.5'
  return <ul aria-label="Entidades" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs leading-4 text-[#4A4B57]">
    {linha ? <>
      <li className={item}><svg aria-hidden width="20" height="8"><line x1="0" y1="4" x2="20" y2="4" stroke={cinza} strokeWidth="1.5" /></svg>SENAI (linha cheia)</li>
      <li className={item}><svg aria-hidden width="20" height="8"><line x1="0" y1="4" x2="20" y2="4" stroke={cinza} strokeWidth="1.5" strokeDasharray="4 3" /></svg>SESI (tracejada)</li>
    </> : <>
      <li className={item}><AmostraEntidade entidade="SENAI" cor={cor} />SENAI (sólido)</li>
      <li className={item}><AmostraEntidade entidade="SESI" cor={cor} />SESI (hachurado)</li>
    </>}
  </ul>
}
