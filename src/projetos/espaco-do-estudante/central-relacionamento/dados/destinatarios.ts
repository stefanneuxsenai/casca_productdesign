// Destinatários da busca do "Iniciar conversa" (nomes fictícios; app real: CentralAtendimentoAlunoDestinatarioDto e TipoResponsabilidadeEnum).
// Busca por CPF (ou RNM, com "Estrangeiro") e por matrícula; cada vínculo tem as matrículas para escolher a do atendimento.
import fotoMaria from '../../design-system/ilustracoes/img/central/avatar-maria.png'
import fotoPedro from '../../design-system/ilustracoes/img/central/avatar-pedro.png'
import type { SetorAtendimento } from './conversas'

export type TipoVinculo = 'estudante' | 'responsavel-financeiro' | 'responsavel-legal'
export type MatriculaDestinatario = { id: string; curso: string }
export type Destinatario = {
  id: string
  nome: string
  cpf: string
  /** Estrangeiro: documento RNM no lugar do CPF. */
  rnm?: string
  tipo: TipoVinculo
  /** Foto do perfil (sem foto, o avatar padrão). */
  foto?: string
  /** Responsável: estudantes vinculados (chips "Responsável Legal por:"). */
  estudantes?: string[]
  matriculas: MatriculaDestinatario[]
}

export const rotuloVinculo: Record<TipoVinculo, string> = { estudante: 'Estudante', 'responsavel-financeiro': 'Responsável Financeiro por:', 'responsavel-legal': 'Responsável Legal por:' }

export const limiteDestinatarios = 10

export const destinatarios: Destinatario[] = [
  { id: 'd1', nome: 'Bruna Carvalho Lima', cpf: '123.456.789-01', tipo: 'estudante', matriculas: [{ id: '2817807', curso: 'Técnico em Eletromecânica' }, { id: '2817990', curso: 'Inglês Básico' }] },
  { id: 'd2', nome: 'Eduardo Silva Ramos', cpf: '123.456.789-02', tipo: 'estudante', matriculas: [{ id: '2650114', curso: 'Ensino Médio - 2ª série' }] },
  { id: 'd3', nome: 'Helena Ramos Prado', cpf: '123.987.654-10', tipo: 'responsavel-legal', estudantes: ['Eduardo Silva Ramos'], matriculas: [{ id: '2650114', curso: 'Ensino Médio - 2ª série' }] },
  { id: 'd4', nome: 'Marcos Antunes Lopes', cpf: '321.654.987-00', tipo: 'responsavel-financeiro', estudantes: ['Lívia Antunes Lopes', 'Pedro Antunes Lopes'], matriculas: [{ id: '2701233', curso: 'Ensino Fundamental - 8º ano' }, { id: '2701240', curso: 'Ensino Fundamental - 6º ano' }] },
  { id: 'd5', nome: 'Sofía Martínez García', cpf: '', rnm: 'V1234567', tipo: 'estudante', matriculas: [{ id: '2833001', curso: 'Técnico em Desenvolvimento de Sistemas' }] },
  { id: 'd6', nome: 'Igor Fontes Barbosa', cpf: '456.123.789-55', tipo: 'estudante', matriculas: [{ id: '2799510', curso: 'Aprendizagem Industrial - Mecânica' }] },
  // Os 3 do Figma (Template lista de conversa, 100795:193507): CPF começando com 789 traz os três juntos
  { id: 'd7', nome: 'Pedro dos Santos', cpf: '789.123.456-01', tipo: 'estudante', foto: fotoPedro, matriculas: [{ id: '2900101', curso: 'Técnico em Mecatrônica' }] },
  { id: 'd8', nome: 'Maria Vicentina', cpf: '789.654.321-02', tipo: 'responsavel-financeiro', foto: fotoMaria, estudantes: ['Pedro dos Santos'], matriculas: [{ id: '2900101', curso: 'Técnico em Mecatrônica' }] },
  { id: 'd9', nome: 'José Carlos', cpf: '789.111.222-03', tipo: 'responsavel-financeiro', estudantes: ['Pedro dos Santos'], matriculas: [{ id: '2900101', curso: 'Técnico em Mecatrônica' }] },
]
/** Foto de um estudante pelo nome (chips "Responsável … por:"); sem foto, o avatar padrão. */
export const fotoDoEstudante = (nome: string) => destinatarios.find((d) => d.nome === nome)?.foto

const digitos = (s: string) => s.replace(/\D/g, '')

/** Busca simulada: CPF ou RNM (prefixo, a partir de 3 caracteres) e matrícula (prefixo, a partir de 3 dígitos). Os dois filtros somam. */
export function buscarDestinatarios({ documento, estrangeiro, matricula }: { documento: string; estrangeiro: boolean; matricula: string }) {
  const doc = estrangeiro ? documento.trim().toUpperCase() : digitos(documento)
  const mat = digitos(matricula)
  if (doc.length < 3 && mat.length < 3) return null
  return destinatarios.filter((d) =>
    (doc.length < 3 || (estrangeiro ? (d.rnm ?? '').toUpperCase().startsWith(doc) : digitos(d.cpf).startsWith(doc)))
    && (mat.length < 3 || d.matriculas.some((m) => m.id.startsWith(mat))))
}

/** Máscara do CPF enquanto digita (000.000.000-00). */
export function mascaraCpf(v: string) {
  const d = digitos(v).slice(0, 11)
  return d.slice(0, 3) + (d.length > 3 ? `.${d.slice(3, 6)}` : '') + (d.length > 6 ? `.${d.slice(6, 9)}` : '') + (d.length > 9 ? `-${d.slice(9)}` : '')
}

/** Assuntos por setor (app real: CentralAtendimentoAssuntoDto, carregados ao escolher o setor). */
export const assuntosPorSetor: Record<SetorAtendimento, string[]> = {
  Financeiro: ['Boletos', 'Descontos e bolsas', 'Negociação de débitos'],
  Pedagógico: ['Notas e frequência', 'Recuperação', 'Troca de turma'],
  Secretaria: ['Documentos', 'Atualização cadastral', 'Trancamento de matrícula'],
  Supervisão: ['Ouvidoria', 'Transporte escolar'],
}
export const setoresAtendimento: SetorAtendimento[] = ['Financeiro', 'Pedagógico', 'Secretaria', 'Supervisão']
