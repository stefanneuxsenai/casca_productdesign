import { useState } from 'react'
import { EtapaAjuda } from './etapa'
import { BarraContatoAjuda, CabecalhoCentralAjuda } from '../../design-system/componentes/central-ajuda'
import { FiltroConversas, ItemConversa } from '../../design-system/componentes/central-ajuda-conversa'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { modoMobile } from '@/hooks/use-mobile'
import { origemAjuda } from '../origem-ajuda'
import { filtrarConversas, filtrosLista, totalNaoLidas, useConversas, type FiltroLista } from './conversas'
// Atendimento e Suporte da Central de ajuda (Figma ↳ Central de Ajuda - Novo: 49320 com 5 conversas, 49352 com "Não lidas"
// ligado, menu 49378). Mesmo cabeçalho do FAQ com a aba Atendimento ativa e a busca "Buscar atendimento" (assunto, setor,
// nº e mensagens). "Todas conversas ▾" filtra por Abertas / Resolvidas / Transmissão e "Não lidas" mostra só as com mensagens
// novas. Tocar na conversa abre a conversa (entra pela direita) e zera as novas; o ponto da aba segue as não lidas.
export default function AtendimentoAjuda() {
  const navegar = useNavegarComTransicao()
  const todas = useConversas()
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState<FiltroLista>('todas')
  const [naoLidas, setNaoLidas] = useState(false)
  const lista = filtrarConversas(todas, filtro, naoLidas, busca)
  const filtrando = filtro !== 'todas' || naoLidas || busca.trim().length > 0
  return <>
    <EtapaAjuda conteudoClassName="bg-white" rodape={<BarraContatoAjuda onClick={() => navegar(rotasEstudante.ajudaContato, 'entrar')} />}>
      <CabecalhoCentralAjuda aba="atendimento" onAba={(a) => a === 'faq' && navegar(rotasEstudante.ajuda)} busca={busca} onBusca={setBusca} naoLidas={totalNaoLidas(todas) > 0} onVoltar={() => navegar(origemAjuda() ?? rotasEstudante.inicio, 'sair')} gaveta={!modoMobile} />
      <FiltroConversas rotulo={filtrosLista.find((f) => f.id === filtro)?.rotulo ?? 'Todas conversas'} opcoes={filtrosLista} valor={filtro} onValor={(v) => setFiltro(v as FiltroLista)} naoLidas={naoLidas} onNaoLidas={setNaoLidas} />
      <p className="px-4 pt-1 pb-2 text-xs leading-4 font-medium tracking-[0.5px] text-[#444655]">CONVERSAS <span className="ml-1 font-normal">{lista.length}</span></p>
      {lista.length === 0
        ? <p className="px-4 py-8 text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">{filtrando ? 'Nenhuma conversa encontrada.' : 'Você ainda não tem conversas.'}</p>
        : <div>{lista.map((c) => <ItemConversa key={c.id} avatar={c.avatarLista} titulo={c.assunto} detalhe={c.tipo === 'transmissao' ? `#${c.numero}` : `#${c.numero} • ${c.setor}`} naoLidas={c.naoLidas} quando={c.quando} resolvida={c.status === 'resolvida'} onClick={() => navegar(`${rotasEstudante.atendimentoConversa}?id=${c.id}`, 'entrar')} />)}</div>}
    </EtapaAjuda>
  </>
}
