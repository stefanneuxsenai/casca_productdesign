import { useSyncExternalStore } from 'react'
import { responsaveisCadastrados, responsavelPrincipal } from '../rematricula/dados'
import { adicionarRequerimento, requerimentosAtuais, type Requerimento } from './dados'
// Novo requerimento (Figma ↳ Requerimento - NOVO: Dados Gerais 51231, 51270, 51311…, folhas de tipo 51695 e de matrícula 51697, dropdowns de
// e-mail 51769 e de formato 51787, Termos 51994, conclusão 52003 e 52025; serviços com cobrança: Apressamento 52240, Aproveitamento 53824,
// Colação 54585, Desistência 54737 e Prova em 2ª chamada 52351, com as folhas de responsáveis e de unidades curriculares). O rascunho fica
// num store de módulo.
export type Formato = 'Digital' | 'Impresso'
/** Passos de "Informações" de um serviço (cada um é uma tela). */
export type PassoServico = 'responsavel' | 'responsavel-ucs' | 'desistencia' | 'historico' | 'observacao' | 'ucs' | 'dados-cadastrais' | 'justificativa' | 'observacao-anexo' | 'aac' | 'aac-anexo' | 'trancamento' | 'polo' | 'anexo-opcional' | 'extras' | 'data-frequencia' | 'data-emissao' | 'desconto'
export type ConfigServico = { passos: PassoServico[]; /** Segundo trancamento: muda o aviso e o texto da data de retorno (Figma 56479). */ segundaVez?: boolean; /** Título da tela quando o Figma usa outro texto que o da lista. */ titulo?: string; /** Valor fixo do serviço. */ valor?: number; /** Valor por unidade curricular marcada. */ valorUc?: number }
export type TipoRequerimento = { id: string; nome: string; /** Só o responsável legal pode pedir (homolog: diálogo "Atenção" para o Estudante). */ soResponsavel?: boolean; categoria: 'Documento' | 'Serviço'; formatos: Formato[]; aviso?: string; emissao?: 'certificados'; servico?: ConfigServico; /** Documento digital emitido na hora (Declarações). */ imediato?: boolean; /** Quem já concluiu o curso pede a 2ª via, com cobrança (Figma "2ª Via Certificado Final" e "Diploma 2ª via"). */ segundaVia?: { nome: string; aviso: string; servico: ConfigServico } }
const doc = (nome: string, formatos: Formato[] = ['Impresso'], extra: Partial<TipoRequerimento> = {}): TipoRequerimento => ({ id: nome, nome, categoria: 'Documento', formatos, ...extra })
const servico = (nome: string, servico?: ConfigServico): TipoRequerimento => ({ id: nome, nome, categoria: 'Serviço', formatos: [], servico })
const ambos: Formato[] = ['Digital', 'Impresso']
/** Lista do modal "Tipo do requerimento" (Figma 51695). Os formatos de cada documento seguem o subtítulo do Figma ("Documento • Impresso"). */
export const tiposRequerimento: TipoRequerimento[] = [
  doc('Atestado de Frequência', ambos, { servico: { passos: ['extras'] } }), doc('Certidão de Conclusão de Curso'), doc('Certificado Final', ['Impresso'], { emissao: 'certificados', segundaVia: { nome: 'Certificado final - 2ª via', aviso: 'Emissão 2ª Via', servico: { passos: ['responsavel'], valor: 39, titulo: 'Certificado final - 2ª via' } } }),
  doc('Certificado Intermediário', ['Impresso'], { aviso: 'O Certificado Intermediário é emitido apenas para quem concluiu módulos do curso. Após a análise da secretaria, o documento fica disponível no e-mail informado e em Certificados.' }),
  doc('Comprovante de Frequência e Rendimento Escolar - SED'), doc('Comprovante de Frequência Mensal - SED', ['Impresso'], { servico: { passos: ['data-frequencia'] } }), doc('Contrato', ambos),
  doc('Declaração de Comparecimento', ambos, { imediato: true, servico: { passos: ['data-emissao'] } }), doc('Declaração de Conclusão de Curso', ambos, { imediato: true }), doc('Declaração de Matrícula', ambos, { imediato: true, servico: { passos: ['extras'] } }),
  doc('Diploma', ['Impresso'], { segundaVia: { nome: 'Diploma 2ª via', aviso: 'O Diploma 2ª via é emitido mediante pagamento da taxa de emissão. Após a análise da secretaria, a cobrança fica disponível no Financeiro e o documento é entregue na unidade.', servico: { passos: ['responsavel', 'anexo-opcional'], valor: 100, titulo: 'Diploma 2ª via' } } }),
  doc('Histórico Escolar', ambos), doc('Plano de Curso (Ementa)', ambos, { servico: { passos: ['ucs'], valorUc: 25 } }),
  servico('Alteração cadastral', { passos: ['dados-cadastrais', 'observacao'] }), servico('Apressamento de Registro de Diplomas', { passos: ['responsavel', 'observacao'], valor: 100 }),
  servico('Aproveitamento de Estudos', { passos: ['responsavel-ucs', 'historico', 'observacao'], valorUc: 50 }), servico('Aproveitamento de Egressos', { passos: ['ucs', 'observacao-anexo'], valorUc: 50 }), servico('Colação de Grau Especial', { passos: ['responsavel', 'observacao'], valor: 100 }),
  servico('Cadastro de Atividades Acadêmicas Complementares', { passos: ['aac', 'aac-anexo'], titulo: 'Atividades Acadêmicas Complementares - AAC' }), servico('Comprovante de Matrícula - SED'), servico('Desistência', { passos: ['desistencia', 'observacao'] }),
  servico('Justificativa de Falta', { passos: ['justificativa', 'observacao-anexo'] }),
  { ...servico('Prova em 2ª chamada', { passos: ['responsavel-ucs', 'observacao'], valorUc: 37 }), soResponsavel: true }, servico('Rematrícula Fora de Prazo', { passos: ['responsavel'], valor: 56, titulo: 'Rematrícula Fora do Prazo' }), servico('Retorno de Trancamento', { passos: ['observacao'] }), servico('Solicitação de Desconto', { passos: ['desconto', 'observacao-anexo'] }), servico('Revisão de Notas', { passos: ['ucs', 'observacao'] }),
  servico('Trancamento', { passos: ['trancamento'] }), servico('Transferência de Polo', { passos: ['polo', 'observacao'] }), servico('Transferência Interna', { passos: ['observacao'] }), servico('Transferência Externa', { passos: ['observacao'] }), servico('Validação de Competências', { passos: ['ucs', 'observacao'] }),
]
export const subtituloTipo = (t: TipoRequerimento) => (t.categoria === 'Serviço' ? 'Serviço' : `Documento • ${t.formatos.length > 1 ? 'Digital e Impresso' : t.formatos[0]}`)
export type Matricula = { id: string; curso: string; numero: string; situacao: 'Matriculado' | 'Concluinte' | 'Evadido' }
export const matriculas: Matricula[] = [
  { id: 'ads', curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', numero: '1810233', situacao: 'Concluinte' },
  { id: 'tds', curso: 'Técnico em Desenvolvimento de Sistemas', numero: '1809590', situacao: 'Matriculado' },
]
export const situacoesMatricula = ['Todos', 'Matriculado', 'Concluinte', 'Evadido']
/** Responsáveis da folha "Responsáveis" (Figma 53769): os mesmos da Rematrícula; novos só pela secretaria. */
export const responsaveisRequerimento = [responsavelPrincipal, ...responsaveisCadastrados.filter((r) => r.id === 'marcia' || r.id === 'luiza')]
export const motivosDesistencia = ['Alistamento Militar', 'Aluno Jubilado', 'Dificuldade com informática', 'Dificuldade com o Ambiente Virtual', 'Dificuldade com o cumprimento dos prazos', 'Dificuldade com as atividades', 'Dificuldade de acesso à internet']
export const dadosCadastrais = ['Data de Nascimento', 'Nome e identificação', 'Endereço', 'Telefone', 'E-mail', 'Documento', 'Filiação e naturalidade', 'Foto', 'Outros']
export const tiposDocumento = ['Identificação Civil', 'CNH', 'Documento Militar', 'Documentos Trabalhistas', 'Certidão Civil', 'Outros']
export const motivoAjus = 'Ausência justificada com critérios (AJUS)'
export const submotivosAjus = ['Doença infectocontagiosa', 'Gestação', 'Serviço militar obrigatório', 'Representação esportiva ou cultural']
export const justificativasFalta = ['Boletim de ocorrência', 'Declarações de trabalho', 'Declarações escolares', 'Férias do responsável pelo aluno', 'Luto', 'Motivos pessoais dos alunos e/ou familiares', 'Participação em concursos/competições', motivoAjus]
export const motivosTrancamento = ['Dificuldades financeiras', 'Problemas de saúde', 'Questões profissionais', 'Mudança de cidade', 'Questões familiares', 'Outros']
export const modalidadesAac = ['Ensino', 'Pesquisa', 'Extensão']
export const tiposAtividadeAac = ['Curso de extensão', 'Palestra ou seminário', 'Monitoria', 'Iniciativa científica']
export const polosTransferencia = ['SESI/SC - Capivari de Baixo', 'SESI/SC - Florianópolis', 'SESI/SC - Joinville', 'SESI/SC - Blumenau']
export const coordenadorAac = 'Eric Tomas Zancanaro'
/** Informações extras do Atestado de Frequência e da Declaração de Matrícula (informacoes_extras_matricula_widget do app). */
export const informacoesExtras = ['Turno', 'Listar Ucs disponíveis', 'CH Cursada', 'Dias da Semana e Horários', 'Dias de Início e Termino do Curso']
/** Subopções de "Listar Ucs disponíveis" (homolog: Nota e Frequência, com interruptor). Guardadas em extras como "Listar Ucs disponíveis › Nota". */
export const extraListarUcs = 'Listar Ucs disponíveis'
export const subextrasUcs = ['Nota', 'Frequência']
export const subextraChave = (s: string) => `${extraListarUcs} › ${s}`
export const extrasPrincipais = (extras: string[]) => extras.filter((e) => informacoesExtras.includes(e))
/** Opções do app para a Solicitação de Desconto (tipos de desconto vêm do backend). */
export const tiposDesconto = ['Dependente legal de Trabalhador da Indústria', 'Trabalhador da Indústria', 'Bolsa de estudos', 'Convênio institucional']
export const mesesFrequencia = ['Janeiro/2025', 'Fevereiro/2025', 'Março/2025', 'Abril/2025', 'Maio/2025', 'Junho/2025']
/** Fim do contrato vigente: limite da data de retorno do trancamento (Figma 56014, "Data final do contrato vigente"). */
export const fimContrato = '2027-06-30'
const dataBr = (iso: string) => iso.split('-').reverse().join('/')
/** Data final da justificativa: início + (dias − 1), como no Figma (02/03 + 3 dias = 04/03). */
export function dataFinalJustificativa(inicio?: string, dias?: string) {
  const n = Number(dias)
  if (!inicio || !n || n < 1) return undefined
  const d = new Date(`${inicio}T12:00:00`)
  d.setDate(d.getDate() + n - 1)
  return d.toISOString().slice(0, 10)
}
export const hojeIso = () => new Date().toISOString().slice(0, 10)
export const retornoValido = (iso?: string) => !!iso && iso > hojeIso() && iso <= fimContrato
/** 12 unidades curriculares em 3 períodos (Figma 54386 e 54417: "0/12", Período 1 a 3). */
export type UcRequerimento = { id: string; nome: string; periodo: number }
const periodoUcs = (periodo: number, nomes: string[]): UcRequerimento[] => nomes.map((nome) => ({ id: `p${periodo}-${nome}`, nome, periodo }))
export const ucsRequerimento: UcRequerimento[] = [
  ...periodoUcs(1, ['Testes e Qualidade de Software', 'Fundamentos de Programação', 'Programação em Python', 'Programação em Java', 'Estruturas de Dados', 'Programação Orientada a Objetos (POO)']),
  ...periodoUcs(2, ['Banco de Dados', 'Desenvolvimento Web', 'Redes de Computadores']), ...periodoUcs(3, ['Desenvolvimento Mobile', 'Segurança da Informação', 'Engenharia de Software']),
]
export type ArquivoRequerimento = { nome: string; tamanho: string }
type Rascunho = {
  matriculaId?: string; tipoId?: string; email?: string; formato?: Formato; salvarEmail: boolean; aceite: boolean
  campos: Record<string, string>; dados: string[]; documentos: string[]; anexosAac: ArquivoRequerimento[]; /** Anexos de cada dado cadastral (desktop da Alteração Cadastral). */ anexosDados: Record<string, ArquivoRequerimento[]>; extras: string[]
  responsavelId?: string; ucs: string[]; motivo?: string; historico?: ArquivoRequerimento; ementa?: ArquivoRequerimento; observacao: string; anexo?: ArquivoRequerimento
  criado?: Requerimento; criadoTipo?: TipoRequerimento; formatoCriado?: Formato; imediato?: boolean
}
const vazio = (): Rascunho => ({ salvarEmail: false, aceite: false, ucs: [], observacao: '', campos: {}, dados: [], documentos: [], anexosAac: [], anexosDados: {}, extras: [] })
let rascunho: Rascunho = vazio()
let emailsSalvos = ['talya.fernandes@gmail.com', 'talya.silva@gmail.com']
const ouvintes = new Set<() => void>()
const emitir = () => ouvintes.forEach((o) => o())
export const primeiroEmail = () => emailsSalvos[0]
export const useRascunhoRequerimento = () => useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => rascunho)
export const useEmailsSalvos = () => useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => emailsSalvos)
export function atualizarRascunho(p: Partial<Rascunho>) { rascunho = { ...rascunho, ...p }; emitir() }
/** Escolher o tipo zera o formato e as informações do serviço; com um formato só, ele já vem marcado. */
export function escolherTipo(t: TipoRequerimento) {
  rascunho = { ...rascunho, tipoId: t.id, formato: undefined, responsavelId: undefined, ucs: [], motivo: undefined, historico: undefined, ementa: undefined, observacao: '', anexo: undefined, campos: {}, dados: [], documentos: [], anexosAac: [], anexosDados: {}, extras: [] }
  const efetivo = tipoDo(rascunho)
  if (efetivo?.formatos.length === 1) rascunho = { ...rascunho, formato: efetivo.formatos[0] }
  emitir()
}
export function definirCampo(chave: string, valor?: string) { const c = { ...rascunho.campos }; if (valor === undefined || valor === '') delete c[chave]; else c[chave] = valor; rascunho = { ...rascunho, campos: c }; emitir() }
export function adicionarEmail(email: string) { if (!emailsSalvos.includes(email)) { emailsSalvos = [...emailsSalvos, email]; emitir() } }
export function reiniciarRascunho() { rascunho = vazio(); emitir() }
/** Tipo em vigor: a 2ª via (Concluinte) e o 2º trancamento mudam o nome, o formato e os passos do tipo da lista. */
export function tipoDo(r: Rascunho): TipoRequerimento | undefined {
  const base = tiposRequerimento.find((t) => t.id === r.tipoId)
  const m = matriculas.find((x) => x.id === r.matriculaId)
  if (!base || !m) return base
  if (base.segundaVia && m.situacao === 'Concluinte') return { ...base, nome: base.segundaVia.nome, aviso: base.segundaVia.aviso, formatos: ['Digital'], servico: base.segundaVia.servico }
  if (base.id === 'Trancamento' && base.servico && requerimentosAtuais().some((x) => x.titulo.startsWith('Trancamento') && x.matricula === m.numero && x.situacao !== 'Cancelado')) return { ...base, servico: { ...base.servico, segundaVez: true } }
  return base
}
/** Só um Certificado Final por mês em análise para a mesma matrícula (Figma "Feedback Limitação"). */
export function limiteMensal(r: Rascunho) {
  const m = matriculas.find((x) => x.id === r.matriculaId)
  return !!m && r.tipoId === 'Certificado Final' && requerimentosAtuais().some((x) => x.titulo.toLowerCase().startsWith('certificado final') && x.matricula === m.numero && ['Aguardando Retorno', 'Aguardando Retorno Cliente', 'Em Análise'].includes(x.situacao))
}
export const emissaoImediata = (t?: TipoRequerimento, f?: Formato) => !!t?.imediato && f === 'Digital'
export const limiteMensalAtual = () => limiteMensal(rascunho)
export const matriculaDo = (r: Rascunho) => matriculas.find((m) => m.id === r.matriculaId)
export const responsavelDo = (r: Rascunho) => responsaveisRequerimento.find((x) => x.id === r.responsavelId)
/** Total do serviço: valor fixo ou valor por unidade curricular marcada. */
export function valorDoServico(r: Rascunho) {
  const c = tipoDo(r)?.servico
  if (!c) return undefined
  return c.valorUc ? c.valorUc * r.ucs.length : c.valor
}
export const brlReq = (n: number) => `R$ ${n.toFixed(2).replace('.', ',')}`
/** "P1 - Testes e Qualidade de Software" para a lista de valores do rodapé. */
export const ucsMarcadas = (r: Rascunho) => ucsRequerimento.filter((u) => r.ucs.includes(u.id))
/** Passo de "Informações" preenchido? (libera o Próximo). */
export function passoCompleto(r: Rascunho, p: PassoServico) {
  switch (p) {
    case 'responsavel': return !!r.responsavelId
    case 'responsavel-ucs': return !!r.responsavelId && r.ucs.length > 0
    case 'desistencia': return !!r.responsavelId && !!r.motivo
    case 'historico': return !!r.historico && !!r.ementa
    case 'observacao': return r.observacao.trim().length >= 10
    case 'extras': return true
    case 'data-frequencia': return !!r.campos.mesFrequencia
    case 'data-emissao': return !!r.campos.dataEmissao
    case 'desconto': return !!r.campos.tipoDesconto
    case 'ucs': return r.ucs.length > 0
    case 'dados-cadastrais': return r.dados.length > 0
    case 'justificativa': return !!(r.campos.tipoJf && r.campos.motivoJf && (r.campos.motivoJf !== motivoAjus || r.campos.submotivoJf) && r.campos.inicio && Number(r.campos.dias) > 0)
    case 'anexo-opcional': return true
    case 'observacao-anexo': return r.observacao.trim().length >= 10 && !!r.anexo
    case 'aac': return !!(r.campos.modalidade && r.campos.tipoAtividade && r.campos.dataInicio && r.campos.dataFim && r.campos.dataFim >= r.campos.dataInicio)
    case 'aac-anexo': return r.anexosAac.length > 0
    case 'trancamento': return !!r.responsavelId && !!r.campos.motivoTrancamento && retornoValido(r.campos.dataRetorno)
    case 'polo': return !!r.campos.polo
  }
}
export const infoCompleta = (r: Rascunho) => (tipoDo(r)?.servico?.passos ?? []).every((p) => passoCompleto(r, p))
export const rascunhoCompleto = (r: Rascunho) => {
  const t = tipoDo(r)
  if (!(r.matriculaId && t && r.email)) return false
  if (limiteMensal(r)) return false
  return t.categoria === 'Serviço' ? !!t.servico : !!r.formato
}
/** Concluir: grava o requerimento no topo da lista e guarda o resumo para a tela de conclusão. */
export function concluirRascunho() {
  const t = tipoDo(rascunho)
  const m = matriculaDo(rascunho)
  if (!t || !m || !rascunho.email) return
  if (rascunho.salvarEmail) adicionarEmail(rascunho.email)
  const valor = valorDoServico(rascunho)
  const porPeriodo = [1, 2, 3].map((p) => ({ periodo: `Período ${p}`, ucs: ucsMarcadas(rascunho).filter((u) => u.periodo === p).map((u) => ({ nome: u.nome, horas: '300 horas' })) })).filter((x) => x.ucs.length > 0)
  const anexos = [rascunho.historico && { ...rascunho.historico, nome: `Histórico escolar: ${rascunho.historico.nome}` }, rascunho.ementa && { ...rascunho.ementa, nome: `Ementa: ${rascunho.ementa.nome}` }, rascunho.anexo, ...rascunho.anexosAac, ...Object.values(rascunho.anexosDados).flat()].filter((x): x is ArquivoRequerimento => !!x)
  const c = rascunho.campos
  const detalhes: [string, string][] = []
  if (rascunho.motivo) detalhes.push(['Motivo da desistência:', rascunho.motivo])
  if (rascunho.dados.length) detalhes.push(['Dados a alterar:', rascunho.dados.join(', ')])
  if (c.tipoJf) detalhes.push(['Tipo:', c.tipoJf], ['Motivo:', c.submotivoJf ? `${c.motivoJf} - ${c.submotivoJf}` : c.motivoJf ?? ''], ['Período:', `${dataBr(c.inicio)} a ${dataBr(dataFinalJustificativa(c.inicio, c.dias) ?? c.inicio)} (${c.dias} dias)`])
  if (c.modalidade) detalhes.push(['Modalidade:', c.modalidade], ['Tipo de atividade:', c.tipoAtividade ?? ''], ['Período:', `${dataBr(c.dataInicio)} a ${dataBr(c.dataFim)}`], ['Coordenador:', coordenadorAac])
  if (c.motivoTrancamento) detalhes.push(['Motivo do trancamento:', c.motivoTrancamento], ['Data de retorno:', dataBr(c.dataRetorno)])
  if (c.polo) detalhes.push(['Polo:', c.polo])
  const criado = adicionarRequerimento({
    titulo: t.nome, contato: rascunho.email, matricula: m.numero, curso: m.curso,
    emitido: emissaoImediata(t, rascunho.formato), valor: valor !== undefined ? brlReq(valor) : undefined, periodos: porPeriodo, observacao: rascunho.observacao.trim() || undefined, anexos, detalhes,
  })
  rascunho = { ...vazio(), criado, criadoTipo: t, formatoCriado: rascunho.formato, imediato: emissaoImediata(t, rascunho.formato) }
  emitir()
}
/** Previsão de entrega mostrada na conclusão (o Figma traz "Em até xx dias"). */
export const previsaoEntrega = (f?: Formato) => (f === 'Impresso' ? 'Em até 5 dias úteis' : 'Em até 2 dias úteis')
