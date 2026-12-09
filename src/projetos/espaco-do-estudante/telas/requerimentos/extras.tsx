import { useState } from 'react'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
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
  const voltar = () => navegar(`${rotasEstudante.requerimentoInformacoes}?p=1`, 'sair')
  const salvar = () => { atualizarRascunho({ extras: informacoesExtras.filter((e) => sel.includes(e)) }); voltar() }
  return <>
    {!modoMobile && <PageHeader title="Novo requerimento · Informações extras" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" onClick={salvar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Salvar</button></div>}>
      <BarraTopoApp titulo="Informações extras" cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-1 border-b border-[#E1E7F8] px-4 py-3">
        <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Indique que outras informações você gostaria de adicionar</p>
        <p role="status" className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{sel.length} de {informacoesExtras.length} informações extras selecionadas</p>
      </div>
      <div className="flex flex-col gap-2 p-4">{informacoesExtras.map((e) => <CartaoMarcavel key={e} rotulo={e} marcado={sel.includes(e)} onChange={(v) => setSel((s) => (v ? [...s, e] : s.filter((x) => x !== e)))} />)}</div>
    </TelaMobile>
  </>
}
