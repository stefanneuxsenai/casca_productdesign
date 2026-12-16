import { useState } from 'react'
import IconRecolher from '~icons/material-symbols/keyboard-arrow-up-rounded'
import IconVoltarCirculo from '~icons/material-symbols/chevron-left-rounded'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { EtapaRequerimento } from './etapa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CartaoMarcavel } from '../../design-system/componentes/requerimentos-servico'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarRascunho, informacoesExtras, useRascunhoRequerimento } from './novo'
// Informações extras do Atestado de Frequência e da Declaração de Matrícula (app: informacoes_extras_matricula_widget; sem quadro no
// Figma): "Indique que outras informações você gostaria de adicionar", uma caixa por opção, o contador "N de M informações extras
// selecionadas" e "Salvar informações extras selecionadas e voltar". Voltar descarta o que não foi salvo.
// Endereço: /requerimentos/novo/extras
export default function ExtrasRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const [sel, setSel] = useState<string[]>(r.extras)
  const [recolhida, setRecolhida] = useState(false)
  const voltar = () => navegar(`${rotasEstudante.requerimentoInformacoes}?p=1`, 'sair')
  const salvar = () => { atualizarRascunho({ extras: informacoesExtras.filter((e) => sel.includes(e)) }); voltar() }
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
        <p role="status" className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{sel.length} de {informacoesExtras.length} informações extras selecionadas</p>
      </div>
      <div className="flex flex-col gap-2 p-4">{informacoesExtras.map((e) => <CartaoMarcavel key={e} rotulo={e} marcado={sel.includes(e)} onChange={(v) => setSel((s) => (v ? [...s, e] : s.filter((x) => x !== e)))} />)}</div>
      </> : <>
        <div className="mt-3 flex items-center justify-between border-b border-[#E1E7F8] px-4 pb-3"><span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Informações Extras Selecionadas</span>
          <button type="button" aria-expanded={!recolhida} aria-label={recolhida ? 'Expandir lista' : 'Recolher lista'} onClick={() => setRecolhida((v) => !v)} className="flex items-center gap-1"><span role="status" className="rounded-full bg-[var(--edu-p-600)] px-2.5 py-0.5 text-sm leading-5 font-medium text-white">{sel.length}/{informacoesExtras.length}</span><IconRecolher className={cn('size-6 text-[#757687] transition-transform', recolhida && 'rotate-180')} aria-hidden /></button></div>
        {!recolhida && <div className="flex flex-col gap-2 p-4">{informacoesExtras.map((e) => <CartaoMarcavel key={e} rotulo={e} marcado={sel.includes(e)} onChange={(v) => setSel((s) => (v ? [...s, e] : s.filter((x) => x !== e)))} />)}</div>}
      </>}
    </EtapaRequerimento>
  </>
}
