import { useSyncExternalStore } from 'react'
import type { StatusEtapa } from '../../design-system/componentes/etapas'
import type { PagamentoEdital, RegimePermanencia, PeriodoUcs, ResponsavelPagamento, SituacaoEdital, UnidadeCurricular } from '../../design-system/componentes/rematricula'
// Dados da Rematrícula (Figma ↳ Estudante › Rematricula - NOVO, nó 96862:11976). Os 5 editais são os cartões do quadro
// "Rematricula em andamento" (46766); os detalhes seguem "Rematricula Concluida" (46864 e 46808). O estudante é o do app
// (no Figma aparece "Jaqueline de S. Nunes"); {label} virou "Responsável"; "Sistema" virou "Sistemas". O estado fica em um
// store do módulo: cancelar uma rematrícula (e, nas próximas fases, concluir uma) muda a situação do edital na lista.
export type Edital = {
  id: string
  edital: string
  situacao: SituacaoEdital
  curso: string
  turma: string
  aluno: string
  status: StatusEtapa[]
  periodos: PeriodoUcs[]
  total: string
  cargaMinima: string
  cargaTotal: string
  responsaveis: ResponsavelPagamento[]
  contrato: string
  pagamento: PagamentoEdital
  /** Orientações da folha "Ajustes necessários" (edital em ajustes). */
  orientacoes?: string
  /** Arquivo "Termo de Compromisso" do detalhe (app: rematricula_attachment_widget). */
  termo?: string
}
const periodosA: PeriodoUcs[] = [
  { periodo: 'Período 1', ucs: [{ nome: 'Testes e Qualidade de Software', valor: 'R$ 333,00' }, { nome: 'Redes de Computadores', valor: 'R$ 333,00' }, { nome: 'Fundamentos de Programação', valor: 'R$ 333,00' }] },
  { periodo: 'Período 2', ucs: [{ nome: 'Algoritmos', valor: 'R$ 333,00' }, { nome: 'Programação em Python', valor: 'R$ 333,00' }, { nome: 'Projeto Integrador', valor: 'R$ 333,00' }] },
]
const periodosB: PeriodoUcs[] = [
  { periodo: 'Período 1', ucs: [{ nome: 'Lógica de Programação', valor: 'R$ 333,00' }, { nome: 'Desenvolvimento Web', valor: 'R$ 333,00' }, { nome: 'Banco de Dados', valor: 'R$ 333,00' }] },
  { periodo: 'Período 2', ucs: [{ nome: 'Programação Orientada a Objetos (POO)', valor: 'R$ 333,00' }, { nome: 'Desenvolvimento Mobile', valor: 'R$ 333,00' }, { nome: 'Segurança da Informação', valor: 'R$ 333,00' }] },
]
const responsaveis: ResponsavelPagamento[] = [
  { nome: 'André Luiz Pereira', cpf: '990.061.199-38', porcentagem: '50%', papel: 'Responsável' },
  { nome: 'Luciana de Souza Pereira', cpf: '419.827.009-04', porcentagem: '50%', papel: 'Responsável' },
]
const pagamento = (situacao: PagamentoEdital['situacao']): PagamentoEdital => ({ parcelas: '12x R$ 83,25', titular: 'André Luiz', final: '1234', situacao, porcentagem: '-50%', total: 'R$ 1998,00', pagar: 'R$ 999,00' })
const base = { aluno: 'Talya Fernandes', total: 'R$ 1998,00', cargaMinima: '300 horas', cargaTotal: '600 horas', responsaveis, contrato: '100 KB', turma: 'T DESI 2023/1 N1' }
const editaisIniciais: Edital[] = [
  { ...base, id: '2025-1', edital: '2025/1', situacao: 'Aguardando rematrícula', curso: 'Técnico em Desenvolvimento de Sistemas', status: [{ titulo: 'Aguardando rematrícula', data: '18/09/2024 às 17:00', situacao: 'atual' }], periodos: periodosA, pagamento: pagamento('Em análise') },
  { ...base, id: '2024-2-andamento', edital: '2024/2', situacao: 'Em andamento', curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', status: [{ titulo: 'Em Andamento', data: '18/09/2024 às 17:30', situacao: 'atual' }, { titulo: 'Rematrícula iniciada', data: '18/09/2024 às 17:10', situacao: 'concluida' }], periodos: periodosA, pagamento: pagamento('Em análise') },
  { ...base, id: '2024-2-aprovacao', edital: '2024/2', situacao: 'Em aprovação', curso: 'Técnico em Desenvolvimento de Sistemas', status: [{ titulo: 'Em aprovação', data: '19/09/2024 às 09:15', situacao: 'atual' }, { titulo: 'Rematrícula enviada', data: '18/09/2024 às 17:30', situacao: 'concluida' }], periodos: periodosA, pagamento: pagamento('Em análise') },
  { ...base, id: '2024-2-ajustes', edital: '2024/2', situacao: 'Em ajustes', curso: 'Técnico em Desenvolvimento de Sistemas', status: [{ titulo: 'Em ajustes', data: '20/09/2024 às 10:40', situacao: 'atual' }, { titulo: 'Em aprovação', data: '19/09/2024 às 09:15', situacao: 'concluida' }, { titulo: 'Rematrícula enviada', data: '18/09/2024 às 17:30', situacao: 'concluida' }], periodos: periodosA, pagamento: pagamento('Em análise'), orientacoes: 'Anexe o comprovante de residência atualizado e confirme com a Secretaria o responsável financeiro da matrícula.' },
  { ...base, id: '2023-1', edital: '2023/1', situacao: 'Aprovado', curso: 'Técnico em Eletromecânica', status: [{ titulo: 'Aguardando Secretária', data: '18/09/2024 às 18:30', situacao: 'atual' }, { titulo: 'Em aprovação', data: '18/09/2024 às 17:30', situacao: 'concluida' }, { titulo: 'Rematrícula enviada', data: '18/09/2024 às 17:00', situacao: 'concluida' }], periodos: periodosB, pagamento: pagamento('Pagamento aprovado') },
]
/** Situações que só existem no app (aguardando assinatura/aceite, rematrícula confirmada, em elaboração): aparecem no estado de preview "situacoes-app" da lista. 	ermo mostra o Termo de Compromisso no detalhe. */
export const editaisApp: Edital[] = [
  { ...base, id: '2025-1-assinatura', edital: '2025/1', situacao: 'Aguardando assinatura/aceite', curso: 'Técnico em Desenvolvimento de Sistemas', status: [{ titulo: 'Aguardando assinatura/aceite', data: '21/09/2024 às 08:20', situacao: 'atual' }, { titulo: 'Rematrícula enviada', data: '20/09/2024 às 17:30', situacao: 'concluida' }], periodos: periodosA, pagamento: pagamento('Em análise'), termo: 'Termo de Compromisso' },
  { ...base, id: '2025-1-confirmada', edital: '2025/1', situacao: 'Rematrícula confirmada', curso: 'Técnico em Eletromecânica', status: [{ titulo: 'Rematrícula confirmada', data: '22/09/2024 às 10:00', situacao: 'atual' }, { titulo: 'Aguardando assinatura/aceite', data: '21/09/2024 às 08:20', situacao: 'concluida' }], periodos: periodosB, pagamento: pagamento('Pagamento aprovado'), termo: 'Termo de Compromisso' },
  { ...base, id: '2025-1-elaboracao', edital: '2025/1', situacao: 'Em elaboração', curso: 'Técnico em Desenvolvimento de Sistemas', status: [{ titulo: 'Em elaboração', data: '22/09/2024 às 11:00', situacao: 'atual' }], periodos: periodosA, pagamento: pagamento('Em análise') },
]
let editais: Edital[] = editaisIniciais
const ouvintes = new Set<() => void>()
const atualizar = (fn: (e: Edital[]) => Edital[]) => { editais = fn(editais); ouvintes.forEach((o) => o()) }
export const useEditais = () => useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => editais)
const z = (n: number) => String(n).padStart(2, '0')
const agora = () => { const d = new Date(); return `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()} às ${z(d.getHours())}:${z(d.getMinutes())}` }
/** Cancelar a rematrícula: o edital vira "Cancelado" e o histórico ganha o novo status. */
export function cancelarEdital(id: string) {
  atualizar((l) => l.map((e) => (e.id === id ? { ...e, situacao: 'Cancelado' as const, status: [{ titulo: 'Cancelado', data: agora(), situacao: 'atual' as const }, ...e.status.map((s) => ({ ...s, situacao: 'concluida' as const }))] } : e)))
}
export const filtrosEditais: { id: string; rotulo: string; situacao?: SituacaoEdital }[] = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'aprovados', rotulo: 'Aprovados', situacao: 'Aprovado' },
  { id: 'ajustes', rotulo: 'Em ajustes', situacao: 'Em ajustes' },
  { id: 'andamento', rotulo: 'Em andamento', situacao: 'Em andamento' },
  { id: 'aprovacao', rotulo: 'Em aprovação', situacao: 'Em aprovação' },
  { id: 'aguardando', rotulo: 'Aguardando rematrícula', situacao: 'Aguardando rematrícula' },
  { id: 'cancelados', rotulo: 'Cancelado', situacao: 'Cancelado' },
  { id: 'concluidos', rotulo: 'Concluídos', situacao: 'Concluído' },
]

