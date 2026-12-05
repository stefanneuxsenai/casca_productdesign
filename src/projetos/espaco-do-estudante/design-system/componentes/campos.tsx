import { useEffect, useId, useRef, useState } from 'react'
import { Paperclip, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import IconImage from '~icons/material-symbols/image-outline'
import IconMovie from '~icons/material-symbols/movie-outline'
import IconDescription from '~icons/material-symbols/description-outline'
import IconDownload from '~icons/material-symbols/download'
import { IconeLanding } from '../icones/icone-educa'

// Campos do EducaUI (Figma Inputs e Upload file):
//   CampoTextoLongo = Textarea: rótulo dentro do campo (16/24 vazio, 12/16 preenchido), fundo #F2F4F6 (Fill) ou contorno
//                     (Outline), raio 8px; legenda 12/16 #8B8B97 com contador de caracteres; foco e erro.
//   EnvioArquivo    = Upload_File + Upload_Document: cartão com contorno, raio 12px, botão "Anexar arquivo", formatos
//                     aceitos (11/16 Medium) e os arquivos com ícone, nome, tamanho e progresso (Secondary #F86EAB).
//   Nada é enviado: o progresso é simulado no navegador.

export function CampoTextoLongo({ rotulo, valor, onChange, placeholder, apoio, erro, limite, tipo = 'fill', linhas = 5, desativado, rotuloFixo }: {
  rotulo: string
  valor: string
  onChange: (valor: string) => void
  placeholder?: string
  apoio?: string
  erro?: string
  limite?: number
  tipo?: 'fill' | 'outline'
  linhas?: number
  desativado?: boolean
  /** Rótulo sempre pequeno e dica sempre visível, como no Textarea Placeholder do Figma. */
  rotuloFixo?: boolean
}) {
  const id = useId()
  const [foco, setFoco] = useState(false)
  const flutua = foco || !!valor || !!rotuloFixo
  const legenda = erro ?? apoio
  return <div className={cn('w-full', desativado && 'pointer-events-none opacity-40')}>
    <label htmlFor={id} className={cn('block cursor-text rounded-lg px-3 py-2 transition-colors', tipo === 'fill' ? 'bg-[#F2F4F6]' : 'border bg-white', erro ? 'ring-1 ring-[#D41F1F]' : foco ? 'ring-2 ring-primary' : tipo === 'outline' && 'border-[#757687]')}>
      <span className={cn('block transition-all', flutua ? 'text-xs leading-4' : 'text-base leading-6', erro ? 'text-[#D41F1F]' : foco ? 'text-primary' : 'text-[#15161F]')}>{rotulo}</span>
      <textarea id={id} value={valor} rows={flutua ? linhas : 1} maxLength={limite} placeholder={foco || rotuloFixo ? placeholder : undefined} disabled={desativado} aria-invalid={!!erro} aria-describedby={legenda ? `${id}-legenda` : undefined}
        onFocus={() => setFoco(true)} onBlur={() => setFoco(false)} onChange={(event) => onChange(event.target.value)}
        className={cn('block w-full resize-none bg-transparent text-base leading-6 text-[#15161F] outline-none placeholder:text-[#8B8B97]', !flutua && 'h-0')} />
    </label>
    {(legenda || limite) && <div className="flex gap-3 pt-1 pr-3 pl-4 text-xs leading-4">
      <span id={`${id}-legenda`} className={cn('min-w-0 flex-1', erro ? 'text-[#D41F1F]' : 'text-[#8B8B97]')}>{legenda}</span>
      {limite && <span className="shrink-0 text-[#8B8B97] tabular-nums">{valor.length}/{limite}</span>}
    </div>}
  </div>
}

type ArquivoEnviado = { id: string; nome: string; tamanho: number; tipo: 'arquivo' | 'imagem' | 'video'; progresso: number }
const formatoTamanho = (bytes: number) => bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
const tipoDe = (file: File): ArquivoEnviado['tipo'] => file.type.startsWith('image/') ? 'imagem' : file.type.startsWith('video/') ? 'video' : 'arquivo'

function ProgressoCircular({ valor }: { valor: number }) {
  const r = 8, c = 2 * Math.PI * r
  return <svg viewBox="0 0 20 20" className="size-5 -rotate-90" role="progressbar" aria-valuenow={valor} aria-valuemin={0} aria-valuemax={100} aria-label="Enviando">
    <circle cx="10" cy="10" r={r} fill="none" stroke="#F2F4F6" strokeWidth="2" />
    <circle cx="10" cy="10" r={r} fill="none" stroke="#F86EAB" strokeWidth="2" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - valor / 100)} />
  </svg>
}

