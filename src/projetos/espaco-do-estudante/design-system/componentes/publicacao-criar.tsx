import type { ReactNode } from 'react'
import IconGrupoAdd from '~icons/material-symbols/group-add'
import IconSeta from '~icons/material-symbols/arrow-forward-ios'
import IconAnexo from '~icons/material-symbols/attach-file'
import IconImagem from '~icons/material-symbols/image-outline'
import IconCamera from '~icons/material-symbols/photo-camera-outline'
import IconMicrofone from '~icons/material-symbols/mic-outline'
import IconFechar from '~icons/material-symbols/close'
import IconAgenda from '~icons/material-symbols/schedule-outline'
import IconPrivacidade from '~icons/material-symbols/public'
import { ChevronDown } from '@/components/icons'
import { cn } from '@/lib/utils'
import { BotaoIcone } from './acoes'
import { MarcadorBadge } from './chips'
import { IconeCategoriaPublicacao, type CategoriaPublicacao } from './publicacao-card'
import { BotaoGerarTexto, BotaoTituloPost } from './publicacao'

// Criação de publicação do app de agenda digital (Figma Cards, grupo Publi): campo de texto com anexos, lista de ações, cabeçalho por tipo e barra
// inferior. Contorno `#E1E7F8`, texto 14 `#444655` nas ações e 16 Bold nos títulos de tipo.

/** Group_Buttons_Attachment: quatro botões de ícone de 30px com 2px de espaço (imagem, câmera, anexo e áudio; ícones derivados). */
export function GrupoAnexos({ onImagem, onCamera, onAnexo, onAudio }: { onImagem?: () => void; onCamera?: () => void; onAnexo?: () => void; onAudio?: () => void }) {
  return <div className="flex gap-0.5">
    <BotaoIcone rotulo="Adicionar imagem" tamanho="pequeno" estilo="padrao" cor="neutra" onClick={onImagem} icone={<IconImagem aria-hidden />} />
    <BotaoIcone rotulo="Tirar foto" tamanho="pequeno" estilo="padrao" cor="neutra" onClick={onCamera} icone={<IconCamera aria-hidden />} />
    <BotaoIcone rotulo="Anexar arquivo" tamanho="pequeno" estilo="padrao" cor="neutra" onClick={onAnexo} icone={<IconAnexo aria-hidden />} />
    <BotaoIcone rotulo="Gravar áudio" tamanho="pequeno" estilo="padrao" cor="neutra" onClick={onAudio} icone={<IconMicrofone aria-hidden />} />
  </div>
}

/** Publi_Input_Post: caixa com contorno `#E1E7F8` e raio 16 (padding 8/12), texto 16 com "Gerar texto" ao lado do marcador e os anexos embaixo. */
export function CampoPublicacao({ valor, onChange, anexos, onGerarTexto, rotulo = 'Texto da publicação' }: { valor: string; onChange: (v: string) => void; anexos?: ReactNode; onGerarTexto?: () => void; rotulo?: string }) {
  return <div className="flex w-full flex-col gap-4 rounded-2xl border border-[#E1E7F8] bg-white px-3 py-2">
    <div className="relative">
      <textarea aria-label={rotulo} value={valor} onChange={(e) => onChange(e.target.value)} rows={valor ? 4 : 1} className="block w-full resize-none bg-transparent text-base leading-6 text-[#15161F] outline-none" />
      {!valor && <span className="pointer-events-none absolute inset-0 flex items-start gap-2 text-base leading-6 text-[#8B8B97]">Digite aqui ou <span className="pointer-events-auto"><BotaoGerarTexto onClick={onGerarTexto} /></span></span>}
    </div>
    {anexos ?? <GrupoAnexos />}
  </div>
}

/** List_Publi_NewAction: linha de 32px com ícone de 20px, rótulo 14 Medium `#444655`, contador opcional e seta; `inativa` apaga a linha (derivado). */
export function LinhaNovaAcao({ rotulo, icone, contagem, inativa, onClick }: { rotulo: string; icone?: ReactNode; contagem?: number; inativa?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} disabled={inativa} className="flex min-h-8 w-full items-center gap-4 py-1.5 text-left text-sm leading-5 font-medium text-[#444655] disabled:opacity-[0.38]">
    <span className="flex min-w-0 flex-1 items-center gap-2 [&>svg]:size-5">{icone ?? <IconGrupoAdd aria-hidden />}{rotulo}</span>
    <span className="flex items-center gap-1">{contagem !== undefined && <MarcadorBadge valor={contagem} />}<IconSeta className="size-5" aria-hidden /></span>
  </button>
}

/** Header_Publi_New_Type: ícone da categoria (40px), título 16 Bold e botão de ícone (fechar ou excluir) à direita. */
export function CabecalhoNovaPublicacao({ categoria, titulo, onFechar }: { categoria: CategoriaPublicacao; titulo: string; onFechar?: () => void }) {
  return <div className="flex w-full items-center gap-4 p-2">
    <span className="flex min-w-0 flex-1 items-center gap-3"><IconeCategoriaPublicacao categoria={categoria} /><span className="min-w-0 flex-1 truncate text-base leading-6 font-bold text-[#15161F]">{titulo}</span></span>
    <BotaoIcone rotulo={`Remover ${titulo}`} tamanho="pequeno" onClick={onFechar} icone={<IconFechar aria-hidden />} />
  </div>
}

/** Card_Publi_EditPost: bloco de um tipo de publicação. Recolhido = pílula branca de 56px com o tipo e um botão; aberto = o conteúdo (campos) abaixo do cabeçalho. */
export function CartaoNovaPublicacao({ categoria, titulo, aberto, onAlternar, children }: { categoria: CategoriaPublicacao; titulo: string; aberto?: boolean; onAlternar?: () => void; children?: ReactNode }) {
  return <section className="flex w-full flex-col gap-4 px-4 py-1">
    <div className="flex w-full items-center gap-4 rounded-full bg-white p-2">
      <span className="flex min-w-0 flex-1 items-center gap-3"><IconeCategoriaPublicacao categoria={categoria} /><span className="min-w-0 flex-1 truncate text-base leading-6 font-bold text-[#15161F]">{titulo}</span></span>
      <BotaoIcone rotulo={aberto ? `Recolher ${titulo}` : `Expandir ${titulo}`} tamanho="pequeno" expandido={!!aberto} onClick={onAlternar} icone={<ChevronDown aria-hidden className={cn(aberto && 'rotate-180')} />} />
    </div>
    {aberto && children}
  </section>
}

/** Publi_Botton_Bar_Post: pílula `#F2F4F6` de 36px com as ações Agendar e Privacidade (Button_Alternate_Title_Post). */
export function BarraNovaPublicacao({ agendar, privacidade, onAgendar, onPrivacidade }: { agendar?: string; privacidade?: string; onAgendar?: () => void; onPrivacidade?: () => void }) {
  return <div className="flex w-full p-1.5"><div className="flex h-9 w-full items-center gap-4 rounded-full bg-[#F2F4F6] px-4">
    <BotaoTituloPost rotulo={agendar ?? 'Agendar'} icone={<IconAgenda aria-hidden />} ativo={!!agendar} onClick={onAgendar} />
    <BotaoTituloPost rotulo={privacidade ?? 'Privacidade'} icone={<IconPrivacidade aria-hidden />} onClick={onPrivacidade} />
  </div></div>
}
