// Dados mockados do Gestor (nomes fictícios; app real: coordenador/components, CentralAtendimentoChamadoResumoDto e CentralAtendimentoOperadorResumoDto).
// Tickets da tabela "Todos atendimentos" e operadores da aba "Operadores"; os indicadores do painel são calculados a partir deles.
import type { SetorAtendimento, StatusAtendimento } from './conversas'

export type Entidade = 'SENAI' | 'SESI'
export type TicketGestor = {
  id: number
  setor: SetorAtendimento
  entidade: Entidade
  assunto: string
  status: StatusAtendimento
  /** dd/mm/aaaa */
  data: string
  /** Sem operador: o ticket está na fila do setor ou com a EducaIA. */
  operador?: string
  requisitante: string
  mensagem: string
}

export type EntidadeOperacao = Entidade | 'Ambos'
export type StatusOperador = 'online' | 'offline' | 'ausente'
export type OperadorGestor = {
  id: string
  nome: string
  email: string
  setores: { setor: SetorAtendimento; entidade: EntidadeOperacao }[]
  status: StatusOperador
  /** Offline: "Última vez online …" (texto como o app: "há 12 min", "às 09:40", "na quarta"). */
  ultimaVez?: string
  emAtendimento: number
  resolvidos: number
  /** Interruptor do "Gerenciar operadores": desligado, o operador não recebe atendimentos. */
  ativo: boolean
}

export const rotuloStatusTicket: Record<StatusAtendimento, string> = {
  aberto: 'Em fila', em_atendimento: 'Em atendimento', encerramento_solicitado: 'Encerramento solicitado',
  aguardando_retorno: 'Aguardando retorno', resolvido: 'Resolvido', fechado: 'Fechado',
}
export const rotuloStatusOperador: Record<StatusOperador, string> = { online: 'Online', offline: 'Offline', ausente: 'Ausente' }

