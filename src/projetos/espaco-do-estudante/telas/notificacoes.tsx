import { useState } from 'react'
import { Settings } from '@/components/icons'
import { FolhaModal } from '../design-system/componentes/folha-modal'
import fotoNoticia from '../design-system/ilustracoes/img/blog-clube-leitura.png'
import { EmptyState, PageHeader, TelaMobile } from '@/components/wf'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconReceipt from '~icons/material-symbols/receipt-long'
import IconDocumento from '~icons/material-symbols/assignment-add'
import IconContrato from '~icons/material-symbols/contract-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconSino from '~icons/material-symbols/notifications-rounded'
import IconAlerta from '~icons/material-symbols/error-rounded'
import IconCompra from '~icons/material-symbols/local-mall-rounded'
import { useProfile } from '@/journey/profile'
import { Skeleton } from '@/components/ui/skeleton'
import imagemAviso from '../design-system/ilustracoes/img/home/aviso-notificacao.png'
import { AbasPilula } from '../design-system/componentes/abas'
import { IconeCabecalho } from '../design-system/componentes/cabecalhos'
import { Ilustracao } from '../design-system/ilustracoes/ilustracao'
import type { NomeIlustracao } from '../design-system/ilustracoes/catalogo'
import { RodapeEstudante } from './navegacao-estudante'
import { FolhaNoticia } from './folha-noticia'
import { rotasEstudante } from './rotas-estudante'
import { useNavegarComTransicao } from './transicao'

