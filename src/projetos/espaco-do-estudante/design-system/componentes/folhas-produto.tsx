import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { CaixaSelecao } from './caixa-selecao'
import { BarraBusca } from './busca-educaui'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconCamera from '~icons/material-symbols/photo-camera-rounded'
import IconImagem from '~icons/material-symbols/image-rounded'
import IconVideo from '~icons/material-symbols/movie-rounded'
import IconPdf from '~icons/material-symbols/description-rounded'
import IconCadeado from '~icons/material-symbols/lock-rounded'
import IconMarcados from '~icons/material-symbols/how-to-reg-rounded'
import IconTurma from '~icons/material-symbols/groups-rounded'
import IconModalidade from '~icons/material-symbols/newspaper-rounded'
import IconMundo from '~icons/material-symbols/public-rounded'
import IconUnidade from '~icons/material-symbols/school-rounded'
import IconProduto from '~icons/material-symbols/apartment-rounded'
import IconEmoji from '~icons/material-symbols/add-reaction-outline-rounded'
import IconEnviar from '~icons/material-symbols/send-rounded'
import IconMais from '~icons/material-symbols/more-vert-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
// Folhas do produto (Figma Sheets: ModalSheet_*). Cada uma é um painel pronto, de 360px com a alça e o título centralizado; use dentro do `FolhaModal`
// (passando só o conteúdo) ou direto numa tela.
//   PainelFolha            = Modal_Header + corpo: alça de 32x4, título 16 Bold, linha embaixo, fechar opcional e o indicador inicial.
//   FolhaTipoArquivo       = ModalSheet_Upload_File: Abrir câmera, Imagem, Vídeo e Documento PDF (quadro de 40px #F2F4F6 com ícone azul).
//   FolhaPrivacidade       = ModalSheet_Privacy: "Quem pode ver essa postagem" com 7 níveis; ícone, título 14 Bold e descrição 12, divisórias.
//   FolhaEstudantesDiario  = ModalSheet_Student_Diaries: grupo "TURMA n" com caixa de seleção geral e a lista de estudantes com caixa.
//   FolhaTipoRequerimento  = [template] ModalSheet - Types_Request: busca, filtros em pílula e a lista de tipos com "categoria • forma".
//   FolhaComentarios / ComentarioItem / CampoComentar = ModalSheet_Comment_Variable, Comment_Types e Cursor_Focus: comentários, respostas aninhadas,
//                            edição com Salvar e Cancelar, vazio ("Nenhum comentário ainda") e o campo "Comentar" com emoji e enviar.
export function PainelFolha({ titulo, onFechar, voltar, onVoltar, children, className }: { titulo: string; onFechar?: () => void; voltar?: boolean; onVoltar?: () => void; children: ReactNode; className?: string }) {
  return <section className={cn('flex w-[360px] max-w-full flex-col rounded-t-3xl bg-white text-[#15161F]', className)}>
    <div aria-hidden className="flex justify-center pt-2"><span className="h-1 w-8 rounded-full bg-[#DADDE3]" /></div>
    <header className="relative flex min-h-12 items-center justify-center border-b border-[#E1E7F8] px-4 py-3">
      {voltar && <button type="button" onClick={onVoltar} className="absolute left-3 flex items-center gap-0.5 text-sm leading-5 font-medium text-[#1932D4]"><IconVoltar className="size-3.5" />Voltar</button>}
      <h2 className="text-base leading-6 !font-bold !text-[#15161F]">{titulo}</h2>
      {onFechar && <button type="button" aria-label="Fechar" onClick={onFechar} className="absolute right-3 grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#444655]"><IconFechar className="size-[18px]" /></button>}
    </header>
    <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    <div aria-hidden className="flex justify-center pt-2 pb-2"><span className="h-1 w-[108px] rounded-full bg-[#15161F]" /></div>
  </section>
}
export function FolhaTipoArquivo({ onEscolher, onFechar }: { onEscolher?: (id: 'camera' | 'imagem' | 'video' | 'pdf') => void; onFechar?: () => void }) {
  const itens = [{ id: 'camera', rotulo: 'Abrir camera', icone: <IconCamera /> }, { id: 'imagem', rotulo: 'Imagem', icone: <IconImagem /> }, { id: 'video', rotulo: 'Vídeo', icone: <IconVideo /> }, { id: 'pdf', rotulo: 'Documento PDF', icone: <IconPdf /> }] as const
  return <PainelFolha titulo="Tipo do arquivo" onFechar={onFechar}><ul className="flex flex-col gap-3 p-4">{itens.map((i) => <li key={i.id}><button type="button" onClick={() => onEscolher?.(i.id)} className="flex w-full items-center gap-4 text-left text-base leading-6">
    <span className="grid size-10 place-items-center rounded-lg bg-[#F2F4F6] text-[#1932D4] [&_svg]:size-6">{i.icone}</span>{i.rotulo}</button></li>)}</ul></PainelFolha>
}
export type NivelPrivacidade = 'privada' | 'marcados' | 'turma' | 'modalidade' | 'diario' | 'unidade' | 'produto'
const niveis: { id: NivelPrivacidade; titulo: string; texto: string; icone: ReactNode }[] = [
  { id: 'privada', titulo: 'Privada', texto: 'Apenas os estudantes marcados e responsáveis receberão a postagem. Marcações são ocultadas.', icone: <IconCadeado /> },
  { id: 'marcados', titulo: 'Responsáveis e/ou estudantes marcados', texto: 'Apenas os estudantes marcados e responsáveis receberão a postagem. Marcações aparecem para todos', icone: <IconMarcados /> },
  { id: 'turma', titulo: 'Todos da turma', texto: 'Postagem aparecerá para todos os estudantes de diários vinculados a turma.', icone: <IconTurma /> },
  { id: 'modalidade', titulo: 'Todos da modalidade', texto: 'Postagem aparecerá para todos os estudantes da modalidade da turma ou diário selecionado.', icone: <IconModalidade /> },
  { id: 'diario', titulo: 'Todos do diário', texto: 'Postagem aparecerá para todos os estudantes matriculados no diário selecionado.', icone: <IconMundo /> },
  { id: 'unidade', titulo: 'Todos da unidade', texto: 'Postagem aparecerá para todos os estudantes da unidade da turma ou diário selecionado.', icone: <IconUnidade /> },
  { id: 'produto', titulo: 'Todos do produto', texto: 'Postagem aparecerá para todos os estudantes do produto.', icone: <IconProduto /> },
]
export function FolhaPrivacidade({ valor, onChange, onFechar }: { valor?: NivelPrivacidade; onChange?: (n: NivelPrivacidade) => void; onFechar?: () => void }) {
  return <PainelFolha titulo="Quem pode ver essa postagem" onFechar={onFechar} className="max-h-[600px]"><ul role="radiogroup" aria-label="Privacidade" className="px-4">{niveis.map((n) => <li key={n.id} className="border-b border-[#E1E7F8] last:border-b-0">
    <button type="button" role="radio" aria-checked={valor === n.id} onClick={() => onChange?.(n.id)} className={cn('flex w-full gap-3 rounded-lg py-3 text-left', valor === n.id && 'bg-[#F2F4F6]')}>
      <span className="mt-0.5 text-[#15161F] [&_svg]:size-6">{n.icone}</span><span className="min-w-0 flex-1"><span className="block text-sm leading-5 font-bold">{n.titulo}</span><span className="block text-xs leading-4 text-[#444655]">{n.texto}</span></span></button></li>)}</ul></PainelFolha>
}
export function FolhaEstudantesDiario({ turma, estudantes, selecionados, onChange, onFechar }: { turma: string; estudantes: { id: string; nome: string; src?: string }[]; selecionados: string[]; onChange: (ids: string[]) => void; onFechar?: () => void }) {
  const todos = selecionados.length === estudantes.length
  const alterna = (id: string, v: boolean) => onChange(v ? [...selecionados, id] : selecionados.filter((s) => s !== id))
  return <PainelFolha titulo="Estudantes do diário" onFechar={onFechar} className="max-h-[460px]">
    <div className="flex items-center justify-between px-4 py-3 text-xs leading-4"><span className="font-bold tracking-[0.4px]">{turma} <span className="font-normal text-[#8B8B97]">{estudantes.length}</span></span>
      <CaixaSelecao rotulo="Selecionar todos" marcado={todos} parcial={!todos && selecionados.length > 0} onChange={(v) => onChange(v ? estudantes.map((e) => e.id) : [])} /></div>
    <ul className="px-4 pb-2">{estudantes.map((e) => <li key={e.id} className="flex items-center gap-3 py-2"><AvatarEdu tipo={e.src ? 'imagem' : 'usuario'} src={e.src} /><span className="flex-1 text-base leading-6">{e.nome}</span>
      <CaixaSelecao rotulo={`Selecionar ${e.nome}`} marcado={selecionados.includes(e.id)} onChange={(v) => alterna(e.id, v)} /></li>)}</ul>
  </PainelFolha>
}
export type TipoRequerimento = { id: string; titulo: string; categoria: string; forma?: string }
export function FolhaTipoRequerimento({ tipos, filtros, onEscolher, onFechar }: { tipos: TipoRequerimento[]; filtros: string[]; onEscolher?: (id: string) => void; onFechar?: () => void }) {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState(filtros[0])
  const norm = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const lista = tipos.filter((t) => (!filtro || t.categoria === filtro) && norm(t.titulo).includes(norm(busca)))
  return <PainelFolha titulo="Tipo do requerimento" onFechar={onFechar} className="h-[600px]">
    <div className="space-y-3 px-4 pt-3"><BarraBusca valor={busca} onChange={setBusca} />
      <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">{filtros.map((f) => <button key={f} type="button" aria-pressed={f === filtro} onClick={() => setFiltro(f)} className={cn('h-8 shrink-0 rounded-full border px-3 text-sm leading-5 font-bold text-[#0D2ACF]', f === filtro ? 'border-[#E1E7F8] bg-[#E1E7F8]' : 'border-[#E1E7F8] bg-white')}>{f}</button>)}</div></div>
    <ul className="px-4 pt-3">{lista.map((t) => <li key={t.id}><button type="button" onClick={() => onEscolher?.(t.id)} className="block w-full py-3 text-left"><span className="block text-base leading-6">{t.titulo}</span><span className="block text-sm leading-5 text-[#444655]">{t.categoria}{t.forma && ` • ${t.forma}`}</span></button></li>)}
      {!lista.length && <li className="py-8 text-center text-sm text-[#8B8B97]">Nenhum tipo encontrado</li>}</ul>
  </PainelFolha>
}
export type Comentario = { id: string; autor: string; src?: string; tempo: string; texto: string; meu?: boolean; respostas?: Comentario[] }
export function ComentarioItem({ comentario, onResponder, onMenu, editando, onSalvar, onCancelar, aninhado }: { comentario: Comentario; onResponder?: () => void; onMenu?: () => void; editando?: boolean; onSalvar?: (texto: string) => void; onCancelar?: () => void; aninhado?: boolean }) {
  const [texto, setTexto] = useState(comentario.texto)
  return <div className={cn('flex gap-2', aninhado && 'relative ml-6 mt-1')}>
    {aninhado && <span aria-hidden className="absolute -top-2 -left-5 h-5 w-4 rounded-bl-xl border-b border-l border-[#E1E7F8]" />}
    <AvatarEdu tamanho="xs" tipo={comentario.src ? 'imagem' : 'usuario'} src={comentario.src} />
    <div className="min-w-0 flex-1"><p className="flex items-center gap-2 text-sm leading-5"><span className="font-bold">{comentario.autor}</span><span className="text-xs text-[#8B8B97]">{comentario.tempo}</span>
      {comentario.meu && <button type="button" aria-label="Opções do comentário" onClick={onMenu} className="ml-auto text-[#444655]"><IconMais className="size-5" /></button>}</p>
      {editando ? <><input value={texto} onChange={(e) => setTexto(e.target.value)} aria-label="Editar comentário" autoFocus className="mt-1 w-full rounded-lg border border-[#E1E7F8] px-2 py-1 text-sm leading-5 caret-[#1932D4] outline-none" />
        <div className="mt-2 flex gap-2"><button type="button" onClick={() => onSalvar?.(texto)} className="h-8 rounded-full border border-[#E1E7F8] px-4 text-sm leading-5 text-[#444655]">Salvar</button><button type="button" onClick={onCancelar} className="h-8 rounded-full border border-[#E1E7F8] px-4 text-sm leading-5 text-[#444655]">Cancelar</button></div></>
        : <p className="text-sm leading-5">{comentario.texto}</p>}
      {onResponder && !comentario.meu && <button type="button" onClick={onResponder} className="mt-1 text-xs leading-4 font-medium text-[#1932D4]">Responder</button>}
      {comentario.respostas?.map((r) => <ComentarioItem key={r.id} comentario={r} aninhado onMenu={onMenu} />)}</div>
  </div>
}
export function CampoComentar({ valor, onChange, onEnviar, responderPara, placeholder = 'Comentar' }: { valor: string; onChange: (v: string) => void; onEnviar: () => void; responderPara?: string; placeholder?: string }) {
  return <form onSubmit={(e) => { e.preventDefault(); if (valor.trim()) onEnviar() }} className="flex items-center gap-2 px-3 pb-1">
    <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-[#E1E7F8] bg-white px-3">
      {responderPara && <span className="shrink-0 text-sm leading-5 text-[#8B8B97]">Responder para <span className="text-[#1932D4]">{responderPara}</span></span>}
      <input value={valor} onChange={(e) => onChange(e.target.value)} placeholder={responderPara ? '' : placeholder} aria-label={placeholder} className="min-w-0 flex-1 bg-transparent text-sm leading-5 caret-[#1932D4] outline-none placeholder:text-[#8B8B97]" />
      <IconEmoji className="size-5 shrink-0 text-[#8B8B97]" aria-hidden /></label>
    <button type="submit" aria-label="Enviar comentário" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1932D4] text-white"><IconEnviar className="size-5" /></button>
  </form>
}
export function FolhaComentarios({ comentarios, onEnviar, onFechar, className }: { comentarios: Comentario[]; onEnviar: (texto: string, respondendoA?: string) => void; onFechar?: () => void; className?: string }) {
  const [valor, setValor] = useState('')
  const [resp, setResp] = useState<Comentario | null>(null)
  const total = comentarios.length
  const titulo = resp ? 'Responder' : total ? `${total} ${total === 1 ? 'Comentário' : 'Comentários'}` : 'Comentários'
  return <PainelFolha titulo={titulo} onFechar={resp ? undefined : onFechar} voltar={!!resp} onVoltar={() => setResp(null)} className={cn('h-[420px]', className)}>
    <div className="flex h-full flex-col"><div className="min-h-0 flex-1 overflow-y-auto px-3 pt-3">
      {resp ? <ComentarioItem comentario={resp} /> : total ? comentarios.map((c) => <div key={c.id} className="border-b border-[#E1E7F8] py-2 last:border-b-0"><ComentarioItem comentario={c} onResponder={() => setResp(c)} /></div>)
        : <p className="grid h-full place-items-center text-base leading-6 font-bold">Nenhum comentário ainda</p>}</div>
      <div className="pt-2"><CampoComentar valor={valor} onChange={setValor} responderPara={resp ? `@${resp.autor.split(' ')[0]} ${resp.autor.split(' ')[1]?.[0] ?? ''}` : undefined} onEnviar={() => { onEnviar(valor.trim(), resp?.id); setValor('') }} /></div></div>
  </PainelFolha>
}
