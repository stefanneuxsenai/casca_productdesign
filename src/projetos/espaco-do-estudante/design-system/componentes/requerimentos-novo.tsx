import { BotaoIcone } from './acoes'
import { Alerta } from '@/components/ui/alert'
import { useRef, useState, type ReactNode } from 'react'
import IconSeta from '~icons/material-symbols/arrow-right-rounded'
import IconSetaBaixo from '~icons/material-symbols/arrow-drop-down-rounded'
import IconInfoContorno from '~icons/material-symbols/info-outline-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconDocumentoNovo from '~icons/material-symbols/description-rounded'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconFechar from '~icons/material-symbols/close-rounded'
import { cn } from '@/lib/utils'
import { DialogoCentral } from './assinaturas'
import { Ilustracao } from '../ilustracoes/ilustracao'
import { AbasPilula } from './abas'
import { FolhaModal } from './folha-modal'
import { useGavetaFolhas } from './modo-desktop'
// Novo requerimento (Figma ↳ Requerimento - NOVO: Informações Gerais 51231, 51270, 51311…; folhas 51695 e 51697; dropdowns 51769 e 51787).
//   TituloInformacoesGerais = ícone rosa 32 + "Informações Gerais" 22 Bold.
//   LinhaSelecaoRequerimento = bloco com rótulo Bold 16 (e etiqueta à direita), texto de 16 e a seta; divisória embaixo; cinza quando desabilitado.
//   CampoSuspenso            = campo cinza #F2F4F6 de 48 com a seta; abre a lista (Digital/Impresso ou e-mails) logo abaixo.
//   CaixaMarcar, AvisoTipo   = checkbox "Salvar e-mail…" e o aviso azul do tipo (Certificado Intermediário, 51840).
//   FolhaTiposRequerimento, FolhaMatriculas = folhas "Tipo do requerimento" (busca + Todos/Documentos/Serviço) e "Seleção de matrícula".
//   TermoRequerimento        = imagem do termo (Figma 51994): recorte do PDF Termo, 328x576, em cinza #F2F4F6.
export function TituloInformacoesGerais() {
  return <div className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-[#FFD1E8] text-[#C2185B]" aria-hidden><IconDocumentoNovo className="size-5" /></span><h1 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Informações Gerais</h1></div>
}
const estiloEtiqueta = { Matriculado: 'bg-[#E1E7F8] text-[var(--edu-p-700)]', Concluinte: 'bg-[#CFF7D3] text-[#14632A]', Evadido: 'bg-[#FFE0E0] text-[#B3151F]', Documentos: 'bg-[#D6EDFF] text-[#003C6B]', Serviços: 'bg-[#D6EDFF] text-[#003C6B]' } as const
export function EtiquetaRequerimento({ children }: { children: keyof typeof estiloEtiqueta }) {
  return <span className={cn('rounded-lg px-2 py-0.5 text-[11px] leading-4 font-medium tracking-[0.4px]', estiloEtiqueta[children])}>{children}</span>
}
export function LinhaSelecaoRequerimento({ rotulo, etiqueta, valor, apoio, pergunta, desabilitado, onClick, ultimo }: { rotulo: string; etiqueta?: keyof typeof estiloEtiqueta; valor?: string; apoio?: string; pergunta: string; desabilitado?: boolean; onClick: () => void; ultimo?: boolean }) {
  return <div className={cn('flex flex-col gap-2 py-3', !ultimo && 'border-b border-[#E1E7F8]')}>
    <div className="flex items-center justify-between"><span className={cn('text-base leading-6 !font-bold tracking-[0.15px]', desabilitado ? 'text-[#8B8B97]' : 'text-[#15161F]')}>{rotulo}</span>{etiqueta && <EtiquetaRequerimento>{etiqueta}</EtiquetaRequerimento>}</div>
    <button type="button" disabled={desabilitado} onClick={onClick} aria-label={`${rotulo}: ${valor ?? pergunta}`} className={cn('flex w-full items-center justify-between gap-2 text-left text-base leading-6 tracking-[0.5px]', desabilitado ? 'text-[#8B8B97]' : 'text-[#15161F]')}>
      <span className="flex flex-col">{valor ?? pergunta}{apoio && <span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{apoio}</span>}</span><IconSeta className="size-6 shrink-0" aria-hidden />
    </button>
  </div>
}
export function CampoSuspenso({ rotulo, valor, placeholder, desabilitado, rotuloFlutuante, children }: { rotulo: string; valor?: string; placeholder: string; desabilitado?: boolean; /** Com valor, mostra o texto do campo pequeno em cima (Justificativa de Falta, 52316). */ rotuloFlutuante?: boolean; children: (fechar: () => void) => ReactNode }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  // A roda do mouse sobre o fundo que fecha a lista rola a área do campo (gaveta, folha), como se a lista não estivesse aberta
  const rolarFundo = (dy: number) => {
    let el = caixa.current?.parentElement ?? null
    while (el && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement
    el?.scrollBy({ top: dy })
  }
  return <div ref={caixa} className="relative">
    <button type="button" disabled={desabilitado} aria-haspopup="listbox" aria-expanded={aberto} aria-label={`${rotulo}: ${valor ?? placeholder}`} onClick={() => setAberto((a) => !a)}
      className={cn('flex h-12 w-full items-center justify-between rounded-lg bg-[#F2F4F6] px-3 text-left text-base leading-6 tracking-[0.5px]', desabilitado ? 'text-[#8B8B97]' : 'text-[#15161F]')}>
      <span className="flex flex-col">{valor && (desabilitado || rotuloFlutuante) ? <><span className="text-[11px] leading-3 tracking-[0.4px]">{placeholder}</span>{valor}</> : valor ?? <span className="text-[#444655]">{placeholder}</span>}</span><IconSetaBaixo className="size-6 shrink-0 text-[#8B8B97]" aria-hidden />
    </button>
    {aberto && <>
      <button type="button" aria-label="Fechar lista" tabIndex={-1} onClick={() => setAberto(false)} onWheel={(e) => rolarFundo(e.deltaY)} className="fixed inset-0 z-30 cursor-default" />
      {/* Ao abrir, a lista rola até ficar visível (campo perto do fim de uma gaveta) */}
      <div role="listbox" aria-label={rotulo} ref={(el) => el?.scrollIntoView({ block: 'nearest' })} className="absolute inset-x-0 top-full z-40 mt-1 flex flex-col gap-1 rounded-lg bg-[#F2F4F6] p-2 shadow-[0_2px_8px_rgba(0,0,0,0.25)]">{children(() => setAberto(false))}</div>
    </>}
  </div>
}
export function OpcaoSuspensa({ rotulo, selecionada, onClick }: { rotulo: string; selecionada?: boolean; onClick: () => void }) {
  return <button type="button" role="option" aria-selected={selecionada} onClick={onClick} className={cn('flex h-10 items-center justify-between rounded-lg px-2 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-white', selecionada && 'font-medium')}>{rotulo}{selecionada && <IconCerto className="size-5 text-[var(--edu-p-600)]" aria-hidden />}</button>
}
export function NovoEmail({ onAdicionar }: { onAdicionar: (email: string) => void }) {
  const [texto, setTexto] = useState('')
  const valido = /^\S+@\S+\.\S+$/.test(texto.trim())
  const [erro, setErro] = useState(false)
  return <form className="flex flex-col px-2 pt-1" onSubmit={(e) => { e.preventDefault(); if (valido) { setErro(false); onAdicionar(texto.trim()); setTexto('') } else setErro(true) }}>
    <label className="text-xs leading-4 tracking-[0.4px] text-[#444655]" htmlFor="novo-email">Adicionar novo e-mail</label>
    <input id="novo-email" type="email" value={texto} onChange={(e) => { setTexto(e.target.value); setErro(false) }} placeholder="Digite aqui..." enterKeyHint="done" aria-invalid={erro} className="h-8 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#444655]" />
    {erro && <span role="alert" className="text-xs leading-4 tracking-[0.4px] text-[#D41F1F]">Informe um e-mail válido</span>}
  </form>
}
export function CaixaMarcar({ rotulo, marcada, desabilitada, onChange }: { rotulo: string; marcada: boolean; desabilitada?: boolean; onChange: (v: boolean) => void }) {
  return <label className={cn('flex items-center gap-3 text-sm leading-5 tracking-[0.25px]', desabilitada ? 'text-[#8B8B97]' : 'text-[#444655]')}>
    <span className="relative grid size-5 shrink-0 place-items-center"><input type="checkbox" checked={marcada} disabled={desabilitada} onChange={(e) => onChange(e.target.checked)} className="peer absolute -inset-2 z-10 cursor-pointer opacity-0" />
      <span aria-hidden className={cn('grid size-[18px] place-items-center rounded-[2px]', marcada ? 'bg-[var(--edu-p-600)] text-white' : 'border-2 border-[#8B8B97]')}>{marcada && <IconCerto className="size-4" />}</span></span>{rotulo}</label>
}
export function AvisoTipo({ children }: { children: ReactNode }) {
  return <Alerta tipo="info" titulo={children} />
}
export function BotaoInfoFormato({ aberto, onClick }: { aberto: boolean; onClick: () => void }) {
  return <BotaoIcone rotulo="Sobre o formato do documento" tamanho="pequeno" expandido={aberto} onClick={onClick} icone={<IconInfoContorno aria-hidden />} />
}
export function FolhaTiposRequerimento({ aberto, onFechar, tipos, selecionado, onEscolher }: { aberto: boolean; onFechar: () => void; tipos: { id: string; nome: string; subtitulo: string; categoria: string }[]; selecionado?: string; onEscolher: (id: string) => void }) {
  const [busca, setBusca] = useState('')
  const gaveta = !!useGavetaFolhas()
  const [filtro, setFiltro] = useState('todos')
  const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  const lista = tipos.filter((t) => (filtro === 'todos' || (filtro === 'documentos' ? t.categoria === 'Documento' : t.categoria === 'Serviço')) && (!busca.trim() || norm(t.nome).includes(norm(busca.trim()))))
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Tipo do requerimento" rotulo="Tipo do requerimento" divisoria voltarCirculo className="rounded-t-2xl">
    <div className={cn('flex flex-col gap-3 pt-3', gaveta ? 'h-full' : 'h-[520px]')}>
      <div className="px-4"><label className="flex h-10 items-center gap-3 rounded-full bg-[#E8EDF2] px-4"><IconBusca className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden /><input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar" aria-label="Buscar tipo de requerimento" className="min-w-0 flex-1 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#444655] [&::-webkit-search-cancel-button]:hidden" /></label></div>
      <AbasPilula abas={[{ id: 'todos', rotulo: 'Todos' }, { id: 'documentos', rotulo: 'Documentos' }, { id: 'servicos', rotulo: 'Serviço' }]} valor={filtro} onChange={setFiltro} rotulo="Categoria" className="px-4" />
      <ul className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-4">
        {lista.length === 0 && <li className="py-6 text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">{tipos.length === 0 ? 'Nenhum tipo de requerimento disponível' : 'Nenhum tipo de requerimento encontrado'}</li>}
        {lista.map((t) => <li key={t.id}><button type="button" onClick={() => onEscolher(t.id)} aria-current={selecionado === t.id} className="flex w-full flex-col py-3 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#F2F4F6]"><span className={cn(selecionado === t.id && 'font-bold text-[var(--edu-p-600)]')}>{t.nome}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{t.subtitulo}</span></button></li>)}
      </ul>
    </div>
  </FolhaModal>
}
export function FolhaMatriculas({ aberto, onFechar, matriculas, situacoes, selecionada, onEscolher }: { aberto: boolean; onFechar: () => void; matriculas: { id: string; curso: string; numero: string; situacao: string }[]; situacoes: string[]; selecionada?: string; onEscolher: (id: string) => void }) {
  const [filtro, setFiltro] = useState('Todos')
  const lista = matriculas.filter((m) => filtro === 'Todos' || m.situacao === filtro)
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Seleção de matrícula" rotulo="Seleção de matrícula" divisoria voltarCirculo className="rounded-t-2xl">
    <div className="flex min-h-[260px] flex-col gap-3 pt-3">
      <AbasPilula abas={situacoes.map((s) => ({ id: s, rotulo: s }))} valor={filtro} onChange={setFiltro} rotulo="Situação da matrícula" className="px-4" />
      <ul className="flex flex-col px-4 pb-4">
        {lista.length === 0 && <li className="py-6 text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">{matriculas.length === 0 ? 'Nenhuma matrícula disponível' : 'Nenhuma matrícula nesta situação.'}</li>}
        {lista.map((m) => <li key={m.id}><button type="button" onClick={() => onEscolher(m.id)} aria-current={selecionada === m.id} className="flex w-full flex-col py-3 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#F2F4F6]"><span className={cn(selecionada === m.id && 'font-bold text-[var(--edu-p-600)]')}>{m.curso}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">Matrícula - {m.numero}</span></button></li>)}
      </ul>
    </div>
  </FolhaModal>
}
export function TermoRequerimento({ imagem }: { imagem: string }) {
  return <div className="h-[608px] w-full overflow-y-auto bg-[#F2F4F6] p-4"><div role="img" aria-label="Termo de aceite do requerimento" className="h-[576px] w-full overflow-hidden border border-[#E1E7F8] bg-white bg-no-repeat" style={{ backgroundImage: `url(${imagem})`, backgroundSize: '333px 853px', backgroundPosition: '-3px -158px' }} /></div>
}
// Feedbacks e especificações (Figma ↳ Requerimento - NOVO: "Feedback Limitação" 54895, "Próximos passos!" 54895, 2ª via 52641 e 54959):
//   DialogoLimiteMensal   = "Limite mensal atingido": círculo vermelho com X, texto de 12 e botão OK (Certificado Final: 1 por mês).
//   DialogoProximosPassos = cartão "Próximos passos!" com ilustração, texto, pontos de progresso e Voltar / Próximo / Concluir; X fecha.
export function DialogoLimiteMensal({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo="Limite mensal atingido" centro>
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden><circle cx="24" cy="24" r="21" stroke="#D41F1F" strokeWidth="3" /><path d="M17 17l14 14M31 17L17 31" stroke="#D41F1F" strokeWidth="3" strokeLinecap="round" /></svg>
    <DialogPrimitive.Title className="w-full text-base leading-6 !font-bold !text-[#15161F]">Limite mensal atingido</DialogPrimitive.Title>
    <DialogPrimitive.Description className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Já existe um requerimento de Certificado Final em análise neste mês para esta matrícula. É permitido apenas 1 por mês.</DialogPrimitive.Description>
    <button type="button" onClick={onFechar} className="h-10 w-full rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">OK</button>
  </DialogoCentral>
}
/** Homolog: o Estudante escolhe um tipo que só o responsável legal pode pedir. */
export function DialogoResponsavelLegal({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo="Atenção" centro>
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden><circle cx="24" cy="24" r="21" stroke="#D41F1F" strokeWidth="3" /><path d="M17 17l14 14M31 17L17 31" stroke="#D41F1F" strokeWidth="3" strokeLinecap="round" /></svg>
    <DialogPrimitive.Title className="w-full text-base leading-6 !font-bold !text-[#15161F]">Atenção</DialogPrimitive.Title>
    <DialogPrimitive.Description className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Esse requerimento pode ser solicitado apenas pelo seu responsável legal. Solicite que ele entre em sua conta para dar continuidade ao procedimento.</DialogPrimitive.Description>
    <button type="button" onClick={onFechar} className="h-10 w-full rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">OK</button>
  </DialogoCentral>
}
export const passosOrientacao = [
  'Escolha a matrícula e o tipo de requerimento. Documentos digitais, como as declarações, são emitidos na hora; os demais seguem para a análise da secretaria.',
  'Informe o e-mail de contato e o formato do documento. Serviços pedem dados extras, como responsável financeiro, unidades curriculares ou anexos.',
  'Leia e aceite os termos do requerimento. Quando houver valor, a cobrança fica disponível no Financeiro depois da análise da secretaria.',
  'Acompanhe o andamento em Requerimentos: a situação, as mensagens da secretaria e o resultado da solicitação ficam no detalhe de cada pedido.',
]
export function DialogoProximosPassos({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  const [passo, setPasso] = useState(0)
  const ultimo = passo === passosOrientacao.length - 1
  const fechar = () => { onFechar(); setPasso(0) }
  return <DialogoCentral aberto={aberto} onFechar={fechar} titulo="Próximos passos!" centro>
    <button type="button" onClick={fechar} aria-label="Fechar" className="absolute top-3 right-3 grid size-6 place-items-center rounded-full bg-[#E1E7F8] text-[#444655]"><IconFechar className="size-4" aria-hidden /></button>
    <Ilustracao nome="arquivo" tamanho={72} />
    <DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">Próximos passos!</DialogPrimitive.Title>
    <DialogPrimitive.Description className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{passosOrientacao[passo]}</DialogPrimitive.Description>
    <div className="flex w-full items-center justify-between">
      {passo > 0 ? <button type="button" onClick={() => setPasso((p) => p - 1)} className="px-2 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)]">Voltar</button> : <span className="w-12" />}
      <span className="flex gap-1" role="img" aria-label={`Passo ${passo + 1} de ${passosOrientacao.length}`}>{passosOrientacao.map((_, i) => <span key={i} className={cn('size-1.5 rounded-full', i === passo ? 'bg-[var(--edu-p-600)]' : 'bg-[#C9D1F2]')} />)}</span>
      <button type="button" onClick={() => (ultimo ? fechar() : setPasso((p) => p + 1))} className="h-8 rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">{ultimo ? 'Concluir' : 'Próximo'}</button>
    </div>
  </DialogoCentral>
}
