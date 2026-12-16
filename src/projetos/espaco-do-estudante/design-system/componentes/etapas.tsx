import { Fragment, useState } from 'react'
import IconTriangulo from '~icons/material-symbols/arrow-drop-down'
import { Check, ChevronDown } from '@/components/icons'
import { cn } from '@/lib/utils'

// Etapas do EducaUI (Figma Progress indicators):
//   BarraEtapas       = Step_Line: barra de 6px, trilho Secondary claro #F9E0F1 e preenchimento Secondary #F86EAB.
//   MarcadoresEtapas  = Group_Steps_Mark + Step_item_Mark: números em pílula 28px ligados por linha de 4px (#E1E7F8);
//                       atual na cor principal, concluída em #F2F4F6 com check na cor principal.
//   LinhaDoTempo      = Step_Item_Container + Line_Status_Step_Item: histórico de status (requerimentos, rematrícula)
//                       com ponto de 24px e linha vertical; pode recolher e mostrar só o status atual.

/** Progresso de um fluxo em etapas (ex.: passo 2 de 5 de um formulário). */
export function BarraEtapas({ atual, total, rotulo = 'Progresso', className }: { atual: number; total: number; rotulo?: string; className?: string }) {
  const pct = Math.max(0, Math.min(100, (atual / Math.max(1, total)) * 100))
  return <div role="progressbar" aria-label={rotulo} aria-valuemin={0} aria-valuemax={total} aria-valuenow={atual} aria-valuetext={`Etapa ${atual} de ${total}`} className={cn('h-1.5 w-full overflow-hidden rounded-full bg-[#F9E0F1]', className)}>
    <div className="h-full rounded-full bg-[#F86EAB] transition-[width] duration-300" style={{ width: `${pct}%` }} />
  </div>
}

/** Marcadores numerados de etapas. `atual` começa em 1; as anteriores aparecem concluídas. */
export function MarcadoresEtapas({ total, atual, rotulo = 'Etapas', className }: { total: number; atual: number; rotulo?: string; className?: string }) {
  return <ol aria-label={rotulo} className={cn('flex items-center justify-center gap-2', className)}>
    {Array.from({ length: total }, (_, i) => {
      const n = i + 1
      const estado = n < atual ? 'feita' : n === atual ? 'atual' : 'futura'
      return <Fragment key={n}>
        {i > 0 && <li aria-hidden className={cn('h-1 w-6 rounded-full', n <= atual ? 'bg-[var(--edu-p-100)]' : 'bg-[#E1E7F8]')} />}
        <li aria-current={estado === 'atual' ? 'step' : undefined} aria-label={`Etapa ${n}${estado === 'feita' ? ', concluída' : estado === 'atual' ? ', atual' : ''}`}
          className={cn('grid h-7 min-w-[29px] place-items-center rounded-full px-3 text-base leading-6',
            estado === 'atual' ? 'bg-primary text-white' : estado === 'feita' ? 'bg-[#F2F4F6] px-0.5 text-primary' : 'border border-[#E1E7F8] text-[#15161F]')}>
          {estado === 'feita' ? <Check className="size-6" aria-hidden /> : n}
        </li>
      </Fragment>
    })}
  </ol>
}

export type StatusEtapa = { titulo: string; /** Status final em cor depois do título (ex.: Efetivo em verde). */ destaque?: { texto: string; cor: string }; data?: string; situacao: 'concluida' | 'atual' | 'pendente' }

function PontoStatus({ situacao }: { situacao: StatusEtapa['situacao'] }) {
  if (situacao === 'concluida') return <span className="grid size-6 place-items-center rounded-full bg-[#F86EAB] text-white"><Check className="size-3" aria-hidden /></span>
  if (situacao === 'atual') return <span className="grid size-6 place-items-center rounded-full border border-[#F86EAB] bg-white"><span className="size-2 rounded-full bg-[#F86EAB]" /></span>
  return <span className="size-6 rounded-full border border-[#E1E7F8] bg-white" />
}

