import { useMemo, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import IconEditar from '~icons/material-symbols/edit-rounded'
import IconTransmissao from '~icons/material-symbols/campaign-outline-rounded'
import { BotaoContorno } from '../../design-system/componentes/desempenho-conteudo'
import { AbasM3 } from '../../design-system/componentes/abas-m3'
import { BotaoIcone } from '../../design-system/componentes/acoes'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { BarraBusca } from '../../design-system/componentes/busca-educaui'
import { Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { AreaMensagensVazia, TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import { ItemMensagemCentral } from '../../design-system/componentes/mensagens-lista'
import { GavetaGerenciarOperadores } from '../componentes/gerenciar-gestor'
import { TelaCentral } from '../componentes/tela-central'
import { useEstadoGestor } from '../dados/estado-gestor'
import type { TicketGestor } from '../dados/gestor'
import { rotasCentral } from '../rotas'

// Mensagens do operador, vistas pelo Gestor (app real: coordenador/mensagens_operador; homolog /coordenador/painel/operadores/:id/mensagens),
// abertas pelo cartão do operador. Barra lateral: "← Atendimentos" (volta para a aba Operadores), o operador com as etiquetas dos setores e o
// lápis de editar (abre o Gerenciar operadores já no operador), a busca, as abas Em atendimento e Resolvidas e a lista; a conversa abre o ticket.
// Operador sem setor: o aviso "Operador sem setor" do app.

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const resolvido = (t: TicketGestor) => t.status === 'resolvido' || t.status === 'fechado'

export default function MensagensOperadorGestor() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { tickets, operadores: operadoresGestor } = useEstadoGestor()
  const [editar, setEditar] = useState(false)
  const [aba, setAba] = useState<'abertas' | 'resolvidas'>('abertas')
  const [busca, setBusca] = useState('')
  const operador = operadoresGestor.find((o) => o.id === params.get('id'))
  const lista = useMemo(() => !operador ? [] : tickets.filter((t) => t.operador === operador.nome && (aba === 'resolvidas') === resolvido(t)
    && (!busca.trim() || normalizar(t.requisitante).includes(normalizar(busca.trim())))), [tickets, operador, aba, busca])
  if (!operador) return <Navigate to={rotasCentral.gestorAcompanhamento} replace />

  return <TelaCentral ativo="acompanhamento" subperfil="gestor">
    <aside aria-label="Atendimentos do operador" className="flex w-[clamp(432px,37.6vw,542px)] shrink-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-4 border-b border-[#E1E7F8] px-4 py-3">
        <BotaoIcone rotulo="Voltar para o acompanhamento" tamanho="medio" onClick={() => navigate(`${rotasCentral.gestorAcompanhamento}?aba=operadores`)} icone={<IconVoltar aria-hidden />} />
        <h1 className="text-lg leading-6 !font-medium !text-[#15161F]">Atendimentos</h1>
      </div>
      <div className="flex items-start gap-4 px-4 pt-6">
        <AvatarEdu tamanho="bg" tipo="usuario" />
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[22px] leading-7 font-medium text-[#15161F]">{operador.nome}</p>
          <div className="flex flex-wrap items-center gap-2">
            {operador.setores.map((s) => <Etiqueta key={s.setor} esquema="marca" tamanho="md" className="!font-normal">{s.setor}</Etiqueta>)}
            <BotaoIcone rotulo="Editar setores do operador" tamanho="pequeno" onClick={() => setEditar(true)} icone={<IconEditar aria-hidden />} />
          </div>
        </div>
      </div>
      {operador.setores.length === 0
        ? <div className="m-4 rounded-xl border border-[#E1E7F8] p-4"><p className="text-base leading-6 font-medium text-[#15161F]">Operador sem setor</p><p className="text-sm leading-5 text-[#444655]">Este operador ainda não está vinculado a nenhum setor. Use o ícone de editar ao lado do nome para vincular um setor.</p></div>
        : <>
          <div className="px-4 pt-6 pb-2"><BarraBusca valor={busca} onChange={setBusca} placeholder="Buscar conversa" className="h-10" /></div>
          <AbasM3 abas={[{ id: 'abertas', rotulo: 'Em atendimento' }, { id: 'resolvidas', rotulo: 'Resolvidas' }]} valor={aba} onChange={(v) => setAba(v as typeof aba)} rolavel rotulo="Conversas do operador" className="bg-white" />
          <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
            <div className="px-4 pt-4 pb-1"><TituloListaConversas titulo="Conversas" numero={lista.length} semRecuo /></div>
            {lista.length === 0
              ? <p className="px-4 py-6 text-center text-sm leading-5 text-[#444655]">Nenhuma conversa encontrada</p>
              : lista.map((t) => <ItemMensagemCentral key={t.id} desktop nome={t.requisitante} protocolo={`#${t.id} • ${t.setor} (${t.entidade})`} assunto={t.mensagem} hora={t.data}
                situacao={resolvido(t) ? 'resolvido' : undefined} onClick={() => navigate(`${rotasCentral.gestorTicket}?id=${t.id}&operador=${operador.id}`)} />)}
          </div>
        </>}
      <div className="mt-auto shrink-0 border-t border-[#E1E7F8] p-4"><BotaoContorno icone={<IconTransmissao aria-hidden />} onClick={() => navigate(`${rotasCentral.gestorTransmissoes}?operador=${operador.id}`)} className="w-full">Lista de transmissão</BotaoContorno></div>
    </aside>
    <main className="flex min-w-0 flex-1 flex-col px-8 py-6"><AreaMensagensVazia ilustracao="vazio-conversa" /></main>
    <GavetaGerenciarOperadores aberto={editar} onFechar={() => setEditar(false)} operadorInicial={operador.id} />
  </TelaCentral>
}
