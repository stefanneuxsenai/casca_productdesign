import { useState, type ReactNode } from 'react'
import IconPublico from '~icons/material-symbols/public'
import IconRestaurante from '~icons/material-symbols/restaurant'
import IconHumor from '~icons/material-symbols/sentiment-satisfied-outline'
import IconTitulo from '~icons/material-symbols/description-outline'
import IconEntrega from '~icons/material-symbols/calendar-month-outline'
import IconArquivo from '~icons/material-symbols/file-present-outline'
import IconFeito from '~icons/material-symbols/done-all'
import IconRelogio from '~icons/material-symbols/schedule'
import IconVaso from '~icons/material-symbols/wc'
import IconFralda from '~icons/material-symbols/baby-changing-station'
import IconRemedio from '~icons/material-symbols/pill'
import IconSono from '~icons/material-symbols/bed'
import IconEstudante from '~icons/material-symbols/group'
import IconRegistro from '~icons/material-symbols/fact-check-outline'
import IconOcorrencia from '~icons/material-symbols/error-outline'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconPlay from '~icons/material-symbols/play-arrow-rounded'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { MenuSuspenso, type OpcaoMenu } from './menu-suspenso'
import { BotaoReacaoPost, GrupoInteracaoPost, SeloFixado } from './publicacao'
import { AvisoTarefaFeita, CabecalhoPublicacao, LinhaDetalhePost, type CategoriaPublicacao } from './publicacao-card'
// Feed da Agenda digital do Responsável (Figma Cards, Card_Publi_User_CompletView com Publi_Header_Types_Responsible, Divider_Data e
// Publi_Line_Details_Metadata). Os ícones das linhas de detalhe são derivados (o Figma usa Icons_Types_AgendaDigital).
//   PublicacaoAgenda  = cabeçalho do responsável (avatar de 40px, "Autor • cargo", privacidade e hora à direita), corpo recuado em 48px com texto,
//                       mídia, anexo, linhas de detalhe (valor alinhado à direita), ação, feedback e a linha de interações.
//   SeparadorData     = Divider_Data: rótulo do dia (12 `#8B8B97`) centrado entre duas linhas `#F2F4F6`.
//   AnexoPublicacao   = Upload_Document na leitura: cartão com contorno `#E1E7F8`, ícone verde de arquivo, nome e tamanho.
export const iconesDetalheAgenda = {
  tipo: <IconRestaurante aria-hidden />,
  humor: <IconHumor aria-hidden />,
  titulo: <IconTitulo aria-hidden />,
  entrega: <IconEntrega aria-hidden />,
  horario: <IconRelogio aria-hidden />,
  vaso: <IconVaso aria-hidden />,
  fralda: <IconFralda aria-hidden />,
  remedio: <IconRemedio aria-hidden />,
  sono: <IconSono aria-hidden />,
  estudante: <IconEstudante aria-hidden />,
  registro: <IconRegistro aria-hidden />,
  ocorrencia: <IconOcorrencia aria-hidden />,
} as const
export function SeparadorData({ rotulo }: { rotulo: string }) {
  return <div role="separator" className="border-y border-[#F2F4F6] bg-white py-1.5 text-center text-xs leading-4 text-[#8B8B97]">{rotulo}</div>
}
/** Imagem da publicação: botão quando tem `onClick`, senão só um bloco. */
function Midia({ onClick, className, children, ...resto }: { type?: 'button'; onClick?: () => void; 'aria-label'?: string; className?: string; children: ReactNode }) {
  return onClick ? <button type="button" onClick={onClick} className={className} {...resto}>{children}</button> : <span className={className}>{children}</span>
}
export function AnexoPublicacao({ nome, tamanho, onBaixar }: { nome: string; tamanho: string; onBaixar?: () => void }) {
  return <span className="flex w-full items-center gap-2 rounded-lg border border-[#E1E7F8] bg-white p-2">
    <span className="grid size-8 shrink-0 place-items-center rounded bg-[#E8F5E9] text-[#27862C] [&>svg]:size-5"><IconArquivo aria-hidden /></span>
    <span className="flex min-w-0 flex-col"><span className="truncate text-sm leading-5 text-[#15161F]">{nome}</span><span className="text-xs leading-4 text-[#8B8B97]">{tamanho}</span></span>
    {onBaixar && <button type="button" aria-label={`Baixar ${nome}`} onClick={onBaixar} className="ml-auto grid size-8 shrink-0 place-items-center text-[#757687]"><IconBaixar className="size-5" aria-hidden /></button>}
  </span>
}
export function PublicacaoAgenda({ autor, cargo, foto, privacidade, hora, fixada, texto, limiteTexto = 110, corDestaque = '#27862C', midia, onMidia, video, anexo, onBaixarAnexo, detalhes, acao, feita, recuado = true,
  curtidas, curtido, util, comentarios, onCurtir, onUtil, onComentar, onCompartilhar, opcoesMais, onOpcaoMais, semInteracoes, categoria, dataHora, desktop, className }: {
  autor: string
  cargo?: string
  foto?: string
  privacidade: string
  hora: string
  fixada?: boolean
  texto?: string
  /** Acima deste tamanho o texto é cortado e ganha "Ler mais". */
  limiteTexto?: number
  /** Cor do "Ler mais" e da ação (a cor da sessão). */
  corDestaque?: string
  /** Com `onMidia`, tocar na imagem abre o visualizador (app: attachment_agenda_component); vídeos não abrem. */
  onMidia?: () => void
  /** Imagem da publicação (cortada em 120px de altura). */
  midia?: string
  /** A imagem é a miniatura de um vídeo: botão de play sobre ela. */
  video?: boolean
  anexo?: { nome: string; tamanho: string; baixar?: boolean }
  onBaixarAnexo?: () => void
  detalhes?: { identificador: string; texto: string; icone?: ReactNode }[]
  acao?: { rotulo: string; onClick?: () => void }
  feita?: boolean
  /** false: corpo na largura toda (Recado); true: recuado sob o nome (demais sessões). */
  recuado?: boolean
  curtidas?: number
  curtido?: boolean
  util?: boolean
  comentarios?: number
  onCurtir?: () => void
  onUtil?: () => void
  onComentar?: () => void
  onCompartilhar?: () => void
  /** Opções do botão ⋯ (menu suspenso, ex.: Reportar postagem). */
  opcoesMais?: OpcaoMenu[]
  onOpcaoMais?: (id: string) => void
  /** Sem a linha de interações (prévia no Compartilhar). */
  semInteracoes?: boolean
  /** Cabeçalho por categoria (resultados da busca): círculo e rótulo da categoria, privacidade e Autor • cargo • data, sem a hora à direita. */
  categoria?: CategoriaPublicacao
  dataHora?: string
  /** Desktop (Figma): reações espalhadas pela largura toda. */
  desktop?: boolean
  className?: string
}) {
  const [aberto, setAberto] = useState(false)
  const [menuAberto, setMenuAberto] = useState(false)
  const longo = !!texto && texto.length > limiteTexto
  return <article className={cn('flex w-full flex-col gap-2 border-b border-[#F2F4F6] bg-white px-4 py-3', className)}>
    <div className="flex flex-col gap-1">
      {fixada && <span className="pl-12"><SeloFixado /></span>}
      {categoria ? <CabecalhoPublicacao categoria={categoria} privacidade={privacidade} autor={autor} cargo={cargo} data={dataHora} /> : <header className="flex items-start gap-2">
        <AvatarEdu tamanho="md" tipo={foto ? 'imagem' : 'letra'} letra={autor} src={foto} alt="" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-center gap-1 text-xs leading-4 text-[#444655]"><b className="text-sm leading-5 text-[#15161F]">{autor}</b>{cargo && <><span aria-hidden>•</span>{cargo}</>}</span>
          <span className="flex items-center gap-1 text-xs leading-4 text-[#444655]"><IconPublico className="size-4 shrink-0" aria-hidden />{privacidade}</span>
        </span>
        <span className="shrink-0 text-xs leading-4 text-[#444655]">{hora}</span>
      </header>}
    </div>
    <div className={cn('flex flex-col gap-2', recuado && 'pl-12')}>
      {texto && <p className="text-sm leading-5 text-[#15161F]">{longo && !aberto ? `${texto.slice(0, limiteTexto).trimEnd()}... ` : texto}
        {longo && !aberto && <button type="button" onClick={() => setAberto(true)} className="font-medium" style={{ color: corDestaque }}>Ler mais</button>}</p>}
      {anexo && <AnexoPublicacao nome={anexo.nome} tamanho={anexo.tamanho} onBaixar={anexo.baixar ? onBaixarAnexo : undefined} />}
      {midia && <Midia {...(onMidia && !video ? { type: 'button', onClick: onMidia, 'aria-label': 'Abrir imagem' } : {})} className={cn('relative block h-[120px] w-full overflow-hidden rounded-lg border border-[#F2F4F6]', onMidia && !video && 'cursor-pointer active:opacity-90')}><img src={midia} alt="" className="size-full object-cover object-top" />
        {video && <span className="absolute inset-0 grid place-items-center bg-black/20"><span className="grid size-14 place-items-center rounded-full bg-black/50 text-white"><IconPlay className="size-10" aria-hidden /></span></span>}</Midia>}
      {detalhes && <div className="flex w-full flex-col">{detalhes.map((d) => <LinhaDetalhePost key={d.identificador} {...d} aoFim />)}</div>}
      {acao && !feita && <Button variant="outline" size="sm" onClick={acao.onClick} className="w-full gap-1 border-[#E1E7F8]" style={{ color: corDestaque }}><IconFeito className="size-4" aria-hidden />{acao.rotulo}</Button>}
      {feita && <AvisoTarefaFeita />}
      {!semInteracoes && <GrupoInteracaoPost espalhado={desktop} onMais={opcoesMais ? () => setMenuAberto((v) => !v) : undefined} menu={menuAberto && opcoesMais && <>
        <button type="button" aria-label="Fechar menu" className="fixed inset-0 z-10 cursor-default" onClick={() => setMenuAberto(false)} />
        <MenuSuspenso rotulo="Opções da publicação" className="absolute top-full right-0 z-20 mt-1 w-[200px]" opcoes={opcoesMais} onEscolher={(id) => { setMenuAberto(false); onOpcaoMais?.(id) }} /></>}>
        <BotaoReacaoPost tipo="curtida" contagem={curtidas} ativo={curtido} onClick={onCurtir} />
        <BotaoReacaoPost tipo="polegar" ativo={util} onClick={onUtil} />
        <BotaoReacaoPost tipo="comentario" contagem={comentarios || undefined} onClick={onComentar} />
        {onCompartilhar && <BotaoReacaoPost tipo="compartilhar" onClick={onCompartilhar} />}
      </GrupoInteracaoPost>}
    </div>
  </article>
}
/** Snackbar do feed (Tooltip do Figma: faixa `#3A9A87`, raio 8, texto branco 14 e sombra): confirma ações como "Link para postagem copiado!". */
export function SnackbarAgenda({ texto, className }: { texto: string; className?: string }) {
  return <div role="status" className={cn('w-full max-w-[328px] rounded-lg bg-[var(--edu-pal-aqua-700)] px-4 py-3 text-sm leading-5 text-white shadow-[0_8px_16px_rgba(21,22,31,0.25)]', className)}>{texto}</div>
}
