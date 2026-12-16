import { useSyncExternalStore } from 'react'
import type { CategoriaAgenda } from '../../design-system/icones/agenda-categorias'
import reuniaoDePais from '../../design-system/ilustracoes/img/central-ajuda/reuniao-de-pais.svg'
import avisoImportante from '../../design-system/ilustracoes/img/agenda/aviso-importante.png'
import cardapioImagem from '../../design-system/ilustracoes/img/agenda/cardapio-imagem.png'
import cardapioVideo from '../../design-system/ilustracoes/img/agenda/cardapio-video.png'
import fotoSono from '../../design-system/ilustracoes/img/agenda/sono.png'
import fotoProfessora from '../../design-system/ilustracoes/img/responsavel/resp-maristela.png'
import fotoVoce from '../../design-system/ilustracoes/img/responsavel/avatar-thays.png'
import type { Comentario } from '../../design-system/componentes/folhas-produto'
import { dependentes } from '../dependentes/dados'
// Dados fictícios da Agenda digital do Responsável (Figma ↳ Responsável › Agenda digital, 96910:71023). Só o que as
// telas precisam para mostrar o feed de cada sessão: os textos citam o nome do dependente escolhido no cabeçalho, e as
// curtidas, o "útil" e as tarefas feitas ficam guardados enquanto o protótipo está aberto.
export type TipoDetalhe = 'tipo' | 'humor' | 'titulo' | 'entrega' | 'horario' | 'vaso' | 'fralda' | 'remedio' | 'sono' | 'estudante' | 'registro' | 'ocorrencia'
export type PublicacaoAgendaDado = {
  id: string
  sessao: CategoriaAgenda
  /** Aba da sessão (Alimentação/Cardápio, Tarefas/Avaliações). */
  aba?: string
  /** Rótulo do separador de data; vazio para as publicações de hoje. */
  dia: string
  hora: string
  /** Publicação ainda não vista: fica acima do aviso "Você já está atualizado". */
  nova?: boolean
  fixada?: boolean
  privacidade: string
  texto: string
  imagem?: string
  /** A imagem é a miniatura de um vídeo (botão de play sobre ela). */
  video?: boolean
  anexo?: { nome: string; tamanho: string; baixar?: boolean }
  detalhes?: { tipo: TipoDetalhe; rotulo: string; valor: string }[]
  tarefa?: boolean
  curtidas?: number
  compartilhar?: boolean
}
export const autorAgenda = { autor: 'Rosangela K.', cargo: 'Professor', foto: fotoProfessora }
const d = (tipo: TipoDetalhe, rotulo: string, valor: string) => ({ tipo, rotulo, valor })
const publicacoesBase = (nome: string, completo: string): PublicacaoAgendaDado[] => [
  { id: 'a1', sessao: 'avisos', dia: '', hora: '10:30', nova: true, fixada: true, privacidade: 'Para todos da turma', compartilhar: true, curtidas: 10, imagem: reuniaoDePais,
    texto: 'Prezados Pais/Responsáveis, Gostaríamos de lembrar que a nossa Reunião de Pais e Mestres ocorrerá na próxima sexta-feira, às 18h, na sala de reuniões da escola.' },
  { id: 'a2', sessao: 'avisos', dia: 'Ontem', hora: '10:30', nova: true, privacidade: 'Para todos da turma', compartilhar: true, curtidas: 10,
    texto: 'Papais e mamães não esqueçam que neste final de semana teremos a nossa primeira ação beneficente.' },
  { id: 'a3', sessao: 'avisos', dia: '11/03/24', hora: '10:30', privacidade: 'Para todos da turma', compartilhar: true, curtidas: 5, imagem: avisoImportante,
    texto: 'Atenção, nessa sexta não teremos atividades no colégio.' },
  { id: 'f1', sessao: 'alimentacao', aba: 'alimentacao', dia: '', hora: '10:30', nova: true, privacidade: 'Privada',
    texto: `${nome} fez o lanche da manhã.`, detalhes: [d('tipo', 'Tipo', 'Café da manhã'), d('humor', 'Como comeu', 'Comeu bem')] },
  { id: 'f2', sessao: 'alimentacao', aba: 'alimentacao', dia: '', hora: '10:30', nova: true, privacidade: 'Privada',
    texto: `${nome} repetiu a fruta do lanche.`, detalhes: [d('tipo', 'Tipo', 'Café da manhã'), d('humor', 'Como comeu', 'Comeu bem')] },
  { id: 'f3', sessao: 'alimentacao', aba: 'alimentacao', dia: 'Ontem', hora: '10:30', privacidade: 'Privada',
    texto: `${nome} almoçou tudo.`, detalhes: [d('tipo', 'Tipo', 'Almoço'), d('humor', 'Como comeu', 'Comeu bem')] },
  { id: 'f4', sessao: 'alimentacao', aba: 'alimentacao', dia: 'Ontem', hora: '15:10', privacidade: 'Privada',
    texto: `${nome} aceitou bem o lanche da tarde.`, detalhes: [d('tipo', 'Tipo', 'Lanche da tarde'), d('humor', 'Como comeu', 'Comeu pouco')] },
  { id: 'c1', sessao: 'alimentacao', aba: 'cardapio', dia: '', hora: '10:30', nova: true, privacidade: 'Todos da turma', imagem: cardapioVideo, video: true,
    texto: 'Cardápio vegano da semana, com as opções de cada dia.', anexo: { nome: 'Cardápio da semana.pdf', tamanho: '1,2 MB', baixar: true } },
  { id: 'c2', sessao: 'alimentacao', aba: 'cardapio', dia: '15/02/24', hora: '10:30', privacidade: 'Todos da turma', imagem: cardapioImagem,
    texto: 'Cardápio da semana de 15 a 19 de fevereiro.' },
  { id: 't1', sessao: 'atividade-e-avaliacoes', aba: 'tarefas', dia: '', hora: '10:30', nova: true, tarefa: true, privacidade: 'Todos da turma',
    texto: 'Pesquisar com a família a origem dos sobrenomes e montar a árvore.', anexo: { nome: 'Modelo da árvore.pdf', tamanho: '240 KB' },
    detalhes: [d('titulo', 'Título', 'Árvore da Família'), d('entrega', 'Entrega', '13/11/2024 • 2 dias')] },
  { id: 't2', sessao: 'atividade-e-avaliacoes', aba: 'tarefas', dia: 'Ontem', hora: '10:30', tarefa: true, privacidade: 'Todos da turma',
    texto: 'Escrever um poema de quatro versos sobre o outono.',
    detalhes: [d('titulo', 'Título', 'Escrever Poema'), d('entrega', 'Entrega', '10/11/2024 • 1 dia')] },
  { id: 't3', sessao: 'atividade-e-avaliacoes', aba: 'tarefas', dia: 'Quarta-feira', hora: '10:30', tarefa: true, privacidade: 'Todos da turma',
    texto: 'Contar os objetos da sala e anotar no caderno.',
    detalhes: [d('titulo', 'Título', 'Contagem'), d('entrega', 'Entrega', '09/11/2024 • 1 dia')] },
  { id: 'v1', sessao: 'atividade-e-avaliacoes', aba: 'avaliacoes', dia: '', hora: '10:30', nova: true, tarefa: true, privacidade: 'Todos da turma',
    texto: 'Apresentação oral sobre a história da família, de dois minutos.', anexo: { nome: 'Roteiro da apresentação.pdf', tamanho: '180 KB' },
    detalhes: [d('titulo', 'Título', 'Apresentação sobre a Família'), d('entrega', 'Entrega', '13/11/2024 • 2 dias')] },
  { id: 'v2', sessao: 'atividade-e-avaliacoes', aba: 'avaliacoes', dia: 'Ontem', hora: '10:30', tarefa: true, privacidade: 'Todos da turma',
    texto: 'Avaliação de leitura do capítulo 3.', anexo: { nome: 'Capítulo 3.pdf', tamanho: '420 KB' },
    detalhes: [d('titulo', 'Título', 'Escrever Poema'), d('entrega', 'Entrega', '10/11/2024 • 1 dia')] },
  { id: 'v3', sessao: 'atividade-e-avaliacoes', aba: 'avaliacoes', dia: 'Quarta-feira', hora: '10:30', tarefa: true, privacidade: 'Todos da turma',
    texto: 'Avaliação de matemática sobre contagem até 100.',
    detalhes: [d('titulo', 'Título', 'Contagem'), d('entrega', 'Entrega', '07/11/2024 • 1 dia')] },
  { id: 'b1', sessao: 'banheiro', dia: '', hora: '10:30', privacidade: 'Privada', texto: `${nome} foi ao banheiro.`,
    detalhes: [d('horario', 'Horário', '13:00'), d('vaso', 'Uso do vaso', 'Cocô')] },
  { id: 'b2', sessao: 'banheiro', dia: '', hora: '10:30', privacidade: 'Privada', texto: `Troca de fralda de ${nome}.`, anexo: { nome: 'Observação.pdf', tamanho: '48 KB', baixar: true },
    detalhes: [d('horario', 'Horário', '13:00'), d('fralda', 'Troca de fralda', 'Xixi')] },
  { id: 'b3', sessao: 'banheiro', dia: 'Ontem', hora: '10:30', privacidade: 'Privada', texto: `${nome} usou o vaso sozinho.`,
    detalhes: [d('horario', 'Horário', '13:00'), d('vaso', 'Uso do vaso', 'Xixi')] },
  { id: 'b4', sessao: 'banheiro', dia: 'Ontem', hora: '15:20', privacidade: 'Privada', texto: `${nome} pediu para ir ao banheiro.`,
    detalhes: [d('horario', 'Horário', '15:20'), d('vaso', 'Uso do vaso', 'Xixi')] },
  { id: 's1', sessao: 'sono', dia: '', hora: '10:30', privacidade: 'Privada', texto: 'Ela dormiu muito bem!',
    detalhes: [d('horario', 'Horário', '11:00 até 13:00'), d('sono', 'Sono', 'Dormiu bem')] },
  { id: 's2', sessao: 'sono', dia: '', hora: '10:30', privacidade: 'Privada', texto: `${nome} acordou cedo da soneca.`,
    detalhes: [d('horario', 'Horário', '11:00 até 13:00'), d('sono', 'Sono', 'Não dormiu bem')] },
  { id: 's3', sessao: 'sono', dia: 'Ontem', hora: '10:30', privacidade: 'Privada', texto: `${nome} cochilou depois do almoço.`, imagem: fotoSono,
    detalhes: [d('horario', 'Horário', '11:00 até 13:00'), d('sono', 'Sono', 'Não dormiu bem')] },
  { id: 's4', sessao: 'sono', dia: 'Ontem', hora: '14:00', privacidade: 'Privada', texto: `${nome} dormiu a tarde toda.`, anexo: { nome: 'Rotina do sono.pdf', tamanho: '96 KB', baixar: true },
    detalhes: [d('horario', 'Horário', '13:00 até 15:00'), d('sono', 'Sono', 'Dormiu bem')] },
  { id: 'm1', sessao: 'medicamento', dia: '', hora: '10:30', privacidade: 'Privada', texto: `${nome} tomou o remédio no horário.`,
    detalhes: [d('horario', 'Horário', '13:30'), d('remedio', 'Xarope', '1 dose')] },
  { id: 'm2', sessao: 'medicamento', dia: '', hora: '10:30', privacidade: 'Privada', texto: 'Segunda dose do dia administrada.',
    detalhes: [d('horario', 'Horário', '13:30'), d('remedio', 'Xarope', '1 dose')] },
  { id: 'm3', sessao: 'medicamento', dia: 'Ontem', hora: '10:30', privacidade: 'Privada', texto: `${nome} tomou o xarope após o almoço.`,
    detalhes: [d('horario', 'Horário', '13:30'), d('remedio', 'Xarope', '1 dose')] },
  { id: 'm4', sessao: 'medicamento', dia: 'Ontem', hora: '17:30', privacidade: 'Privada', texto: 'Dose da tarde administrada.',
    detalhes: [d('horario', 'Horário', '17:30'), d('remedio', 'Xarope', '1 dose')] },
  { id: 'e1', sessao: 'entradas-e-saidas', dia: '', hora: '10:30', privacidade: 'Privada', texto: `${nome} chegou à escola.`,
    detalhes: [d('estudante', 'Estudante', completo), d('registro', 'Tipo', 'Entrada'), d('horario', 'Horário', '13:30')] },
  { id: 'e2', sessao: 'entradas-e-saidas', dia: '', hora: '10:30', privacidade: 'Privada', texto: `${nome} saiu com a responsável.`,
    detalhes: [d('estudante', 'Estudante', completo), d('registro', 'Tipo', 'Saída'), d('horario', 'Horário', '17:30')] },
  { id: 'e3', sessao: 'entradas-e-saidas', dia: 'Ontem', hora: '10:30', privacidade: 'Privada', texto: `${nome} chegou à escola.`,
    detalhes: [d('estudante', 'Estudante', completo), d('registro', 'Tipo', 'Entrada'), d('horario', 'Horário', '13:30')] },
  { id: 'e4', sessao: 'entradas-e-saidas', dia: 'Ontem', hora: '17:35', privacidade: 'Privada', texto: `${nome} saiu da escola.`,
    detalhes: [d('estudante', 'Estudante', completo), d('registro', 'Tipo', 'Saída'), d('horario', 'Horário', '17:35')] },
  { id: 'o1', sessao: 'ocorrencias', dia: '', hora: '10:30', privacidade: 'Privada', texto: 'A estudante teve um atraso de 1 hora para a chegada na escola',
    detalhes: [d('ocorrencia', 'Tipo de ocorrência', 'Atraso')] },
  { id: 'o2', sessao: 'ocorrencias', dia: '', hora: '10:30', privacidade: 'Privada', texto: 'A estudante estava correndo no recreio, acabou tropeçando e arranhando o joelho',
    detalhes: [d('ocorrencia', 'Tipo de ocorrência', 'Acidente')] },
  { id: 'o3', sessao: 'ocorrencias', dia: 'Ontem', hora: '10:30', privacidade: 'Privada', texto: 'A estudante esqueceu o material da aula de artes',
    detalhes: [d('ocorrencia', 'Tipo de ocorrência', 'Material')] },
  { id: 'o4', sessao: 'ocorrencias', dia: 'Ontem', hora: '14:20', privacidade: 'Privada', texto: 'A estudante conversou durante a explicação e foi orientada',
    detalhes: [d('ocorrencia', 'Tipo de ocorrência', 'Comportamento')] },
]
/** Publicações de uma sessão (e aba) para o dependente escolhido. Sessões sem dados mostram o estado vazio. */
export const publicacoesDe = (dependenteId: string, sessao: CategoriaAgenda, aba?: string) => {
  const dep = dependentes.find((x) => x.id === dependenteId) ?? dependentes[0]
  return publicacoesBase(dep.curto.split(' ')[0], dep.nome).filter((p) => p.sessao === sessao && (!aba || !p.aba || p.aba === aba))
}/** Abas de cada sessão (Tab_Group). */
export const abasDaSessao: Partial<Record<CategoriaAgenda, { id: string; rotulo: string }[]>> = {
  alimentacao: [{ id: 'alimentacao', rotulo: 'Alimentação' }, { id: 'cardapio', rotulo: 'Cardápio' }],
  'atividade-e-avaliacoes': [{ id: 'tarefas', rotulo: 'Tarefas' }, { id: 'avaliacoes', rotulo: 'Avaliações' }],
}
// Interações guardadas por dependente e publicação.
export type EstadoPublicacao = { curtido?: boolean; util?: boolean; feita?: boolean; comentarios?: Comentario[]; /** Foto guardada nas Memórias (ou tirada delas). */ memoria?: boolean; /** Memória já aberta (sem a etiqueta "Nova"). */ memoriaVista?: boolean }
let estado: Record<string, EstadoPublicacao> = {}
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
export const useEstadosAgenda = () => useSyncExternalStore(assinar, () => estado)
export const chaveAgenda = (dependenteId: string, id: string) => `${dependenteId}:${id}`
export function alterarPublicacao(chave: string, mudanca: (atual: EstadoPublicacao) => EstadoPublicacao) {
  estado = { ...estado, [chave]: mudanca(estado[chave] ?? {}) }
  ouvintes.forEach((f) => f())
}
// Comentários: cada publicação começa com os de João F. e os novos ficam em memória, com a identidade "Você" (a Thays).
const joao = (id: string, texto: string): Comentario => ({ id, autor: 'João F.', tempo: '14 min', texto })
const comentariosIniciais: Record<string, Comentario[]> = {
  a1: [joao('a1c', 'Estaremos lá, obrigada!')],
  f1: [joao('f1c', 'Que bom que comeu bem!')], f2: [joao('f2c', 'Ela adora fruta.')], f3: [joao('f3c', 'Ótimo, obrigada pelo aviso.')],
  c1: [joao('c1c', 'Ótimo cardápio!')], c2: [joao('c2c', 'Obrigada por compartilhar.')],
  t1: [{ ...joao('t1c', 'O Pedro adorou a atividade, parabéns, muito legal 😄'), respostas: [{ id: 't1r', autor: 'Você', src: fotoVoce, tempo: '14 min', texto: 'Já to louca pra ver o resultado ❤️', meu: true }] }],
}
export const comentariosDe = (estado: EstadoPublicacao | undefined, id: string): Comentario[] => estado?.comentarios ?? comentariosIniciais[id] ?? []
export const totalComentarios = (lista: Comentario[]) => lista.reduce((n, c) => n + 1 + (c.respostas?.length ?? 0), 0)
const mudarComentarios = (chave: string, id: string, f: (lista: Comentario[]) => Comentario[]) =>
  alterarPublicacao(chave, (a) => ({ ...a, comentarios: f(a.comentarios ?? comentariosIniciais[id] ?? []) }))
