import { useSyncExternalStore } from 'react'
import dependente1 from '../../design-system/ilustracoes/img/responsavel/dependente-1.png'
import dependente2 from '../../design-system/ilustracoes/img/responsavel/dependente-2.png'
import dependente3 from '../../design-system/ilustracoes/img/responsavel/dependente-3.png'
import type { TipoTelefone } from '../../design-system/componentes/perfil'
// Dados fictícios de Meus dependentes (Figma ↳ Responsável › Meus dependentes, 96910:71898). Os três dependentes da
// Home. O nome curto do cabeçalho segue o quadro principal (Luiza M., Marcos A., Mateus A.); o nome completo vem do
// "Ver perfil" (Luiza Melo Medeiros) e os outros dois seguem o mesmo sobrenome da família. Cada dependente tem os
// seus dados pessoais, contato e endereço.
export type Dependente = {
  id: string
  curto: string
  nome: string
  foto: string
  pessoal: { rotulo: string; valor: string }[]
  contato: { emails: string[]; telefones: { numero: string; tipo: TipoTelefone }[] }
  endereco: { rotulo: string; valor: string }[]
}
const enderecoBase = (rua: string, numero: string, bairro: string) => [
  { rotulo: 'CEP', valor: '88010-400' },
  { rotulo: 'País', valor: 'Brasil' },
  { rotulo: 'Estado', valor: 'Santa Catarina' },
  { rotulo: 'Cidade', valor: 'Florianópolis' },
  { rotulo: 'Bairro', valor: bairro },
  { rotulo: 'Rua', valor: rua },
  { rotulo: 'Número', valor: numero },
]
export const dependentes: Dependente[] = [
  {
    id: 'luiza', curto: 'Luiza M.', nome: 'Luiza Melo Medeiros', foto: dependente1,
    pessoal: [{ rotulo: 'Nome', valor: 'Luiza Melo Medeiros' }, { rotulo: 'CPF', valor: '794.560.099-98' }, { rotulo: 'RG', valor: '14.362.150-6' }, { rotulo: 'Nascimento', valor: '18/02/2011' }],
    contato: { emails: ['luiza.medeiros@gmail.com', 'thays.medeiros@gmail.com'], telefones: [{ numero: '(48) 99799-8888', tipo: 'Celular' }, { numero: '(48) 3244-1180', tipo: 'Residencial' }] },
    endereco: enderecoBase('Avenida das Palmeiras', '456', 'Centro'),
  },
  {
    id: 'marcos', curto: 'Marcos A.', nome: 'Marcos Almeida Medeiros', foto: dependente2,
    pessoal: [{ rotulo: 'Nome', valor: 'Marcos Almeida Medeiros' }, { rotulo: 'CPF', valor: '512.330.871-04' }, { rotulo: 'RG', valor: '11.208.774-3' }, { rotulo: 'Nascimento', valor: '07/09/2014' }],
    contato: { emails: ['thays.medeiros@gmail.com'], telefones: [{ numero: '(48) 99652-1430', tipo: 'Celular' }, { numero: '(48) 3244-1180', tipo: 'Residencial' }] },
    endereco: enderecoBase('Avenida das Palmeiras', '456', 'Centro'),
  },
  {
    id: 'mateus', curto: 'Mateus A.', nome: 'Mateus Andrade Medeiros', foto: dependente3,
    pessoal: [{ rotulo: 'Nome', valor: 'Mateus Andrade Medeiros' }, { rotulo: 'CPF', valor: '630.418.225-71' }, { rotulo: 'RG', valor: '9.874.512-0' }, { rotulo: 'Nascimento', valor: '21/03/2017' }],
    contato: { emails: ['thays.medeiros@gmail.com', 'mateus.medeiros@gmail.com'], telefones: [{ numero: '(48) 98823-4417', tipo: 'WhatsApp' }] },
    endereco: enderecoBase('Rua das Flores', '120', 'Trindade'),
  },
]
// Dependente selecionado e ordem do "Mais opções": guardados enquanto o protótipo está aberto, para o hub e as telas
// internas mostrarem o mesmo dependente.
let atual = dependentes[0].id
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
export function useDependenteAtual(): [Dependente, (id: string) => void] {
  const id = useSyncExternalStore(assinar, () => atual)
  return [dependentes.find((d) => d.id === id) ?? dependentes[0], (novo) => { atual = novo; ouvintes.forEach((f) => f()) }]
}
let ordem: string[] | undefined
export const ordemGuardada = () => ordem
export const guardarOrdem = (ids: string[]) => { ordem = ids }
// Registros de saúde por dependente (Alergias e Restrições alimentares, Figma 96910:73514 e 96910:72070): guardados
// enquanto o protótipo está aberto. A Luiza tem uma alergia, o Marcos uma restrição alimentar e o Mateus nenhum
// registro (mostra o estado vazio).
export type RegistroSaude = { id: string; tipo: string; descricao: string; anexos: { nome: string; tamanho: string }[] }
export type AreaSaude = 'alergias' | 'restricoes'
const registros: Record<AreaSaude, Record<string, RegistroSaude[]>> = {
  alergias: {
    luiza: [{ id: 'a1', tipo: 'Medicamentos (como antibióticos, analgésicos)', descricao: 'Descobri que meu filho tem alergia a dipirona de uma maneira que, infelizmente, muitos pais vivenciam: após a administração de um medicamento.', anexos: [{ nome: 'Prontuário', tamanho: '100 MB' }] }],
    marcos: [], mateus: [],
  },
  restricoes: {
    luiza: [],
    marcos: [{ id: 'r1', tipo: 'Alergia ao Glúten (não celíaca)', descricao: 'Meu filho tem alergia ao glúten, vou enviar o arquivo com as informações necessárias.', anexos: [{ nome: 'Laudo.pdf', tamanho: '240 KB' }] }],
    mateus: [],
  },
}
export const registrosDe = (area: AreaSaude, dependenteId: string) => registros[area][dependenteId] ?? []
export const guardarRegistros = (area: AreaSaude, dependenteId: string, lista: RegistroSaude[]) => { registros[area][dependenteId] = lista }

