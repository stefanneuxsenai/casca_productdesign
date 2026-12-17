import { cn } from '@/lib/utils'
import { IconeAgenda } from '../icones/icone-educa'
import { categoriasAgenda, type CategoriaAgenda } from '../icones/agenda-categorias'
import { AvatarEdu } from './avatar'
import { TrocarDependente } from './cabecalhos-produto'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconPilha from '~icons/material-symbols/library-books-rounded'
import IconCima from '~icons/material-symbols/keyboard-arrow-up-rounded'
import IconBaixo from '~icons/material-symbols/keyboard-arrow-down-rounded'
// Navegação da Agenda Digital (Figma Nav/Headers, família Agenda).
//   sessoesAgenda               = as 8 sessões na ordem do Figma, com o título longo do cabeçalho; a cor vem de `categoriasAgenda`.
//   ItemSessaoAgenda            = Nav_Item_Variation_Session e NavDesktop_Item_Variation_Session: ícone da sessão, com o rótulo na cor da sessão no desktop.
//   CabecalhoAgenda             = Header_Session_AgendaDigital (mobile): fundo na cor da sessão, "‹ Sair", título central, pilha e busca, o dependente
//                                 com setas de troca e a fila de ícones, o ativo num círculo branco; `novo` põe a etiqueta "Novo" no ícone da pilha.
//   CabecalhoAgendaDesktop      = HeaderDesktop_Session_AgendaDigital: barra na cor da sessão com o dependente, a sessão ativa em pílula e os ícones.
//   LinhaSessaoAgenda           = NavDesktop_Line_Session: lista de sessões, cada uma na própria cor.
//   PulsoAviso                  = Pulse: ponto de aviso com anel que pulsa. BotaoRolagem = Button_Scroll: setas de rolar para cima e para baixo.
export const sessoesAgenda: { id: CategoriaAgenda; titulo: string }[] = [
  { id: 'avisos', titulo: 'Avisos' },
  { id: 'alimentacao', titulo: 'Alimentação e Cardápio' },
  { id: 'atividade-e-avaliacoes', titulo: 'Tarefas e Avaliações' },
  { id: 'banheiro', titulo: 'Banheiro' },
  { id: 'sono', titulo: 'Sono' },
  { id: 'medicamento', titulo: 'Medicamento' },
  { id: 'entradas-e-saidas', titulo: 'Entradas e Saídas' },
  { id: 'ocorrencias', titulo: 'Ocorrências' },
]
export const tituloSessao = (id: CategoriaAgenda) => sessoesAgenda.find((s) => s.id === id)?.titulo ?? categoriasAgenda[id].rotulo
export function ItemSessaoAgenda({ sessao, comRotulo, ativo, onClick }: { sessao: CategoriaAgenda; comRotulo?: boolean; ativo?: boolean; onClick?: () => void }) {
  const corte = categoriasAgenda[sessao].cor
  const corpo = <><IconeAgenda categoria={sessao} tamanho="md" />{comRotulo && <span className="text-base leading-6 font-medium" style={{ color: corte }}>{tituloSessao(sessao)}</span>}</>
  const classe = cn('flex items-center gap-2 rounded-lg px-1 py-1', ativo && 'bg-[#15161F]/[0.06]')
  return onClick ? <button type="button" aria-label={tituloSessao(sessao)} aria-current={ativo ? 'page' : undefined} onClick={onClick} className={classe}>{corpo}</button> : <span className={classe}>{corpo}</span>
}
export function LinhaSessaoAgenda({ onSelect, ativo }: { onSelect?: (id: CategoriaAgenda) => void; ativo?: CategoriaAgenda }) {
  return <nav aria-label="Sessões da agenda" className="flex flex-col gap-2">{sessoesAgenda.map((s) => <ItemSessaoAgenda key={s.id} sessao={s.id} comRotulo ativo={ativo === s.id} onClick={onSelect ? () => onSelect(s.id) : undefined} />)}</nav>
}
function IconeSessao({ sessao, ativo, onClick }: { sessao: CategoriaAgenda; ativo: boolean; onClick?: () => void }) {
  return <button type="button" aria-label={tituloSessao(sessao)} aria-current={ativo ? 'page' : undefined} onClick={onClick} className={cn('grid size-8 shrink-0 place-items-center rounded-full', ativo ? 'bg-white' : '[&_*]:brightness-0 [&_*]:invert')}><IconeAgenda categoria={sessao} tamanho="sm" /></button>
}
export function CabecalhoAgenda({ sessao, titulo, dependente, onDependente, onSessao, onSair, onBusca, onPilha, novo, ponto, className }: { sessao: CategoriaAgenda; /** Título no lugar do padrão da sessão (o Recado usa Recado). */ titulo?: string; dependente?: string; onDependente?: () => void; onSessao?: (id: CategoriaAgenda) => void; onSair?: () => void; onBusca?: () => void; onPilha?: () => void; novo?: boolean; /** Ponto vermelho no ícone da pilha (publicações novas), no lugar da etiqueta. */ ponto?: boolean; className?: string }) {
  return <header className={cn('w-[360px] max-w-full rounded-b-2xl px-3 pt-3 pb-3 text-white shadow-md', className)} style={{ background: categoriasAgenda[sessao].cor }}>
    <div className="relative flex h-8 items-center justify-between">
      <button type="button" onClick={onSair} className="flex items-center gap-1 text-xs leading-4"><IconVoltar className="size-3.5" />Sair</button>
      <h1 className="pointer-events-none absolute inset-x-16 text-center text-base leading-6 !font-medium !text-white">{titulo ?? tituloSessao(sessao)}</h1>
      <div className="flex items-center gap-3"><button type="button" aria-label="Memórias" onClick={onPilha} className="relative"><IconPilha className="size-5" />{novo && <span className="absolute -top-2 -right-3 rounded bg-[#D41F1F] px-1 text-[8px] leading-3 font-bold">Novo</span>}{ponto && !novo && <span className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-[#D41F1F]" />}</button>
        <button type="button" aria-label="Buscar" onClick={onBusca}><IconBusca className="size-5" /></button></div>
    </div>
    <div className="mt-3 flex items-center gap-2"><TrocarDependente src={dependente} onClick={onDependente} />
      <div className="flex flex-1 items-center justify-between gap-1">{sessoesAgenda.map((s) => <IconeSessao key={s.id} sessao={s.id} ativo={s.id === sessao} onClick={onSessao ? () => onSessao(s.id) : undefined} />)}</div></div>
  </header>
}
/** `onDependente`: o avatar e o nome viram botão (troca de dependente, change_dependents_menu web). */
/** Nome curto do Figma Desktop ("Valentina S."): primeiro nome e a inicial do segundo. */
const nomeCurto = (nome: string) => { const [a, b] = nome.trim().split(/\s+/); return b ? `${a} ${b[0].toUpperCase()}.` : a }
/** `onDependente`: o avatar e o nome viram botão (troca de dependente, change_dependents_menu web). Figma Desktop: barra de 64px com o dependente
 *  (avatar com a seta de troca e o nome curto) e as 8 sessões em ordem, a ativa numa pílula com o nome. */
export function CabecalhoAgendaDesktop({ sessao, nome = 'Nome do...', dependente, onSessao, onDependente, className }: { sessao: CategoriaAgenda; nome?: string; dependente?: string; onSessao?: (id: CategoriaAgenda) => void; onDependente?: () => void; className?: string }) {
  return <header className={cn('flex h-16 items-center gap-3 rounded-xl px-3 text-white', className)} style={{ background: categoriasAgenda[sessao].cor }}>
    {onDependente
      ? <span className="flex items-center gap-1 text-sm leading-5 font-bold whitespace-nowrap"><TrocarDependente src={dependente} onClick={onDependente} rotulo={`Trocar dependente: ${nome}`} />{nomeCurto(nome)}</span>
      : <span className="flex items-center gap-2 text-sm leading-5 font-bold whitespace-nowrap"><AvatarEdu tamanho="md" tipo={dependente ? 'imagem' : 'usuario'} src={dependente} />{nomeCurto(nome)}</span>}
    <div className="flex flex-1 items-center justify-between gap-1">{sessoesAgenda.map((s) => s.id === sessao
      ? <span key={s.id} aria-current="page" className="inline-flex h-10 items-center gap-2 rounded-full whitespace-nowrap bg-white px-4 text-sm leading-5 font-medium" style={{ color: categoriasAgenda[sessao].cor }}><IconeAgenda categoria={sessao} tamanho="xs" />{tituloSessao(sessao)}</span>
      : <IconeSessao key={s.id} sessao={s.id} ativo={false} onClick={onSessao ? () => onSessao(s.id) : undefined} />)}</div>
  </header>
}export function PulsoAviso({ cor = '#D41F1F', tamanho = 12, rotulo = 'Novidade' }: { cor?: string; tamanho?: number; rotulo?: string }) {
  return <span role="status" aria-label={rotulo} className="relative inline-flex" style={{ width: tamanho, height: tamanho }}>
    <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: cor }} /><span className="relative size-full rounded-full" style={{ background: cor }} />
  </span>
}
export function BotaoRolagem({ direcao, onClick, desativado }: { direcao: 'cima' | 'baixo'; onClick?: () => void; desativado?: boolean }) {
  return <button type="button" aria-label={direcao === 'cima' ? 'Rolar para cima' : 'Rolar para baixo'} disabled={desativado} onClick={onClick} className="grid size-9 place-items-center rounded-lg border border-[#E1E7F8] bg-white text-[#15161F] shadow-sm hover:bg-[#F2F4F6] disabled:opacity-40">{direcao === 'cima' ? <IconCima className="size-6" /> : <IconBaixo className="size-6" />}</button>
}
