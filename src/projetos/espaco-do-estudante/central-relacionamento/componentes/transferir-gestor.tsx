import { useState } from 'react'
import { CampoTextoLongo } from '../../design-system/componentes/campos'
import { ModalDesktop } from '../../design-system/componentes/modais-extras'
import { CamposEntidadeUnidade } from '../../design-system/componentes/campos-entidade-unidade'
import { CampoSuspenso, OpcaoSuspensa } from '../../design-system/componentes/requerimentos-novo'
import { entidadesDR, unidades } from '../dados/unidades'
import type { SetorAtendimento } from '../dados/conversas'
import { setoresAtendimento } from '../dados/destinatarios'
import { useEstadoGestor } from '../dados/estado-gestor'
import type { TicketGestor } from '../dados/gestor'
import { BotaoRodape } from './gavetas'
import { BlocoSolicitante } from './ticket-gestor'

// Transferir conversa pelo Gestor (app real: coordenador/ticket/transferencia/coordenador_transferencia_modal.dart; homolog): modal de 570 com o
// solicitante, "Setor para transferência", "Operador" (os operadores do setor e "Sem operador": o chamado sai da EducaIA e volta para a fila do
// setor) e Mensagem. No mesmo setor, o operador de destino é obrigatório. Ao salvar: "Conversa transferida".

const semOperador = 'Sem operador'

export function ModalTransferirGestor({ ticket, onFechar, onTransferir, dr }: { ticket: TicketGestor | null; onFechar: () => void; onTransferir: (setor: SetorAtendimento, operador?: string) => void; dr?: boolean }) {
  return <ModalDesktop aberto={!!ticket} onFechar={onFechar} titulo="Transferir conversa" tamanho="grande" className="flex max-h-[calc(100vh-160px)] flex-col gap-6 overflow-y-auto">
    {ticket && <Formulario key={ticket.id} ticket={ticket} onTransferir={onTransferir} dr={dr} />}
  </ModalDesktop>
}

function Formulario({ ticket, onTransferir, dr }: { ticket: TicketGestor; onTransferir: (setor: SetorAtendimento, operador?: string) => void; dr?: boolean }) {
  const { operadores: operadoresGestor } = useEstadoGestor()
  const [entidade, setEntidade] = useState<string>()
  const [unidade, setUnidade] = useState<string>()
  const [setor, setSetor] = useState<SetorAtendimento>()
  const [operador, setOperador] = useState<string>()
  const [mensagem, setMensagem] = useState('')
  const operadores = setor ? operadoresGestor.filter((o) => o.ativo && o.setores.some((s) => s.setor === setor) && o.nome !== ticket.operador) : []
  const mesmoSetor = setor === ticket.setor
  const pronto = !!setor && (!mesmoSetor || (!!operador && operador !== semOperador)) && mensagem.trim() !== ''
  return <>
    <BlocoSolicitante ticket={ticket} />
    <div className="flex flex-col gap-3">
      {dr && <CamposEntidadeUnidade entidades={entidadesDR} unidades={unidades} entidade={entidade} onEntidade={setEntidade} unidade={unidade} onUnidade={setUnidade} />}
      <h3 className="text-base leading-6 !font-medium !text-[#15161F]">Setor para transferência</h3>
      <CampoSuspenso rotulo="Setor para transferência" valor={setor} placeholder="Selecione">
        {(fechar) => setoresAtendimento.map((s) => <OpcaoSuspensa key={s} rotulo={s} selecionada={s === setor} onClick={() => { setSetor(s); setOperador(undefined); fechar() }} />)}
      </CampoSuspenso>
      <CampoSuspenso rotulo="Operador" valor={operador} placeholder="Operador" rotuloFlutuante desabilitado={!setor}>
        {(fechar) => [...(mesmoSetor ? [] : [semOperador]), ...operadores.map((o) => o.nome)].map((n) => <OpcaoSuspensa key={n} rotulo={n} selecionada={n === operador} onClick={() => { setOperador(n); fechar() }} />)}
      </CampoSuspenso>
      {mesmoSetor && <p className="text-xs leading-4 text-[#444655]">Para transferir no mesmo setor, informe o operador de destino.</p>}
      {operador === semOperador && <p className="text-xs leading-4 text-[#444655]">Sem operador, o chamado sai da EducaIA e volta para a fila do setor.</p>}
      <CampoTextoLongo rotulo="Mensagem" valor={mensagem} onChange={setMensagem} placeholder="Digite aqui..." limite={300} rotuloFixo />
    </div>
    <div className="flex"><BotaoRodape cheio desativado={!pronto} onClick={() => setor && onTransferir(setor, operador === semOperador ? undefined : operador)}>Salvar</BotaoRodape></div>
  </>
}
