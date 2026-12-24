import { useState } from 'react'
import { CampoTextoLongo, EnvioArquivo } from '../../design-system/componentes/campos'
import { CamposEntidadeUnidade } from '../../design-system/componentes/campos-entidade-unidade'
import { CampoSuspenso, OpcaoSuspensa } from '../../design-system/componentes/requerimentos-novo'
import type { ConversaOperador, SetorAtendimento } from '../dados/conversas'
import { setoresAtendimento } from '../dados/destinatarios'
import { useEstadoGestor } from '../dados/estado-gestor'
import { operadorAtual } from '../dados/mensagens'
import { entidadesDR, unidades } from '../dados/unidades'
import { BotaoRodape, CabecalhoSolicitante, GavetaCentral } from './gavetas'

// Transferir conversa (app real: operador/transferir_chamado/transferir_chamado_drawer.dart e shared/transferencia; homolog): gaveta de 570
// com o solicitante (matrícula e turma), "Setor para transferência" (os outros setores), Mensagem (até 300 caracteres), "Inserir Anexo
// (opcional)" e Salvar, ativo com setor e mensagem. Ao salvar, o app avisa "Conversa transferida" e a conversa sai da lista do operador.

const semOperador = 'Sem operador'
export const formatosAnexoCentral = 'doc, docx, rtf, txt, pdf, wps, jpg, jpeg, png, odt, ods, xls, xlsx. Tamanho máximo permitido é de 20 MB'

export function GavetaTransferir({ conversa, onFechar, onTransferir, dr }: { conversa: ConversaOperador | null; onFechar: () => void; onTransferir: (setor: SetorAtendimento, mensagem: string) => void; dr?: boolean }) {
  return <GavetaCentral aberto={!!conversa} onFechar={onFechar} titulo="Transferir conversa">
    {conversa && <Formulario key={conversa.id} conversa={conversa} onTransferir={onTransferir} dr={dr} />}
  </GavetaCentral>
}

function Formulario({ conversa, onTransferir, dr }: { conversa: ConversaOperador; onTransferir: (setor: SetorAtendimento, mensagem: string) => void; dr?: boolean }) {
  const { operadores } = useEstadoGestor()
  const [entidade, setEntidade] = useState<string>()
  const [unidade, setUnidade] = useState<string>()
  const [operador, setOperador] = useState<string>()
  const [setor, setSetor] = useState<SetorAtendimento>()
  const [mensagem, setMensagem] = useState('')
  const operadoresDoSetor = setor ? operadores.filter((o) => o.ativo && o.nome !== operadorAtual.nome && o.setores.some((s) => s.setor === setor)) : []
  const pronto = !!setor && mensagem.trim() !== ''
  return <div className="flex flex-1 flex-col gap-6">
    <CabecalhoSolicitante conversa={conversa} />
    <div className="flex flex-col gap-3">
      {dr && <CamposEntidadeUnidade entidades={entidadesDR} unidades={unidades} entidade={entidade} onEntidade={setEntidade} unidade={unidade} onUnidade={setUnidade} />}
      <h3 className="text-base leading-6 !font-medium !text-[#15161F]">Setor para transferência</h3>
      <CampoSuspenso rotulo="Setor para transferência" valor={setor} placeholder="Selecione">
        {(fechar) => setoresAtendimento.filter((s) => dr || s !== conversa.setor).map((s) => <OpcaoSuspensa key={s} rotulo={s} selecionada={s === setor} onClick={() => { setSetor(s); setOperador(undefined); fechar() }} />)}
      </CampoSuspenso>
      {dr && <CampoSuspenso rotulo="Operador" valor={operador} placeholder="Operador" rotuloFlutuante desabilitado={!setor}>
        {(fechar) => [semOperador, ...operadoresDoSetor.map((o) => o.nome)].map((n) => <OpcaoSuspensa key={n} rotulo={n} selecionada={n === operador} onClick={() => { setOperador(n); fechar() }} />)}
      </CampoSuspenso>}
      <CampoTextoLongo rotulo="Mensagem" valor={mensagem} onChange={setMensagem} placeholder="Digite aqui..." limite={300} rotuloFixo />
    </div>
    <div className="flex flex-col gap-3">
      <h3 className="text-base leading-6 !font-medium !text-[#15161F]">Inserir Anexo (opcional)</h3>
      <EnvioArquivo rotuloBotao="Escolher arquivo" formatos={formatosAnexoCentral} multiplos={false} />
    </div>
    <div className="mt-auto flex pt-2"><BotaoRodape cheio desativado={!pronto} onClick={() => setor && onTransferir(setor, mensagem.trim())}>Salvar</BotaoRodape></div>
  </div>
}
