import { BotaoIcone } from './acoes'
import { AvatarEdu } from './avatar'
import { Alerta } from '@/components/ui/alert'
import { useState, type ReactNode } from 'react'
import IconLixeira from '~icons/material-symbols/delete-rounded'
import IconInfo from '~icons/material-symbols/info-outline-rounded'
import IconCodigo from '~icons/material-symbols/barcode'
import IconCartao from '~icons/material-symbols/credit-card'
import IconBaixoGrande from '~icons/material-symbols/keyboard-arrow-down-rounded'
import IconCimaGrande from '~icons/material-symbols/keyboard-arrow-up-rounded'
import IconMaisPequeno from '~icons/material-symbols/add-rounded'
import IconBaixarArquivo from '~icons/material-symbols/download-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconArquivo from '~icons/material-symbols/description'
import IconOlho from '~icons/material-symbols/visibility-rounded'
import IconSetaDireita from '~icons/material-symbols/arrow-forward-ios-rounded'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { DocumentoAnexado } from './campos'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import { BandeiraMastercard, ResumoValores, type CartaoSalvo } from './financeiro'
import { Marca } from '../marca/marca'
import { DialogoCentral } from './assinaturas'
import { FolhaModal } from './folha-modal'
import { LinhaDoTempo, type StatusEtapa } from './etapas'
// Rematrícula (Figma ↳ Estudante › Rematricula - NOVO, nó 96862:11976), fase 1: Editais e detalhe.
//   CartaoEdital          = Card_Edital: cartão branco de raio 12 com a miniatura do edital (73x64, #FFD9D2, "Edital 2025/1"
//                           em laranja Bold) e, ao lado, a situação (Etiqueta), o curso 14/20 Bold e a turma 12/16 #8B8B97.
//   CabecalhoEdital       = bloco na cor principal: curso 22/28, "Edital 2023/1 • turma" 14/20, aluno 14/20 e o status do
//                           edital (LinhaDoTempo inversa, recolhível, com data e hora).
//   SecaoUnidades         = cartão "Unidades Curriculares": períodos (12/16 #8B8B97), UCs com barra à esquerda e valor à
//                           direita, Total (14 Bold) e as cargas horárias.
//   SecaoResponsaveis     = "Responsáveis pelo pagamento": avatar rosa, nome 14 Bold, CPF 12 cinza, etiqueta e a
//                           porcentagem em círculo cinza de 40.
//   SecaoFormaPagamento   = "Forma de pagamento": bandeira, parcelas, titular e situação do pagamento + ResumoValores.
//   DialogoExcluirRematricula = Modal_Delete: título 22/28 Bold, "Edital 2023/1 • turma", Excluir (vermelho cheio) e Cancelar.
//   FolhaAjustes          = Modal sheet - Ajustes: "Será necessário ajustar a rematrícula com as seguintes orientações".
export type SituacaoEdital = 'Aguardando rematrícula' | 'Em andamento' | 'Em aprovação' | 'Em ajustes' | 'Aprovado' | 'Cancelado' | 'Concluído' | 'Rematrícula confirmada' | 'Em elaboração' | 'Aguardando assinatura/aceite'
export const esquemaEdital: Record<SituacaoEdital, EsquemaEtiqueta> = { 'Aguardando rematrícula': 'aviso', 'Aguardando assinatura/aceite': 'aviso', 'Em andamento': 'info', 'Em aprovação': 'info', 'Em ajustes': 'info', 'Em elaboração': 'info', Aprovado: 'positivo', 'Rematrícula confirmada': 'positivo', Cancelado: 'perigo', Concluído: 'neutro' }
/** Cartão do edital. `desktop`: selo da situação à direita, como o app na web (rematricula_list_item com isXl). */
export function CartaoEdital({ edital, situacao, curso, turma, onClick, desktop }: { edital: string; situacao: SituacaoEdital; curso: string; turma: string; onClick?: () => void; desktop?: boolean }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-xl bg-white p-2 text-left hover:bg-[#F8FAFC] active:bg-[#F8FAFC]">
    <span aria-hidden className="grid h-16 w-[73px] shrink-0 place-items-center rounded-lg bg-[#FFD9D2] text-center text-xs leading-4 font-bold text-[#FF7352]">Edital<br />{edital}</span>
    <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
      {!desktop && <Etiqueta esquema={esquemaEdital[situacao]}>{situacao}</Etiqueta>}
      <span className={cn('text-sm leading-5 tracking-[0.25px] text-[#15161F]', desktop ? 'font-normal' : 'font-bold')}>{curso}</span>
      <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{turma}</span>
    </span>
    {desktop && <span className="shrink-0 pr-2"><Etiqueta esquema={esquemaEdital[situacao]}>{situacao}</Etiqueta></span>}
  </button>
}
/** Topo do detalhe do edital. `desktop`: o app na web põe este cabeçalho no corpo (rematricula_details_header com !isXs): cartão branco raio 16, texto escuro. */
export function CabecalhoEdital({ curso, edital, turma, aluno, status, desktop }: { curso: string; edital: string; turma: string; aluno: string; status: StatusEtapa[]; desktop?: boolean }) {
  if (desktop) return <section className="flex flex-col gap-3 rounded-2xl bg-white px-6 py-5 text-[#15161F]">
    <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{curso}</h2>
    <div className="flex flex-col gap-1 text-sm leading-5 tracking-[0.25px]"><span>Edital {edital} • {turma}</span><span className="text-[#444655]">{aluno}</span></div>
    <LinhaDoTempo itens={status} recolhivel rotulo="Status da rematrícula" />
  </section>
  return <div className="flex flex-col gap-3 bg-[var(--edu-p-600)] px-4 pt-4 pb-5 text-white">
    <h2 className="text-[22px] leading-7 !font-normal !text-white">{curso}</h2>
    <div className="flex flex-col gap-1 text-sm leading-5 tracking-[0.25px]"><span>Edital {edital} • {turma}</span><span>{aluno}</span></div>
    <LinhaDoTempo itens={status} recolhivel inversa rotulo="Status da rematrícula" />
  </div>
}
const cartao = 'flex flex-col gap-3 rounded-xl bg-white p-4'
const titulo = 'text-sm leading-5 !font-medium tracking-[0.1px] !text-[#15161F]'
export type PeriodoUcs = { periodo: string; ucs: { nome: string; valor: string }[] }
export function SecaoUnidades({ periodos, total, cargaMinima, cargaTotal }: { periodos: PeriodoUcs[]; total: string; cargaMinima: string; cargaTotal: string }) {
  return <section className={cartao}>
    <h3 className={cn(titulo, '!font-bold')}>Unidades Curriculares</h3>
    {periodos.map((p) => <div key={p.periodo} className="flex flex-col gap-1">
      <p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{p.periodo}</p>
      <ul className="border-l-[3px] border-[#E1E7F8] pl-2">
        {p.ucs.map((u) => <li key={u.nome} className="flex items-start justify-between gap-3 py-0.5 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>• {u.nome}</span><span className="shrink-0">{u.valor}</span></li>)}
      </ul>
    </div>)}
    <div className="flex items-center justify-between border-t border-[#E1E7F8] pt-3 text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]"><span>Total</span><span>{total}</span></div>
    <dl className="flex flex-col gap-1 border-t border-[#E1E7F8] pt-3 text-sm leading-5 tracking-[0.25px] text-[#15161F]">
      <div className="flex justify-between"><dt>Carga Horária Mínima</dt><dd>{cargaMinima}</dd></div>
      <div className="flex justify-between"><dt>Carga horária Total</dt><dd>{cargaTotal}</dd></div>
    </dl>
  </section>
}
export type ResponsavelPagamento = { nome: string; cpf: string; porcentagem: string; papel: string }
/** `colunas`: duas colunas, como o app na web (rematricula_payment_responsaveis_widget com !isXs). */
export function SecaoResponsaveis({ responsaveis, colunas }: { responsaveis: ResponsavelPagamento[]; colunas?: boolean }) {
  return <section className={cartao}>
    <h3 className={titulo}>Responsáveis pelo pagamento</h3>
    <div className={cn('flex flex-col gap-3', colunas && responsaveis.length > 1 && 'grid grid-cols-2')}>{responsaveis.map((r) => <div key={r.nome} className="flex items-center gap-3">
      <AvatarEdu letra={r.nome} />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5"><span className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{r.nome}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{r.cpf}</span><Etiqueta esquema="marca">{r.papel}</Etiqueta></span>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#EDEFF1] text-xs leading-4 font-medium tracking-[0.4px] text-[#15161F]">{r.porcentagem}</span>
    </div>)}</div>
  </section>
}
export function SecaoContrato({ tamanho }: { tamanho: string }) {
  return <section className={cartao}><h3 className={titulo}>Contrato</h3><DocumentoAnexado nome="Contrato" tamanho={tamanho} /></section>
}
export type PagamentoEdital = { metodo?: MetodoPagamentoId; parcelas: string; titular: string; final: string; situacao: 'Pagamento aprovado' | 'Em análise'; porcentagem: string; total: string; pagar: string }
export function SecaoFormaPagamento({ pagamento: p }: { pagamento: PagamentoEdital }) {
  return <section className={cartao}>
    <h3 className={titulo}>Forma de pagamento</h3>
    <div className="flex items-center gap-3">
      {p.metodo === 'boleto' || p.metodo === 'pix' ? <IconeMetodo metodo={p.metodo} /> : <span className="grid h-9 w-11 shrink-0 place-items-center rounded border border-[#E1E7F8]"><BandeiraMastercard /></span>}
      <span className="flex flex-col text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>{p.parcelas}</span><span>{p.metodo === 'boleto' || p.metodo === 'pix' ? rotuloMetodo[p.metodo] : `${p.titular} • **** **** ${p.final}`}</span><span className={cn('text-xs leading-4 tracking-[0.4px]', p.situacao === 'Pagamento aprovado' ? 'text-[#27862C]' : 'text-[#BB6401]')}>{p.situacao}</span></span>
    </div>
    <ResumoValores rotuloPorcentagem={`Desconto (${p.porcentagem})`} porcentagem={`-R$ ${(Number(p.total.replace(/[^\d,]/g, '').replace(',', '.')) - Number(p.pagar.replace(/[^\d,]/g, '').replace(',', '.'))).toFixed(2).replace('.', ',')}`} total={p.total} pagar={p.pagar} rotuloPagar="Você irá pagar" />
  </section>
}
/** App (rematricula_assinatura_widget): bloco "Aguardando assinatura" por responsável; com responsável PJ, a orientação de imprimir o contrato. */
export function SecaoAssinatura({ responsaveis, pj, colunas }: { responsaveis: ResponsavelPagamento[]; pj?: boolean; /** Duas colunas (app na web, rematricula_assinatura_widget com !isXs). */ colunas?: boolean }) {
  return <section className={cartao}>
    <h3 className={titulo}>Assinatura do Contrato</h3>
    {pj && <Alerta tipo="warning" titulo="A rematrícula tem responsável(is) financeiro(s) PJ.">Por favor, imprima o contrato e entregue-o na Secretaria Acadêmica/Escolar, juntamente com a autorização de faturamento devidamente assinada pelas pessoas responsáveis.</Alerta>}
    <div className={cn('flex flex-col gap-3', colunas && responsaveis.length > 1 && 'grid grid-cols-2 gap-x-6')}>{responsaveis.map((r) => <div key={r.nome} className="flex items-center justify-between gap-3 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>{r.nome}</span><Etiqueta esquema="aviso">Aguardando assinatura</Etiqueta></div>)}</div>
  </section>
}
/** App (rematricula_attachment_widget): arquivo "Termo de Compromisso". */
export function SecaoTermoCompromisso({ tamanho }: { tamanho: string }) {
  return <section className={cartao}><h3 className={titulo}>Termo de Compromisso</h3><DocumentoAnexado nome="Termo de Compromisso" tamanho={tamanho} /></section>
}
export function DialogoExcluirRematricula({ aberto, onFechar, onExcluir, edital, turma }: { aberto: boolean; onFechar: () => void; onExcluir: () => void; edital: string; turma: string }) {
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo="Você está prestes a excluir esta rematrícula">
    <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Edital {edital} • {turma}</DialogPrimitive.Description>
    <div className="flex flex-col gap-2">
      <button type="button" onClick={onExcluir} className="h-10 w-full rounded-full bg-[#D41F1F] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Excluir</button>
      <button type="button" onClick={onFechar} className="h-10 w-full rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">Cancelar</button>
    </div>
  </DialogoCentral>
}
/** Confirmação de carga horária acima do limite recomendado (Figma 13074). */
export function DialogoCargaHoraria({ aberto, onFechar, onConfirmar, horas }: { aberto: boolean; onFechar: () => void; onConfirmar: () => void; horas: number }) {
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo={`Confirmação de carga horária acima de ${horas}h`}>
    <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Você confirma estar ciente de que a recomendação é cursar até {horas} horas por semestre e que, ao ultrapassar esse limite, a responsabilidade será sua?</DialogPrimitive.Description>
    <div className="flex flex-col gap-2">
      <button type="button" onClick={onConfirmar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Estou ciente</button>
      <button type="button" onClick={onFechar} className="h-10 w-full rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">Cancelar</button>
    </div>
  </DialogoCentral>
}
/** Aviso laranja de UCs pendentes ou reprovadas (Figma 12845). */
export function AvisoUcsPendentes() {
  // Texto do app (Rematricula sob análise), com a grafia corrigida
  return <Alerta tipo="warning" titulo="Rematrícula sob análise.">Você possui Unidades Curriculares a cursar, pendentes ou reprovadas de períodos anteriores e/ou futuros. A confirmação da sua rematrícula dependerá da análise da coordenação/supervisão. Favor prosseguir com a solicitação.</Alerta>
}
// RegimePermanencia = Card_UC_Details_Price_Selectable do Figma 12925: título 16 Bold, caixa de seleção, "Turma:", horário e faixa "Valor"
//                     (cinza #EDEFF1; azul com texto branco quando marcado). A opção Integral tem "Período Completo" e "Ver atividades".
export type RegimePermanencia = { id: string; nome: string; turma: string; horario: string; valor: string; periodo?: string; atividades?: string[] }
export function CartaoRegimePermanencia({ regime, marcado, onChange, onAtividades }: { regime: RegimePermanencia; marcado: boolean; onChange: (v: boolean) => void; onAtividades?: () => void }) {
  return <div className={cn('overflow-hidden rounded-xl border bg-white', marcado ? 'border-[var(--edu-p-600)]' : 'border-[#E1E7F8]')}>
    <label className="flex cursor-pointer items-start gap-2 px-4 pt-3">
      <span className="min-w-0 flex-1">
        <span className={cn('block text-base leading-6 font-bold tracking-[0.15px]', marcado ? 'text-[var(--edu-p-600)]' : 'text-[#15161F]')}>{regime.nome}</span>
        <span className="block pb-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">Turma: {regime.turma}</span>
      </span>
      <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
        <input type="checkbox" aria-label={regime.nome} checked={marcado} onChange={(e) => onChange(e.target.checked)} className="peer absolute -inset-2 z-10 cursor-pointer opacity-0" />
        <span aria-hidden className={cn('grid size-5 place-items-center rounded-[3px]', marcado ? 'bg-[var(--edu-p-600)] text-white' : 'border-2 border-[#8B8B97]')}>{marcado && <IconCerto className="size-4" />}</span>
      </span>
    </label>
    <div className="border-t border-[#E1E7F8] px-4 py-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
      <div className="flex items-center justify-between"><span>Horário: <b>{regime.horario}</b></span>{regime.periodo && <span className="text-[#444655]">{regime.periodo}</span>}</div>
      {onAtividades && <button type="button" onClick={onAtividades} className="mt-2 flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]"><IconOlho className="size-5" aria-hidden />Ver atividades</button>}
    </div>
    <div className={cn('flex items-center justify-between px-4 py-2 text-sm leading-5 tracking-[0.25px]', marcado ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#EDEFF1] text-[#15161F]')}><span>Valor</span><span className="font-medium">{regime.valor}</span></div>
  </div>
}
export function FolhaAjustes({ aberto, onFechar, onConfirmar, orientacoes }: { aberto: boolean; onFechar: () => void; onConfirmar: () => void; orientacoes: ReactNode }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Ajustes necessários" divisoria className="rounded-t-2xl"
    rodape={<div className="bg-white px-2.5 py-2"><button type="button" onClick={onConfirmar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Confirmar</button></div>}>
    <div className="flex min-h-[200px] flex-col gap-4 px-4 py-4">
      <h2 className="text-base leading-6 !font-bold !text-[#15161F]">Será necessário ajustar a rematrícula com as seguintes orientações</h2>
      <div className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{orientacoes}</div>
    </div>
  </FolhaModal>
}

// Passo a passo, fase 2 (Passo 1: Unidades Curriculares; Figma 46939, 46952, 46987, 47000):
//   PassosRematricula  = stepper de 4 círculos de 28px (atual cheio na cor principal, concluído com ✓, demais com borda #E1E7F8) ligados por traços de 4px.
//   BarraRematricula   = barra de baixo (branca, cantos de cima 24 e sombra): Cancelar/Voltar em contorno, barra de progresso rosa e Próximo (cinza até liberar).
//   ResumoCargaHoraria = faixa #F2F4F6: Carga Horária Mínima, Máxima e Total (12/16 com 0,5 de espaçamento), divisória e Total em R$ (14 Bold e 18 Bold).
//   LinhaGrupoUc       = cartão de borda #E1E7F8 e raio 8 com o grupo, o contador N/N (cinza; azul cheio quando completo) e a seta azul.
//   CartaoUnidadeCurricular = UC marcável: título 16 Bold (azul quando marcada), "Regular • Turma: …", CH, período, turno, pré-requisito e a faixa Valor (azul quando marcada, cinza se não).
//   FolhaAtividades    = folha "Atividades Extracurriculares" com a descrição da atividade (modal detalhes 12898).
export function PassosRematricula({ atual, total = 4 }: { atual: number; total?: number }) {
  return <ol aria-label={`Passo ${atual} de ${total}`} className="flex items-center justify-center">
    {Array.from({ length: total }, (_, i) => i + 1).map((n) => <li key={n} className="flex items-center" aria-current={n === atual ? 'step' : undefined}>
      {n > 1 && <span aria-hidden className="mx-1 h-1 w-6 rounded-full bg-[#E1E7F8]" />}
      <span className={cn('grid size-7 place-items-center rounded-full border text-sm leading-5 tracking-[0.25px]', n === atual ? 'border-transparent bg-[var(--edu-p-600)] text-white' : 'border-[#E1E7F8] bg-white text-[#15161F]')}>{n < atual ? <IconCerto className="size-[18px] text-[var(--edu-p-600)]" aria-label="Concluído" /> : n}</span>
    </li>)}
  </ol>
}
export function BarraRematricula({ rotuloEsquerda, onEsquerda, onProximo, progresso, proximoRotulo = 'Próximo', desativado, plana, rotuloProgresso = 'Progresso da rematrícula', esquerdaPerigo }: { rotuloEsquerda: string; onEsquerda: () => void; onProximo: () => void; progresso: number; proximoRotulo?: string; desativado?: boolean; /** Nome do progresso para leitores de tela (a barra também serve à compra de Kit Material). */ rotuloProgresso?: string; /** Ação da esquerda em vermelho (ex.: Cancelar compra). */ esquerdaPerigo?: boolean; /** Desktop do Novo requerimento (homolog): rodapé reto, sem sombra, botões de 145px. */ plana?: boolean }) {
  const larg = plana ? 'w-[145px]' : 'min-w-[98px] px-3 whitespace-nowrap'
  return <div className={cn('bg-white px-4 py-3', !plana && 'rounded-t-3xl shadow-[0_-3px_8px_rgba(0,0,0,0.18)]')}>
    <div className="flex items-center gap-4">
      <button type="button" onClick={onEsquerda} className={cn('h-10 shrink-0 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] active:bg-[var(--edu-p-100)]', esquerdaPerigo ? 'text-[#D41F1F]' : 'text-[var(--edu-p-700)]', larg)}>{rotuloEsquerda}</button>
      <span role="progressbar" aria-valuenow={Math.round(progresso * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={rotuloProgresso} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#FBDCEA]"><span className="block h-full rounded-full bg-[#F86EAB]" style={{ width: `${Math.max(progresso, 0.02) * 100}%` }} /></span>
      <button type="button" disabled={desativado} onClick={onProximo} className={cn('h-10 shrink-0 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#1A1B23]/[0.12] disabled:text-[#15161F]/40', larg)}>{proximoRotulo}</button>
    </div>
  </div>
}
export function ResumoCargaHoraria({ minima, maxima, total, valor, porcentagem, pagar }: { minima: string; maxima?: string; total: string; valor: string; /** Com mais de um responsável: linha "Porcentagem" e "Você irá pagar". */ porcentagem?: string; pagar?: string }) {
  const linha = (r: string, v: string) => <div key={r} className="flex items-center justify-between text-xs leading-4 tracking-[0.5px] text-[#15161F]"><dt>{r}</dt><dd>{v}</dd></div>
  return <div className="bg-[#F2F4F6] px-4 py-3">
    <dl className="flex flex-col gap-1.5">{linha('Carga Horária Mínima', minima)}{maxima && linha('Carga Horária Máxima', maxima)}{linha('Carga Horária Total', total)}{pagar && porcentagem && linha('Porcentagem', porcentagem)}{pagar && linha('Total', valor)}</dl>
    <div className="my-2 h-0.5 bg-[#C4C7C5]" />
    {pagar
      ? <div className="flex items-center justify-between text-[#15161F]"><span className="text-sm leading-5 font-bold tracking-[0.25px]">Você irá pagar</span><span className="text-lg leading-6 font-bold">{pagar}</span></div>
      : <div className="flex items-center justify-between text-[#15161F]"><span className="text-sm leading-5 font-bold tracking-[0.25px]">Total</span><span className="text-lg leading-6 font-bold">{valor}</span></div>}
  </div>
}
export function LinhaGrupoUc({ titulo, contador, completo, onClick, desabilitado }: { titulo: string; contador: string; completo?: boolean; onClick?: () => void; desabilitado?: boolean }) {
  return <button type="button" onClick={onClick} disabled={desabilitado} className="flex w-full items-center gap-2 rounded-lg border border-[#E1E7F8] bg-white px-4 py-3 text-left active:bg-[#F8FAFC] disabled:opacity-50 disabled:active:bg-white">
    <span className="min-w-0 flex-1 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{titulo}</span>
    <span className={cn('rounded-full px-2 py-0.5 text-xs leading-4 font-medium tracking-[0.4px]', completo ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#E1E7F8] text-[#444655]')}>{contador}</span>
    <IconSetaDireita className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
  </button>
}
export type UnidadeCurricular = { id: string; nome: string; tipo: 'Regular' | 'Não obrigatório'; turma: string; ch: string; periodo: string; turno: string; prerequisito: string; valor: string; atividades?: string[] }
export function CartaoUnidadeCurricular({ uc, marcada, onChange, onAtividades }: { uc: UnidadeCurricular; marcada: boolean; onChange: (v: boolean) => void; onAtividades?: () => void }) {
  return <div className={cn('overflow-hidden rounded-xl border bg-white', marcada ? 'border-[var(--edu-p-600)]' : 'border-[#E1E7F8]')}>
    <label className="flex cursor-pointer items-start gap-2 px-4 pt-3">
      <span className="min-w-0 flex-1">
        <span className={cn('block text-base leading-6 font-bold tracking-[0.15px]', marcada ? 'text-[var(--edu-p-600)]' : 'text-[#15161F]')}>{uc.nome}</span>
        <span className="block pb-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><b>{uc.tipo}</b> • Turma: {uc.turma}</span>
      </span>
      <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
        <input type="checkbox" aria-label={uc.nome} checked={marcada} onChange={(e) => onChange(e.target.checked)} className="peer absolute -inset-2 z-10 cursor-pointer opacity-0" />
        <span aria-hidden className={cn('grid size-5 place-items-center rounded-[3px]', marcada ? 'bg-[var(--edu-p-600)] text-white' : 'border-2 border-[#8B8B97]')}>{marcada && <IconCerto className="size-4" />}</span>
      </span>
    </label>
    <div className="border-t border-[#E1E7F8] px-4 py-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
      <div className="flex justify-between"><span>CH: {uc.ch}</span><span>Período: {uc.periodo}</span><span>Turno: {uc.turno}</span></div>
      <div className="pt-1">Pré-requisito: {uc.prerequisito}</div>
      {onAtividades && <button type="button" onClick={onAtividades} className="mt-2 flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]"><IconOlho className="size-5" aria-hidden />Ver atividades</button>}
    </div>
    <div className={cn('flex items-center justify-between px-4 py-2 text-sm leading-5 tracking-[0.25px]', marcada ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#EDEFF1] text-[#15161F]')}><span>Valor</span><span className="font-medium">{uc.valor}</span></div>
  </div>
}
export function FolhaAtividades({ aberto, onFechar, titulo, atividades }: { aberto: boolean; onFechar: () => void; titulo: string; atividades: string[] }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} rotulo={titulo} className="rounded-t-2xl">
    <div className="flex flex-col gap-3 px-4 pt-8 pb-6">
      <h2 className="pr-10 text-[22px] leading-7 !font-normal !text-[#15161F]">{titulo}</h2>
      <h3 className="text-sm leading-5 !font-bold !text-[#15161F]">Descrição da atividade</h3>
      <ul className="border-l-[3px] border-[#E1E7F8] pl-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{atividades.map((a) => <li key={a} className="py-0.5">• {a}</li>)}</ul>
    </div>
  </FolhaModal>
}

// Passo 2 (Figma 47012, 47000, 13043; folha de responsáveis 47224):
//   CartaoResponsavelFinanceiro = cartão de borda #E1E7F8 e raio 12: avatar rosa, nome 14 Bold, CPF 12 cinza, lixeira em círculo de 40, controle de
//                                 porcentagem (barra rosa #F86EAB até o botão, trilha rosa clara com pontos roxos e a pílula "50%") e a linha "Total" com o valor em caixa cinza.
//   ControleProporcao           = slider de verdade (input range invisível por cima do desenho, de 10 em 10); desabilitado fica em rosa claro.
//   FolhaResponsaveis           = "Responsáveis": lista com caixa de seleção, o aviso para falar com a secretaria e Salvar.
export function ControleProporcao({ valor, onChange, desabilitado, rotulo }: { valor: number; onChange?: (v: number) => void; desabilitado?: boolean; rotulo: string }) {
  const cor = desabilitado ? 'bg-[#FBB6D3]' : 'bg-[#F86EAB]'
  return <div className="flex items-center gap-3">
    <div className="relative flex h-6 flex-1 items-center">
      <span aria-hidden className="absolute inset-x-0 h-3.5 rounded-full bg-[#FBDCEA]" />
      <span aria-hidden className={cn('absolute left-0 h-3.5 rounded-full', cor)} style={{ width: `${valor}%` }} />
      <span aria-hidden className="absolute inset-y-0 right-3 left-0 flex items-center justify-end gap-3" style={{ left: `${valor}%` }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className={cn('size-1 rounded-full', desabilitado ? 'bg-[#C5B8F5]' : 'bg-[#6B4FD8]')} />)}</span>
      <span aria-hidden className={cn('absolute top-0 size-6 -translate-x-1/2 rounded-full', cor)} style={{ left: `${Math.min(valor, 96)}%` }} />
      <input type="range" min={10} max={100} step={10} value={valor} disabled={desabilitado} aria-label={rotulo} onChange={(e) => onChange?.(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default" />
    </div>
    <span className="rounded-full border border-[#E1E7F8] bg-white px-2.5 py-1 text-xs leading-4 font-medium tracking-[0.4px] text-[#15161F]">{String(valor).replace('.', ',')}%</span>
  </div>
}
export function CartaoResponsavelFinanceiro({ nome, cpf, porcentagem, total, editavel, mostrarControle, onChange, onRemover }: { nome: string; cpf: string; porcentagem: number; total: string; editavel: boolean; /** Com mais de um responsável aparece o controle de porcentagem (só o principal arrasta). */ mostrarControle: boolean; onChange?: (v: number) => void; onRemover?: () => void }) {
  return <section className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4">
    <div className="flex items-center gap-3">
      <AvatarEdu letra={nome} />
      <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{nome}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{cpf}</span></span>
      <BotaoIcone rotulo={`Remover ${nome}`} onClick={onRemover} desativado={!onRemover} icone={<IconLixeira aria-hidden />} />
    </div>
    {mostrarControle && <ControleProporcao valor={porcentagem} onChange={onChange} desabilitado={!onChange} rotulo={`Porcentagem de ${nome}`} />}
    <div className="flex items-center justify-between border-t border-[#E1E7F8] pt-3 text-sm leading-5 tracking-[0.25px] text-[#444655]"><span>Total</span><span className={cn('rounded-lg bg-[#F2F4F6] px-3 py-2 font-medium', editavel ? 'text-[#15161F]' : 'text-[#8B8B97]')}>{total}</span></div>
  </section>
}
export function FolhaResponsaveis({ aberto, onFechar, opcoes, marcados, onSalvar }: { aberto: boolean; onFechar: () => void; opcoes: { id: string; nome: string }[]; marcados: string[]; onSalvar: (ids: string[]) => void }) {
  const [sel, setSel] = useState(marcados)
  const [anterior, setAnterior] = useState(aberto)
  if (aberto !== anterior) { setAnterior(aberto); if (aberto) setSel(marcados) }
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Responsáveis" divisoria className="rounded-t-2xl"
    rodape={<div className="bg-white px-2.5 py-2"><button type="button" onClick={() => onSalvar(sel)} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Salvar</button></div>}>
    <div className="flex min-h-[240px] flex-col gap-3 px-4 py-3">
      {opcoes.map((o) => <label key={o.id} className="flex cursor-pointer items-center gap-3 text-base leading-6 tracking-[0.5px] text-[#15161F]">
        <AvatarEdu letra={o.nome} />
        <span className="min-w-0 flex-1">{o.nome}</span>
        <input type="checkbox" checked={sel.includes(o.id)} onChange={(e) => setSel((s) => (e.target.checked ? [...s, o.id] : s.filter((x) => x !== o.id)))} className="size-5 shrink-0 accent-[var(--edu-p-600)]" />
      </label>)}
      <div role="note" className="flex gap-3 rounded-lg bg-[#FFE8CD] px-3 py-3 text-base leading-6 tracking-[0.5px] text-[#15161F]"><IconInfo className="size-6 shrink-0 text-[#BB6401]" aria-hidden />Para remover ou adicionar um novo responsável, entre em contato com a secretaria escolar/acadêmica.</div>
    </div>
  </FolhaModal>
}

// Passo 3: Informações de Contrato (Figma 47027, 47050, 47073, 47257, 47278, 47301; método 47096, 47108, 47151; parcelas 47118, 47140; menus 47355, 47359, 47368):
//   LinhaMetodoContrato     = "Método de Pagamento": linha de borda #E1E7F8 e raio 8 com "Selecionar" (ou o método), o valor "3x R$ 99,00" e a seta azul.
//   ListaMetodosPagamento   = "Selecione": Boleto, Pix, Cartão de Crédito e Cartão de Crédito Recorrente; os cartões abrem "Meus cartões" (logo SENAI, aviso, cartões salvos e Novo cartão).
//   ResumoMetodoParcelas    = cabeçalho de "Visualizar parcelas": ícone rosa, o método e, nos cartões, o cartão escolhido.
//   CartaoParcelas          = responsável + tabela Parcela, Vencimento e Total (cabeçalho #F2F4F6).
//   EnvioArquivoDesconto    = "Escolher arquivo" de verdade (formatos e 2 MB validados) para a política de desconto, com o aviso laranja da análise escolar.
export type MetodoPagamentoId = 'boleto' | 'pix' | 'cartao' | 'recorrente'
export const rotuloMetodo: Record<MetodoPagamentoId, string> = { boleto: 'Boleto', pix: 'Pix', cartao: 'Cartão de Crédito', recorrente: 'Cartão de Crédito Recorrente' }
function IconePix() {
  return <svg viewBox="0 0 24 24" className="size-6" aria-hidden fill="currentColor"><path d="M12 2.5 15.5 6 12 9.5 8.5 6zM6 8.5 9.5 12 6 15.5 2.5 12zM18 8.5l3.5 3.5-3.5 3.5-3.5-3.5zM12 14.5 15.5 18 12 21.5 8.5 18z" /></svg>
}
export function IconeMetodo({ metodo }: { metodo: MetodoPagamentoId }) {
  return <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#FBDCEA] text-[#F86EAB]">{metodo === 'boleto' ? <IconCodigo className="size-6" /> : metodo === 'pix' ? <IconePix /> : <IconCartao className="size-6" />}</span>
}
export function LinhaMetodoContrato({ metodo, valor, onClick }: { metodo?: MetodoPagamentoId; valor?: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="flex h-12 w-full items-center gap-2 rounded-lg border border-[#E1E7F8] bg-white px-4 text-left text-sm leading-5 tracking-[0.25px] text-[#15161F] active:bg-[#F8FAFC]">
    <span className="min-w-0 flex-1">{metodo ? rotuloMetodo[metodo] : 'Selecionar'}</span>{valor && <span className="shrink-0">{valor}</span>}
    <IconSetaDireita className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
  </button>
}
export function ListaMetodosPagamento({ cartoes, aberto, onAbrir, onMetodo, onCartao, onNovoCartao, cartaoIndisponivel }: {
  cartoes: CartaoSalvo[]
  /** App: cartão de crédito indisponível quando há mais de um responsável financeiro. */
  cartaoIndisponivel?: boolean
  aberto?: MetodoPagamentoId
  onAbrir: (m?: MetodoPagamentoId) => void
  onMetodo: (m: 'boleto' | 'pix') => void
  onCartao: (m: 'cartao' | 'recorrente', cartao: CartaoSalvo) => void
  onNovoCartao: () => void
}) {
  const linha = (m: MetodoPagamentoId) => {
    const expande = m === 'cartao' || m === 'recorrente'
    const Seta = !expande ? IconSetaDireita : aberto === m ? IconCimaGrande : IconBaixoGrande
    return <button type="button" disabled={expande && cartaoIndisponivel} onClick={() => (expande ? onAbrir(aberto === m ? undefined : m) : onMetodo(m as 'boleto' | 'pix'))} aria-expanded={expande ? aberto === m : undefined} className="flex w-full items-center gap-3 px-2 py-2 text-left active:bg-[#F8FAFC] disabled:opacity-40">
      <IconeMetodo metodo={m} /><span className="min-w-0 flex-1 text-base leading-6 tracking-[0.5px] text-[#15161F]">{rotuloMetodo[m]}</span><Seta className={cn('shrink-0 text-[var(--edu-p-600)]', expande ? 'mr-1 size-6' : 'mr-1 size-5')} aria-hidden />
    </button>
  }
  const cartoesDe = (m: 'cartao' | 'recorrente') => <div className="flex flex-col gap-3 px-4 pt-1 pb-4">
    {m === 'recorrente' && <p className="text-xs leading-4 tracking-[0.4px] text-[#444655]">No pagamento recorrente, a cobrança é mensal e sem comprometer o limite total. No parcelado comum, todas as parcelas são lançadas de uma vez.</p>}
    <div className="mt-2 flex items-center gap-3"><h3 className="text-sm leading-5 !font-bold !text-[var(--edu-p-600)]">Meus cartões </h3><Marca nome="senai" altura={22} /></div>
    <p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Apenas cartões que foram salvos em serviços do SENAI serão exibidos aqui</p>
    {cartoes.length > 0 && <ul className="overflow-hidden rounded-lg border border-[#E1E7F8] [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
      {cartoes.map((c) => <li key={c.id}><button type="button" onClick={() => onCartao(m, c)} className="flex w-full items-center gap-3 px-2 py-3 text-left active:bg-[#F8FAFC]"><BandeiraMastercard />
        <span className="flex min-w-0 flex-1 items-center gap-1.5 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span className="truncate">{c.apelido}</span><span aria-hidden>•</span><span className="shrink-0">**** **** {c.final}</span></span><IconSetaDireita className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden /></button></li>)}
    </ul>}
    {cartoes.length === 0 && <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum cartão salvo</p>}
    <button type="button" onClick={onNovoCartao} className="mx-auto flex h-6 items-center gap-1 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)]"><IconMaisPequeno className="size-5" aria-hidden />Novo cartão</button>
  </div>
  const ordem: MetodoPagamentoId[] = ['boleto', 'pix', 'cartao', 'recorrente']
  return <div className="flex flex-col gap-3">
    <div className="overflow-hidden rounded-xl border border-[#E1E7F8] bg-white [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
      {ordem.map((m) => <div key={m}>{linha(m)}{aberto === m && !cartaoIndisponivel && (m === 'cartao' || m === 'recorrente') && cartoesDe(m)}</div>)}
    </div>
    {cartaoIndisponivel && <p role="note" className="rounded-lg bg-[#FFE8CD] px-3 py-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">O pagamento por cartão de crédito não está disponível para contratos que possuem mais de um responsável financeiro.</p>}
  </div>
}
export function ResumoMetodoParcelas({ metodo, cartao }: { metodo: MetodoPagamentoId; cartao?: { apelido: string; final: string } }) {
  return <section className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4">
    <div className="flex items-center gap-3"><IconeMetodo metodo={metodo} /><span className="text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]">{rotuloMetodo[metodo]}</span></div>
    {cartao && <div className="flex items-center gap-3 rounded-lg border border-[#E1E7F8] px-2 py-2"><BandeiraMastercard /><span className="flex items-center gap-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>{cartao.apelido}</span><span aria-hidden>•</span><span>**** **** {cartao.final}</span></span></div>}
  </section>
}
export function CartaoParcelas({ nome, parcela, vencimento, total }: { nome: string; parcela: string; vencimento: string; total: string }) {
  return <section className="flex flex-col gap-3 rounded-xl bg-[#F8FAFC] p-4">
    <div className="flex items-center gap-3"><AvatarEdu tamanho="sm" letra={nome} /><h3 className="text-base leading-6 !font-bold !text-[#15161F]">{nome}</h3></div>
    <div className="overflow-hidden rounded-lg border border-[#E1E7F8] bg-white text-xs leading-4 tracking-[0.4px] text-[#15161F]">
      <div className="grid grid-cols-3 bg-[#F2F4F6] py-2 text-center text-sm leading-5 font-bold"><span>Parcela</span><span>Primeiro Vencimento</span><span>Total</span></div>
      <div className="grid grid-cols-3 border-t border-[#E1E7F8] py-2 text-center"><span>{parcela}</span><span>{vencimento}</span><span>{total}</span></div>
    </div>
  </section>
}
export const formatosDesconto = ['doc', 'docx', 'pdf', 'jpg', 'jpeg', 'png', 'zip', 'rar', 'xls', 'xlsx']
export function EnvioArquivoDesconto({ arquivo, onChange }: { arquivo?: string; onChange: (nome?: string) => void }) {
  const [erro, setErro] = useState<string>()
  const escolher = (f?: File | null) => {
    if (!f) return
    const ext = f.name.split('.').pop()?.toLowerCase() ?? ''
    if (!formatosDesconto.includes(ext)) { setErro(`"${f.name}": formato não permitido.`); return }
    if (f.size > 2 * 1024 * 1024) { setErro(`"${f.name}": maior que 2 MB.`); return }
    setErro(undefined)
    onChange(f.name)
  }
  return <div className="flex flex-col gap-4">
    <div className="flex flex-col items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4">
      <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">
        <IconBaixarArquivo className="size-5" aria-hidden />Escolher arquivo
        <input type="file" accept={formatosDesconto.map((f) => `.${f}`).join(',')} className="sr-only" onChange={(e) => { escolher(e.target.files?.[0]); e.target.value = '' }} />
      </label>
      {arquivo && <p className="flex w-full items-center justify-between gap-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span className="truncate">{arquivo}</span><button type="button" onClick={() => onChange(undefined)} className="shrink-0 font-medium text-[#D41F1F]">Remover</button></p>}
      {erro && <p role="alert" className="w-full text-xs leading-4 tracking-[0.4px] text-[#D41F1F]">{erro}</p>}
      <p className="text-center text-xs leading-4 font-bold tracking-[0.4px] text-[#8B8B97]">Devem ser enviados arquivos nos formatos: {formatosDesconto.join(', ')}. Tamanho máximo permitido é de 2 MB.</p>
    </div>
    <p className="rounded-xl bg-[#FFE8CD] p-4 text-base leading-6 tracking-[0.5px] text-[#15161F]">A aprovação do desconto está condicionada à análise escolar, com base nos documentos apresentados.</p>
  </div>
}
/** Desktop (homolog, rematricula_details_screen com a rematrícula já confirmada): cabeçalho enxuto com o aluno ao lado do edital e só a
 *  situação atual; Contrato e Assinatura do estudante/responsável no mesmo cartão; "Informações do Financeiro" só com o aviso de prazo
 *  encerrado (sem Unidades Curriculares nem responsáveis pelo pagamento). */
export function DetalheConfirmadoDesktop({ curso, edital, turma, aluno, cpf, situacao, dataAssinatura }: {
  curso: string; edital: string; turma: string; aluno: string; cpf: string; situacao: string; dataAssinatura: string
}) {
  return <>
    <section className="flex flex-col gap-3 rounded-2xl bg-white p-6 text-[#15161F]">
      <h2 className="text-[22px] leading-7 !font-medium !text-[#15161F]">{curso}</h2>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-5 tracking-[0.25px]">
        <span>Edital {edital} • {turma}</span>
        <span className="flex items-center gap-2"><AvatarEdu tamanho="sm" tipo="usuario" /><span>{aluno}</span></span>
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-[#E1E7F8] p-2 text-sm leading-5 tracking-[0.25px]">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F86EAB] text-white [&_svg]:size-6"><IconCerto /></span>
        <span>{situacao}</span>
      </div>
    </section>
    <section className={cn(cartao, 'gap-4')}>
      <h3 className={cn(titulo, 'text-base leading-6')}>Contrato</h3>
      <div className="flex items-center gap-2 rounded-xl border border-[#E1E7F8] p-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F2F4F6] text-[var(--edu-p-600)] [&_svg]:size-5"><IconArquivo /></span>Contrato</div>
      <h3 className={cn(titulo, 'text-base leading-6')}>Assinatura</h3>
      <div className="flex flex-col gap-2 rounded-xl border border-[#E1E7F8] p-2">
        <div className="flex items-center gap-3">
          <AvatarEdu tamanho="md" tipo="letra" letra={aluno} />
          <span className="flex min-w-0 flex-col items-start gap-1">
            <span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{aluno}</span>
            <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{cpf}</span>
            <Etiqueta esquema="info">Estudante/Responsável Financeiro</Etiqueta>
          </span>
        </div>
        <div className="flex items-center gap-2"><Etiqueta esquema="positivo">Assinado</Etiqueta><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{dataAssinatura}</span></div>
      </div>
    </section>
    <section className={cartao}>
      <h3 className={cn(titulo, 'text-base leading-6')}>Informações do Financeiro</h3>
      <p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">O prazo para rematrícula online deste edital está encerrado. Solicite um requerimento de rematrícula fora do prazo ou entre em contato com a secretaria.</p>
    </section>
  </>
}