/** Filtros da lista no desktop, na ordem do homolog (as situações do app entram aqui). */
export const filtrosEditaisDesktop: { id: string; rotulo: string; situacao?: SituacaoEdital }[] = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'aguardando', rotulo: 'Aguardando rematrícula', situacao: 'Aguardando rematrícula' },
  { id: 'confirmada', rotulo: 'Rematrícula confirmada', situacao: 'Rematrícula confirmada' },
  { id: 'andamento', rotulo: 'Em andamento', situacao: 'Em andamento' },
  { id: 'aprovado', rotulo: 'Aprovado', situacao: 'Aprovado' },
  { id: 'aprovacao', rotulo: 'Em aprovação', situacao: 'Em aprovação' },
  { id: 'ajustes', rotulo: 'Em ajustes', situacao: 'Em ajustes' },
  { id: 'elaboracao', rotulo: 'Em elaboração', situacao: 'Em elaboração' },
  { id: 'assinatura', rotulo: 'Aguardando assinatura', situacao: 'Aguardando assinatura/aceite' },
  { id: 'cancelados', rotulo: 'Cancelado', situacao: 'Cancelado' },
  { id: 'concluidos', rotulo: 'Concluídos', situacao: 'Concluído' },
]
// ===== Passo a passo (fase 2: Passo 1, Unidades Curriculares) =====
// Três grupos como no Figma (46939). Só "Unidade Curricular da Turma" tem opções; os outros dois mostram o vazio do Figma
// (98405:58401 e 98405:58475). O contador dos grupos vazios segue o Figma (0/3). A seleção fica guardada no store enquanto o
// protótipo está aberto. Próximo libera quando todas as UCs da turma estão marcadas.
export type GrupoUc = { id: 'turma' | 'iguais' | 'equivalentes' | 'relancamento' | 'pendentes'; desabilitado?: boolean; titulo: string; tituloLista: string; contadorTotal: number; ucs: UnidadeCurricular[] }
const uc = (id: string, nome: string, ch: string, turno: string): UnidadeCurricular => ({ id, nome, tipo: 'Regular', turma: 'T DESI 2024/1 N1', ch, periodo: '04', turno, prerequisito: 'Nenhum', valor: 'R$ 198,00' })
export const gruposUc: GrupoUc[] = [
  { id: 'turma', titulo: 'Unidade Curricular da Turma', tituloLista: 'Unidades Curriculares da Turma', contadorTotal: 3, ucs: [uc('java', 'Programação em Java', '100 horas', 'Noite'), uc('estruturas', 'Estruturas de Dados', '100 horas', 'Noite'), uc('teste', 'Teste de Software', '100 horas', 'Noite')] },
  { id: 'iguais', titulo: 'Unidades Curriculares Iguais em Turmas Diferentes', tituloLista: 'Unidades Curriculares Iguais em Turmas Diferentes', contadorTotal: 3, ucs: [] },
  { id: 'equivalentes', titulo: 'Unidades Curriculares Equivalentes', tituloLista: 'Unidades Curriculares Equivalentes', contadorTotal: 3, ucs: [] },
  // App (rematricula_curricular_unit_selection_component): grupo "Unidades Curriculares de Relançamento" (sem quadro no Figma; vazio)
  { id: 'relancamento', desabilitado: true, titulo: 'Unidades Curriculares de Relançamento', tituloLista: 'Unidades Curriculares de Relançamento', contadorTotal: 0, ucs: [] },
]
export const cargaMinima = 300
export const cargaMaxima = 380
export type MetodoPagamento = 'boleto' | 'pix' | 'cartao' | 'recorrente'
export type ContratoRematricula = { vencimento?: string; parcelas?: string; metodo?: MetodoPagamento; cartaoId?: string; politica?: string; arquivo?: string }
type Wizard = { selecao: Record<GrupoUc['id'], string[]>; adicionais: string[]; percentual: number; contrato: ContratoRematricula }
const vazio = (): Wizard => ({ selecao: { turma: [], iguais: [], equivalentes: [], relancamento: [], pendentes: [] }, adicionais: [], percentual: 100, contrato: {} })
let wizard: Wizard = vazio()
const numero = (s: string) => Number(s.replace(/[^\d,]/g, '').replace(',', '.'))
export const brl = (n: number) => `R$ ${n.toFixed(2).replace('.', ',')}`
export const useWizardRematricula = () => useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => wizard)
export function salvarSelecao(grupo: GrupoUc['id'], ids: string[]) { wizard = { ...wizard, selecao: { ...wizard.selecao, [grupo]: ids } }; ouvintes.forEach((o) => o()) }
export function reiniciarWizard() { wizard = vazio(); ouvintes.forEach((o) => o()) }
/** Carga horária e valor das UCs marcadas (todos os grupos). */
export function resumoWizard(w: Wizard, grupos: GrupoUc[] = gruposUc) {
  const marcadas = grupos.flatMap((g) => g.ucs.filter((x) => w.selecao[g.id].includes(x.id)))
  const horas = marcadas.reduce((s, x) => s + numero(x.ch), 0)
  const valor = marcadas.reduce((s, x) => s + numero(x.valor), 0)
  return { horas, valor, marcadas: marcadas.length }
}
/** Próximo só libera com todas as UCs da turma marcadas. */
export const passo1Completo = (w: Wizard, grupos: GrupoUc[] = gruposUc) => { const g = grupos[0]; const obrigatorias = g.ucs.filter((x) => x.tipo === 'Regular'); return obrigatorias.length > 0 && obrigatorias.every((x) => w.selecao.turma.includes(x.id)) }
// ===== Passo 2: Responsável financeiro (fase 3) =====
// O estudante logado é o responsável principal (André Luiz Pereira, no Figma); outros responsáveis vêm da folha
// "Responsáveis" (Figma 47224). O principal escolhe a própria porcentagem (de 10 em 10); os demais dividem o restante.
export type ResponsavelFinanceiro = { id: string; nome: string; cpf: string }
export const responsavelPrincipal: ResponsavelFinanceiro = { id: 'andre', nome: 'André Luiz Pereira', cpf: '990.061.199-38' }
export const responsaveisCadastrados: ResponsavelFinanceiro[] = [
  { id: 'luciana', nome: 'Luciana de Souza Pereira', cpf: '419.827.009-04' },
  { id: 'marcia', nome: 'Marcia Freitas', cpf: '301.552.870-61' },
  { id: 'luiza', nome: 'Luiza Carla', cpf: '218.774.390-02' },
]
/** Responsáveis do passo 2 com a porcentagem de cada um (soma sempre 100). */
export function divisaoResponsaveis(w: Wizard) {
  const outros = responsaveisCadastrados.filter((r) => w.adicionais.includes(r.id))
  const principal = outros.length === 0 ? 100 : w.percentual
  const resto = 100 - principal
  const cota = outros.length ? Math.floor((resto / outros.length) * 100) / 100 : 0
  return [{ ...responsavelPrincipal, porcentagem: principal, principal: true }, ...outros.map((r, i) => ({ ...r, porcentagem: i === outros.length - 1 ? Math.round((resto - cota * (outros.length - 1)) * 100) / 100 : cota, principal: false }))]
}
export function salvarResponsaveis(ids: string[]) { wizard = { ...wizard, adicionais: ids, percentual: ids.length === 0 ? 100 : wizard.percentual === 100 ? 50 : wizard.percentual }; ouvintes.forEach((o) => o()) }
export function definirPercentual(p: number) { wizard = { ...wizard, percentual: p }; ouvintes.forEach((o) => o()) }
export const pct = (n: number) => `${String(n).replace('.', ',')}%`
/** Rematrícula iniciada por quem não é responsável financeiro: o edital fica "Em andamento" até os responsáveis concluírem. */
export function marcarEmAndamento(id: string) {
  atualizar((l) => l.map((e) => (e.id === id ? { ...e, situacao: 'Em andamento' as const, status: [{ titulo: 'Em Andamento', data: agora(), situacao: 'atual' as const }, ...e.status.map((s) => ({ ...s, situacao: 'concluida' as const }))] } : e)))
}

