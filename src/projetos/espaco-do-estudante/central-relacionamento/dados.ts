// Central de Relacionamento: perfis e jornadas (dados leves, sem telas). Módulo isolado dentro do Espaço do Estudante:
// usa só o Design System do EE (../design-system) e a casca (@/...), nunca as telas do Estudante (../telas). Para tornar
// o produto independente, basta mover esta pasta e registrar dados.ts e telas.ts como um projeto próprio.
// O Espaço do Estudante inclui este módulo espalhando perfisCentralRelacionamento e jornadasCentralRelacionamento em ../dados.ts
// e telasCentralRelacionamento em ../telas.ts.
// Referências: app real (Flutter, lib/src/ui/central_atendimento: operador/ e coordenador/ = Gestor) e o homolog (perfis
// "Operador Central de Atendimento" e "Gestor Central de Atendimento"). Só Desktop: no celular a Central é a Central de ajuda do estudante.
// Cor: os dois subperfis usam o tema padrão do EE (azul, sem data-tema).
import type { ProfileDef } from '@/journey/profiles'
import type { Journey } from '@/journeys'
import { perfisCentral, rotasCentral } from './rotas'

const azulPadrao = '#1932D4'

export const perfisCentralRelacionamento: ProfileDef[] = [
  { name: perfisCentral.operador, grupo: perfisCentral.grupo, caixa: 'Operador', color: azulPadrao, user: { nome: 'Paulo Henrique Souza', email: 'paulo.souza@example.com', cargo: 'Operador(a)' } },
  { name: perfisCentral.gestor, grupo: perfisCentral.grupo, caixa: 'Gestor', color: azulPadrao, user: { nome: 'Fernanda Lima Ramos', email: 'fernanda.ramos@example.com', cargo: 'Gestor(a)' } },
  // DR (Departamento Regional): mesmas telas com Entidade e Unidade a mais (Figma "Gestor DR" e "Operador DR")
  { name: perfisCentral.operadorDR, grupo: perfisCentral.grupo, caixa: 'Operador DR', color: azulPadrao, user: { nome: 'Paulo Henrique Souza', email: 'paulo.souza@example.com', cargo: 'Operador(a) DR' } },
  { name: perfisCentral.gestorDR, grupo: perfisCentral.grupo, caixa: 'Gestor DR', color: azulPadrao, user: { nome: 'Fernanda Lima Ramos', email: 'fernanda.ramos@example.com', cargo: 'Gestor(a) DR' } },
]

const jornadasBase: Journey[] = [
  {
    id: 'central-operador-atendimentos',
    title: 'Operador: atendimentos',
    description: 'Fila e conversas do operador da Central de Relacionamento (app real: operador_atendimento_screen.dart).',
    profile: perfisCentral.operador,
    dispositivo: 'desktop',
    somenteDesktop: true,
    steps: [
      { title: 'Atendimentos', path: rotasCentral.operadorAtendimentos, profile: perfisCentral.operador, note: 'Barra lateral com busca, abas Em atendimento, Em fila (com contagem) e Resolvidas, lista de conversas e "Iniciar conversa".', action: 'Troque de aba ou busque um nome.', result: 'A lista mostra as conversas da aba; sem conversa aberta, aparece "Nenhuma conversa selecionada".', availability: 'simulado' },
    ],
  },
  {
    id: 'central-gestor-acompanhamento',
    title: 'Gestor: acompanhamento',
    description: 'Acompanhamento do gestor da Central de Relacionamento (app real: coordenador_acompanhamento_geral_screen.dart).',
    profile: perfisCentral.gestor,
    dispositivo: 'desktop',
    somenteDesktop: true,
    steps: [
      { title: 'Acompanhamento', path: rotasCentral.gestorAcompanhamento, profile: perfisCentral.gestor, note: 'Indicadores (Em atendimento e Em fila por setor) e as abas Todos atendimentos (tabela com 10 por página) e Operadores.', action: 'Busque um atendimento, use Filtrar ou troque para a aba Operadores.', result: 'A tabela e os cartões de operador mostram só o que bate com a busca e o filtro.', availability: 'simulado' },
      { title: 'Atendimento', path: `${rotasCentral.gestorTicket}?id=60`, profile: perfisCentral.gestor, note: 'Detalhes, linha do tempo e o chat só leitura do atendimento.', action: 'Use Transferência ou EducaIA.', result: 'Transferência troca o setor/operador; EducaIA abre o Histórico de conversa.', availability: 'simulado' },
      { title: 'Mensagens do operador', path: `${rotasCentral.gestorMensagensOperador}?id=o6`, profile: perfisCentral.gestor, note: 'Conversas de um operador, abertas pelo cartão dele na aba Operadores.', action: 'Abra uma conversa.', result: 'Abre o ticket; o voltar retorna para as mensagens do operador.', availability: 'simulado' },
    ],
  },
]

// Jornadas dos perfis DR: as mesmas dos originais, com o perfil trocado (as telas leem o perfil e mostram Entidade e Unidade).
const doDR = (perfil: string) => perfil === perfisCentral.gestor ? perfisCentral.gestorDR : perfisCentral.operadorDR
const jornadasDR: Journey[] = jornadasBase.map((j) => ({ ...j, id: `${j.id}-dr`, title: `${j.title} (DR)`, profile: doDR(j.profile), steps: j.steps.map((s) => ({ ...s, profile: doDR(s.profile ?? j.profile) })) }))

export const jornadasCentralRelacionamento: Journey[] = [...jornadasBase, ...jornadasDR]
