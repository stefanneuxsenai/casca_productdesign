import { useImpersonatedUser } from '@/journey/profile'
import fotoTalya from '../../design-system/ilustracoes/img/avatar-talya.png'
import fotoEstudante from '../../design-system/ilustracoes/img/foto-estudante.png'
import fotoThiago from '../../design-system/ilustracoes/img/descubra/avatar-thiago.png'
// Dados fictícios do perfil Administrador (Figma ↳ Administrador, seção Home) e dos usuários que ele pode acessar com o Login disfarce.
// Cada usuário tem curso (e, por isso, o tema de cor do subperfil de Estudante), matrículas, horário de hoje e notas próprios.
export type AulaDia = { titulo: string; horario: string; sala: string; cor: string }
export type NotaDisciplina = { disciplina: string; media: string; faltas: string; cor: string }
export type DadosEstudante = {
  /** Login do app (aparece na faixa "Login disfarce: …"); o do próprio Administrador não gera faixa. */
  login: string
  nome: string
  email: string
  foto: string
  /** Subperfil de Estudante (nome em dados.ts): define o tema de cor. */
  perfil: string
  matriculas: { id: string; curso: string }[]
  aulas: AulaDia[]
  notas: NotaDisciplina[]
}
export const administrador = { nome: 'Thiago Day', email: 'thiago.day@sc.senai.br', foto: fotoThiago, cargo: 'Administrador' }
// Visão "ADM/Aluno" do Figma: o Administrador navega como o Estudante Thiago D., sem faixa de disfarce.
export const estudanteDoAdministrador: DadosEstudante = {
  login: 'thiago.day', nome: 'Thiago D.', email: administrador.email, foto: fotoThiago, perfil: 'Estudante',
  matriculas: [{ id: '123321', curso: 'Técnico em Desenvolvimento de Sistemas' }],
  aulas: [
    { titulo: 'Ciências Humanas e Sociais Aplicadas I', horario: '07:10', sala: 'TJ - LABINFO - 01 OK', cor: '#C73F9E' },
    { titulo: 'Matemática e suas Tecnologias I', horario: '08:10', sala: 'TJ - LABINFO - 01 OK', cor: '#58A04A' },
    { titulo: 'Mundo do Trabalho', horario: '09:10', sala: 'TJ - LABINFO - 01 OK', cor: 'var(--edu-realce)' },
  ],
  notas: [
    { disciplina: 'Mundo do Trabalho', media: '5,00', faltas: '3', cor: '#5C3FC7' },
    { disciplina: 'Matemática e suas Tecnologias I', media: '5,00', faltas: '3', cor: '#58A04A' },
    { disciplina: 'Ciências Humanas e Sociais Aplicadas I', media: '5,00', faltas: '10', cor: '#C73F9E' },
  ],
}
export const usuariosDisfarce: DadosEstudante[] = [
  {
    login: 'caio_abel', nome: 'Caio Abel', email: 'caio.abel@example.com', foto: fotoEstudante, perfil: 'Estudante: Técnico',
    matriculas: [{ id: '1141766', curso: 'Técnico em Eletromecânica' }, { id: '1139020', curso: 'Ensino Médio' }],
    aulas: [
      { titulo: 'Eletricidade Industrial', horario: '07:30', sala: 'LAB ELET - 02', cor: '#3A9A87' },
      { titulo: 'Desenho Técnico', horario: '09:10', sala: 'SALA 14', cor: '#C73F9E' },
      { titulo: 'Acionamentos Elétricos', horario: '10:50', sala: 'LAB ELET - 02', cor: '#5C3FC7' },
    ],
    notas: [
      { disciplina: 'Eletricidade Industrial', media: '8,50', faltas: '1', cor: '#3A9A87' },
      { disciplina: 'Desenho Técnico', media: '7,00', faltas: '2', cor: '#C73F9E' },
      { disciplina: 'Acionamentos Elétricos', media: '9,00', faltas: '0', cor: '#5C3FC7' },
    ],
  },
  {
    login: 'caio_abelino', nome: 'Caio Abelino', email: 'caio.abelino@example.com', foto: fotoTalya, perfil: 'Estudante: Aprendizagem Industrial',
    matriculas: [{ id: '2458701', curso: 'Aprendizagem Industrial em Mecânica de Usinagem' }],
    aulas: [
      { titulo: 'Metrologia', horario: '13:30', sala: 'OFICINA 03', cor: '#D7641D' },
      { titulo: 'Processos de Usinagem', horario: '15:10', sala: 'OFICINA 03', cor: '#58A04A' },
    ],
    notas: [
      { disciplina: 'Metrologia', media: '6,50', faltas: '4', cor: '#D7641D' },
      { disciplina: 'Processos de Usinagem', media: '7,50', faltas: '1', cor: '#58A04A' },
      { disciplina: 'Segurança do Trabalho', media: '9,50', faltas: '0', cor: '#C73F9E' },
    ],
  },
  {
    login: 'caio_a_costa', nome: 'Caio A. Costa', email: 'caio.a.costa@example.com', foto: fotoEstudante, perfil: 'Estudante: Cursos Profissionais',
    matriculas: [{ id: '3381022', curso: 'Excel Avançado com Power BI' }, { id: '3377415', curso: 'Auxiliar Administrativo' }],
    aulas: [
      { titulo: 'Excel Avançado: tabelas dinâmicas', horario: '19:00', sala: 'LAB INFO - 05', cor: '#6F3FCF' },
    ],
    notas: [
      { disciplina: 'Excel Avançado: tabelas dinâmicas', media: '10,00', faltas: '0', cor: '#6F3FCF' },
      { disciplina: 'Power BI: painéis', media: '8,00', faltas: '1', cor: '#58A04A' },
    ],
  },
  {
    login: 'caio_ferreira', nome: 'Caio Ferreira', email: 'caio.ferreira@example.com', foto: fotoThiago, perfil: 'Estudante: Uni Senai',
    matriculas: [{ id: '4109931', curso: 'Engenharia de Software' }],
    aulas: [
      { titulo: 'Estruturas de Dados', horario: '19:10', sala: 'BLOCO B - 204', cor: '#005CA9' },
      { titulo: 'Banco de Dados', horario: '20:50', sala: 'BLOCO B - 204', cor: '#C73F9E' },
    ],
    notas: [
      { disciplina: 'Estruturas de Dados', media: '7,80', faltas: '2', cor: '#005CA9' },
      { disciplina: 'Banco de Dados', media: '8,40', faltas: '0', cor: '#C73F9E' },
      { disciplina: 'Cálculo II', media: '6,10', faltas: '5', cor: '#D7641D' },
    ],
  },
]
export const usuarioPorEmail = (email: string) => [estudanteDoAdministrador, ...usuariosDisfarce].find((u) => u.email === email)
/** Dados do usuário acessado pelo Administrador (nome, foto, matrículas, horário e notas); `undefined` fora de um acesso, usa os dados padrão da tela. */
export function useDadosAcessados(): DadosEstudante | undefined {
  const acesso = useImpersonatedUser()
  return acesso ? usuarioPorEmail(acesso.email) : undefined
}
