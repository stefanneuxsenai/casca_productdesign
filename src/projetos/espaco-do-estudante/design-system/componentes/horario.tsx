import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import IconSchedule from '~icons/material-symbols/schedule-outline'
// Seletor de horário do EducaUI (Figma Time pickers → Keyboard picker): cartão branco com raio 28px,
// título 12/16 Medium #444655, hora e minuto em caixas de 96x72 com números 57/64 (campo em foco em Primary Fixed com
// contorno na cor principal), separador ":" e ações Cancelar / OK.
//   formato="24h" (264px de largura) ou "12h" (328px, com o seletor AM/PM em Tertiary #C8502F à direita das caixas).
//   O relógio (Dial picker) fica em `relogio.tsx` (`SeletorRelogio`); `onAlternar` troca o ícone de relógio pelo botão que volta a ele.
// Use dentro de um Dialog ou de uma folha.
const doisDigitos = (n: number) => String(n).padStart(2, '0')
function CaixaNumero({ rotulo, valor, min = 0, max, onChange }: { rotulo: string; valor: number; min?: number; max: number; onChange: (v: number) => void }) {
  const [texto, setTexto] = useState(doisDigitos(valor))
  return <label className="flex flex-col gap-1.5">
    <input inputMode="numeric" aria-label={rotulo} value={texto} maxLength={2}
      onChange={(event) => { const t = event.target.value.replace(/\D/g, '').slice(0, 2); setTexto(t); const n = Number(t); if (t !== '' && n <= max && n >= min) onChange(n) }}
      onBlur={() => { const n = Math.min(max, Math.max(min, Number(texto) || 0)); setTexto(doisDigitos(n)); onChange(n) }}
      onFocus={(event) => event.target.select()}
      className="h-[72px] w-24 rounded-lg bg-[#E1E3E5] text-center text-[57px] leading-[64px] text-[#15161F] outline-none focus:bg-[var(--edu-p-100)] focus:text-[var(--edu-p-1000)] focus:ring-2 focus:ring-primary" />
    <span className="text-xs leading-4 text-[#444655]">{rotulo}</span>
  </label>
}
export function SeletorHorario({ valor = '08:00', onConfirmar, onCancelar, titulo = 'Selecionar horário', formato = '24h', onAlternar }: { valor?: string; onConfirmar: (horario: string) => void; onCancelar?: () => void; titulo?: string; formato?: '12h' | '24h'; onAlternar?: () => void }) {
  const [h0, m0] = valor.split(':').map(Number)
  const [hora, setHora] = useState(h0 || 0)
  const [minuto, setMinuto] = useState(m0 || 0)
  const doze = formato === '12h'
  const periodo: 'AM' | 'PM' = hora >= 12 ? 'PM' : 'AM'
  const mostrada = doze ? (hora % 12 === 0 ? 12 : hora % 12) : hora
  return <div className={cn('rounded-[28px] bg-white shadow-[0_2px_6px_2px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.3)]', doze ? 'w-[328px]' : 'w-[264px]')}>
    <p className="px-6 pt-6 pb-5 text-xs leading-4 font-medium text-[#444655]">{titulo}</p>
    <div className={cn('flex items-start gap-0 px-6', doze ? 'justify-between' : 'justify-center')}>
      <div className="flex items-start">
        <CaixaNumero key={`h${doze}`} rotulo="Hora" valor={mostrada} min={doze ? 1 : 0} max={doze ? 12 : 23} onChange={(n) => setHora(doze ? (n % 12) + (periodo === 'PM' ? 12 : 0) : n)} />
        <span aria-hidden className="w-6 text-center text-[57px] leading-[64px] text-[#15161F]">:</span>
        <CaixaNumero rotulo="Minuto" valor={minuto} max={59} onChange={setMinuto} />
      </div>
      {doze && <div role="radiogroup" aria-label="Período" className="flex h-[72px] w-[52px] flex-col overflow-hidden rounded-lg border border-[#757687] text-sm leading-5 font-medium">
        {(['AM', 'PM'] as const).map((p) => <button key={p} type="button" role="radio" aria-checked={periodo === p} onClick={() => setHora((hora % 12) + (p === 'PM' ? 12 : 0))} className={cn('flex-1 transition-colors', periodo === p ? 'bg-[#C8502F] text-white' : 'bg-[#EAEFF3] text-[#444655] hover:bg-[#E1E3E5]', p === 'AM' && 'border-b border-[#757687]')}>{p}</button>)}
      </div>}
    </div>
    <div className="flex items-center justify-between px-3 pt-5 pb-5">
      {onAlternar
        ? <button type="button" aria-label="Alternar para o relógio" title="Relógio" onClick={onAlternar} className="grid size-10 place-items-center rounded-full text-[#444655] hover:bg-black/5"><IconSchedule className="size-6" /></button>
        : <span className="grid size-10 place-items-center text-[#444655]" aria-hidden><IconSchedule className="size-6" /></span>}
      <div className="flex gap-2 pr-3">
        {onCancelar && <Button type="button" variant="ghost" onClick={onCancelar}>Cancelar</Button>}
        <Button type="button" variant="ghost" onClick={() => onConfirmar(`${doisDigitos(hora)}:${doisDigitos(minuto)}`)}>OK</Button>
      </div>
    </div>
  </div>
}
