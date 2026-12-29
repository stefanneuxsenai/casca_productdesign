import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Archive, ArrowLeft, Bell, Check, Copy, Download, Link, ChevronDown, CircleHelp, Clock3, Ellipsis, ExternalLink, FileText, Flag, Grid2X2, Inbox, Mail, Menu, Monitor, PenLine, Printer, Reply, Search, Send, Settings, SlidersHorizontal, Smile, Smartphone, Star, Trash2, type LucideIcon } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { projetoAtivo } from '@/projetos/registro'
import { LogoWordmark } from '@/components/wf/logo-wordmark'
import { PreviewDeviceFrame } from '@/components/wf/preview-device-frame'
import { cn } from '@/lib/utils'
import { buildCentralV4Html, CENTRAL_V4_SUBJECT } from './email-templates/central-relacionamento-v4'
import { buildOperadoresGestoresHtml, OPERADORES_SUBJECT } from './email-templates/operadores-gestores'
import { buildCompraEstudanteConfirmadaHtml, buildCompraEstudanteDisponivelHtml, buildCompraResponsavelConfirmadaHtml, buildCompraResponsavelDisponivelHtml, COMPRA_MATERIAL_SUBJECT } from './email-templates/compra-material'
import { linkEmailIsolado } from './email-templates/isolado'

// Templates de e-mail de exemplo (conteúdo placeholder). Troque pelos e-mails reais do seu processo;
// o mecanismo (prévia no estilo Gmail, desktop/mobile) continua funcionando sem alterações.
export type ModeloEmailId = 'central-relacionamento-v4' | 'central-relacionamento-operadores-gestores' | 'compra-material-estudante-disponivel' | 'compra-material-estudante-confirmada' | 'compra-material-responsavel-disponivel' | 'compra-material-responsavel-confirmada' | 'aprovacao-pendente' | 'tarefa-concluida' | 'processo-finalizado'
export const modelosEmail: { id: ModeloEmailId; nome: string; destinatario: string; momento: string; assunto: string; html?: (assetsBase?: string) => string; projeto?: string }[] = [
  { id: 'central-relacionamento-v4', nome: 'Central de Relacionamento - Estudante', destinatario: 'Alunos(as) do SESI SENAI/SC', momento: 'Lançamento da nova Central de Relacionamento no Espaço do Estudante.', assunto: CENTRAL_V4_SUBJECT, html: buildCentralV4Html, projeto: 'espaco-do-estudante' },
  { id: 'central-relacionamento-operadores-gestores', nome: 'Central de Relacionamento - Operadores e Gestores', destinatario: 'Operadores(as) e gestores(as)', momento: 'Lançamento do novo módulo de atendimento e gestão da Central de Relacionamento.', assunto: OPERADORES_SUBJECT, html: buildOperadoresGestoresHtml, projeto: 'espaco-do-estudante' },
  { id: 'compra-material-estudante-disponivel', nome: 'Comprar Material - Estudante: disponível para compra', destinatario: 'Alunos(as)', momento: 'Quando o material didático é liberado para compra.', assunto: COMPRA_MATERIAL_SUBJECT['estudante-disponivel'], html: buildCompraEstudanteDisponivelHtml, projeto: 'espaco-do-estudante' },
  { id: 'compra-material-estudante-confirmada', nome: 'Comprar Material - Estudante: compra confirmada', destinatario: 'Alunos(as)', momento: 'Quando a compra do material didático é confirmada.', assunto: COMPRA_MATERIAL_SUBJECT['estudante-confirmada'], html: buildCompraEstudanteConfirmadaHtml, projeto: 'espaco-do-estudante' },
  { id: 'compra-material-responsavel-disponivel', nome: 'Comprar Material - Responsável: disponível para compra', destinatario: 'Responsáveis', momento: 'Quando o material didático do dependente é liberado para compra.', assunto: COMPRA_MATERIAL_SUBJECT['responsavel-disponivel'], html: buildCompraResponsavelDisponivelHtml, projeto: 'espaco-do-estudante' },
  { id: 'compra-material-responsavel-confirmada', nome: 'Comprar Material - Responsável: compra confirmada', destinatario: 'Responsáveis', momento: 'Quando a compra do material didático do dependente é confirmada.', assunto: COMPRA_MATERIAL_SUBJECT['responsavel-confirmada'], html: buildCompraResponsavelConfirmadaHtml, projeto: 'espaco-do-estudante' },
  { id: 'aprovacao-pendente', nome: 'Aprovação pendente', destinatario: 'Perfil Exemplo B: Caixa 1', momento: 'Quando um item de exemplo aguarda revisão.', assunto: 'Um item de exemplo aguarda sua aprovação' },
  { id: 'tarefa-concluida', nome: 'Tarefa concluída', destinatario: 'Perfil Exemplo A', momento: 'Quando a execução de um item de exemplo termina.', assunto: 'Sua tarefa de exemplo foi concluída' },
  { id: 'processo-finalizado', nome: 'Processo finalizado', destinatario: 'Administrador', momento: 'Quando o processo de exemplo chega ao fim.', assunto: 'Processo de exemplo finalizado' },
]

