// Perfis DR (Departamento Regional) da Central: as telas do Gestor e do Operador são as mesmas e cada uma lê `useDR()` para mostrar o que
// muda no Figma "Gestor DR" e "Operador DR": campos Entidade e Unidade (filtros e transferência), "• Unidade" na linha da conversa e do
// operador, "Perfil: ... DR" no topo e a aba "Grupos personalizados" na escolha do grupo da transmissão.
import { useProfile } from '@/journey/profile'
import { ehDR } from './rotas'

export const useDR = () => ehDR(useProfile())
