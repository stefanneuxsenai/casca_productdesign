import { useState } from 'react'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconBaixo from '~icons/material-symbols/keyboard-arrow-down-rounded'
import IconCima from '~icons/material-symbols/keyboard-arrow-up-rounded'
import { EtapaRequerimento } from './etapa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { AcordeaoPeriodo, CartaoMarcavel } from '../../design-system/componentes/requerimentos-servico'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarRascunho, ucsRequerimento, useRascunhoRequerimento } from './novo'
// Unidades curriculares do requerimento (Figma ↳ Requerimento - NOVO: vazio 54386, com 2 marcadas 54417 e 55198): busca, "Unidades Curriculares Selecionadas"
// com o contador N/12 e a lista das marcadas por período, os acordeões Período 1 a 3 com "Selecionar todas as UCs" e uma caixa por UC, e Salvar (cinza até
// marcar alguma). Voltar descarta o que não foi salvo. Endereço: /requerimentos/novo/ucs
const semAcento = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
export default function UcsRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const [sel, setSel] = useState<string[]>(r.ucs)
  const [busca, setBusca] = useState('')
  const [resumo, setResumo] = useState(false)
  const [abertos, setAbertos] = useState<number[]>([1])
  const voltar = () => navegar(`${rotasEstudante.requerimentoInformacoes}?p=1`, 'sair')
  const termo = semAcento(busca.trim())
  const periodos = [1, 2, 3]
  const alternar = (p: number) => setAbertos((a) => (a.includes(p) ? a.filter((x) => x !== p) : [...a, p]))
  const marcarTodas = (p: number, v: boolean) => { const ids = ucsRequerimento.filter((u) => u.periodo === p).map((u) => u.id); setSel((s) => (v ? [...new Set([...s, ...ids])] : s.filter((x) => !ids.includes(x)))) }
  return <>
    <EtapaRequerimento conteudoClassName="bg-white"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" disabled={sel.length === 0} onClick={() => { atualizarRascunho({ ucs: sel }); voltar() }} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Salvar</button></div>}>
      <BarraTopoApp titulo="Unidades curriculares" cor="branca" onVoltar={voltar} />
      <div className="flex flex-col px-4">
        <div className="pt-2 pb-2"><label className="flex h-10 items-center gap-3 rounded-full bg-[#E8EDF2] px-4"><IconBusca className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden /><input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar" aria-label="Buscar unidade curricular" className="min-w-0 flex-1 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#444655] [&::-webkit-search-cancel-button]:hidden" /></label></div>
        <div className="border-b border-[#E1E7F8] pb-2">
          <button type="button" onClick={() => setResumo((v) => !v)} aria-expanded={resumo} className="flex h-10 w-full items-center gap-2 text-left text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span className="flex-1">Unidades Curriculares Selecionadas</span>
            <span className={`rounded-full px-2 py-0.5 text-xs leading-4 font-medium ${sel.length ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#E1E7F8] text-[#444655]'}`}>{sel.length}/{ucsRequerimento.length}</span>{resumo ? <IconCima className="size-6 text-[var(--edu-p-600)]" aria-hidden /> : <IconBaixo className="size-6 text-[var(--edu-p-600)]" aria-hidden />}</button>
          {resumo && periodos.map((p) => { const m = ucsRequerimento.filter((u) => u.periodo === p && sel.includes(u.id)); return m.length === 0 ? null : <div key={p} className="flex flex-col gap-1 pb-2"><p className="text-xs leading-4 font-bold tracking-[0.4px] text-[#444655]">PERÍODO {p}</p><ul className="border-l-[3px] border-[#E1E7F8] pl-2">{m.map((u) => <li key={u.id} className="text-xs leading-5 tracking-[0.4px] text-[#444655]">• {u.nome}</li>)}</ul></div> })}
        </div>
        {periodos.map((p) => {
          const todas = ucsRequerimento.filter((u) => u.periodo === p)
          const visiveis = todas.filter((u) => !termo || semAcento(u.nome).includes(semAcento(termo)))
          if (termo && visiveis.length === 0) return null
          return <AcordeaoPeriodo key={p} rotulo={`Período ${p}`} aberto={!!termo || abertos.includes(p)} onClick={() => alternar(p)}>
            {!termo && <CartaoMarcavel rotulo="Selecionar todas as UCs" marcado={todas.every((u) => sel.includes(u.id))} onChange={(v) => marcarTodas(p, v)} />}
            {visiveis.map((u) => <CartaoMarcavel key={u.id} rotulo={u.nome} marcado={sel.includes(u.id)} onChange={(v) => setSel((s) => (v ? [...s, u.id] : s.filter((x) => x !== u.id)))} />)}
          </AcordeaoPeriodo>
        })}
      </div>
    </EtapaRequerimento>
  </>
}