// Medicamentos por dependente (Figma 96910:73232). `uso` define as etapas do cadastro: contínuo (todos os dias, no horário
// definido), eventual (com observação da situação) e diário (dias da semana e horários). `dias` usa 0 = domingo a 6 = sábado.
export type UsoMedicamento = 'continuo' | 'eventual' | 'diario'
export type Medicamento = { id: string; nome: string; dosagem: string; anexos: { nome: string; tamanho: string }[]; uso: UsoMedicamento; observacao: string; dias: number[]; horarios: string[]; dataFinal: string; desativado?: boolean }
const todosDias = [0, 1, 2, 3, 4, 5, 6]
const medicamentos: Record<string, Medicamento[]> = {
  luiza: [
    { id: 'm1', nome: 'Nimesulida', dosagem: '500 mg', anexos: [], uso: 'eventual', observacao: 'Em caso de dor ou febre', dias: [], horarios: ['13:30'], dataFinal: '2027-12-11' },
    { id: 'm2', nome: 'Nimesulida', dosagem: '500 mg', anexos: [], uso: 'continuo', observacao: '', dias: todosDias, horarios: ['08:00', '20:00'], dataFinal: '2027-12-11', desativado: true },
    { id: 'm3', nome: 'Nimesulida', dosagem: '500 mg', anexos: [], uso: 'diario', observacao: '', dias: [1, 2, 3, 4], horarios: ['10:00', '17:30'], dataFinal: '2024-12-11' },
  ],
  marcos: [{ id: 'm4', nome: 'Dipirona', dosagem: '1 comprimido', anexos: [], uso: 'continuo', observacao: '', dias: todosDias, horarios: ['12:00'], dataFinal: '2027-06-30' }],
  mateus: [],
}
export const medicamentosDe = (dependenteId: string) => medicamentos[dependenteId] ?? []
export const guardarMedicamentos = (dependenteId: string, lista: Medicamento[]) => { medicamentos[dependenteId] = lista }