// Notificações do Estudante (Figma Espaço do Estudante - EducaUI, ↳ Estudante, seção Notificações):
// abas Pendências, Avisos e Notícias (abre sempre em Pendências); aviso abre em folha, notícia abre em folha com imagem. Dados fictícios.
// Estado de preview "vazio" (seletor da casca) mostra os estados vazios com as ilustrações do EducaUI.
// ConteudoNotificacoes = título, abas e listas, sem a moldura: usado aqui (mobile) e no painel lateral da Home desktop
// (PainelNotificacoesDesktop), que abre o aviso e a notícia nos próprios diálogos. Regras do app real (notification_screen):
// aviso com a imagem de notificação e título 16 Bold; "Marcar como lidas" só com aviso não lido; rematrícula (aviso ou
// pendência) vai direto ao edital; número da matrícula sem pontos; estado "carregando" com esqueletos.
export type Aba = 'pendencias' | 'avisos' | 'noticias'
export type AvisoNotificacao = { id: string; titulo: string; quando: string; texto: string; lido: boolean; tipo?: 'rematricula'; /** Rota que o aviso abre (em vez da folha com o texto), ex.: o Visualizar compra do Kit Material. */ destino?: string }
export type NoticiaNotificacao = { id: string; mes: string; dia: string; titulo: string; quando: string }
// Pendências (6761 e Especificações 77569): documentação da matrícula (abre a Pendência de Documentação) e o boleto
// (abre o Financeiro)
const pendencias = [
  { id: 'p0', texto: 'Regularize as pendências de documentação para sua matrícula', quando: 'Há 3 horas', destino: rotasEstudante.pendencias, documento: true },
  { id: 'p1', texto: 'Seu boleto está próximo do vencimento. Faça o pagamento para evitar encargos.', quando: 'Há 3 horas', destino: rotasEstudante.financeiro, documento: false },
  { id: 'p2', texto: 'Rematrícula online disponível para a Matrícula: 123.321', quando: '1 dia', destino: rotasEstudante.rematriculaEdital, documento: true, rematricula: true },
]
// Responsável, Comprar Material (modelo de notificações da compra de material): pendências que pedem uma ação. Pagamento não aprovado abre o
// Visualizar compra com o aviso e Trocar forma de pagamento; Pix perto de expirar abre o pedido com o QR-Code; liberação e prazo abrem a lista.
const detalheKit = (id: string) => `${rotasEstudante.kitMaterialDetalhe}?id=${id}`
const pendenciasKitResponsavel = [
  { id: 'kit-recusado', texto: 'Não conseguimos aprovar o pagamento do pedido 1041 de Matheus A. Revise a forma de pagamento.', quando: 'Há 2 minutos', destino: detalheKit('matheus-recusado'), documento: false, kit: true as const, alerta: true },
  { id: 'kit-pix', texto: 'Seu Pix do pedido 1038 expira em 1 hora. Pague para garantir o material de Luisa M.', quando: 'Há 10 minutos', destino: detalheKit('luisa'), documento: false, kit: true as const, alerta: true },
  { id: 'kit-prazo', texto: 'Falta 1 dia: o material de Matheus A. pode ser comprado só até 27/01.', quando: 'Há 1 hora', destino: rotasEstudante.kitMaterial, documento: false, kit: true as const, alerta: false },
  { id: 'kit-liberado', texto: 'Material disponível! O material de Marco A. já pode ser comprado até 31/02.', quando: 'Há 3 horas', destino: rotasEstudante.kitMaterial, documento: false, kit: true as const, alerta: false },
]
// Responsável, Comprar Material: avisos informativos (abrem o pedido ou a lista, sem folha de texto).
const avisosKitResponsavel: AvisoNotificacao[] = [
  { id: 'kit-a1', titulo: 'Compra confirmada: pedido 1039', quando: 'Há 3 horas', texto: 'O pagamento do pedido 1039 foi confirmado. O material de Matheus A. está aguardando retirada.', lido: false, destino: detalheKit('matheus-pago') },
  { id: 'kit-a2', titulo: 'André L. comprou o material de Luisa M.', quando: 'Há 5 horas', texto: 'Não precisa pagar de novo: o pedido 1040 já está registrado.', lido: false, destino: detalheKit('luisa-outro') },
  { id: 'kit-a3', titulo: 'Material entregue a Alexandra M.', quando: '1 dia', texto: 'O kit escolar de Alexandra M. foi entregue na unidade.', lido: true, destino: detalheKit('alexandra') },
  { id: 'kit-a4', titulo: 'Compra cancelada: pedido 1037', quando: '2 dias', texto: 'O pedido 1037 foi cancelado e o reembolso será feito via cartão final 1234.', lido: true, destino: rotasEstudante.kitMaterial },
  { id: 'kit-a5', titulo: 'Material disponível novamente', quando: '2 dias', texto: 'O material didático de Marco A. está liberado e pode ser adquirido novamente.', lido: true, destino: rotasEstudante.kitMaterial },
]// Como no app (PendingNotificationWidget._formatTitle): tira os pontos do número da matrícula.
const formatarTitulo = (texto: string) => texto.replace(/(Matrícula:\s*)([\d.]+)/g, (_, p: string, n: string) => p + n.replace(/\./g, ''))
const avisosIniciais: AvisoNotificacao[] = [
  { id: 'a1', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/01', quando: 'Há 3 horas', texto: 'A biblioteca funcionará das 8h às 12h no dia 03/01. Devoluções podem ser feitas na caixa de autoatendimento.', lido: false },
  { id: 'a2', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 10/01', quando: '1 dia', texto: 'No dia 10/01 a biblioteca abre às 13h.', lido: true },
]
const noticias: NoticiaNotificacao[] = [
  { id: 'n1', mes: 'Out', dia: '14', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', quando: 'Há 3 horas' },
  { id: 'n2', mes: 'Out', dia: '16', titulo: 'Participe do Estudo de Usuários da Rede de Bibliotecas SESI e SENAI SC!', quando: 'Há 3 horas' },
  { id: 'n3', mes: 'Out', dia: '13', titulo: 'Edital de Seleção de Estudantes do Programa Oportuniza Nº 001/2024', quando: 'Há 1 dia' },
]
// Monitor: a ficha avaliativa pendente abre a lista de fichas do curso; o aviso é de novo aluno cotista
const pendenciasMonitor = [
  { id: 'm1', texto: 'Nova ficha avaliativa disponível para preenchimento', quando: 'Há 3 horas', destino: `${rotasEstudante.acompanhamentoAlunos}?curso=processos-gestao&filtro=fichas`, documento: false, escola: true as const },
]
const avisosMonitor: AvisoNotificacao[] = [
  { id: 'ma1', titulo: 'Você tem um novo aluno cotista na turma T JOVE 2025/1', quando: 'Há 3 horas', texto: 'Um novo aluno Jovem Aprendiz foi vinculado à turma T JOVE 2025/1. Acesse o Acompanhamento para ver os dados dele.', lido: false },
]
const vazio: Record<Aba, { ilustracao: NomeIlustracao; texto: string }> = {
  pendencias: { ilustracao: 'vazio-arquivo', texto: 'Nenhuma pendência disponível' },
  avisos: { ilustracao: 'vazio-notificacao', texto: 'Nenhum aviso disponível' },
  noticias: { ilustracao: 'vazio-registro', texto: 'Nenhuma notícia disponível' },
}

export function ConteudoNotificacoes({ onAbrirAviso, onAbrirNoticia, onConfigurar, abaInicial = 'pendencias', semVazio, carregando, semCabecalho, className }: {
  onAbrirAviso: (a: AvisoNotificacao) => void
  onAbrirNoticia: (n: NoticiaNotificacao) => void
  onConfigurar: () => void
  abaInicial?: Aba
  /** Força as listas vazias (estado de preview da tela que hospeda o conteúdo). */
  semVazio?: boolean
  /** Esqueletos no lugar das listas (estado de preview). */
  carregando?: boolean
  /** Sem o título e a engrenagem (o painel desktop traz o próprio cabeçalho, como no app). */
  semCabecalho?: boolean
  className?: string
}) {
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  const semDados = status === 'vazio' || !!semVazio
  const emCarga = status === 'carregando' || !!carregando
  // Monitor (Figma ↳ Monitor › Notificações): só Pendências (ficha avaliativa) e Avisos (novo aluno cotista), sem Notícias
  const eMonitor = useProfile() === 'Monitor'
  const [aba, setAba] = useState<Aba>(abaInicial)
  const eResponsavel = useProfile() === 'Responsável'
  const [avisos, setAvisos] = useState(eMonitor ? avisosMonitor : eResponsavel ? [...avisosKitResponsavel, ...avisosIniciais] : avisosIniciais)
  const listaPendencias = semDados ? [] : eMonitor ? pendenciasMonitor : eResponsavel ? [...pendenciasKitResponsavel, ...pendencias] : pendencias
  const listaAvisos = semDados ? [] : avisos
  const listaNoticias = semDados ? [] : noticias
  const abrirAviso = (a: AvisoNotificacao) => {
    setAvisos((lista) => lista.map((x) => x.id === a.id ? { ...x, lido: true } : x))
    if (a.tipo === 'rematricula') return navegar(rotasEstudante.rematriculaEdital, 'entrar')
    if (a.destino) return navegar(a.destino, 'entrar')
    onAbrirAviso(a)
  }
  const vazia = !emCarga && (aba === 'pendencias' && !listaPendencias.length) || (aba === 'avisos' && !listaAvisos.length) || (aba === 'noticias' && !listaNoticias.length)
  return <div className={className}>
    {!semCabecalho && <div className="flex items-center justify-between px-4 pt-2">
      <h1 className="text-[22px] leading-7 font-semibold !text-[#15161F]">Notificações</h1>
      <IconeCabecalho rotulo="Configurar notificações" onClick={onConfigurar}><Settings /></IconeCabecalho>
    </div>}
    <AbasPilula className={semCabecalho ? 'px-4 py-[18px]' : 'px-4 py-3 [&>button]:flex-1 [&>button]:justify-center'} rotulo="Tipos de notificação" valor={aba} onChange={(id) => setAba(id as Aba)} abas={[
      { id: 'pendencias', rotulo: 'Pendências', aviso: listaPendencias.length > 0 },
      { id: 'avisos', rotulo: 'Avisos', aviso: listaAvisos.some((a) => !a.lido) },
      ...(eMonitor ? [] : [{ id: 'noticias', rotulo: 'Notícias' }]),
    ]} />
    {emCarga && <div className="space-y-2 px-4" aria-busy="true" aria-label="Carregando notificações">{[0, 1, 2].map((i) => <Skeleton key={i} className={cn('w-full rounded-xl', aba === 'pendencias' ? 'h-14' : aba === 'avisos' ? 'h-[72px]' : 'h-[74px]')} />)}</div>}
    {vazia && <EmptyState semBorda ilustracao={<Ilustracao nome={vazio[aba].ilustracao} tamanho={96} />} title={vazio[aba].texto} />}

    {!emCarga && aba === 'pendencias' && <ul className="space-y-2 px-4">{listaPendencias.map((p) => <li key={p.id}><button type="button" onClick={() => navegar(p.destino, 'entrar')} className="flex w-full gap-4 rounded-xl bg-[#F2F4F6] p-3 text-left transition-colors active:bg-[#E1E7F8]">
      {'kit' in p ? (p.alerta ? <IconAlerta className="mt-1 size-6 shrink-0 text-[#D41F1F]" aria-hidden /> : <IconCompra className="mt-1 size-6 shrink-0 text-primary" aria-hidden />) : 'escola' in p ? <IconEscola className="mt-1 size-6 shrink-0 text-primary" aria-hidden /> : 'rematricula' in p ? <IconContrato className="mt-1 size-6 shrink-0 text-primary" aria-hidden /> : p.documento ? <IconDocumento className="mt-1 size-6 shrink-0 text-primary" aria-hidden /> : <IconReceipt className="mt-1 size-6 shrink-0 text-primary" aria-hidden />}
      <span><span className="block text-sm leading-5 text-[#15161F]">{formatarTitulo(p.texto)}</span><span className="mt-1 block text-xs leading-4 text-[#8B8B97]">{p.quando}</span></span>
    </button></li>)}</ul>}

    {!emCarga && aba === 'avisos' && listaAvisos.length > 0 && <>
      {listaAvisos.some((a) => !a.lido) && <button type="button" onClick={() => setAvisos((lista) => lista.map((a) => ({ ...a, lido: true })))} className="px-4 pb-3 text-sm leading-5 font-medium text-primary">Marcar como lidas</button>}
      <ul>{listaAvisos.map((a) => <li key={a.id}><button type="button" onClick={() => abrirAviso(a)} className={cn('relative flex w-full gap-4 px-4 py-4 text-left transition-colors active:bg-[#15161F]/[0.08]', !a.lido && 'bg-[#F2F4F6]')}>
        {!a.lido && <span className="absolute top-1/2 left-1.5 size-1.5 -translate-y-1/2 rounded-full bg-primary" aria-label="não lido" />}
        {eMonitor ? <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F86EAB] text-white"><IconSino className="size-6" aria-hidden /></span> : <span className="size-10 shrink-0 overflow-hidden rounded-full border border-(--edu-m3-outline-variant)"><img src={imagemAviso} alt="" className="size-full object-cover" /></span>}
        <span className="min-w-0 flex-1 text-body-lg !font-bold text-[#15161F]">{a.titulo}</span>
        <span className="shrink-0 text-xs leading-4 text-[#8B8B97]">{a.quando}</span>
      </button></li>)}</ul>
    </>}

    {!emCarga && aba === 'noticias' && <ul className="space-y-2 px-4 pt-1">{listaNoticias.map((n) => <li key={n.id}><button type="button" onClick={() => onAbrirNoticia(n)} className="flex w-full items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-2 text-left transition-colors active:bg-[#15161F]/[0.04]">
      <span className="grid h-[58px] w-[49px] shrink-0 place-content-center rounded-lg bg-(--edu-m3-secondary-fixed) text-center text-(--edu-m3-secondary)"><span className="text-body-md">{n.mes}</span><span className="text-title-lg">{n.dia}</span></span>
      <span className="min-w-0"><span className="block text-sm leading-5 font-medium text-[#15161F]">{n.titulo}</span><span className="mt-0.5 block text-xs leading-4 text-[#8B8B97]">{n.quando}</span></span>
    </button></li>)}</ul>}
  </div>
}

export default function NotificacoesEstudante() {
  const navegar = useNavegarComTransicao()
  const [aviso, setAviso] = useState<AvisoNotificacao | null>(null)
  const [noticia, setNoticia] = useState<NoticiaNotificacao | null>(null)
  return <>
    {!modoMobile && <PageHeader title="Notificações" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" rodape={<RodapeEstudante ativo="notificacoes" />}>
      <ConteudoNotificacoes onAbrirAviso={setAviso} onAbrirNoticia={setNoticia} onConfigurar={() => navegar(rotasEstudante.configNotificacoes, 'entrar')} />
    </TelaMobile>

    {/* Modal sheet - detalhes aviso (Figma nó 96862:6787): FolhaModal com o título "Aviso" no topo */}
    <FolhaModal aberto={!!aviso} onFechar={() => setAviso(null)} titulo="Aviso">
      <div className="flex flex-col gap-6 p-4">
        <div className="flex flex-col gap-1">
          <p className="text-[22px] leading-7 text-[#15161F]">{aviso?.titulo}</p>
          <p className="text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">{aviso?.quando}</p>
        </div>
        <p className="text-sm leading-5 tracking-[0.3px] text-[#15161F]">{aviso?.texto}</p>
      </div>
    </FolhaModal>

    {/* Modal sheet - detalhes noticia (Figma nó 96862:6778): foto do Clube de Leitura, como no Figma */}
    <FolhaNoticia noticia={noticia ? { ...noticia, imagem: fotoNoticia } : null} onFechar={() => setNoticia(null)} />
  </>
}