// ===== Passo 3: Informações de Contrato (fase 4) =====
// Opções dos menus do Figma (Vencimento 47359, Parcelas 47368, Política 47355). Boleto e Pix usam as parcelas escolhidas no menu;
// cartão e cartão recorrente ficam em 3x (o campo de parcelas some, como no Figma 47257). O vencimento das parcelas é o dia
// escolhido, a partir do próximo mês (o Figma mostra 00/00/00).
export const vencimentos = ['Dia 05', 'Dia 09', 'Dia 11', 'Dia 15', 'Dia 21', 'Dia 24', 'Dia 30']
export const opcoesParcelas = ['01', '02', '03', '04', '05', '06', '07']
export const politicasDesconto = ['Ação Promocional - Renovação de Desconto', 'Educação - Técnico']
export function atualizarContrato(p: Partial<ContratoRematricula>) { wizard = { ...wizard, contrato: { ...wizard.contrato, ...p } }; ouvintes.forEach((o) => o()) }
export const usaCartao = (m?: MetodoPagamento) => m === 'cartao' || m === 'recorrente'
export const quantidadeParcelas = (c: ContratoRematricula) => (usaCartao(c.metodo) ? 3 : Number(c.parcelas ?? '3'))
export function proximoVencimento(dia?: string) {
  const d = new Date()
  const alvo = new Date(d.getFullYear(), d.getMonth() + 1, Number((dia ?? 'Dia 15').replace(/\D/g, '')))
  return `${z(alvo.getDate())}/${z(alvo.getMonth() + 1)}/${String(alvo.getFullYear()).slice(2)}`
}
export const brlSemEspaco = (n: number) => `R$${n.toFixed(2).replace('.', ',')}`

