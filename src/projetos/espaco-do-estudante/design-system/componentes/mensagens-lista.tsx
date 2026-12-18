import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { Etiqueta } from './desempenho-conteudo'
import IconArquivar from '~icons/material-symbols/archive-outline-rounded'
import IconOpcoes from '~icons/material-symbols/more-horiz-rounded'
// Linhas de mensagem (Figma List_Message_Line_Item_Perfil e {Central} List_Message_Line_Item_Perfil).
//   ItemMensagemPerfil   = avatar 40, nome 14 Bold, chips dos filhos (avatar 16 + nome 12) e hora 12; com `naoLidas` a hora fica em #1932D4 Bold
//                          e aparece a bolinha com a contagem (16px, #1932D4).
//   ItemMensagemPerfil desktop (Dispositivo=Desktop, Figma 98089:132624) = nome 16/24 Bold, chips 14/20 com avatar de 18px, hora 12 em #444655 (azul Bold se ha novas);
//                          selecionada pinta a linha da conversa aberta em #F2F4F6.
//   ItemMensagemCentral  = Central de Relacionamento: nome, "#protocolo • setor" 12, chip do assunto e a hora; `situacao` mostra a etiqueta
//                          (Transferência ou Resolvido).
//   `opcoes` mostra o "..." no canto; `arquivar` mostra a ação deslizada "Arquivar" (círculo de 40px #F2F4F6, ícone #1932D4), que no
//   desktop em hover e no mobile ao deslizar revela o botão; aqui ela é controlada pela prop.
export type FilhoMensagem = { nome: string; src?: string }
function Chip({ children, src, desktop }: { children: ReactNode; src?: string; desktop?: boolean }) {
  return <span className={cn('inline-flex min-w-0 shrink-0 items-center gap-1 bg-[#F8FAFC] text-[#444655]', desktop ? 'rounded-full py-0.5 pr-1 pl-0.5 text-sm leading-5' : 'rounded-lg pr-1 text-xs leading-4')}>{src !== undefined && <span className={cn('overflow-hidden rounded-full bg-[#E1E3E5]', desktop ? 'size-[18px]' : 'size-4')}>{src && <img src={src} alt="" className="size-full object-cover" />}</span>}{children}</span>
}
function Contador({ n }: { n: number }) {
  return <span aria-label={`${n} mensagens não lidas`} className="grid size-4 shrink-0 place-items-center rounded-full bg-[var(--edu-p-600)] text-[10px] leading-4 font-medium text-white">{n}</span>
}
function Base({ avatar, topo, sub, linha, hora, naoLidas, opcoes, arquivar, onArquivar, onClick, className, desktop, selecionada, horaForte }: {
  avatar?: string; topo: ReactNode; sub?: ReactNode; linha: ReactNode; hora: string; naoLidas?: number; opcoes?: boolean; arquivar?: boolean; onArquivar?: () => void; onClick?: () => void; className?: string; desktop?: boolean; selecionada?: boolean
  /** Hora sempre em azul Bold (Central de Relacionamento desktop), mesmo sem mensagens novas. */
  horaForte?: boolean
}) {
  const nova = !!naoLidas
  return <div className={cn('relative flex w-full items-center gap-3 px-4', selecionada ? 'bg-[#F2F4F6]' : 'bg-white', desktop && !selecionada && 'transition-colors hover:bg-[#F8FAFC]', className)}>
    <button type="button" onClick={onClick} aria-current={selecionada ? 'true' : undefined} className={cn('flex min-w-0 flex-1 text-left', desktop ? 'items-center gap-4 py-2' : 'items-start gap-3 py-3')}>
      <AvatarEdu tamanho="md" tipo={avatar ? 'imagem' : 'usuario'} src={avatar} />
      <span className="min-w-0 flex-1 border-b border-[#E1E7F8] pb-2">
        <span className="flex items-center justify-between gap-2">{topo}{nova && <Contador n={naoLidas} />}</span>
        {sub && <span className="block text-xs leading-4 text-[#444655]">{sub}</span>}<span className="mt-1 flex items-center justify-between gap-2"><span className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">{linha}</span><span className={cn('shrink-0 text-xs leading-4', nova || horaForte ? 'font-bold text-[var(--edu-p-600)]' : desktop ? 'text-[#444655]' : 'text-[#8B8B97]')}>{hora}</span></span>
      </span>
    </button>
    {opcoes && <IconOpcoes aria-hidden className="absolute top-2 right-3 size-4 text-[#8B8B97]" />}
    {arquivar && <button type="button" onClick={onArquivar} className="flex shrink-0 flex-col items-center gap-0.5 text-xs leading-4 text-[var(--edu-p-600)]"><span className="grid size-10 place-items-center rounded-full bg-[#F2F4F6]"><IconArquivar className="size-6" /></span>Arquivar</button>}
  </div>
}
export function ItemMensagemPerfil({ nome, avatar, filhos, hora, naoLidas, opcoes, arquivar, onArquivar, onClick, desktop, selecionada }: { nome: string; avatar?: string; filhos: FilhoMensagem[]; hora: string; naoLidas?: number; opcoes?: boolean; arquivar?: boolean; onArquivar?: () => void; onClick?: () => void; desktop?: boolean; selecionada?: boolean }) {
  return <Base avatar={avatar} desktop={desktop} selecionada={selecionada} topo={<span className={cn('truncate font-bold text-[#15161F]', desktop ? 'text-base leading-6' : 'text-sm leading-5')}>{nome}</span>} hora={hora} naoLidas={naoLidas} opcoes={opcoes} arquivar={arquivar} onArquivar={onArquivar} onClick={onClick}
    linha={filhos.map((f, i) => <Chip key={i} desktop={desktop} src={f.src ?? ''}>{f.nome}</Chip>)} />
}
// Desktop (`desktop`, app real item_conversa_widget.dart, homolog do Operador): nome 16/24 Bold, "#protocolo • setor (entidade)" 12, assunto numa
// pílula 12 (#F8FAFC), hora 12 Bold sempre em azul; `selecionada` pinta a conversa aberta. Etiquetas: Transferência (marca), Em fila (aviso)
// e Resolvido (neutra no desktop, como o app).
const rotulosSituacao = { transferencia: 'Transferência', resolvido: 'Resolvido', 'em-fila': 'Em fila' } as const
export function ItemMensagemCentral({ nome, avatar, protocolo, assunto, situacao, hora, naoLidas, opcoes, arquivar, onArquivar, onClick, desktop, selecionada }: { nome: string; avatar?: string; protocolo?: string; assunto: string; situacao?: keyof typeof rotulosSituacao; hora: string; naoLidas?: number; opcoes?: boolean; arquivar?: boolean; onArquivar?: () => void; onClick?: () => void; desktop?: boolean; selecionada?: boolean }) {
  const esquema = situacao === 'resolvido' ? (desktop ? 'neutro' : 'positivo') : situacao === 'em-fila' ? 'aviso' : 'marca'
  return <Base avatar={avatar} hora={hora} naoLidas={naoLidas} opcoes={opcoes} arquivar={arquivar} onArquivar={onArquivar} onClick={onClick} desktop={desktop} selecionada={selecionada} horaForte={desktop}
    topo={<><span className={cn('min-w-0 flex-1 truncate font-bold text-[#15161F]', desktop ? 'text-base leading-6' : 'text-sm leading-5')}>{nome}</span>{situacao && <Etiqueta esquema={esquema}>{rotulosSituacao[situacao]}</Etiqueta>}</>}
    sub={protocolo} linha={desktop ? <span className="min-w-0 truncate rounded-full bg-[#F8FAFC] px-1.5 py-0.5 text-xs leading-4 text-[#444655]">{assunto}</span> : <Chip>{assunto}</Chip>} />
}