export const adicionarComentario = (chave: string, id: string, texto: string, respondendoA?: string) => {
  const novo: Comentario = { id: `n${Date.now()}`, autor: 'Você', src: fotoVoce, tempo: 'agora', texto, meu: true }
  mudarComentarios(chave, id, (l) => respondendoA ? l.map((c) => c.id === respondendoA ? { ...c, respostas: [...(c.respostas ?? []), novo] } : c) : [...l, novo])
}
const mapear = (l: Comentario[], f: (c: Comentario) => Comentario | null): Comentario[] => l.flatMap((c) => { const r = f(c); return r ? [{ ...r, respostas: r.respostas && mapear(r.respostas, f) }] : [] })
export const editarComentario = (chave: string, id: string, comentarioId: string, texto: string) => mudarComentarios(chave, id, (l) => mapear(l, (c) => c.id === comentarioId ? { ...c, texto } : c))
export const excluirComentario = (chave: string, id: string, comentarioId: string) => mudarComentarios(chave, id, (l) => mapear(l, (c) => c.id === comentarioId ? null : c))
// Busca de publicações: filtros do cartão (Figma Especificações de Busca) aplicados às publicações de todas as sessões.
export type FiltrosBusca = { categoria: string; privacidade: string; de: string; ate: string; por: string; marcados: string[]; anexo: string; texto: string; ocorrencia: string }
export const filtrosVazios: FiltrosBusca = { categoria: 'todas', privacidade: 'todas', de: '', ate: '', por: 'todos', marcados: [], anexo: 'todos', texto: '', ocorrencia: 'todas' }
export const filtrosVazio = (f: FiltrosBusca) => JSON.stringify(f) === JSON.stringify(filtrosVazios)
const ordemSessoes: CategoriaAgenda[] = ['avisos', 'alimentacao', 'atividade-e-avaliacoes', 'banheiro', 'sono', 'medicamento', 'entradas-e-saidas', 'ocorrencias']
const isoData = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** Data (AAAA-MM-DD) do rótulo de dia da publicação: hoje, Ontem, o último dia da semana citado ou dd/mm/aa. */
export function dataDoDia(dia: string) {
  const d = new Date(); d.setHours(0, 0, 0, 0)
  if (!dia) return isoData(d)
  if (dia === 'Ontem') { d.setDate(d.getDate() - 1); return isoData(d) }
  if (dia === 'Quarta-feira') { d.setDate(d.getDate() - 2); while (d.getDay() !== 3) d.setDate(d.getDate() - 1); return isoData(d) }
  const m = dia.match(/^(\d{2})\/(\d{2})\/(\d{2})$/)
  return m ? `20${m[3]}-${m[2]}-${m[1]}` : isoData(d)
}
export type ResultadoBusca = PublicacaoAgendaDado & { depId: string; data: string }
export function buscarPublicacoes(atualId: string, f: FiltrosBusca): ResultadoBusca[] {
  const ids = f.marcados.length ? f.marcados : [atualId]
  const texto = f.texto.trim().toLowerCase()
  const lista = ids.flatMap((depId, n) => {
    const dep = dependentes.find((x) => x.id === depId) ?? dependentes[0]
    return ordemSessoes.flatMap((s) => publicacoesDe(dep.id, s)).filter((p) => n === 0 || p.privacidade === 'Privada').map((p): ResultadoBusca => {
      const comEstudante = p.privacidade === 'Privada' && ['banheiro', 'sono', 'medicamento'].includes(p.sessao) && !p.detalhes?.some((x) => x.tipo === 'estudante')
      return { ...p, depId: dep.id, data: dataDoDia(p.dia), detalhes: comEstudante ? [d('estudante', 'Estudante', dep.nome), ...(p.detalhes ?? [])] : p.detalhes }
    })
  })
  return lista.filter((p) => (f.categoria === 'todas' || p.sessao === f.categoria)
    && (f.privacidade === 'todas' || (f.privacidade === 'privada' ? p.privacidade === 'Privada' : p.privacidade.toLowerCase().includes('turma')))
    && (!f.de || p.data >= f.de) && (!f.ate || p.data <= f.ate)
    && (f.anexo === 'todos' || (f.anexo === 'imagem' ? !!p.imagem && !p.video : f.anexo === 'video' ? !!p.video : !!p.anexo))
    && (!texto || p.texto.toLowerCase().includes(texto))
    && (f.categoria !== 'ocorrencias' || f.ocorrencia === 'todas' || p.detalhes?.some((x) => x.tipo === 'ocorrencia' && x.valor.toLowerCase() === f.ocorrencia)))
    .sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0))
}

