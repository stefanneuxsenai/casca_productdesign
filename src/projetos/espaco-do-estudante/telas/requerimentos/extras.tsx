import { useState } from 'react'
import IconRecolher from '~icons/material-symbols/keyboard-arrow-up-rounded'
import IconVoltarCirculo from '~icons/material-symbols/chevron-left-rounded'
import { Switch } from '@/components/ui/switch'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { EtapaRequerimento } from './etapa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CartaoMarcavel } from '../../design-system/componentes/requerimentos-servico'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarRascunho, extraListarUcs, extrasPrincipais, informacoesExtras, subextraChave, subextrasUcs, useRascunhoRequerimento } from './novo'
// Informações extras do Atestado de Frequência e da Declaração de Matrícula (homolog; sem quadro no Figma): "Indique que outras
// informações você gostaria de adicionar", uma caixa por opção (Turno, Listar Ucs disponíveis, CH Cursada, Dias da Semana e Horários,
// Dias de Início e Termino do Curso), o contador "N/5" e "Salvar". "Listar Ucs disponíveis" abre as subopções Nota e Frequência
// (interruptores). No desktop o contador recolhe a lista dos selecionados. Voltar descarta o que não foi salvo.
// Endereço: /requerimentos/novo/extras
export default function ExtrasRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const [sel, setSel] = useState<string[]>(r.extras)
  const [recolhida, setRecolhida] = useState(false)
  const voltar = () => navegar(`${rotasEstudante.requerimentoInformacoes}?p=1`, 'sair')
  const principais = extrasPrincipais(sel)
  // Subopções só valem com "Listar Ucs disponíveis" marcado
  const salvar = () => { atualizarRascunho({ extras: sel.filter((e) => informacoesExtras.includes(e) || (sel.includes(extraListarUcs) && subextrasUcs.some((s) => subextraChave(s) === e))) }); voltar() }
  const alternar = (e: string, v: boolean) => setSel((s) => (v ? [...s, e] : s.filter((x) => x !== e)))
  const cartao = (e: string) => e === extraListarUcs && sel.includes(e)
    ? <div key={e} className="overflow-hidden rounded-lg border border-[var(--edu-p-600)] bg-white">
        <CartaoMarcavel rotulo={e} marcado onChange={(v) => alternar(e, v)} className={cn('rounded-none border-0 border-b border-[#E1E7F8]', !modoMobile && '!py-2.5')} />
        <div className="flex flex-col gap-3 px-4 py-3">
          <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Indique que outras informações você gostaria de adicionar para as UCs</p>
          {subextrasUcs.map((s) => <label key={s} className="flex items-center justify-between gap-3 text-base leading-6 tracking-[0.5px] text-[#15161F]"><span>{s}<span className="block text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{s === 'Nota' ? 'Visualize as notas obtidas' : 'Visualize sua presença nas aulas'}</span></span>
            <Switch checked={sel.includes(subextraChave(s))} onCheckedChange={(v) => alternar(subextraChave(s), v)} aria-label={s} /></label>)}
        </div>
      </div>
    : <CartaoMarcavel key={e} rotulo={e} marcado={sel.includes(e)} onChange={(v) => alternar(e, v)} className={!modoMobile ? '!py-2.5' : undefined} />
  const lista = <div className="flex flex-col gap-2 p-4">{informacoesExtras.map(cartao)}</div>
  return <>
    <EtapaRequerimento conteudoClassName="bg-white"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" onClick={salvar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Salvar</button></div>}>
      {modoMobile ? <BarraTopoApp titulo="Informações extras" cor="branca" onVoltar={voltar} />
        : <div data-barra-topo className="sticky top-0 z-20 flex h-[61px] items-center gap-3 border-b border-[#E1E7F8] bg-white px-4">
          <button type="button" aria-label="Voltar" onClick={voltar} className="grid size-9 place-items-center rounded-full border border-[#E1E7F8] text-[var(--edu-p-600)] hover:bg-[var(--edu-p-100)]"><IconVoltarCirculo className="size-6" aria-hidden /></button>
          <h1 className="text-base leading-6 !font-bold !text-[#15161F]">Novo requerimento</h1></div>}
      {!modoMobile && <div className="flex flex-col gap-3 px-4 pt-5"><h2 className="text-[22px] leading-7 !font-normal !text-[#15161F]">Informações extras</h2></div>}
      {modoMobile ? <>
        <div className="flex flex-col gap-1 border-b border-[#E1E7F8] px-4 py-3">
          <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Indique que outras informações você gostaria de adicionar</p>
          <p role="status" className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{principais.length} de {informacoesExtras.length} informações extras selecionadas</p>
        </div>
        {lista}
      </> : <>
        <div className="mt-3 border-b border-[#E1E7F8] px-4 pb-3">
          <div className="flex items-center justify-between"><span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Informações Extras Selecionadas</span>
            <button type="button" aria-expanded={!recolhida} aria-label={recolhida ? 'Mostrar selecionadas' : 'Recolher selecionadas'} onClick={() => setRecolhida((v) => !v)} className="flex items-center gap-1"><span role="status" className="rounded-full bg-[var(--edu-p-600)] px-2.5 py-0.5 text-sm leading-5 font-medium text-white">{principais.length}/{informacoesExtras.length}</span><IconRecolher className={cn('size-6 text-[#757687] transition-transform', recolhida && 'rotate-180')} aria-hidden /></button></div>
          {!recolhida && principais.length > 0 && <ul className="mt-2 ml-1 border-l-[3px] border-[#E1E7F8] pl-2">{principais.map((e) => <li key={e} className="py-0.5 text-sm leading-5 tracking-[0.25px] text-[#444655]">• {e}</li>)}</ul>}
        </div>
        {lista}
      </>}
    </EtapaRequerimento>
  </>
}
