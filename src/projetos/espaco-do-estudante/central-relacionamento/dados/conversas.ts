// Conversas mockadas do Operador (nomes fictícios; campos como no app real: CentralAtendimentoChamadoResumoDto e AtendimentoStatusEnum).
// Seções da barra lateral (SecaoConversaEnum): Em atendimento, Em fila e Resolvidas.

export type StatusAtendimento = 'aberto' | 'em_atendimento' | 'encerramento_solicitado' | 'aguardando_retorno' | 'resolvido' | 'fechado'
export type SecaoConversa = 'em-atendimento' | 'em-fila' | 'resolvidas'
export type SetorAtendimento = 'Financeiro' | 'Pedagógico' | 'Secretaria' | 'Supervisão'

export type ConversaOperador = {
  id: number
  solicitante: string
  setor: SetorAtendimento
  entidade: 'SESI' | 'SENAI'
  /** Última mensagem ou descrição do chamado (pílula da linha). */
  mensagem: string
  status: StatusAtendimento
  transferido?: boolean
  naoLidas?: number
  /** Data e hora da última interação: hoje mostra só a hora (como o app). */
  quando: string
}

export const secoesConversa: { id: SecaoConversa; rotulo: string }[] = [
  { id: 'em-atendimento', rotulo: 'Em atendimento' },
  { id: 'em-fila', rotulo: 'Em fila' },
  { id: 'resolvidas', rotulo: 'Resolvidas' },
]

export const secaoDe = (s: StatusAtendimento): SecaoConversa => s === 'aberto' ? 'em-fila' : s === 'resolvido' || s === 'fechado' ? 'resolvidas' : 'em-atendimento'

/** Etiqueta da linha, na ordem do app: Resolvido, Transferência ou Em fila. */
export const situacaoDe = (c: ConversaOperador) => c.status === 'resolvido' || c.status === 'fechado' ? 'resolvido' as const : c.transferido ? 'transferencia' as const : c.status === 'aberto' ? 'em-fila' as const : undefined

export const identificacaoDe = (c: ConversaOperador) => `#${c.id} • ${c.setor} (${c.entidade})`

// Dados da gaveta "Detalhes do atendimento" (matrícula, turma e assunto), derivados do mock para não repetir em cada conversa.
const assuntoPorSetor: Record<SetorAtendimento, string> = { Financeiro: 'Boletos', Pedagógico: 'Notas e frequência', Secretaria: 'Documentos', Supervisão: 'Ouvidoria' }
const turmaPorEntidade = { SENAI: 'Técnico em Eletromecânica 2026/1 INT1', SESI: 'Ensino Médio 2026 - 2ª série A' } as const
export const detalhesDe = (c: ConversaOperador) => ({
  matricula: String(2300000 + c.id * 137),
  turma: turmaPorEntidade[c.entidade],
  assunto: assuntoPorSetor[c.setor],
})

/** Status da conversa na gaveta de detalhes (do mais recente para o mais antigo), como a linha do tempo do app. */
export function linhaDoTempoDe(c: ConversaOperador, operador: string) {
  const data = c.quando.includes('/') ? c.quando.replace(' ', ' às ') : `Hoje às ${c.quando}`
  const itens: { titulo: string; data: string; situacao: 'concluida' | 'atual' }[] = []
  if (c.status === 'resolvido') itens.push({ titulo: 'Atendimento resolvido', data, situacao: 'atual' })
  if (c.status === 'fechado') itens.push({ titulo: 'Chamado encerrado por inatividade', data, situacao: 'atual' })
  if (c.status === 'encerramento_solicitado' || c.status === 'resolvido') itens.push({ titulo: `Finalização solicitada por ${operador}`, data, situacao: 'concluida' })
  if (c.status !== 'aberto') itens.push({ titulo: `Operador assumiu o atendimento por ${operador}`, data, situacao: 'concluida' })
  if (c.transferido) itens.push({ titulo: `Transferência para setor ${c.setor}`, data, situacao: 'concluida' })
  itens.push({ titulo: `Chamado aberto pelo solicitante por ${c.solicitante}`, data, situacao: 'concluida' })
  itens[0].situacao = 'atual'
  return itens
}

