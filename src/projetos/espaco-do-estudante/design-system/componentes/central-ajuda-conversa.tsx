import { useEffect, useState, type ReactNode } from 'react'
import { Popover } from '@base-ui/react/popover'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-new-rounded'
import IconDoc from '~icons/material-symbols/description-rounded'
import IconCapelo from '~icons/material-symbols/school-rounded'
import IconLidas from '~icons/material-symbols/done-all-rounded'
import IconMais from '~icons/material-symbols/add-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconAjuda from '~icons/material-symbols/help-outline-rounded'
import IconGostei from '~icons/material-symbols/thumb-up-outline-rounded'
import IconNaoGostei from '~icons/material-symbols/thumb-down-outline-rounded'
import IconGostei2 from '~icons/material-symbols/thumb-up-rounded'
import IconNaoGostei2 from '~icons/material-symbols/thumb-down-rounded'
import IconAviso from '~icons/material-symbols/error-outline-rounded'
import { cn } from '@/lib/utils'
import avatarEducaia from '../ilustracoes/img/central/avatar-educaia.png'
import avatarAlerta from '../ilustracoes/img/central/avatar-alerta.png'
import { IconeEduca } from '../icones/icone-educa'
import { FolhaModal } from './folha-modal'
import { CampoTextoPesquisa } from './pesquisas'
// Componentes do Atendimento e das conversas da Central de ajuda (Figma ↳ Estudante › Central de Ajuda - Novo, nós
// 96898:49320, 49352, 49378 e 49517 a 49749):
//   FiltroConversas       = linha "Todas conversas ▾" (menu Dropdown #F2F4F6 com Abertas, Resolvidas, Transmissão) e o chip
//                           "Não lidas" (pílula com borda; ligado fica cinza #E1E3E8) acima de "CONVERSAS n" (12/16 Medium).
//   ItemConversa          = avatar de 40px (#E1E7F8 com ícone na cor principal; transmissão rosa), título 16/24 Bold, chip
//                           "#nº • setor" (12/16, fundo #F2F4F6), contador azul 16px, hora 12/16 (azul Bold se há novas) ou a
//                           tag verde "Resolvido"; divisória #E1E7F8 a partir do texto.
//   CabecalhoConversa     = Voltar (chevron), avatar de 40px, título 16/24 Medium, "#nº Atendimento" 10/12 e "Ver detalhes" azul.
//   BolhaMensagem         = recebida branca (raio 8, texto 16/24, hora 12/16 #8B8B97 e ✓✓ azul) com remetente (avatar 32, nome
//                           14/20 Bold, setor 12/16); enviada na cor principal com texto branco e ✓✓ branco 60%.
//   MarcaConversa         = pílula de 12/16: "Ontem" (branca), "Atendimento iniciado" (azul claro), "Transferência…" (laranja).
//   CampoMensagem         = barra branca com o "+" (24, cor principal) e o campo "Escrever mensagem" (pílula, borda #E1E7F8).
//   CartaoResolvido       = "O seu problema foi resolvido?" (16/24 Medium) com 👍 "Sim, resolvido" e 👎 "Ainda não".
//   LinhaTempoAtendimento = cartão "Status da conversa" (borda #E1E7F8, raio 8) com etapas rosa #F86EAB (a última é um anel).
//   CampoLeitura          = campo cinza #F2F4F6 só de leitura (Assunto, Setor*, Mensagem).
// Avatares da conversa (Figma Central de Relacionamento > Icons, 104025:169612): círculo #E1E7F8 com borda #E1E7F8 e o ícone na cor principal:
//   carteira = Money-filled (Financeiro), capelo = school (Pedagógico), doc = description (Secretaria), lupa = documento com lupa (Supervisão), atendimento = Suporte (operador com
//   headset), ia = EducaIA (headset com balão) e alerta = transmissão (selo rosa). EducaIA e alerta são imagens no Figma.
export type AvatarConv = 'atendimento' | 'ia' | 'doc' | 'lupa' | 'capelo' | 'alerta' | 'carteira'
const imagensAvatar: Partial<Record<AvatarConv, string>> = { ia: avatarEducaia, alerta: avatarAlerta }
export function AvatarConversa({ tipo, className, pequeno }: { tipo: AvatarConv; className?: string; /** Avatar de 32 com o icone de 18 (cabecalho da conversa, Top_Chat_Mobile); o padrao e 40 com icone de 24. */ pequeno?: boolean }) {
  const imagem = imagensAvatar[tipo]
  if (imagem) return <img src={imagem} alt="" aria-hidden className={cn('size-10 shrink-0 rounded-full', className)} />
  const ico = pequeno ? 18 : 24
  const icone = tipo === 'carteira' ? <IconeEduca nome="menu-dinheiro" tamanho={pequeno ? 16 : 20} />
    : tipo === 'atendimento' ? <IconeEduca nome="menu-suporte" tamanho={ico} />
    : tipo === 'lupa' ? <IconeEduca nome="menu-supervisao" tamanho={ico} />
    : tipo === 'capelo' ? <IconCapelo style={{ width: ico, height: ico }} /> : <IconDoc style={{ width: ico, height: ico }} />
  return <span aria-hidden className={cn('grid shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-[#E1E7F8] text-[var(--edu-p-600)]', pequeno ? 'size-8' : 'size-10', className)}>{icone}</span>
}
export function FiltroConversas({ rotulo, opcoes, valor, onValor, naoLidas, onNaoLidas }: { rotulo: string; opcoes: { id: string; rotulo: string }[]; valor: string; onValor: (v: string) => void; naoLidas: boolean; onNaoLidas: (v: boolean) => void }) {
  const [aberto, setAberto] = useState(false)
  return <div className="flex items-center justify-between px-4 py-3">
    <Popover.Root open={aberto} onOpenChange={setAberto}>
      <Popover.Trigger className="flex h-8 items-center rounded-full pl-1 text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F] active:bg-[#F2F4F6]">{rotulo}<IconSeta className="size-6" aria-hidden /></Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={4} className="z-50">
          <Popover.Popup data-slot="menu-filtro-conversas" className="w-[216px] rounded bg-[#F2F4F6] py-2 shadow-(--edu-elevacao-2) outline-none">
            <div role="listbox" aria-label="Filtrar conversas">
              {opcoes.map((o) => <button key={o.id} type="button" role="option" aria-selected={o.id === valor} onClick={() => { onValor(o.id); setAberto(false) }} className={cn('flex h-12 w-full items-center px-3 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#15161F]/[0.08]', o.id === valor && 'bg-[#15161F]/[0.06]')}>{o.rotulo}</button>)}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
    <button type="button" aria-pressed={naoLidas} onClick={() => onNaoLidas(!naoLidas)} className={cn('h-8 rounded-full border px-4 text-sm leading-5 font-medium tracking-[0.1px]', naoLidas ? 'border-transparent bg-[#E1E3E8] text-[#15161F]' : 'border-[#C9D1F2] bg-white text-[var(--edu-p-700)]')}>Não lidas</button>
  </div>
}
export function ItemConversa({ avatar, titulo, detalhe, naoLidas, quando, resolvida, onClick }: { avatar: AvatarConv; titulo: string; detalhe: string; naoLidas?: number; quando: string; resolvida?: boolean; onClick?: () => void }) {
  const nova = !!naoLidas
  return <button type="button" onClick={onClick} className="flex w-full items-start gap-4 pl-4 text-left active:bg-[#F2F4F6]">
    <AvatarConversa tipo={avatar} className="mt-3" />
    <span className="flex min-w-0 flex-1 gap-2 border-b border-[#E1E7F8] py-3 pr-4">
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</span>
        <span className="w-fit max-w-full truncate rounded-full bg-[#F2F4F6] px-2 text-xs leading-5 tracking-[0.4px] text-[#444655]">{detalhe}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        {resolvida
          ? <span className="rounded-full bg-[#D3F5D8] px-3 text-xs leading-5 font-medium tracking-[0.4px] text-[#0B5D1E]">Resolvido</span>
          : <span className={cn('grid h-5 min-w-4 place-items-center rounded-full px-1 text-[10px] leading-4 font-medium text-white', nova ? 'bg-[var(--edu-p-600)]' : 'invisible')}>{naoLidas ?? 0}</span>}
        <span className={cn('text-xs leading-4 tracking-[0.4px]', nova ? 'font-bold text-[var(--edu-p-700)]' : 'text-[#444655]')}>{quando}</span>
      </span>
    </span>
  </button>
}
export function CabecalhoConversa({ avatar, titulo, apoio, onVoltar, onDetalhes }: { avatar: AvatarConv; titulo: string; apoio: string; onVoltar: () => void; onDetalhes?: () => void }) {
  return <header data-barra-topo className="sticky top-0 z-20 flex items-center gap-2 bg-white px-4 pt-1 pb-4 shadow-[0_1px_0_#FFFFFF]">
    <div className="flex h-10 min-w-0 flex-1 items-center gap-1.5">
      <button type="button" onClick={onVoltar} aria-label="Voltar" className="-mx-2 grid size-10 shrink-0 place-items-center rounded-full text-[#444655] active:bg-[#15161F]/10"><IconVoltar className="size-[18px]" aria-hidden /></button>
      <AvatarConversa tipo={avatar} pequeno />
      <span className="ml-1.5 flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base leading-6 text-[#15161F]">{titulo}</span>
        <span className="truncate text-[10px] leading-3 text-[#444655]">{apoio}</span>
      </span>
    </div>
    {onDetalhes && <button type="button" onClick={onDetalhes} className="flex h-10 shrink-0 items-center text-sm leading-5 font-medium text-[var(--edu-p-600)] active:opacity-60">Ver detalhes</button>}
  </header>
}
/** Iniciais do nome (primeira e ultima palavra): "Jorge Carvalho" vira "JC". */
const iniciaisDe = (nome: string) => { const p = nome.trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() }
/** Atendente humano (Figma Top_Chat_Mobile na lista de mensagens): titulo "Atendente JC", setor abaixo e o avatar de atendente com headset (32). */
function AvatarRemetente({ tipo }: { tipo: 'pessoa' | 'ia' | 'sistema' }) {
  if (tipo === 'ia') return <AvatarConversa tipo="ia" className="size-8" />
  if (tipo === 'sistema') return <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--edu-p-600)] text-base leading-6 font-bold text-white">e</span>
  return <AvatarConversa tipo="atendimento" pequeno />
}
export function BolhaMensagem({ de, nome, setor, avatar = 'pessoa', hora, children }: { de: 'eu' | 'outro'; nome?: string; setor?: string; avatar?: 'pessoa' | 'ia' | 'sistema'; hora: string; children: ReactNode }) {
  const minha = de === 'eu'
  return <div className={cn('flex flex-col gap-2', minha && 'items-end')}>
    {!minha && nome && <div className="flex items-center gap-3"><AvatarRemetente tipo={avatar} /><span className="flex flex-col"><span className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{avatar === 'pessoa' ? `Atendente ${iniciaisDe(nome)}` : nome}</span>{setor && <span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{setor}</span>}</span></div>}
    <div className={cn('flex max-w-[264px] flex-col gap-1 rounded-lg px-4 py-3 text-base leading-6 tracking-[0.5px]', minha ? 'bg-[var(--edu-p-600)] text-white' : 'bg-white text-[#15161F]')}>
      <div className="break-words">{children}</div>
      <div className="flex items-center justify-between gap-2 text-xs leading-4 tracking-[0.4px]"><span className={minha ? 'text-white/70' : 'text-[#8B8B97]'}>{hora}</span><IconLidas className={cn('size-4', minha ? 'text-white/60' : 'text-[#1E88E5]')} aria-label="Entregue" /></div>
    </div>
  </div>
}
export function MarcaConversa({ cor, children }: { cor: 'dia' | 'azul' | 'laranja'; children: ReactNode }) {
  return <div className="flex justify-center"><span className={cn('text-xs leading-4 tracking-[0.4px]', cor === 'laranja' ? 'rounded-[8px] px-2 py-1' : 'rounded-full px-3 py-0.5', cor === 'dia' && 'border border-[#E1E7F8] bg-white text-[#444655]', cor === 'azul' && 'bg-[#D6EDFF] text-[#003C6B]', cor === 'laranja' && 'bg-[#FFE8CD] text-[#773F00]')}>{children}</span></div>
}
export function CampoMensagem({ onEnviar, onAnexar }: { onEnviar: (texto: string) => void; /** Com o "+" ligado (Requerimentos), abre a folha "Tipo do arquivo". */ onAnexar?: () => void }) {
  const [texto, setTexto] = useState('')
  const enviar = () => { if (texto.trim()) { onEnviar(texto); setTexto('') } }
  return <form className="flex items-center gap-2 bg-white px-4 py-2" onSubmit={(e) => { e.preventDefault(); enviar() }}>
    <button type="button" aria-label="Anexar" onClick={onAnexar} className="grid size-10 shrink-0 place-items-center text-[var(--edu-p-600)]"><IconMais className="size-6" aria-hidden /></button>
    <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escrever mensagem" aria-label="Escrever mensagem" enterKeyHint="send"
      className="h-9 min-w-0 flex-1 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 tracking-[0.25px] text-[#15161F] outline-none placeholder:text-[#8B8B97] focus:border-[var(--edu-p-600)]" />
  </form>
}
export function BarraDuvidasTransmissao({ onClick }: { onClick: () => void }) {
  return <div className="bg-white px-4 py-2"><button type="button" onClick={onClick} className="flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#C9D1F2] text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]"><IconAjuda className="size-[18px]" aria-hidden />Em caso de dúvidas, entre em contato.</button></div>
}
export function CartaoResolvido({ resposta, onSim, onNao }: { resposta?: 'sim' | 'nao'; onSim?: () => void; onNao?: () => void }) {
  const botao = (Icone: typeof IconGostei, rotulo: string, ativo: boolean, onClick?: () => void) => <button type="button" onClick={onClick} disabled={resposta === 'sim'} aria-pressed={ativo} className="flex flex-col items-center gap-2 text-xs leading-4 tracking-[0.4px] text-[#444655]">
    <span className={cn('grid size-10 place-items-center rounded-full border border-[var(--edu-p-600)]', ativo ? 'bg-[var(--edu-p-600)] text-white' : 'text-[var(--edu-p-600)] active:bg-[var(--edu-p-100)]')}><Icone className="size-6" aria-hidden /></span>{rotulo}
  </button>
  return <>
    <div className="flex flex-col items-center gap-4 rounded-lg border border-[#E1E7F8] bg-white p-4">
      <p className="text-base leading-6 font-medium tracking-[0.15px] text-[#444655]">O seu problema foi resolvido?</p>
      <div className="flex gap-12">{botao(resposta === 'sim' ? IconGostei2 : IconGostei, 'Sim, resolvido', resposta === 'sim', onSim)}{botao(resposta === 'nao' ? IconNaoGostei2 : IconNaoGostei, 'Ainda não', resposta === 'nao', onNao)}</div>
    </div>
    {resposta === 'sim' && <div className="flex justify-center"><span role="status" className="rounded-full bg-[#C8F7C5] px-3 py-0.5 text-xs leading-4 tracking-[0.4px] text-[#15161F]">Atendimento Resolvido</span></div>}
    {resposta === 'nao' && <div role="status" className="flex gap-3 rounded-lg bg-[#FFE0E0] p-4">
      <IconAviso className="size-6 shrink-0 text-[#D41F1F]" aria-hidden />
      <div className="flex flex-col"><p className="text-xs leading-4 font-bold tracking-[0.4px] text-[#15161F]">Ainda há problemas para serem resolvidos</p><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Envie uma nova mensagem detalhando a sua situação.</p></div>
    </div>}
  </>
}
/** Feedback Modal (49772): "Queremos saber sua opinião!", nota de 1 (Muito Difícil) a 7 (Muito Fácil), comentário (0/500) e Enviar. */
export function FeedbackAtendimento({ aberto, onFechar, onEnviar, pergunta = 'Como você avalia sua experiência com a central de ajuda?', maximo = 7, rotuloMin = 'Muito Difícil', rotuloMax = 'Muito Fácil', placeholder = 'Conte como foi a sua experiência' }: { aberto: boolean; onFechar: () => void; onEnviar: (nota: number, comentario: string) => void; pergunta?: string; maximo?: number; rotuloMin?: string; rotuloMax?: string; placeholder?: string }) {
  const [nota, setNota] = useState<number>()
  const [comentario, setComentario] = useState('')
  useEffect(() => { if (aberto) { setNota(undefined); setComentario('') } }, [aberto])
  return <FolhaModal aberto={aberto} onFechar={onFechar} rotulo="Queremos saber sua opinião" className="rounded-t-2xl"
    rodape={<div className="bg-white px-4 py-2"><button type="button" disabled={nota === undefined} onClick={() => nota !== undefined && onEnviar(nota, comentario)} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#1A1B23]/[0.12] disabled:text-[#15161F]/40">Enviar</button></div>}>
    <div className="flex flex-col gap-4 px-4 pt-6 pb-4">
      <h2 className="text-center text-[22px] leading-7 !font-bold !text-[#15161F]">Queremos saber sua opinião!</h2>
      <p className="text-center text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]">{pergunta}</p>
      <div>
        <div role="radiogroup" aria-label={`Nota de 1 a ${maximo}`} className="flex justify-between gap-2">
          {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => <button key={n} type="button" role="radio" aria-checked={nota === n} onClick={() => setNota(n)} className={cn('h-11 min-w-0 flex-1 rounded-full border text-base leading-6 tracking-[0.5px]', nota === n ? 'border-transparent bg-[var(--edu-p-600)] text-white' : 'border-[#E1E7F8] bg-white text-[#15161F]')}>{n}</button>)}
        </div>
        <div className="flex justify-between pt-2 text-xs leading-4 tracking-[0.4px] text-[#444655]"><span>{rotuloMin}</span><span>{rotuloMax}</span></div>
      </div>
      <CampoTextoPesquisa rotulo="Comentário" placeholder={placeholder} valor={comentario} onChange={setComentario} limite={500} altura={104} />
    </div>
  </FolhaModal>
}export function LinhaTempoAtendimento({ etapas }: { etapas: { titulo: string; data: string }[] }) {
  return <section className="rounded-lg border border-[#E1E7F8] bg-white p-4">
    <h2 className="mb-3 text-base leading-6 !font-bold !text-[#15161F]">Status da conversa</h2>
    <ol className="max-h-[188px] overflow-y-auto pr-2">
      {etapas.map((e, i) => <li key={`${e.titulo}-${i}`} className="relative flex gap-3 pb-3 last:pb-0">
        {i < etapas.length - 1 && <span aria-hidden className="absolute top-6 bottom-0 left-[11px] w-px bg-[#F86EAB]/50" />}
        <span aria-hidden className={cn('relative grid size-6 shrink-0 place-items-center rounded-full', i === 0 ? 'border border-[#F86EAB] bg-white' : 'bg-[#F86EAB] text-white')}>{i === 0 ? <span className="size-2 rounded-full bg-[#F86EAB]" /> : <IconCerto className="size-4" />}</span>
        <span className="flex flex-col"><span className="text-xs leading-4 font-medium tracking-[0.4px] text-[#15161F]">{e.titulo}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{e.data}</span></span>
      </li>)}
    </ol>
  </section>
}
export function CampoLeitura({ rotulo, valor, alto }: { rotulo: string; valor: string; alto?: boolean }) {
  return <div className={cn('flex flex-col rounded-lg bg-[#F2F4F6] px-3 py-2', alto && 'min-h-[180px]')}><span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span><span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{valor}</span></div>
}
