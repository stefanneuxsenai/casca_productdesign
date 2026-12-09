import type { CartaoSalvo, Cobranca, SituacaoCobranca } from '../../design-system/componentes/financeiro'
// Dados fictícios do Financeiro (Figma ↳ Estudante › Financeiro - NOVO, nó 96862:44806). As 4 primeiras cobranças são
// as do quadro "Financeiro" (44807); as vencidas de 06/09 e 02/09 completam o "Filtro aplicado" (44839) e as pagas
// fecham o Resumo (10 pagos, 03 vencidos, 01 a vencer, 01 aguardando; no app "Aguardando" é uma situação à parte).
const linha = '894946189498465156489166548964631668'
const sistemas = 'Técnico em Desenvolvimento de Sistemas'
const jogos = 'Técnico em Desenvolvimento de jogos'
// Texto da dica (i): curso - turma - modalidade - responsável (formato da Tooltip 45105)
const dicaSistemas = `${sistemas} - T TDES 2024/1 M1 - Presencial - Luis Fernando Schwartz`
const dicaJogos = `${jogos} - T TDJG 2024/1 N1 - A distância - Adilson Ariel Frenzel Bernardes`
const paga = (id: string, vencimento: string, parcela: string, via: string, curso = sistemas): Cobranca & { cursoFiltro: string } => ({ id, situacao: 'Pago', parcela, linha, vencimento, valor: 'R$ 333,00', via, curso: curso === sistemas ? dicaSistemas : dicaJogos, cursoFiltro: curso, acoes: via === 'Pix' ? ['qrcode', 'boleto'] : ['cartao', 'qrcode', 'boleto'] })
export type CobrancaFin = Cobranca & { cursoFiltro: string }
// Boleto (Modal visualizar boleto 44991) e cartão vinculado (45106; apelido e final no lugar de {apelido} e 123)
export const codigoBoleto = 'SGN-01024508978-CM-2276597040-981197'
export const cartaoPadrao = { apelido: 'Cartão pessoal', final: '123' }
export const cobrancas: CobrancaFin[] = [
  { id: 'c1', situacao: 'A vencer', parcela: '5/5', linha, vencimento: '20/09/2024', prazo: 'Em 10 dias', valor: 'R$ 333,00', via: 'Pix', curso: dicaSistemas, cursoFiltro: sistemas, acoes: ['qrcode', 'boleto'], desconto: 'R$ 20,00' },
  { id: 'c2', situacao: 'Aguardando', parcela: '2/5', linha, vencimento: '30/10/2024', valor: 'R$ 333,00', via: 'Cartão de Credito', curso: dicaJogos, cursoFiltro: jogos, acoes: ['cartao', 'qrcode', 'boleto'] },
  { id: 'c3', situacao: 'Vencida', parcela: '3/5', linha, vencimento: '05/09/2024', prazo: 'Há 5 dias', valor: 'R$ 333,00', via: 'Cartão de Credito', curso: dicaSistemas, cursoFiltro: sistemas, acoes: ['pagar', 'cartao', 'qrcode', 'boleto'] },
  paga('c4', '01/08/2024', '5/5', 'Cartão de Credito'),
  { id: 'c5', situacao: 'Vencida', parcela: '3/5', linha, vencimento: '06/09/2024', prazo: 'Há 4 dias', valor: 'R$ 333,00', via: 'Boleto', curso: dicaJogos, cursoFiltro: jogos, acoes: ['cartao', 'qrcode', 'boleto'] },
  { id: 'c6', situacao: 'Vencida', parcela: '3/5', linha, vencimento: '02/09/2024', prazo: 'Há 8 dias', valor: 'R$ 333,00', via: 'Cartão de Credito', curso: dicaSistemas, cursoFiltro: sistemas, acoes: ['pagar', 'cartao', 'boleto'], alteracaoPendente: true },
  paga('c7', '01/07/2024', '4/5', 'Cartão de Credito'),
  paga('c8', '01/06/2024', '3/5', 'Cartão de crédito recorrente'),
  paga('c9', '01/05/2024', '2/5', 'Cartão de crédito recorrente'),
  paga('c10', '01/04/2024', '1/5', 'Pix'),
  paga('c11', '30/08/2024', '1/5', 'Boleto', jogos),
  paga('c12', '30/07/2024', '5/5', 'Cartão de Credito', jogos),
  paga('c13', '30/06/2024', '4/5', 'Cartão de Credito', jogos),
  paga('c14', '30/05/2024', '3/5', 'Pix', jogos),
  paga('c15', '30/04/2024', '2/5', 'Boleto', jogos),
]
// Filtro (ModalSheet - Filter 45047): opções do Figma
export const opcoesExibir = ['Todos', 'Aguardando', 'A vencer', 'Vencido', 'Pago', 'Cancelado'] as const
export const opcoesCursos = ['Todos', 'Técnico em Desenvolvimento de jogos ', sistemas]
export const opcoesAno = ['2024', '2023']
export const opcoesMetodo = ['Todos', 'Cartão de crédito', 'Cartão de crédito recorrente', 'Boleto/Pix'] as const
export type FiltroFinanceiro = { exibir: string; curso: string; ano: string; metodo: string }
export const filtroPadrao: FiltroFinanceiro = { exibir: 'Todos', curso: 'Todos', ano: '2024', metodo: 'Todos' }
const situacaoDoChip: Record<string, SituacaoCobranca> = { Aguardando: 'Aguardando', 'A vencer': 'A vencer', Vencido: 'Vencida', Pago: 'Pago', Cancelado: 'Cancelado' }
export const qtdFiltros = (f: FiltroFinanceiro) => (Object.keys(filtroPadrao) as (keyof FiltroFinanceiro)[]).filter((k) => f[k] !== filtroPadrao[k]).length
const data = (d: string) => d.split('/').reverse().join('')
/** Aplica o filtro; com filtro, ordena pelo vencimento mais recente (como o "Filtro aplicado"). */
export function filtrarCobrancas(lista: CobrancaFin[], f: FiltroFinanceiro) {
  const r = lista.filter((c) => (f.exibir === 'Todos' || c.situacao === situacaoDoChip[f.exibir])
    && (f.curso === 'Todos' || c.cursoFiltro === f.curso.trim())
    && c.vencimento.endsWith(f.ano)
    && (f.metodo === 'Todos' || (f.metodo === 'Cartão de crédito' ? c.via === 'Cartão de Credito' : f.metodo === 'Boleto/Pix' ? c.via === 'Boleto' || c.via === 'Pix' : c.via === f.metodo)))
  return qtdFiltros(f) ? [...r].sort((a, b) => data(b.vencimento).localeCompare(data(a.vencimento))) : r
}
// App (resumo_widget): "Aguardando" é uma situação própria, separada de "A vencer"
export const resumo = (lista: CobrancaFin[]) => ({
  pagos: lista.filter((c) => c.situacao === 'Pago').length,
  vencidos: lista.filter((c) => c.situacao === 'Vencida').length,
  aVencer: lista.filter((c) => c.situacao === 'A vencer').length,
  aguardando: lista.filter((c) => c.situacao === 'Aguardando').length,
})
// Comunicado de prorrogação (comunicado_prorrogacao_widget do app), na lista de contratos vigentes
export const comunicado = { dataEnvio: '12/09/2024', enviadoPara: 'exemplo.conta@gmail.com' }
// Meus cartões (Gestão de Cartões 44863): cartões salvos em serviços do SENAI e do SESI ({apelido} e 1234 no Figma)
export const cartoesIniciais: { senai: CartaoSalvo[]; sesi: CartaoSalvo[] } = {
  senai: [{ id: 's1', apelido: 'Cartão pessoal', final: '1234' }, { id: 's2', apelido: 'Cartão da empresa', final: '5678' }, { id: 's3', apelido: 'Cartão do responsável', final: '9012' }],
  sesi: [{ id: 'e1', apelido: 'Cartão pessoal', final: '1234' }, { id: 'e2', apelido: 'Cartão da mãe', final: '3456' }, { id: 'e3', apelido: 'Cartão reserva', final: '7890' }],
}
// Contratos vigentes (44893) e o detalhe (Detalhes de contratos 44929; {apelido ou nome} e xx/xx/xxxx trocados por dados)
export type Contrato = { id: string; instituicao: 'SENAI' | 'SESI'; curso: string; turma: string; tipoCurso: string; matricula: string; aluno: string; tipo: string; numero: string; data: string; vencimento: string; parcelas: string; politica: string; cartao: { apelido: string; final: string }; porcentagem: string; total: string; pagar: string }
export const contratos: Contrato[] = [
  { id: 'senai', instituicao: 'SENAI', curso: 'Ensino Médio', turma: 'EM EM 2023/1 M6', tipoCurso: 'Ensino Técnico Integrado', matricula: '1809590', aluno: 'Ruan Alves Petriz Junior', tipo: 'Rematrícula', numero: '10649771507585/2024', data: '15/01/2024', vencimento: 'Dia 15', parcelas: '5x de R$ 59,40', politica: 'Dependente legais de Trabalhadores ou Trabalhadores da Indústria', cartao: { apelido: 'Cartão pessoal', final: '1234' }, porcentagem: '-50%', total: 'R$ 594,00', pagar: 'R$ 297,00' },
  { id: 'sesi', instituicao: 'SESI', curso: 'Ensino Fundamental', turma: 'EF EF 2013/1 M6', tipoCurso: 'Ensino Fundamental', matricula: '1809590', aluno: 'Ruan Alves Petriz Junior', tipo: 'Matrícula', numero: '10649771503321/2024', data: '10/01/2024', vencimento: 'Dia 10', parcelas: '10x de R$ 120,00', politica: 'Dependente legais de Trabalhadores ou Trabalhadores da Indústria', cartao: { apelido: 'Cartão da mãe', final: '3456' }, porcentagem: '-50%', total: 'R$ 2.400,00', pagar: 'R$ 1.200,00' },
]