/** Documento anexado (Upload_Document): ícone, nome, tamanho e progresso, remover ou baixar. */
export function DocumentoAnexado({ nome, tamanho, tipo = 'arquivo', progresso = 100, onRemover, onBaixar, fundo = 'cinza' }: { nome: string; tamanho?: string; tipo?: ArquivoEnviado['tipo']; progresso?: number; onRemover?: () => void; onBaixar?: () => void; /** Color do Figma: cinza (Default, preto a 5%), branco (contorno #E1E7F8) ou escuro (para superfícies escuras, texto claro). */ fundo?: 'cinza' | 'branco' | 'escuro' }) {
  const Icone = tipo === 'imagem' ? IconImage : tipo === 'video' ? IconMovie : IconDescription
  return <div className={cn('flex items-center gap-2 rounded-lg p-1', fundo === 'branco' ? 'border border-[#E1E7F8] bg-white' : 'bg-black/5', fundo === 'escuro')}>
    <IconeLanding icone={Icone} tipo={tipo === 'imagem' ? 'imagem' : tipo === 'video' ? 'video' : 'documento'} tamanho="sm" />
    <span className="min-w-0 flex-1 leading-none"><span className={cn('block truncate text-xs leading-4', fundo === 'escuro' ? 'text-white' : 'text-[#15161F]')}>{nome}</span>{tamanho && <span className={cn('block text-[10px] leading-3', fundo === 'escuro' ? 'text-white/60' : 'text-[#8B8B97]')}>{tamanho}</span>}</span>
    {progresso < 100 && <ProgressoCircular valor={progresso} />}
    {onBaixar && progresso >= 100 && <button type="button" aria-label={`Baixar ${nome}`} title="Baixar" onClick={onBaixar} className={cn('grid size-[30px] place-items-center rounded-full hover:bg-black/5', fundo === 'escuro' ? 'text-white/70' : 'text-[#444655]')}><IconDownload className="size-[18px]" /></button>}
    {onRemover && <button type="button" aria-label={`Remover ${nome}`} title="Remover" onClick={onRemover} className={cn('grid size-[30px] place-items-center rounded-full hover:bg-black/5', fundo === 'escuro' ? 'text-white/70' : 'text-[#8B8B97]')}><X className="size-4" /></button>}
  </div>
}

export function EnvioArquivo({ formatos = 'doc, docx, pdf, jpg, jpeg, png, zip, rar, xls, xlsx', aceitar, multiplos = true, rotuloBotao = 'Anexar arquivo', onChange }: { formatos?: string; aceitar?: string; multiplos?: boolean; rotuloBotao?: string; onChange?: (arquivos: { nome: string; tamanho: number }[]) => void }) {
  const entrada = useRef<HTMLInputElement>(null)
  const [arquivos, setArquivos] = useState<ArquivoEnviado[]>([])
  useEffect(() => {
    if (!arquivos.some((a) => a.progresso < 100)) return
    const t = window.setTimeout(() => setArquivos((lista) => lista.map((a) => a.progresso < 100 ? { ...a, progresso: Math.min(100, a.progresso + 20) } : a)), 250)
    return () => window.clearTimeout(t)
  }, [arquivos])
  const atualizar = (lista: ArquivoEnviado[]) => { setArquivos(lista); onChange?.(lista.map((a) => ({ nome: a.nome, tamanho: a.tamanho }))) }
  const adicionar = (files: FileList | null) => {
    if (!files?.length) return
    const novos = [...files].map((f) => ({ id: crypto.randomUUID(), nome: f.name, tamanho: f.size, tipo: tipoDe(f), progresso: 0 }))
    atualizar(multiplos ? [...arquivos, ...novos] : novos.slice(0, 1))
    if (entrada.current) entrada.current.value = ''
  }
  return <div className="w-full space-y-4 rounded-xl border border-[#E1E7F8] p-4">
    {arquivos.length > 0 && <div className="space-y-2">{arquivos.map((a) => <DocumentoAnexado key={a.id} nome={a.nome} tamanho={formatoTamanho(a.tamanho)} tipo={a.tipo} progresso={a.progresso} onRemover={() => atualizar(arquivos.filter((x) => x.id !== a.id))} />)}</div>}
    <div className="space-y-3">
      <input ref={entrada} type="file" multiple={multiplos} accept={aceitar} className="sr-only" tabIndex={-1} onChange={(event) => adicionar(event.target.files)} />
      <Button type="button" variant="outline" className="w-full" onClick={() => entrada.current?.click()}><Paperclip /> {rotuloBotao}</Button>
      <p className="text-[11px] leading-4 font-medium text-[#8B8B97]">Devem ser enviados arquivos nos formatos: {formatos}.</p>
    </div>
  </div>
}