export const ticketsGestor: TicketGestor[] = [
  { id: 66, setor: 'Secretaria', entidade: 'SENAI', assunto: 'Declaração de matrícula', status: 'resolvido', data: '17/12/2026', operador: 'Karina Rossi Bastos', requisitante: 'Mariana Gomes', mensagem: 'Preciso da declaração de matrícula para o estágio.' },
  { id: 60, setor: 'Secretaria', entidade: 'SENAI', assunto: 'Certificado/Diploma', status: 'em_atendimento', data: '16/12/2026', operador: 'Karina Rossi Bastos', requisitante: 'Nicolas Ferraz', mensagem: 'Quero meu certificado.' },
  { id: 58, setor: 'Secretaria', entidade: 'SENAI', assunto: 'Certificado/Diploma', status: 'resolvido', data: '16/12/2026', operador: 'Karina Rossi Bastos', requisitante: 'Paula Menezes', mensagem: 'Como retiro o diploma?' },
  { id: 54, setor: 'Financeiro', entidade: 'SENAI', assunto: 'Boletos', status: 'encerramento_solicitado', data: '16/12/2026', requisitante: 'Carolina Vargas Teixeira', mensagem: 'Segunda via do boleto de dezembro.' },
  { id: 53, setor: 'Financeiro', entidade: 'SENAI', assunto: 'Dúvidas sobre frequência', status: 'resolvido', data: '15/12/2026', operador: 'Paulo Henrique Souza', requisitante: 'Leonardo Prates', mensagem: 'A frequência influencia o desconto?' },
  { id: 52, setor: 'Secretaria', entidade: 'SENAI', assunto: 'Declaração de matrícula', status: 'encerramento_solicitado', data: '14/12/2026', requisitante: 'Carolina Vargas Teixeira', mensagem: 'Declaração para o transporte.' },
  { id: 51, setor: 'Secretaria', entidade: 'SENAI', assunto: 'Declaração de matrícula', status: 'encerramento_solicitado', data: '14/12/2026', requisitante: 'Carolina Vargas Teixeira', mensagem: 'Declaração com carga horária.' },
  { id: 47, setor: 'Financeiro', entidade: 'SENAI', assunto: 'Declaração IRPF', status: 'encerramento_solicitado', data: '14/12/2026', requisitante: 'Renato Hoffmann', mensagem: 'Preciso do informe para o imposto de renda.' },
  { id: 46, setor: 'Financeiro', entidade: 'SESI', assunto: 'Declaração IRPF', status: 'encerramento_solicitado', data: '14/12/2026', requisitante: 'Renato Hoffmann', mensagem: 'Informe de rendimentos do meu filho.' },
  { id: 45, setor: 'Financeiro', entidade: 'SENAI', assunto: 'Boletos', status: 'aberto', data: '11/12/2026', requisitante: 'Carolina Vargas Teixeira', mensagem: 'Preciso da segunda via do boleto.' },
  { id: 44, setor: 'Secretaria', entidade: 'SENAI', assunto: 'Certificado/Diploma', status: 'aberto', data: '11/12/2026', requisitante: 'Carolina Vargas Teixeira', mensagem: 'Quero solicitar a emissão dos meus certificados.' },
  { id: 40, setor: 'Pedagógico', entidade: 'SENAI', assunto: 'Troca de turma', status: 'em_atendimento', data: '11/12/2026', operador: 'Paulo Henrique Souza', requisitante: 'Diego Martins Valente', mensagem: 'Troca de turma no próximo semestre.' },
  { id: 39, setor: 'Pedagógico', entidade: 'SENAI', assunto: 'Notas e frequência', status: 'em_atendimento', data: '10/12/2026', operador: 'Andressa Damasio Fontes', requisitante: 'Diego Martins Valente', mensagem: 'Nota da prova de Física.' },
  { id: 36, setor: 'Pedagógico', entidade: 'SESI', assunto: 'Notas e frequência', status: 'aberto', data: '11/12/2026', requisitante: 'Carolina Vargas Teixeira', mensagem: 'Qual foi a nota da última prova?' },
  { id: 33, setor: 'Pedagógico', entidade: 'SESI', assunto: 'Recuperação', status: 'em_atendimento', data: '09/12/2026', operador: 'Valéria Pires Hoffmann', requisitante: 'Amanda Ribeiro Costa', mensagem: 'Calendário da recuperação.' },
  { id: 31, setor: 'Pedagógico', entidade: 'SENAI', assunto: 'Boletos', status: 'em_atendimento', data: '05/12/2026', operador: 'Paulo Henrique Souza', requisitante: 'Carolina Vargas Teixeira', mensagem: 'Listagem de boletos em aberto.' },
  { id: 28, setor: 'Pedagógico', entidade: 'SENAI', assunto: 'Notas e frequência', status: 'aguardando_retorno', data: '04/12/2026', operador: 'Andressa Damasio Fontes', requisitante: 'Bruno Esteves', mensagem: 'Faltas lançadas incorretamente.' },
  { id: 25, setor: 'Financeiro', entidade: 'SESI', assunto: 'Descontos e bolsas', status: 'em_atendimento', data: '03/12/2026', operador: 'Ana Paula Ferreira', requisitante: 'Beatriz Lopes Fagundes', mensagem: 'Desconto para irmãos.' },
  { id: 22, setor: 'Secretaria', entidade: 'SESI', assunto: 'Atualização cadastral', status: 'em_atendimento', data: '02/12/2026', operador: 'Karina Rossi Bastos', requisitante: 'Gabriel Henrique Pereira', mensagem: 'Atualização do endereço.' },
  { id: 19, setor: 'Supervisão', entidade: 'SESI', assunto: 'Transporte escolar', status: 'aberto', data: '01/12/2026', requisitante: 'Larissa Campos Silveira', mensagem: 'Reclamação sobre o transporte escolar.' },
  { id: 14, setor: 'Financeiro', entidade: 'SENAI', assunto: 'Negociação de débitos', status: 'resolvido', data: '28/11/2026', operador: 'Ana Paula Ferreira', requisitante: 'Patrícia Mendes Rocha', mensagem: 'Parcelamento de mensalidades.' },
  { id: 12, setor: 'Secretaria', entidade: 'SENAI', assunto: 'Documentos', status: 'fechado', data: '27/11/2026', requisitante: 'Lucas Andrade Pires', mensagem: 'Carteirinha de estudante.' },
  { id: 9, setor: 'Pedagógico', entidade: 'SENAI', assunto: 'Recuperação', status: 'resolvido', data: '25/11/2026', operador: 'Valéria Pires Hoffmann', requisitante: 'Fernanda Castro Bueno', mensagem: 'Calendário de provas.' },
  { id: 5, setor: 'Financeiro', entidade: 'SENAI', assunto: 'Boletos', status: 'aberto', data: '20/11/2026', requisitante: 'Vanessa Duarte de Souza', mensagem: 'Quero pegar meu último boleto.' },
]