/**
 * Histórico de status em linha do tempo, do mais recente (topo) para o mais antigo.
 * Com `recolhivel`, mostra só o primeiro item e um botão para abrir o restante (Line_Status_Step_Item).
 */
export function LinhaDoTempo({ itens, recolhivel, inversa, rotulo = 'Histórico', className, abertoInicial, linhaUnica, caixa }: { itens: StatusEtapa[]; /** Desktop do requerimento (homolog): caixa com borda, título e data na mesma linha. */ caixa?: boolean; recolhivel?: boolean; abertoInicial?: boolean; /** Line_Status_Step_Item do Figma: título que quebra em linhas, ponto centrado em cada item e botão de triângulo (cor principal) dentro do primeiro item. */ linhaUnica?: boolean; inversa?: boolean; rotulo?: string; className?: string }) {
  const [aberto, setAberto] = useState(!recolhivel || !!abertoInicial)
  const visiveis = aberto ? itens : itens.slice(0, 1)
  return <div className={cn('flex items-start gap-4', caixa && 'rounded-xl border border-[#E1E7F8] px-4 py-2', className)}>
    <ol aria-label={rotulo} className="min-w-0 flex-1">
      {visiveis.map((item, i) => <li key={`${item.titulo}-${i}`} className={cn('relative flex gap-3 py-1', (linhaUnica || caixa) && 'items-center')}>
        {visiveis.length > 1 && <span aria-hidden className={cn('absolute left-3 w-px bg-[#E1E7F8]', i === 0 ? 'top-1/2 bottom-0' : i === visiveis.length - 1 ? 'top-0 bottom-1/2' : 'inset-y-0')} />}
        <span className="relative z-10 shrink-0"><PontoStatus situacao={item.situacao} /></span>
        <span className={cn('min-w-0', linhaUnica ? 'flex flex-1 flex-col gap-1' : caixa ? 'flex flex-wrap items-center gap-x-3' : 'space-y-1 py-1')}>
          <span className={cn(caixa ? 'inline' : 'block', 'text-xs leading-4 font-medium', inversa ? 'text-white' : 'text-[#15161F]')}>{item.titulo}{item.destaque && <> - <span style={{ color: item.destaque.cor }}>{item.destaque.texto}</span></>}</span>
          {item.data && <span className={cn(caixa ? 'inline' : 'block', 'text-xs leading-4', inversa ? 'text-white/80' : 'text-[#444655]')}>{item.data}</span>}
        </span>
        {linhaUnica && i === 0 && recolhivel && itens.length > 1 && <button type="button" aria-expanded={aberto} aria-label={aberto ? 'Recolher histórico' : 'Ver histórico completo'} title={aberto ? 'Recolher histórico' : 'Ver histórico completo'} onClick={() => setAberto((v) => !v)}
      className={cn('grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white transition-colors hover:bg-[#F2F4F6] active:scale-95', linhaUnica ? 'text-[var(--edu-p-600)]' : 'mt-1.5 text-[#444655]')}>
      {linhaUnica ? <IconTriangulo className={cn('size-[18px]', aberto && 'rotate-180')} aria-hidden /> : <ChevronDown className={cn('size-[18px] transition-transform', aberto && 'rotate-180')} aria-hidden />}
    </button>}
      </li>)}
    </ol>
    {!linhaUnica && recolhivel && itens.length > 1 && <button type="button" aria-expanded={aberto} aria-label={aberto ? 'Recolher histórico' : 'Ver histórico completo'} title={aberto ? 'Recolher histórico' : 'Ver histórico completo'} onClick={() => setAberto((v) => !v)}
      className={cn('grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[#444655] transition-colors hover:bg-[#F2F4F6] active:scale-95', caixa ? 'mt-0.5' : 'mt-1.5')}>
      <ChevronDown className={cn('size-[18px] transition-transform', aberto && 'rotate-180')} aria-hidden />
    </button>}
  </div>
}
