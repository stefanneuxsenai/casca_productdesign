import { useState } from 'react'
import { EtapaRequerimento } from './etapa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { CartaoMarcavel } from '../../design-system/componentes/requerimentos-servico'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarRascunho, dadosCadastrais, tiposDocumento, useRascunhoRequerimento } from './novo'
// Dados cadastrais da Alteração Cadastral (Figma ↳ Requerimento - NOVO: seleção 54286 e folha "Tipos de Documento" 54346): "Dados Cadastrais Selecionados" com o
// contador N/9, uma caixa por dado e Salvar (cinza até marcar algum). Marcar "Documento" abre a folha com os tipos (todos marcados; Salvar exige ao menos um).
// Voltar descarta o que não foi salvo. Endereço: /requerimentos/novo/dados
export default function DadosCadastraisRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const [sel, setSel] = useState<string[]>(r.dados)
  const [docs, setDocs] = useState<string[]>(r.documentos.length ? r.documentos : tiposDocumento)
  const [folha, setFolha] = useState(false)
  const voltar = () => navegar(`${rotasEstudante.requerimentoInformacoes}?p=1`, 'sair')
  const alternar = (d: string, v: boolean) => {
    if (d === 'Documento') { if (v) setFolha(true); else setSel((s) => s.filter((x) => x !== d)); return }
    setSel((s) => (v ? [...s, d] : s.filter((x) => x !== d)))
  }
  return <>
    <EtapaRequerimento conteudoClassName="bg-white"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" disabled={sel.length === 0} onClick={() => { atualizarRascunho({ dados: dadosCadastrais.filter((d) => sel.includes(d)), documentos: sel.includes('Documento') ? docs : [] }); voltar() }} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Salvar</button></div>}>
      <BarraTopoApp titulo="Dados Cadastrais" cor="branca" onVoltar={voltar} />
      <div className="flex items-center justify-between gap-2 border-b border-[#E1E7F8] px-4 py-3 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>Dados Cadastrais Selecionados</span>
        <span className={`rounded-full px-2 py-0.5 text-xs leading-4 font-medium ${sel.length ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#E1E7F8] text-[#444655]'}`}>{sel.length}/{dadosCadastrais.length}</span></div>
      <div className="flex flex-col gap-2 p-4">{dadosCadastrais.map((d) => <CartaoMarcavel key={d} rotulo={d} marcado={sel.includes(d)} onChange={(v) => alternar(d, v)} />)}</div>
    <FolhaModal aberto={folha} onFechar={() => setFolha(false)} titulo="Tipos de Documento" rotulo="Tipos de Documento" divisoria className="rounded-t-2xl"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" disabled={docs.length === 0} onClick={() => { setSel((s) => (s.includes('Documento') ? s : [...s, 'Documento'])); setFolha(false) }} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Salvar</button></div>}>
      <div className="flex flex-col gap-1 px-4 py-3">{tiposDocumento.map((t) => <label key={t} className="flex cursor-pointer items-center justify-between py-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">{t}
        <input type="checkbox" checked={docs.includes(t)} onChange={(e) => setDocs((s) => (e.target.checked ? [...s, t] : s.filter((x) => x !== t)))} aria-label={t} className="size-5 accent-[var(--edu-p-600)]" /></label>)}</div>
    </FolhaModal>
    </EtapaRequerimento>
  </>
}