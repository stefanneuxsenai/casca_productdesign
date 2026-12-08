// SMARTLAB: identidade, perfis, jornadas e estados de preview do projeto. As telas ficam em ./telas.ts
// (registradas em src/projetos/telas.ts). Reconstrução da homologação do SMARTLAB; dados fictícios em memória.
import type { DadosProjeto } from '../tipos'
import { designSystemSmartlab } from './design-system'
export const smartlab: DadosProjeto = {
  id: 'smartlab',
  nome: 'SMARTLAB',
  descricao: 'Práticas técnicas: Estudante e Docente',
  identidade: {
    appProduct: 'SMARTLAB',
    appHost: 'smartlab.teste.br',
    storageNamespace: 'smartlab',
    rotaInicialCelular: '/praticas',
    apresentacao: { versao: '0.1', situacao: 'Em validação' },
  },
  designSystem: designSystemSmartlab,
  perfis: [
    { name: 'Estudante', grupo: 'Estudante', color: '#bf340f', user: { nome: 'Ana Beatriz Lima', email: 'ana.lima@aluno.exemplo.br', cargo: 'Estudante' } },
    { name: 'Docente', grupo: 'Docente', color: '#164194', user: { nome: 'Paulo Henrique Ramos', email: 'paulo.ramos@docente.exemplo.br', cargo: 'Docente' } },
  ],
  jornadas: [
    { id: 'estudante-pratica', title: 'Entrar e consultar uma prática', description: 'FLX-EST-01: da lista de práticas até a escolha de máquina e o passo a passo (associação e execução simuladas).', profile: 'Estudante', steps: [
      { title: 'Práticas Técnicas', path: '/praticas', note: 'Lista com filtros por situação, status e tipo de máquina.', focus: 'text=Prática Técnica' },
      { title: 'Prática sem máquina', path: '/praticas/101', note: 'Ao abrir a prática, o modal pede a associação de uma máquina.' },
      { title: 'Seleção de máquina', path: '/praticas/101?status=selecao', note: 'O seletor lista as máquinas do tipo da prática; Salvar fica desabilitado sem escolha.' },
      { title: 'Passo a passo', path: '/praticas/101?status=execucao', note: 'Simulação: máquina associada e passos iniciados; Finalizar passo avança os marcadores.' },
      { title: 'Prática em andamento', path: '/praticas/104', note: 'Simulação: prática com peças concluídas e abas liberadas.' },
    ] },
    { id: 'estudante-entrada', title: 'Entrada no SMARTLAB', description: 'Login (sem autenticação real), escolha do perfil Aluno e chegada às Práticas.', profile: 'Estudante', steps: [
      { title: 'Login', path: '/login', note: 'Simulação: os dois botões de acesso levam direto à seleção de perfil; no original, eles abrem o login institucional.' },
      { title: 'Seleção de perfil', path: '/auth/selecionar-perfil', note: 'Professor e Aluno; Continuar fica desabilitado sem escolha.' },
      { title: 'Práticas Técnicas', path: '/praticas', note: 'Destino do perfil Aluno.' },
    ] },
    { id: 'docente-supervisao', title: 'Supervisionar um laboratório', description: 'FLX-DOC-01: do painel à supervisão, com mapa de máquinas, gavetas e Central de ocorrências (estudantes fictícios).', profile: 'Docente', steps: [
      { title: 'Painel do Docente', path: '/inicio', note: 'Visão Supervisão de Prática: laboratórios com status e progresso.' },
      { title: 'Supervisão do laboratório', path: '/supervisao/11', note: 'Contadores, seletor de turma e mapa de máquinas.' },
      { title: 'Gaveta Máquina', path: '/supervisao/11?status=maquina', note: 'Tempo de atividade por passo e histórico de ocorrências do bloco.' },
      { title: 'Central de ocorrências', path: '/supervisao/11?status=central', note: 'Ocorrências da turma, paginadas.' },
      { title: 'Histórico da Máquina', path: '/supervisao/11?status=historico', note: 'Registros de uso com filtros e paginação.' },
      { title: 'Gabarito da SOTAP', path: '/supervisao/11?status=gabarito', note: 'Referências esperadas por etapa e passo.' },
    ] },
    { id: 'docente-desempenho', title: 'Acompanhar o desempenho de uma turma', description: 'FLX-DOC-02: visão Desempenho, desempenho da turma e de um estudante.', profile: 'Docente', steps: [
      { title: 'Visão Desempenho', path: '/inicio?status=desempenho', note: 'Práticas por turma, com a última sessão.' },
      { title: 'Desempenho da turma', path: '/situacao-aprendizagem/101/turma/t1/desempenho', note: 'Mapa de calor, erros frequentes, gabarito e alunos.' },
      { title: 'Desempenho do estudante', path: '/pratica-estudante/a2-101/desempenho', note: 'Progresso, etapas e mapa de calor do estudante.' },
    ] },
    { id: 'docente-entrada', title: 'Entrada no SMARTLAB', description: 'Login (sem autenticação real), escolha do perfil Professor e chegada ao Painel do Docente.', profile: 'Docente', steps: [
      { title: 'Login', path: '/login', note: 'Simulação: os dois botões de acesso levam direto à seleção de perfil; no original, eles abrem o login institucional.' },
      { title: 'Seleção de perfil', path: '/auth/selecionar-perfil', note: 'Professor e Aluno; Continuar fica desabilitado sem escolha.' },
      { title: 'Painel do Docente', path: '/inicio', note: 'Destino do perfil Professor.' },
    ] },
  ],
  estados: {
    routes: [],
    query: [
      { entity: 'lista de práticas', path: '/praticas', options: [
        { value: 'padrao', label: 'Padrão (Disponíveis)' },
        { value: 'finalizadas', label: 'Finalizadas' },
        { value: 'carregando', label: 'Carregando' },
        { value: 'vazio', label: 'Sem práticas (simulado)' },
      ] },
      { entity: 'painel', path: '/inicio', options: [
        { value: 'supervisao', label: 'Supervisão de Prática' },
        { value: 'desempenho', label: 'Desempenho' },
      ] },
      { entity: 'supervisão', path: '/supervisao/:id', options: [
        { value: 'padrao', label: 'Mapa de máquinas' },
        { value: 'compacto', label: 'Zoom compacto' },
        { value: 'central', label: 'Central de ocorrências aberta' },
        { value: 'maquina', label: 'Gaveta Máquina' },
        { value: 'historico', label: 'Gaveta Histórico da Máquina' },
        { value: 'gabarito', label: 'Gaveta Gabarito da SOTAP' },
      ] },
      { entity: 'prática', path: '/praticas/:id', options: [
        { value: 'sem-maquina', label: 'Sem máquina associada' },
        { value: 'selecao', label: 'Seleção de máquina' },
        { value: 'associada', label: 'Máquina associada (simulado)' },
        { value: 'conectada', label: 'Máquina conectada (simulado)' },
        { value: 'execucao', label: 'Passos iniciados (simulado)' },
        { value: 'progresso', label: 'Gaveta Seu progresso' },
      ] },
    ],
  },
}