function IconAction({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return <span aria-label={label} title={label} className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-slate-500"><Icon className="size-[18px]" /></span>
}

function EmailBody({ template }: { template: (typeof modelosEmail)[number] }) {
  const eyebrow = template.id === 'aprovacao-pendente' ? 'EXEMPLO · APROVAÇÃO' : template.id === 'tarefa-concluida' ? 'EXEMPLO · TAREFA' : 'EXEMPLO · PROCESSO'
  const action = (label: string) => <div className="mt-8"><span className="inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-sm">{label}<span aria-hidden="true" className="text-lg">→</span></span><p className="mt-3 text-xs leading-5 text-slate-500">Acesse pelo botão para continuar no sistema indicado.</p></div>
  const detail = (label: string, value: string) => <div className="min-w-0 px-5 py-4 @min-[640px]:px-6"><p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">{label}</p><p className="mt-2 break-words text-base font-semibold text-slate-900">{value}</p></div>
  const details = (items: [string, string][]) => <div className="mt-7 grid divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70 @min-[640px]:grid-cols-2 @min-[640px]:divide-x @min-[640px]:divide-y-0">{items.map(([label, value]) => <div key={label}>{detail(label, value)}</div>)}</div>
  const notice = (title: string, description: string) => <div className="mt-5 border-l-[3px] border-primary bg-orange-50 px-5 py-4"><p className="text-sm font-semibold text-slate-900">{title}</p><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></div>

  return <article className="mx-auto max-w-[680px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.08)]">
    <div className="h-1 bg-primary" />
    <header className="flex items-center justify-between gap-3 px-6 py-6 @min-[640px]:px-9">
      <LogoWordmark />
      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 @min-[640px]:inline-flex">{eyebrow}</span>
    </header>
    <div className="mx-6 border-t border-slate-200 @min-[640px]:mx-9" />
    <div className="px-6 pb-10 pt-8 @min-[640px]:px-9 @min-[640px]:pb-11">
    {template.id === 'aprovacao-pendente' && <>
      <Badge variant="outline" className="mb-5 border-orange-200 bg-orange-50 px-3 py-1 text-orange-800">Ação necessária</Badge>
      <h2 className="max-w-xl text-[26px] font-bold leading-[1.2] tracking-tight text-slate-950 @min-[640px]:text-[30px]">Um item de exemplo está pronto para revisão</h2>
      <p className="mt-5 text-[15px] leading-7 text-slate-600">Olá, <strong className="text-slate-900">{'{{nome_destinatario}}'}</strong>. O item <strong className="text-slate-900">{'{{nome_item}}'}</strong> foi enviado para a sua aprovação.</p>
      {details([['Item', '{{nome_item}}'], ['Categoria', '{{categoria}}']])}
      {notice('Retorne até {{prazo}}', 'Confira os dados e aprove ou devolva o item com um motivo.')}
      {action('Abrir item')}
    </>}
    {template.id === 'tarefa-concluida' && <>
      <Badge variant="outline" className="mb-5 border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">Aprovado</Badge>
      <h2 className="max-w-xl text-[26px] font-bold leading-[1.2] tracking-tight text-slate-950 @min-[640px]:text-[30px]">Sua próxima etapa é executar o item</h2>
      <p className="mt-5 text-[15px] leading-7 text-slate-600">Olá, <strong className="text-slate-900">{'{{nome_destinatario}}'}</strong>. O item foi aprovado e já pode seguir para a execução.</p>
      {details([['Item', '{{nome_item}}'], ['Responsável', '{{responsavel}}']])}
      {notice('O que fazer', 'Acesse o item de exemplo e registre a execução como concluída.')}
      {action('Ver item')}
    </>}
    {template.id === 'processo-finalizado' && <>
      <Badge variant="outline" className="mb-5 border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">Concluído</Badge>
      <h2 className="max-w-xl text-[26px] font-bold leading-[1.2] tracking-tight text-slate-950 @min-[640px]:text-[30px]">O processo de exemplo foi concluído</h2>
      <p className="mt-5 text-[15px] leading-7 text-slate-600">Olá, <strong className="text-slate-900">{'{{nome_destinatario}}'}</strong>. O item <strong className="text-slate-900">{'{{nome_item}}'}</strong> chegou ao fim do processo.</p>
      <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50/70 p-5 @min-[640px]:p-6"><p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">Resumo</p><p className="mt-3 break-words text-sm font-semibold leading-6 text-slate-900">{'{{resumo_do_processo}}'}</p></div>
      {notice('Próximos passos', 'Nenhuma ação é necessária; este e-mail é só um resumo do que aconteceu.')}
      {action('Ver histórico')}
    </>}
    </div>
    <footer className="border-t border-slate-200 bg-slate-50/60 px-6 py-6 @min-[640px]:px-9"><p className="text-xs leading-5 text-slate-500">Atenciosamente,</p><p className="mt-0.5 text-sm font-semibold text-slate-900">Equipe de exemplo · ProtoShell</p></footer>
  </article>
}

function GmailPreview({ template, embedded = false }: { template: (typeof modelosEmail)[number]; embedded?: boolean }) {
  return <section aria-label={`Prévia do e-mail: ${template.nome}`} className={cn('@container flex h-[min(76dvh,760px)] min-h-[520px] min-w-0 flex-col overflow-hidden bg-[#f6f8fc] text-slate-800', embedded ? 'rounded-none border-0 shadow-none' : 'rounded-2xl border border-[#dce1e8] shadow-sm')}>
    <header className="flex h-14 shrink-0 items-center gap-3 px-3 @min-[640px]:gap-5 @min-[640px]:px-5">
      <div className="flex shrink-0 items-center gap-3"><Menu className="size-5 text-slate-600" /><div className="flex items-center gap-1.5 text-xl font-medium"><span className="bg-gradient-to-br from-blue-600 via-red-500 to-yellow-500 bg-clip-text font-bold text-transparent">M</span><span className="hidden text-slate-700 @min-[640px]:inline">Gmail</span></div></div>
      <div className="flex h-10 min-w-0 max-w-[720px] flex-1 items-center gap-3 rounded-full bg-[#eaf1fb] px-3 text-sm text-slate-600 @min-[640px]:px-5"><Search className="size-5 shrink-0" /><span className="min-w-0 flex-1 truncate">Pesquisar e-mail</span><SlidersHorizontal className="size-4 shrink-0" /></div>
      <div className="ml-auto hidden shrink-0 items-center gap-1 @min-[640px]:flex"><IconAction icon={CircleHelp} label="Ajuda" /><IconAction icon={Settings} label="Configurações" /><span className="px-1 text-lg text-violet-500">✦</span><IconAction icon={Grid2X2} label="Aplicativos" /><div className="flex size-8 items-center justify-center rounded-full border-2 border-blue-300 bg-slate-200 text-xs font-semibold text-slate-600">CT</div></div>
    </header>
    <div className="flex min-h-0 flex-1">
      <aside aria-label="Pastas do Gmail de demonstração" className="hidden w-56 shrink-0 flex-col px-2 pb-3 @min-[1024px]:flex">
        <div className="mb-3 mt-1 flex h-12 w-36 items-center gap-3 rounded-2xl bg-[#c2e7ff] px-5 text-sm font-medium text-slate-800"><PenLine className="size-5" />Escrever</div>
        <div className="space-y-0.5 text-[13px]">
          <div className="flex h-9 items-center gap-4 rounded-r-full bg-[#d3e3fd] px-4 font-semibold"><Inbox className="size-[18px]" />Caixa de entrada</div>
          <div className="flex h-9 items-center gap-4 rounded-r-full px-4"><Star className="size-[18px]" />Com estrela</div>
          <div className="flex h-9 items-center gap-4 rounded-r-full px-4"><Clock3 className="size-[18px]" />Adiados</div>
          <div className="flex h-9 items-center gap-4 rounded-r-full px-4"><Flag className="size-[18px]" />Importante</div>
          <div className="flex h-9 items-center gap-4 rounded-r-full px-4"><Send className="size-[18px]" />Enviados</div>
          <div className="flex h-9 items-center gap-4 rounded-r-full px-4"><FileText className="size-[18px]" />Rascunhos</div>
          <div className="mt-5 flex h-9 items-center justify-between px-4 font-semibold">Marcadores <span className="text-lg font-normal">＋</span></div>
        </div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-tl-2xl bg-white">
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-slate-100 px-2 @min-[640px]:px-4">
          <div className="flex items-center gap-1"><IconAction icon={ArrowLeft} label="Voltar para a caixa de entrada" /><IconAction icon={Archive} label="Arquivar" /><IconAction icon={Flag} label="Marcar como importante" /><IconAction icon={Trash2} label="Excluir" /><span className="mx-1 h-5 border-l" /><IconAction icon={Mail} label="Marcar como não lido" /><IconAction icon={Ellipsis} label="Mais opções" /></div>
          <div className="hidden items-center gap-3 text-xs text-slate-500 @min-[640px]:flex"><span>1 de 1</span><span>‹</span><span>›</span></div>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <div className="px-4 pt-5 @min-[640px]:px-8 @min-[640px]:pt-7">
            <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="text-lg font-normal leading-snug text-slate-900 @min-[640px]:text-[22px]">{template.assunto}</h2><Badge variant="secondary" className="mt-2 bg-[#e8eaed] text-[10px] text-slate-600">Caixa de entrada</Badge></div><div className="hidden items-center gap-1 text-slate-500 @min-[640px]:flex"><IconAction icon={Printer} label="Imprimir" /><IconAction icon={ExternalLink} label="Abrir em nova janela" /></div></div>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#d3e3fd] text-base font-semibold text-[#174ea6]">C</div>
              <div className="min-w-0 flex-1"><div className="flex flex-wrap items-baseline gap-x-2"><span className="text-sm font-semibold text-slate-900">Equipe de exemplo · ProtoShell</span><span className="truncate text-xs text-slate-500">&lt;{'{{email_remetente}}'}&gt;</span></div><div className="flex flex-wrap items-center gap-x-1 text-xs text-slate-500"><span>para {template.destinatario}</span><ChevronDown className="size-3" /></div></div>
              <div className="hidden items-center gap-1 text-slate-500 @min-[640px]:flex"><span className="mr-2 text-xs">Prévia</span><IconAction icon={Star} label="Com estrela" /><IconAction icon={Smile} label="Adicionar reação" /><IconAction icon={Reply} label="Responder" /><IconAction icon={Ellipsis} label="Mais opções" /></div>
            </div>
          </div>
          <div className="px-3 pb-8 pt-6 @min-[640px]:px-8 @min-[640px]:pl-[72px]">{template.html ? <EmailHtmlFrame html={template.html(assetsUrl())} title={template.assunto} /> : <EmailBody template={template} />}</div>
        </div>
      </main>
      <aside aria-label="Complementos do Gmail de demonstração" className="hidden w-12 shrink-0 flex-col items-center gap-5 border-l border-slate-200 py-5 @min-[1280px]:flex"><span className="text-sm font-bold text-blue-500">31</span><span className="text-lg text-amber-500">✦</span><Bell className="size-4 text-blue-500" /><span className="size-2 rounded-full bg-blue-500" /><span className="mt-auto text-xl text-slate-500">＋</span></aside>
    </div>
  </section>
}

export function EmailTemplateDialog({ templateId, onClose }: { templateId: ModeloEmailId | null; onClose: () => void }) {
  const template = modelosEmail.find((item) => item.id === templateId)
  return <Dialog open={!!template} onOpenChange={(open) => { if (!open) onClose() }}>
    <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-7xl">
      {template && <>
        <div className="pr-8"><DialogTitle>{template.nome}</DialogTitle><DialogDescription className="mt-1">Prévia visual do template. Esta janela não envia e-mail.</DialogDescription></div>
        <GmailPreview template={template} />
        <DialogClose render={<Button type="button" variant="outline">Fechar</Button>} />
      </>}
    </DialogContent>
  </Dialog>
}

// Projeto com template proprio mostra so os dele; sem template proprio, ficam os e-mails de exemplo da casca.
const templatesDoProjeto = modelosEmail.filter((item) => item.projeto === projetoAtivo.id)
const templates = templatesDoProjeto.length ? templatesDoProjeto : modelosEmail.filter((item) => !item.projeto)
function EmailHtmlFrame({ html, title }: { html: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const fit = () => { const doc = ref.current?.contentDocument; if (doc && ref.current) ref.current.style.height = `${doc.documentElement.scrollHeight}px` }
  return <iframe ref={ref} title={title} srcDoc={html} sandbox="allow-same-origin" onLoad={() => { fit(); const body = ref.current?.contentDocument?.body; if (body) new ResizeObserver(fit).observe(body) }} className="block w-full border-0 bg-transparent" style={{ height: 1200 }} />
}
type ViewMode = 'web' | 'mobile'
const viewModes: { id: ViewMode; label: string; icon: LucideIcon }[] = [
  { id: 'web', label: 'Gmail web', icon: Monitor },
  { id: 'mobile', label: 'Gmail no celular', icon: Smartphone },
]
type ExportAction = 'gmail' | 'html' | 'link'
// A casca usa base './' (GitHub Pages em subpasta): resolve a pasta de imagens a partir da URL real da página.
const assetsUrl = () => new URL(`${import.meta.env.BASE_URL}images/email`, window.location.href).href
// Imagens do e-mail precisam de URL absoluta para funcionar fora da casca (colado no Gmail, arquivo baixado, nova aba).
const exportHtml = (template: (typeof modelosEmail)[number]) => template.html?.(assetsUrl()) ?? ''
const downloadBlob = (blob: Blob, fileName: string) => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
export function EmailTemplatesPanel({ toolbarTarget }: { toolbarTarget?: HTMLElement | null }) {
  const [selected, setSelected] = useState<ModeloEmailId | null>(templates[0]?.id ?? null)
  const template = templates.find((item) => item.id === selected) ?? templates[0]
  const [viewMode, setViewMode] = useState<ViewMode>('web')
  const [feedback, setFeedback] = useState<ExportAction | null>(null)
  const flash = (action: ExportAction) => { setFeedback(action); setTimeout(() => setFeedback(null), 2000) }
  const canExport = !!template?.html
  const copyHtml = async () => {
    if (!template) return
    await navigator.clipboard.writeText(exportHtml(template))
    flash('html')
  }
  const copyToGmail = async () => {
    if (!template) return
    const html = exportHtml(template)
    if (typeof ClipboardItem === 'undefined') await navigator.clipboard.writeText(html)
    else await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([template.assunto], { type: 'text/plain' }) })])
    flash('gmail')
  }
  const copyLink = async () => {
    if (!template) return
    await navigator.clipboard.writeText(linkEmailIsolado(template.id))
    flash('link')
  }
  const downloadHtml = () => { if (template) downloadBlob(new Blob([exportHtml(template)], { type: 'text/html;charset=utf-8' }), `${template.id}.html`) }
  const openOnlyEmail = () => {
    if (!template) return
    const url = URL.createObjectURL(new Blob([exportHtml(template)], { type: 'text/html;charset=utf-8' }))
    window.open(url, '_blank')
    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }
  return <div className="flex min-h-0 flex-1 overflow-hidden">
    {toolbarTarget && createPortal(<Select value={template?.id ?? ''} onValueChange={(value) => setSelected(value as ModeloEmailId)}>
      <SelectTrigger size="sm" aria-label="Tipo de e-mail" className="w-80 max-w-[40vw]"><Mail className="size-3.5 shrink-0" /><SelectValue>{() => template?.nome ?? 'Selecione'}</SelectValue></SelectTrigger>
      <SelectContent align="end">{templates.map((item) => <SelectItem key={item.id} value={item.id}>{item.nome}</SelectItem>)}</SelectContent>
    </Select>, toolbarTarget)}
    <ScrollArea className="min-h-0 min-w-0 flex-1">
      {template ? <div className="mx-auto w-full max-w-7xl space-y-3 p-4 sm:p-6">
        <div>
          <h3 className="text-sm font-semibold">{template.nome}</h3><p className="mt-1 text-xs text-muted-foreground">{template.momento}</p>
        </div>
        <div role="toolbar" aria-label="Visualização e exportação do e-mail" className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Modo de visualização" className="flex shrink-0 items-center rounded-lg border border-border bg-background p-0.5">
            {viewModes.map(({ id, label, icon: Icon }) => <Button key={id} type="button" variant="ghost" size="sm" aria-pressed={viewMode === id} className={viewMode === id ? 'bg-primary/10 text-primary' : 'text-muted-foreground'} onClick={() => setViewMode(id)}><Icon />{label}</Button>)}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="outline" size="sm" disabled={!canExport} onClick={copyToGmail}>{feedback === 'gmail' ? <Check /> : <Copy />}{feedback === 'gmail' ? 'Copiado!' : 'Copiar para o Gmail'}</Button>
            <Button type="button" variant="outline" size="sm" disabled={!canExport} onClick={copyHtml}>{feedback === 'html' ? <Check /> : <Copy />}{feedback === 'html' ? 'Copiado!' : 'Copiar HTML'}</Button>
            <Button type="button" variant="outline" size="sm" disabled={!canExport} onClick={downloadHtml}><Download />Baixar</Button>
            <Button type="button" variant="outline" size="sm" disabled={!canExport} onClick={copyLink}>{feedback === 'link' ? <Check /> : <Link />}{feedback === 'link' ? 'Copiado!' : 'Copiar link'}</Button>
            <Button type="button" variant="outline" size="sm" disabled={!canExport} onClick={openOnlyEmail}><ExternalLink />Abrir só o email</Button>
          </div>
        </div>
        <div>
          {viewMode === 'web' && <PreviewDeviceFrame device="desktop" address="mail.google.com" className="w-full"><GmailPreview template={template} embedded /></PreviewDeviceFrame>}
          {viewMode === 'mobile' && <PreviewDeviceFrame device="mobile" address="mail.google.com"><GmailPreview template={template} embedded /></PreviewDeviceFrame>}
        </div>
      </div> : <div className="p-6 text-sm text-muted-foreground">Nenhum template disponível.</div>}
    </ScrollArea>
  </div>
}
