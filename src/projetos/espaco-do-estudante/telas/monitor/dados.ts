import fotoMonitor from '../../design-system/ilustracoes/img/foto-estudante.png'
import type { AvisoMonitor, EstudanteAcompanhado } from '../../design-system/componentes/monitor'
// Dados fictícios do perfil Monitor (Figma ↳ Monitor): Felipe Araujo acompanha estudantes cotistas (Jovem Aprendiz) das turmas dele.
export const monitor = { nome: 'Felipe Araujo', email: 'felipe.araujo@sc.senai.br', foto: fotoMonitor }
export const avisosMonitor: AvisoMonitor[] = [
  { id: 'a1', texto: 'Você tem um novo aluno Jovem Aprendiz na turma T JOVE 2025/1' },
  { id: 'a2', texto: 'A ficha avaliativa de Larissa Enrico está disponível para preenchimento' },
  { id: 'a3', texto: 'Há uma ocorrência aguardando o seu registro de Carla Santana' },
  { id: 'a4', texto: 'O prazo da ficha avaliativa de Rafael Augusto Mendes termina em 3 dias' },
]
const corFicha = '#BB6401'
const corOcorrencia = '#D41F1F'
// Três primeiros estudantes do bloco "Acompanhamento" da Home (Larissa e Rafael com ficha pendente, Carla com ocorrência)
export const estudantesAcompanhamentoHome: EstudanteAcompanhado[] = [
  { id: 'larissa-enrico', nome: 'Larissa Enrico', situacao: '1 Ficha avaliativa pendente', cor: corFicha },
  { id: 'rafael-augusto-mendes', nome: 'Rafael Augusto Mendes', situacao: '1 Ficha avaliativa pendente', cor: corFicha },
  { id: 'carla-santana', nome: 'Carla Santana', situacao: '1 Ocorrência pendente', cor: corOcorrencia },
]
