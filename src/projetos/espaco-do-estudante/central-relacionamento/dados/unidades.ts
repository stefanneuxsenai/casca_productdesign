// Unidades mockadas dos perfis DR (Departamento Regional): o DR vê atendimentos e operadores de várias unidades. A unidade de cada
// atendimento e de cada operador é derivada do id, para não repetir o campo em todo o mock (mesma lista do filtro do Dashboard).
import { unidades } from './dashboard'

export const entidadesDR = ['SENAI', 'SESI'] as const
export { unidades }

const indice = (id: number | string) => (typeof id === 'number' ? id : parseInt(id.replace(/\D/g, ''), 10) || 0) % unidades.length
/** Unidade do atendimento (ticket ou conversa) ou do operador ("o6"). */
export const unidadeDe = (id: number | string) => unidades[indice(id)]
/** Opções do campo Unidade dos filtros e da transferência: "Todas" primeiro. */
export const opcoesUnidade = [{ id: 'todas', rotulo: 'Todas' }, ...unidades.map((u) => ({ id: u, rotulo: u }))]
