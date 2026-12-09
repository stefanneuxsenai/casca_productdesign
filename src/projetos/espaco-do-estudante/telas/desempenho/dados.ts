import type { AbaPrimaria, CursoCabecalho, CursoResumo } from '../../design-system/componentes/desempenho'
// Dados fictícios do Desempenho (Figma ↳ Estudante › seção Desempenho, nó 96862:10089). Cada cenário é um curso com
// as suas abas; os quadros do Figma de cada aba estão em `figma`. Plano e fases: docs/plano-desempenho.md.
// Os cursos da lista dependem do perfil do estudante na casca (cursosDoPerfil); o seletor de estado fica só com as
// variações de tela (notas vazias, frequência antes de filtrar, RA sem habilidades…).
export type IdCenario = 'tecnico' | 'tecnico-conceito' | 'ensino-medio' | 'jovem-aprendiz' | 'graduacao' | 'indice'
export type Cenario = {
  id: IdCenario
  resumo: CursoResumo // cartão na lista de cursos
  cabecalho: CursoCabecalho
  abas: (AbaPrimaria & { figma: string; fase: number })[]
  periodos: { titulo: string; itens: string[] }
  /** Aba em que o curso abre (Figma: o ensino médio abre no RA, o Índice na própria aba, o conceito nas Notas). */
  abaInicial?: string
}
const situacao = 'Matriculado'
const abasBase = (boletim: string, notas: string, frequencia: string, fase: number) => [
  { id: 'boletim', rotulo: 'Boletim', figma: boletim, fase },
  { id: 'notas', rotulo: 'Notas', figma: notas, fase },
  { id: 'frequencia', rotulo: 'Frequência', figma: frequencia, fase },
]
const abasTecnico = (notas: string) => [...abasBase('Desempenho - boletim 1 (10108)', notas, 'Desempenho - frequencia (10136)', 2), { id: 'plano', rotulo: 'Plano de Ensino', figma: 'Desempenho - Plano de Ensino (10693)', fase: 2 }]
const trimestres = { titulo: 'Período', itens: ['1º Trimestre', '2º Trimestre'] }
export const cenarios: Record<IdCenario, Cenario> = {
  tecnico: {
    id: 'tecnico',
    resumo: { situacao, curso: 'Técnico em Desenvolvimento de Sistemas', modalidade: 'Ensino médio integrado', matricula: '123123' },
    cabecalho: { situacao, curso: 'Técnico em Desenvolvimento de Sistemas', turma: 'Turma - T TDES 2024/1 M1', tipo: 'Ensino Técnico Integrado', matricula: 'Matrícula 1809590' },
    abas: abasTecnico('Desempenho - notas (10123)'),
    periodos: trimestres,
  },
  // Perfil Técnico: o aluno conceito (notas 11187) é um curso técnico à parte, porque o Boletim e as Notas mudam de modelo.
  // No Figma ele usa o cabeçalho do TDS; aqui tem nome próprio para os cartões não se repetirem na lista.
  'tecnico-conceito': {
    id: 'tecnico-conceito',
    resumo: { situacao, curso: 'Técnico em Eletromecânica', modalidade: 'Ensino médio integrado', matricula: '1809591' },
    cabecalho: { situacao, curso: 'Técnico em Eletromecânica', turma: 'Turma - T TELM 2024/1 M1', tipo: 'Ensino Técnico Integrado', matricula: 'Matrícula 1809591' },
    abas: abasTecnico('Desempenho - notas (11187, aluno conceito)'),
    periodos: trimestres,
    abaInicial: 'notas',
  },
  // Ensino médio com todos os programas como abas (RA, PEI, Regime Domiciliar e Acompanhamento pedagógico)
  'ensino-medio': {
    id: 'ensino-medio',
    resumo: { situacao, curso: 'Ensino médio', modalidade: 'Ensino médio integrado', matricula: '123123' },
    cabecalho: { situacao, curso: 'Ensino Médio Integrado', turma: 'Turma - EM EMDS 2024/1 M2', tipo: 'Técnico em Desenvolvimento de Sistemas', matricula: 'Matrícula 1775527' },
    abas: [
      ...abasBase('Desempenho - boletim 1 (10108)', 'Desempenho - notas (10123)', 'Desempenho - frequencia (10136)', 2),
      { id: 'ra', rotulo: 'RA', figma: 'Desempenho - RA (10497)', fase: 5 },
      { id: 'pei', rotulo: 'PEI', figma: 'Desempenho - PEI 1 (10506)', fase: 5 },
      { id: 'regime', rotulo: 'Regime Domiciliar', figma: 'Desempenho - Regime Domiciliar (10793)', fase: 6 },
      { id: 'parecer', rotulo: 'Parecer Descritivo', figma: 'Parecer descritivo (app real, sem quadro no Figma)', fase: 9 },
      { id: 'acompanhamento', rotulo: 'Acompanhamento Pedagógico', figma: 'Desempenho - Acompanhamento pedagógico (10817)', fase: 6 },
    ],
    periodos: { titulo: 'Período', itens: ['1º período', '2º período'] },
    abaInicial: 'ra',
  },
  'jovem-aprendiz': {
    id: 'jovem-aprendiz',
    resumo: { situacao, curso: 'Assistente em Processos de Gestão e Controle de Materiais', modalidade: 'Aprendizagem Industrial', matricula: '2016092' },
    cabecalho: { situacao, curso: 'Assistente em Processos de Gestão e Controle de Materiais', turma: 'Turma - AI AIAC 2024/2 V1', tipo: 'Aprendizagem Industrial', matricula: 'Matrícula 2016092' },
    // Avaliação por competência (AI) (Figma 98487:131570): no lugar das Notas entram os Níveis de desempenho; os Registros Pedagógicos vêm do mesmo quadro.
    abas: [
      { id: 'boletim', rotulo: 'Boletim', figma: 'Desempenho - boletim 3 (92977)', fase: 8 },
      { id: 'niveis', rotulo: 'Níveis de desempenho', figma: 'Desempenho - Nivel de desempenho (96807)', fase: 8 },
      { id: 'frequencia', rotulo: 'Frequência', figma: 'Desempenho - frequencia (10136)', fase: 4 },
      { id: 'jovem-aprendiz', rotulo: 'Jovem Aprendiz', figma: 'Desempenho - boletin (10453)', fase: 4 },
      { id: 'registros', rotulo: 'Registros Pedagógicos', figma: 'Desempenho - Registros Pedagógicos (98687)', fase: 8 },
    ],
    periodos: trimestres,
  },
  graduacao: {
    id: 'graduacao',
    resumo: { situacao, curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', modalidade: 'Graduação', matricula: '1141766' },
    cabecalho: { situacao, curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', turma: 'Turma - ST SADS 2009/2 N1', tipo: 'Graduação', matricula: 'Matrícula 1141766' },
    abas: [...abasBase('Desempenho - boletin (10280)', 'Desempenho - notas (10295)', 'Desempenho - frequencia (10308)', 3), { id: 'aac', rotulo: 'AAC/TCC/Estágio', figma: 'Desempenho - AAC/TCC/Estágio (10383)', fase: 3 }, { id: 'parecer', rotulo: 'Parecer Descritivo', figma: 'Parecer descritivo (app real, sem quadro no Figma)', fase: 9 }],
    periodos: { titulo: 'Semestre', itens: ['1º Semestre', '2º Semestre', '3º Semestre', '4º Semestre', '5º Semestre', '6º Semestre'] },
  },
  indice: {
    id: 'indice',
    resumo: { situacao, curso: 'Engenharia Mecânica', modalidade: 'Graduação', matricula: '1775527' },
    cabecalho: { situacao, curso: 'Engenharia Mecânica', turma: 'Turma - GR ENGM 2021/1 N1', tipo: 'Graduação', matricula: 'Matrícula 1775527' },
    abas: [...abasBase('Desempenho - boletim 1 (10108)', 'Desempenho - notas (10123)', 'Desempenho - frequencia (10136)', 7), { id: 'indice', rotulo: 'Índice Acadêmico', figma: 'Desempenho - Índice Acadêmico (11217)', fase: 7 }],
    periodos: { titulo: 'Período', itens: ['1º período', '2º período'] },
    abaInicial: 'indice',
  },
}
/** Cursos da lista conforme o perfil do estudante na casca. Padrão (e Cursos Profissionais / Educação Corporativa,
 *  sem cenário próprio no Figma): os 4 cartões do Figma (10090). Uni Senai e Aprendizagem Industrial seguem os quadros
 *  de um curso (10394 e 10424) e ganham os cursos dos seus cenários. */
export function cursosDoPerfil(perfil: string): IdCenario[] {
  if (perfil === 'Estudante: Técnico') return ['tecnico', 'tecnico-conceito']
  if (perfil === 'Estudante: Uni Senai') return ['graduacao', 'indice']
  if (perfil === 'Estudante: Aprendizagem Industrial') return ['jovem-aprendiz']
  return ['tecnico', 'ensino-medio', 'jovem-aprendiz', 'graduacao']
}
export const situacoes = ['Matriculado', 'Concluinte', 'Evadido', 'Trancado', 'Não Concluinte']
