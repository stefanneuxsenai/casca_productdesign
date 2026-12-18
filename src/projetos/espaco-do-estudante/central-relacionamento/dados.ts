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
]

export const jornadasCentralRelacionamento: Journey[] = [
  {
    id: 'central-operador-atendimentos',
    title: 'Operador: atendimentos',
    description: 'Fila e conversas do operador da Central de Relacionamento (app real: operador_atendimento_screen.dart).',
    profile: perfisCentral.operador,
    dispositivo: 'desktop',
    steps: [
      { title: 'Atendimentos', path: rotasCentral.operadorAtendimentos, profile: perfisCentral.operador, note: 'Barra lateral com busca, abas Em atendimento, Em fila (com contagem) e Resolvidas, lista de conversas e "Iniciar conversa".', action: 'Troque de aba ou busque um nome.', result: 'A lista mostra as conversas da aba; sem conversa aberta, aparece "Nenhuma conversa selecionada".', availability: 'simulado' },
    ],
  },
  {
    id: 'central-gestor-acompanhamento',
    title: 'Gestor: acompanhamento',
    description: 'Acompanhamento geral do gestor da Central de Relacionamento (próxima fase).',
    profile: perfisCentral.gestor,
    dispositivo: 'desktop',
    steps: [
      { title: 'Acompanhamento geral', path: rotasCentral.gestorAcompanhamento, profile: perfisCentral.gestor, note: 'Tela do Gestor ainda em construção.', availability: 'previsto' },
    ],
  },
]
