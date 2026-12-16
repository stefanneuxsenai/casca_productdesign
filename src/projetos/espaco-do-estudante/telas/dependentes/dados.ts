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
  { rotulo: 'País', valor: 'BR' },
  { rotulo: 'Estado', valor: 'Santa Catarina' },
  { rotulo: 'Cidade', valor: 'Florianópolis' },
  { rotulo: 'Bairro', valor: bairro },
  { rotulo: 'Logradouro', valor: rua },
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

// Responsáveis autorizados por dependente (Figma 96910:73933). `autorizacao`: contínua (sem prazo) ou temporária (início e
// fim, ISO); temporária com o fim no passado vira "Expirado". `ultimaEdicao` e `loginExistente` mudam o rodapé do Detalhes.
import fotoLindalva from '../../design-system/ilustracoes/img/responsavel/resp-lindalva.png'
import fotoMaristela from '../../design-system/ilustracoes/img/responsavel/resp-maristela.png'
import fotoCarlos from '../../design-system/ilustracoes/img/responsavel/resp-carlos.png'
import fotoMinerva from '../../design-system/ilustracoes/img/responsavel/resp-minerva.png'
export type ResponsavelAutorizado = { id: string; nome: string; cpf: string; nascimento: string; telefone: string; email: string; foto?: string; autorizacao: 'continua' | 'temporaria'; inicio: string; fim: string; agenda: boolean; ultimaEdicao?: string; loginExistente?: boolean }
const lindalva: ResponsavelAutorizado = { id: 'r-lindalva', nome: 'Lindalva Soares', cpf: '999.888.777-66', nascimento: '1990-02-11', telefone: '(99) 88888 7777', email: 'lindalva@gmail.com', foto: fotoLindalva, autorizacao: 'temporaria', inicio: '2026-01-10', fim: '2027-03-11', agenda: true, ultimaEdicao: '11/03/2026 às 14:30 por Thays Medeiros' }
const responsaveisPorDependente: Record<string, ResponsavelAutorizado[]> = {
  luiza: [
    lindalva,
    { id: 'r-maristela', nome: 'Maristela de Souza', cpf: '123.456.789-00', nascimento: '1985-07-02', telefone: '(48) 99123 4567', email: '', foto: fotoMaristela, autorizacao: 'continua', inicio: '', fim: '', agenda: false },
    { id: 'r-carlos', nome: 'Carlos Emanuel', cpf: '321.654.987-11', nascimento: '1982-11-20', telefone: '(48) 98877 6655', email: 'carlos@gmail.com', foto: fotoCarlos, autorizacao: 'continua', inicio: '', fim: '', agenda: true, loginExistente: true },
    { id: 'r-minerva', nome: 'Minerva Figueredo', cpf: '999.888.777-66', nascimento: '1990-02-11', telefone: '(99) 88888 7777', email: 'minerva@gmail.com', foto: fotoMinerva, autorizacao: 'temporaria', inicio: '2024-03-11', fim: '2025-03-11', agenda: true },
  ],
  marcos: [{ ...lindalva, id: 'r-lindalva-2' }, { id: 'r-carlos-2', nome: 'Carlos Emanuel', cpf: '321.654.987-11', nascimento: '1982-11-20', telefone: '(48) 98877 6655', email: 'carlos@gmail.com', foto: fotoCarlos, autorizacao: 'continua', inicio: '', fim: '', agenda: true, ultimaEdicao: '02/02/2026 às 09:10 por Thays Medeiros' }],
  mateus: [],
}
export const responsaveisDe = (dependenteId: string) => responsaveisPorDependente[dependenteId] ?? []
export const guardarResponsaveis = (dependenteId: string, lista: ResponsavelAutorizado[]) => { responsaveisPorDependente[dependenteId] = lista }

// Saídas antecipadas por dependente (Figma 96910:72432). `dias` usa 0 = domingo a 6 = sábado; datas em ISO.
export type SaidaAntecipada = { id: string; dias: number[]; tipo: 'recorrente' | 'eventual'; inicio: string; fim: string; horario: string; justificativa: string }
const saidas: Record<string, SaidaAntecipada[]> = {
  luiza: [{ id: 's1', dias: [1, 2, 3, 4], tipo: 'eventual', inicio: '2026-03-03', fim: '2026-03-18', horario: '11:00', justificativa: 'Solicito a saída antecipada do meu filho devido a compromisso familiar' }],
  marcos: [], mateus: [],
}
export const saidasDe = (dependenteId: string) => saidas[dependenteId] ?? []
export const guardarSaidas = (dependenteId: string, lista: SaidaAntecipada[]) => { saidas[dependenteId] = lista }

// Contexto do Responsável (Figma "Especificação - Redirecionamento", 96910:73882): qual matrícula está em uso na Home
// ("responsavel" = só Responsável; "estudante" = Responsável e Estudante) e se a área foi aberta pelo hub Meus dependentes.
// As telas do Estudante usam isso para mostrar o estado vazio com "Acessar meus dependentes", o alerta "Ir para dependentes"
// ou a faixa com o dependente selecionado.
let matriculaResponsavel: 'responsavel' | 'estudante' = 'responsavel'
let viaDependente = false
const ouvintesContexto = new Set<() => void>()
const assinarContexto = (f: () => void) => { ouvintesContexto.add(f); return () => { ouvintesContexto.delete(f) } }
const notificar = () => ouvintesContexto.forEach((f) => f())
export const definirMatriculaResponsavel = (m: 'responsavel' | 'estudante') => { if (m !== matriculaResponsavel) { matriculaResponsavel = m; notificar() } }
export const definirViaDependente = (v: boolean) => { if (v !== viaDependente) { viaDependente = v; notificar() } }
export const useMatriculaResponsavel = () => useSyncExternalStore(assinarContexto, () => matriculaResponsavel)
export const useViaDependente = () => useSyncExternalStore(assinarContexto, () => viaDependente)

// Dados das áreas do Estudante quando abertas pelo hub Meus dependentes: cursos do Desempenho e quantas cobranças cada
// dependente tem no Financeiro. As outras áreas mostram os mesmos dados do protótipo com a faixa do dependente.
import type { IdCenario } from '../desempenho/dados'
export const cursosDoDependente: Record<string, IdCenario[]> = { luiza: ['tecnico', 'ensino-medio'], marcos: ['ensino-medio'], mateus: ['jovem-aprendiz'] }
export const cobrancasDoDependente: Record<string, number> = { luiza: 99, marcos: 3, mateus: 2 }