// Variante "educação básica" (Figma 12845 e 12860): aviso de UCs pendentes, quatro grupos (o das equivalentes fica desabilitado) e, na turma,
// a atividade extracurricular (não obrigatória, com a lista de atividades). Passa de 380 horas e pede a confirmação de carga horária (13074).
const ucb = (id: string, nome: string, ch: string): UnidadeCurricular => ({ id, nome, tipo: 'Regular', turma: 'T DESI 2024/1 N1', ch, periodo: '04', turno: 'Tarde', prerequisito: 'Nenhum', valor: 'R$ 198,00' })
export const gruposBasica: GrupoUc[] = [
  { id: 'turma', titulo: 'Unidades Curriculares da Turma', tituloLista: 'Unidades Curriculares da Turma', contadorTotal: 4, ucs: [ucb('natureza', 'Ciências da Natureza', '100 horas'), ucb('humanas', 'Ciências Humanas', '100 horas'), ucb('matematica', 'Matemática', '180 horas'),
    { ...ucb('aac', 'Atividades Extracurriculares III', '40 horas'), tipo: 'Não obrigatório', valor: 'R$ 000,00', atividades: ['Oficina de Inglês', 'Oficina de Tarefas', 'Oficina de Corporalidade e Movimento Humano', 'Oficina de Música', 'Oficina de Artes', 'Oficina de Robótica', 'Oficina de Projetos Criativos'] }] },
  { id: 'iguais', titulo: 'Unidades Curriculares Iguais em Turmas Diferentes', tituloLista: 'Unidades Curriculares Iguais em Turmas Diferentes', contadorTotal: 3, ucs: [] },
  { id: 'equivalentes', desabilitado: true, titulo: 'Unidades Curriculares Equivalentes', tituloLista: 'Unidades Curriculares Equivalentes', contadorTotal: 3, ucs: [] },
  { id: 'pendentes', titulo: 'Unidades Curriculares Pendentes (Reprovados ou não cursados no semestre correto)', tituloLista: 'Unidades Curriculares Pendentes', contadorTotal: 3, ucs: [ucb('fisica', 'Física Aplicada', '60 horas'), ucb('quimica', 'Química Geral', '60 horas'), ucb('biologia', 'Biologia e Meio Ambiente', '60 horas')] },
]
// Educação infantil (Figma 12925): "Selecione o Regime de Permanência", uma opção só; a Integral lista as atividades.
export const regimesPermanencia: RegimePermanencia[] = [
  { id: 'matutino', nome: 'Parcial - Matutino', turma: 'T DESI 2024/1 N1', horario: '07:00 às 12:00', valor: 'R$ 9.500,00' },
  { id: 'vespertino', nome: 'Parcial - Vespertino', turma: 'T DESI 2024/1 N1', horario: '07:00 às 12:00', valor: 'R$ 9.500,00' },
  { id: 'integral', nome: 'Integral', turma: 'T DESI 2024/1 N1', horario: '07:00 às 17:30', periodo: 'Período Completo', valor: 'R$ 9.500,00', atividades: ['Oficina de Inglês', 'Oficina de Música', 'Oficina de Artes', 'Oficina de Robótica'] },
]
export type VarianteUcs = 'padrao' | 'basica'
export const gruposDe = (v: VarianteUcs) => (v === 'basica' ? gruposBasica : gruposUc)

