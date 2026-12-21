// Rotas da Central de Relacionamento (perfil com os subperfis Operador e Gestor). Todas começam com /central para não
// colidir com as rotas do Estudante. App real: /operador/atendimentos e /coordenador/... (lib/src/ui/central_atendimento).
export const perfisCentral = {
  grupo: 'Central de Relacionamento',
  operador: 'Central de Relacionamento: Operador',
  gestor: 'Central de Relacionamento: Gestor',
} as const

export const rotasCentral = {
  operadorAtendimentos: '/central/operador/atendimentos',
  operadorTransmissoes: '/central/operador/transmissoes',
  /** ?operador=<id do operador> (lista de transmissão de um operador, vista pelo Gestor) */
  gestorTransmissoes: '/central/gestor/transmissoes',
  gestorAcompanhamento: '/central/gestor/acompanhamento',
  gestorDashboard: '/central/gestor/dashboard',
  /** ?id=<ticket>&operador=<id do operador, quando aberto pelas mensagens dele> */
  gestorTicket: '/central/gestor/ticket',
  /** ?id=<id do operador> */
  gestorMensagensOperador: '/central/gestor/operador',
} as const

/** Tela inicial de cada subperfil (usada ao trocar de subperfil na casca). */
export const rotaInicialCentral = (perfil: string) => perfil === perfisCentral.gestor ? rotasCentral.gestorAcompanhamento : rotasCentral.operadorAtendimentos