// Memórias (app: memories_screen): fotos das publicações que o responsável guardou. Começam guardadas a da reunião de pais e a do sono
// (as duas ainda "Nova"), a de março e a de fevereiro; no visualizador dá para remover e adicionar de novo. Vídeos não entram.
const memoriasIniciais = new Set(['a1', 'a3', 'c2', 's3'])
const memoriasVistasIniciais = new Set(['a3', 'c2'])
export const nasMemorias = (e: EstadoPublicacao | undefined, id: string) => e?.memoria ?? memoriasIniciais.has(id)
export const memoriaVista = (e: EstadoPublicacao | undefined, id: string) => e?.memoriaVista ?? memoriasVistasIniciais.has(id)
const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
/** dd/mm/aaaa da publicação (o título do visualizador). */
export const dataBrasileira = (dia: string) => dataDoDia(dia).split('-').reverse().join('/')
export type ItemMemoria = { chave: string; id: string; imagem: string; titulo: string; data: string; nova: boolean; publicacao: PublicacaoAgendaDado }
export type GrupoMemorias = { chave: string; mes: string; itens: ItemMemoria[] }
export function memoriasDe(dependenteId: string, estados: Record<string, EstadoPublicacao>): ItemMemoria[] {
  return ordemSessoes.flatMap((s) => publicacoesDe(dependenteId, s))
    .filter((p) => p.imagem && !p.video && nasMemorias(estados[chaveAgenda(dependenteId, p.id)], p.id))
    .map((p) => { const e = estados[chaveAgenda(dependenteId, p.id)]; return { chave: chaveAgenda(dependenteId, p.id), id: p.id, imagem: p.imagem!, titulo: dataBrasileira(p.dia), data: dataDoDia(p.dia), nova: !memoriaVista(e, p.id), publicacao: p } })
    .sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0))
}
/** Agrupa por mês e ano, do mais recente ao mais antigo; o nome é só o mês, como no app. */
export function agruparPorMes(itens: ItemMemoria[]): GrupoMemorias[] {
  const grupos: GrupoMemorias[] = []
  for (const m of itens) {
    const chave = m.data.slice(0, 7)
    const g = grupos.find((x) => x.chave === chave)
    if (g) g.itens.push(m)
    else grupos.push({ chave, mes: meses[Number(chave.slice(5, 7)) - 1], itens: [m] })
  }
  return grupos
}
// A abertura "Apresentamos Memórias" aparece na primeira vez da sessão (app: storage.hasShownMemoriesWelcome); ?intro=1 mostra de novo.
const CHAVE_INTRO = 'ee-memorias-intro'
export const introMemoriasVista = () => { try { return sessionStorage.getItem(CHAVE_INTRO) === '1' } catch { return false } }
export const marcarIntroMemorias = () => { try { sessionStorage.setItem(CHAVE_INTRO, '1') } catch { /* sem armazenamento: aparece de novo */ } }
