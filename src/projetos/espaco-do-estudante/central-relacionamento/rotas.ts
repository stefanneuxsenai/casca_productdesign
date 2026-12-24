// Rotas da Central de Relacionamento (perfil com os subperfis Operador, Gestor, Operador DR e Gestor DR). Todas começam com /central para não
// colidir com as rotas do Estudante. App real: /operador/atendimentos e /coordenador/... (lib/src/ui/central_atendimento).
// Os subperfis DR (Departamento Regional) são cópias dos originais com Entidade e Unidade a mais (Figma "Gestor DR" e "Operador DR"): usam as
// mesmas rotas e telas, e cada tela lê `useDR()` para mostrar as diferenças.
export const perfisCentral = {
  grupo: 'Central de Relacionamento',
  operador: 'Central de Relacionamento: Operador',
  gestor: 'Central de Relacionamento: Gestor',
  operadorDR: 'Central de Relacionamento: Operador DR',
  gestorDR: 'Central de Relacionamento: Gestor DR',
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

/** Perfis que veem as telas do Gestor / do Operador (os DR incluídos). */
export const perfisGestor: string[] = [perfisCentral.gestor, perfisCentral.gestorDR]
export const perfisOperador: string[] = [perfisCentral.operador, perfisCentral.operadorDR]
export const perfisDR: string[] = [perfisCentral.gestorDR, perfisCentral.operadorDR]
export const ehGestor = (perfil: string) => perfisGestor.includes(perfil)
export const ehDR = (perfil: string) => perfisDR.includes(perfil)

/** Tela inicial de cada subperfil (usada ao trocar de subperfil na casca). */
export const rotaInicialCentral = (perfil: string) => ehGestor(perfil) ? rotasCentral.gestorAcompanhamento : rotasCentral.operadorAtendimentos
