import { cn } from '@/lib/utils'
import IconDownload from '~icons/material-symbols/download'
import { DocumentoAnexado } from './campos'
// Envio de arquivo do EducaUI (Figma Upload file):
//   BarraCarregamento = Loader (verde #3A9A85) e barra do PDF_Loader (azul na cor principal): trilha cinza #DDDDDD de 4px,
//                       percentual 12/16 laranja #FF6F4E à direita. Em 100% o percentual dá lugar à mensagem de sucesso (PDF_Loader).
//   ArquivoCarregando = PDF_Loader: item de arquivo (`DocumentoAnexado`) com a barra embaixo; a 100% mostra
//                       "Arquivo enviado com sucesso!" em azul e, depois, só o item com o X (`concluido`).
//   CartaoEnvio       = Upload_File: `tipo="padrao"` (botão "Escolher arquivo" em pílula + formatos), `"upload"` (arquivo em
//                       andamento acima do botão) e `"arquivo"` (só o item, sem contorno, com X). Visual estático; para o envio
//                       interativo use `EnvioArquivo` (campos.tsx).
export function BarraCarregamento({ valor, cor = 'azul', mensagemFinal, className }: { valor: number; cor?: 'azul' | 'verde'; mensagemFinal?: string; className?: string }) {
  const v = Math.max(0, Math.min(100, valor))
  return <div className={cn('flex flex-col gap-2', className)}>
    <div className="flex items-center gap-4">
      <div role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label="Carregando arquivo" className="h-1 flex-1 overflow-hidden rounded-full bg-[#DDDDDD]">
        <div className={cn('h-full rounded-full transition-[width] duration-300', cor === 'verde' ? 'bg-[#3A9A85]' : 'bg-[var(--edu-p-700,var(--edu-p-700))]')} style={{ width: `${v}%` }} />
      </div>
      {!(v >= 100 && mensagemFinal) && <span className="w-9 text-right text-xs leading-4 text-[#FF6F4E] tabular-nums">{v}%</span>}
    </div>
    {v >= 100 && mensagemFinal && <p className="text-xs leading-4 text-[var(--edu-p-700,var(--edu-p-700))]">{mensagemFinal}</p>}
  </div>
}
export function ArquivoCarregando({ nome = '{name}', tamanho = '{size}', tipo = 'arquivo', valor, concluido, onRemover }: { nome?: string; tamanho?: string; tipo?: 'arquivo' | 'imagem' | 'video'; valor: number; /** Depois da mensagem de sucesso: só o item com o X. */ concluido?: boolean; onRemover?: () => void }) {
  if (concluido) return <DocumentoAnexado nome={nome} tamanho={tamanho} tipo={tipo} onRemover={onRemover ?? (() => {})} />
  return <div className="flex w-full flex-col gap-2">
    <DocumentoAnexado nome={nome} tamanho={tamanho} tipo={tipo} />
    <BarraCarregamento valor={valor} mensagemFinal="Arquivo enviado com sucesso!" />
  </div>
}
export function CartaoEnvio({ tipo = 'padrao', nome = '{name}', tamanho = '{size}', valor = 20, formatos = 'doc, docx, pdf, jpg, jpeg, png, zip, rar, xls, xlsx', onEscolher, onRemover }: {
  tipo?: 'padrao' | 'upload' | 'arquivo'
  nome?: string
  tamanho?: string
  valor?: number
  formatos?: string
  onEscolher?: () => void
  onRemover?: () => void
}) {
  if (tipo === 'arquivo') return <div className="w-full"><DocumentoAnexado nome={nome} tamanho={tamanho} onRemover={onRemover ?? (() => {})} /></div>
  return <div className="flex w-full flex-col gap-4 rounded-xl border border-[#E1E7F8] bg-white p-4">
    {tipo === 'upload' && <div className="flex flex-col gap-2"><DocumentoAnexado nome={nome} tamanho={tamanho} fundo="cinza" /><BarraCarregamento valor={valor} /></div>}
    <button type="button" onClick={onEscolher} className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-base leading-6 font-medium text-[var(--edu-p-700,var(--edu-p-700))] transition-colors hover:bg-[#F9FAFB]"><IconDownload className="size-5" />Escolher arquivo</button>
    <p className="text-center text-xs leading-4 font-medium text-[#8B8B97]">Devem ser enviados arquivos nos formatos: {formatos}.</p>
  </div>
}