export const operadoresGestor: OperadorGestor[] = [
  { id: 'o1', nome: 'Andressa Damasio Fontes', email: 'andressa.fontes@example.com', setores: [{ setor: 'Pedagógico', entidade: 'SENAI' }], status: 'offline', ultimaVez: 'há 25 min', emAtendimento: 2, resolvidos: 4, ativo: true },
  { id: 'o2', nome: 'Ana Paula Ferreira', email: 'ana.ferreira@example.com', setores: [{ setor: 'Financeiro', entidade: 'SENAI' }], status: 'online', emAtendimento: 1, resolvidos: 3, ativo: true },
  { id: 'o3', nome: 'Kelly Stein Moraes', email: 'kelly.moraes@example.com', setores: [{ setor: 'Financeiro', entidade: 'SENAI' }], status: 'offline', emAtendimento: 0, resolvidos: 0, ativo: true },
  { id: 'o4', nome: 'João Walter Amaral', email: 'joao.amaral@example.com', setores: [{ setor: 'Financeiro', entidade: 'Ambos' }, { setor: 'Pedagógico', entidade: 'Ambos' }, { setor: 'Secretaria', entidade: 'SENAI' }], status: 'offline', emAtendimento: 0, resolvidos: 0, ativo: false },
  { id: 'o5', nome: 'Débora Tavares Tirelli', email: 'debora.tirelli@example.com', setores: [{ setor: 'Financeiro', entidade: 'SESI' }], status: 'ausente', emAtendimento: 0, resolvidos: 1, ativo: true },
  { id: 'o6', nome: 'Karina Rossi Bastos', email: 'karina.bastos@example.com', setores: [{ setor: 'Pedagógico', entidade: 'SENAI' }, { setor: 'Secretaria', entidade: 'Ambos' }], status: 'online', emAtendimento: 2, resolvidos: 2, ativo: true },
  { id: 'o7', nome: 'Valéria Pires Hoffmann', email: 'valeria.hoffmann@example.com', setores: [{ setor: 'Pedagógico', entidade: 'SESI' }], status: 'offline', ultimaVez: 'na quarta', emAtendimento: 1, resolvidos: 1, ativo: true },
  { id: 'o8', nome: 'Paulo Henrique Souza', email: 'paulo.souza@example.com', setores: [{ setor: 'Pedagógico', entidade: 'SENAI' }, { setor: 'Financeiro', entidade: 'SENAI' }], status: 'online', emAtendimento: 3, resolvidos: 5, ativo: true },
  { id: 'o9', nome: 'Adriana Paula Cassel', email: 'adriana.cassel@example.com', setores: [{ setor: 'Financeiro', entidade: 'Ambos' }, { setor: 'Pedagógico', entidade: 'Ambos' }, { setor: 'Secretaria', entidade: 'Ambos' }, { setor: 'Supervisão', entidade: 'Ambos' }], status: 'online', emAtendimento: 0, resolvidos: 0, ativo: true },
  { id: 'o10', nome: 'Ana Luísa Werner Gaia', email: 'ana.gaia@example.com', setores: [{ setor: 'Secretaria', entidade: 'SESI' }], status: 'offline', ultimaVez: 'às 09:40', emAtendimento: 0, resolvidos: 0, ativo: true },
]

/** Situações que o filtro "Exibir" da tabela oferece (além de "Todos tickets"). */
export const situacoesFiltro: StatusAtendimento[] = ['aberto', 'em_atendimento', 'encerramento_solicitado', 'resolvido']

/** Ticket ativo = com o operador (em atendimento ou aguardando retorno), como os cartões de setor do painel. */
export const ticketAtivo = (t: TicketGestor) => t.status === 'em_atendimento' || t.status === 'aguardando_retorno'
