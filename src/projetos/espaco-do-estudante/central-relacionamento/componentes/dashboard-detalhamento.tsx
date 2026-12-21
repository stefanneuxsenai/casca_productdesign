import { useState, type ComponentType, type SVGProps } from 'react'
import IconFinanceiro from '~icons/material-symbols/wallet-rounded'
import IconPedagogico from '~icons/material-symbols/school-rounded'
import IconSecretaria from '~icons/material-symbols/description-rounded'
import IconAberto from '~icons/material-symbols/expand-more-rounded'
import IconAlta from '~icons/material-symbols/trending-up-rounded'
import IconEstavel from '~icons/material-symbols/trending-flat-rounded'
import IconBaixa from '~icons/material-symbols/trending-down-rounded'
import { cn } from '@/lib/utils'
import type { FiltroDashboard, Tendencia } from '../dados/dashboard'
import { comparando, detalhamentoPorSetor, type LinhaDetalhe, type SetorAtendimento } from '../dados/dashboard-graficos'
import { CartaoGrafico } from './dashboard-geral'
import { AmostraEntidade } from './dashboard-hachura'
// "Detalhamento por Setor" (Figma Dashboard - Geral): accordion de um setor por vez, com cabeçalho cinza (ícone azul, nome e seta) e, aberto,
// a tabela Assunto / Volume / Tendência. Tendência: alta verde, estável cinza, baixa vermelha.
type Icone = ComponentType<SVGProps<SVGSVGElement>>
const iconesSetor: Record<SetorAtendimento, Icone> = { Financeiro: IconFinanceiro, Pedagógico: IconPedagogico, Secretaria: IconSecretaria }
const setas: Record<Tendencia, { Seta: Icone; cor: string }> = {
  alta: { Seta: IconAlta, cor: 'text-[#27862C]' }, estavel: { Seta: IconEstavel, cor: 'text-[#757687]' }, baixa: { Seta: IconBaixa, cor: 'text-[#D41F1F]' },
}
function Linha({ l, cmp }: { l: LinhaDetalhe; cmp: boolean }) {
  const { Seta, cor } = setas[l.tendencia]
  return <tr className="text-sm leading-5 text-[#15161F]">
    <td className="py-1.5 pr-2">{l.assunto}</td>
    <td className="py-1.5 text-center tabular-nums">{cmp ? <span className="inline-flex items-center justify-center gap-3"><span className="inline-flex items-center gap-1.5"><AmostraEntidade entidade="SENAI" />{l.volumeSenai}</span><span className="inline-flex items-center gap-1.5"><AmostraEntidade entidade="SESI" />{l.volumeSesi}</span></span> : l.volume}</td>
    <td className="py-1.5 text-right"><span className={cn('inline-flex items-center gap-1 text-xs font-medium', cor)}><Seta className="size-5" aria-hidden />{l.variacao}</span></td>
  </tr>
}
export function DetalhamentoPorSetor({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const setores = detalhamentoPorSetor(filtro)
  const cmp = comparando(filtro)
  const [aberto, setAberto] = useState<SetorAtendimento | null>('Financeiro')
  return <CartaoGrafico titulo="Detalhamento por Setor" className={className}>
    <div className="flex flex-col gap-3">
      {setores.map(({ setor, linhas }) => {
        const Icone = iconesSetor[setor]
        const expandido = aberto === setor
        return <div key={setor} className="rounded-lg bg-[#F4F5F8]">
          <button type="button" aria-expanded={expandido} onClick={() => setAberto(expandido ? null : setor)} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left">
            <span className="grid size-6 place-items-center rounded bg-[#E1E7F8] text-[var(--edu-p-600)]"><Icone className="size-4" aria-hidden /></span>
            <span className="flex-1 text-base leading-6 text-[#15161F]">{setor}</span>
            <IconAberto aria-hidden className={cn('size-6 text-[#4A4B57] transition-transform', expandido && 'rotate-180')} />
          </button>
          {expandido && <table className="mx-4 mb-3 w-[calc(100%-2rem)] table-fixed">
            <thead><tr className="text-sm leading-5 font-medium text-[#15161F]"><th scope="col" className="w-1/2 py-1.5 text-left font-medium">Assunto</th><th scope="col" className="py-1.5 text-center font-medium">{cmp ? 'Vol. SENAI / SESI' : 'Volume'}</th><th scope="col" className="py-1.5 text-right font-medium">Tendência</th></tr></thead>
            <tbody>{linhas.map((l) => <Linha key={l.assunto} l={l} cmp={cmp} />)}</tbody>
          </table>}
        </div>
      })}
    </div>
  </CartaoGrafico>
}