// ===== Passo 5 e conclusão (fase 5) =====
// Concluir grava a rematrícula no edital 2025/1 (passa a "Em aprovação") com as UCs, os responsáveis e o pagamento escolhidos, para o
// detalhe mostrar o que foi feito. A opinião (nota de 1 a 10 e comentário) fica guardada enquanto o protótipo está aberto.
export const opinioesRematricula: { nota: number; comentario: string }[] = []
export function registrarOpiniao(nota: number, comentario: string) { opinioesRematricula.push({ nota, comentario: comentario.trim() }) }
export function concluirRematricula(id: string, cartaoFinal?: string) {
  const w = wizard
  const todos = [...gruposUc, ...gruposBasica]
  const marcadas = todos.flatMap((g) => g.ucs.filter((x) => (w.selecao[g.id] ?? []).includes(x.id)))
  const total = marcadas.reduce((s, x) => s + numero(x.valor), 0) || 594
  const horas = marcadas.reduce((s, x) => s + numero(x.ch), 0)
  const periodos: PeriodoUcs[] = [...new Set(marcadas.map((x) => x.periodo))].map((p) => ({ periodo: `Período ${Number(p)}`, ucs: marcadas.filter((x) => x.periodo === p).map((x) => ({ nome: x.nome, valor: x.valor })) }))
  const divisao = divisaoResponsaveis(w)
  const principal = divisao[0]
  const meu = (total * principal.porcentagem) / 100
  const n = quantidadeParcelas(w.contrato)
  atualizar((l) => l.map((e) => (e.id === id ? {
    ...e,
    situacao: 'Em aprovação' as const,
    status: [{ titulo: 'Em aprovação', data: agora(), situacao: 'atual' as const }, ...e.status.map((s) => ({ ...s, situacao: 'concluida' as const }))],
    periodos: periodos.length ? periodos : e.periodos,
    total: brl(total),
    cargaTotal: `${horas || 300} horas`,
    responsaveis: divisao.map((d) => ({ nome: d.nome, cpf: d.cpf, porcentagem: `${String(d.porcentagem).replace('.', ',')}%`, papel: 'Responsável' })),
    pagamento: { metodo: w.contrato.metodo, parcelas: `${n}x ${brl(meu / n)}`, titular: 'André Luiz', final: cartaoFinal ?? '1234', situacao: 'Em análise' as const, porcentagem: principal.porcentagem === 100 ? '0%' : `-${100 - principal.porcentagem}%`, total: brl(total), pagar: brl(meu) },
  } : e)))
}