export const conversasOperador: ConversaOperador[] = [
  { id: 71, solicitante: 'Amanda Ribeiro Costa', setor: 'Pedagógico', entidade: 'SENAI', mensagem: 'Dúvida sobre a recuperação de Matemática', status: 'em_atendimento', naoLidas: 2, quando: '13:53' },
  { id: 17, solicitante: 'Juliana Prado Moreira', setor: 'Financeiro', entidade: 'SESI', mensagem: 'Qual foi o meu último boleto gerado?', status: 'em_atendimento', quando: '13:31' },
  { id: 50, solicitante: 'Carolina Vargas Teixeira', setor: 'Financeiro', entidade: 'SESI', mensagem: 'Pagamento em duplicidade', status: 'aguardando_retorno', quando: '14/12/2026 15:22' },
  { id: 40, solicitante: 'Diego Martins Valente', setor: 'Pedagógico', entidade: 'SENAI', mensagem: 'Troca de turma no próximo semestre', status: 'em_atendimento', transferido: true, quando: '11/12/2026 17:44' },
  { id: 6, solicitante: 'Vanessa Duarte de Souza', setor: 'Pedagógico', entidade: 'SENAI', mensagem: 'Declaração de matrícula para estágio', status: 'em_atendimento', quando: '10/12/2026 14:15' },
  { id: 49, solicitante: 'Carolina Vargas Teixeira', setor: 'Financeiro', entidade: 'SESI', mensagem: 'Preciso da segunda via do boleto', status: 'encerramento_solicitado', quando: '09/12/2026 10:02' },
  { id: 41, solicitante: 'Gabriel Henrique Pereira', setor: 'Secretaria', entidade: 'SENAI', mensagem: 'Atualização do endereço cadastrado', status: 'em_atendimento', quando: '08/12/2026 16:40' },
  { id: 31, solicitante: 'Carolina Vargas Teixeira', setor: 'Pedagógico', entidade: 'SENAI', mensagem: 'Listagem de boletos em aberto', status: 'em_atendimento', transferido: true, quando: '05/12/2026 09:18' },
  { id: 88, solicitante: 'Rafael Nunes Almeida', setor: 'Secretaria', entidade: 'SENAI', mensagem: 'Como emitir o histórico escolar?', status: 'aberto', quando: '14:05' },
  { id: 87, solicitante: 'Beatriz Lopes Fagundes', setor: 'Financeiro', entidade: 'SESI', mensagem: 'Desconto para irmãos', status: 'aberto', quando: '13:58' },
  { id: 86, solicitante: 'Thiago Rocha Lima', setor: 'Pedagógico', entidade: 'SENAI', mensagem: 'Faltas lançadas incorretamente', status: 'aberto', transferido: true, quando: '13:40' },
  { id: 85, solicitante: 'Larissa Campos Silveira', setor: 'Supervisão', entidade: 'SESI', mensagem: 'Reclamação sobre o transporte escolar', status: 'aberto', quando: '12:22' },
  { id: 84, solicitante: 'Mateus Ferreira Gomes', setor: 'Secretaria', entidade: 'SENAI', mensagem: 'Trancamento de matrícula', status: 'aberto', quando: '11:47' },
  { id: 12, solicitante: 'Patrícia Mendes Rocha', setor: 'Financeiro', entidade: 'SESI', mensagem: 'Boleto vencido', status: 'resolvido', quando: '02/12/2026 11:10' },
  { id: 9, solicitante: 'Lucas Andrade Pires', setor: 'Secretaria', entidade: 'SENAI', mensagem: 'Carteirinha de estudante', status: 'fechado', quando: '28/11/2026 15:35' },
  { id: 4, solicitante: 'Fernanda Castro Bueno', setor: 'Pedagógico', entidade: 'SENAI', mensagem: 'Calendário de provas', status: 'resolvido', quando: '25/11/2026 08:50' },
]
