import { Alerta } from '@/components/ui/alert'
import { useState, type ReactNode } from 'react'
import IconSeta from '~icons/material-symbols/arrow-right-rounded'
import IconSetaDireita from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconBaixarArquivo from '~icons/material-symbols/download-rounded'
import IconBaixo from '~icons/material-symbols/keyboard-arrow-down-rounded'
import IconCima from '~icons/material-symbols/keyboard-arrow-up-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import { cn } from '@/lib/utils'
import { FolhaModal } from './folha-modal'
// Requerimentos com cobrança (Figma ↳ Requerimento - NOVO: Apressamento 52240, Aproveitamento 53824, Colação 54585, Desistência 54737 e Prova em 2ª chamada
// 52351; folha "Responsáveis" 53769; "Unidades curriculares" 54386 e 54417; observação e anexo 53905).
//   TituloServico         = título 22 Bold do tipo escolhido.
//   RotuloCampo           = rótulo 16 Bold com asterisco vermelho nos obrigatórios.
//   CampoResponsavel      = avatar rosa + nome + CPF + seta (ou "Selecione o seu responsável financeiro").
//   FolhaResponsavelUnico = folha "Responsáveis" (marcar um) com o aviso laranja e Salvar.
//   LinhaUcsSelecionadas  = cartão "Unidade Curricular" com o contador N/12 em azul e a seta.
//   CampoObservacao       = área cinza "Digite aqui..." com o contador N/300.
//   CampoArquivo          = "Escolher arquivo" com formatos e limite de MB validados, mais Remover.
//   RodapeValor           = faixa cinza #F2F4F6 com as UCs, o Valor (total) e o aviso da cobrança por e-mail.
//   AcordeaoPeriodo       = cabeçalho "Período N" que expande a lista de UCs; CartaoMarcavel = linha azul Bold com a caixa de seleção.
export const formatosAnexo = ['doc', 'docx', 'rtf', 'txt', 'pdf', 'wps', 'jpg', 'jpeg', 'png', 'odt', 'ods', 'xls', 'xlsx']
export function TituloServico({ children }: { children: ReactNode }) {
  return <h1 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{children}</h1>
}
export function RotuloCampo({ children, obrigatorio, apoio }: { children: ReactNode; obrigatorio?: boolean; apoio?: string }) {
  return <div className="flex flex-col gap-1"><span className="text-base leading-6 !font-bold tracking-[0.15px] text-[#15161F]">{children}{obrigatorio && <span className="text-[#D41F1F]">*</span>}</span>{apoio && <span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{apoio}</span>}</div>
}
export function AvisoLaranja({ children }: { children: ReactNode }) {
  return <Alerta tipo="warning" titulo={children} />
}
export function CampoResponsavel({ nome, cpf, onClick }: { nome?: string; cpf?: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} aria-label={`Responsável Financeiro: ${nome ?? 'selecionar'}`} className="flex w-full items-center gap-4 text-left">
    {nome && <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FBDCEA] text-base text-[#F86EAB]">{nome.charAt(0)}</span>}
    <span className="flex min-w-0 flex-1 flex-col text-base leading-6 tracking-[0.5px] text-[#15161F]">{nome ?? 'Selecione o seu responsável financeiro'}{cpf && <span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{cpf}</span>}</span>
    <IconSeta className="size-6 shrink-0 text-[#15161F]" aria-hidden />
  </button>
}
export function FolhaResponsavelUnico({ aberto, onFechar, opcoes, selecionado, onSalvar }: { aberto: boolean; onFechar: () => void; opcoes: { id: string; nome: string }[]; selecionado?: string; onSalvar: (id: string) => void }) {
  const [sel, setSel] = useState(selecionado)
  const [anterior, setAnterior] = useState(aberto)
  if (aberto !== anterior) { setAnterior(aberto); if (aberto) setSel(selecionado) }
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Responsáveis" rotulo="Responsáveis" divisoria className="rounded-t-2xl"
    rodape={<div className="bg-white px-2.5 py-2"><button type="button" disabled={!sel} onClick={() => sel && onSalvar(sel)} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Salvar</button></div>}>
    <div className="flex min-h-[240px] flex-col gap-3 px-4 py-3">
      {opcoes.map((o) => <label key={o.id} className="flex cursor-pointer items-center gap-3 text-base leading-6 tracking-[0.5px] text-[#15161F]">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FBDCEA] text-base text-[#F86EAB]">{o.nome.charAt(0)}</span>
        <span className="min-w-0 flex-1">{o.nome}</span>
        <input type="checkbox" checked={sel === o.id} onChange={(e) => setSel(e.target.checked ? o.id : undefined)} aria-label={o.nome} className="size-5 shrink-0 accent-[var(--edu-p-600)]" />
      </label>)}
      <AvisoLaranja>Para adicionar um novo responsável, entre em contato com a secretaria.</AvisoLaranja>
    </div>
  </FolhaModal>
}
export function LinhaUcsSelecionadas({ rotulo, contador, completo, onClick }: { rotulo: string; contador: string; completo?: boolean; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-2 rounded-lg border border-[#E1E7F8] bg-white px-4 py-3 text-left active:bg-[#F8FAFC]">
    <span className="min-w-0 flex-1 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{rotulo}</span>
    <span className={cn('rounded-full px-2 py-0.5 text-xs leading-4 font-medium tracking-[0.4px]', completo ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#E1E7F8] text-[#444655]')}>{contador}</span>
    <IconSetaDireita className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden /></button>
}
/** Observação (observacao_field_widget do app): obrigatória mostra "Mínimo de N caracteres" e, ao sair com menos, "A observação deve conter no mínimo N caracteres". */
export const observacaoMinimo = 10
export function CampoObservacao({ valor, onChange, obrigatoria }: { valor: string; onChange: (v: string) => void; obrigatoria?: boolean }) {
  const [tocou, setTocou] = useState(false)
  const curta = !!obrigatoria && tocou && valor.trim().length < observacaoMinimo
  return <div className="flex flex-col gap-1"><textarea value={valor} maxLength={300} onChange={(e) => onChange(e.target.value)} onBlur={() => setTocou(true)} aria-invalid={curta} placeholder="Digite aqui..." aria-label="Observação" className="h-[180px] w-full resize-none rounded-lg bg-[#F2F4F6] px-3 py-2 text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#8B8B97]" />
    <div className="flex justify-between gap-3 text-xs leading-4 tracking-[0.4px]"><span role={curta ? 'alert' : undefined} className={curta ? 'text-[#D41F1F]' : 'text-[#8B8B97]'}>{curta ? valor.trim() ? `A observação deve conter no mínimo ${observacaoMinimo} caracteres` : 'Campo obrigatório' : obrigatoria ? `Mínimo de ${observacaoMinimo} caracteres` : ''}</span><span className="text-[#8B8B97]">{valor.length}/300</span></div></div>
}
export function CampoArquivo({ rotulo, arquivo, onChange, limiteMb = 2, formatos, apoio }: { rotulo: string; arquivo?: { nome: string; tamanho: string }; onChange: (a?: { nome: string; tamanho: string }) => void; limiteMb?: number; /** Formatos aceitos (padrão: formatosAnexo). */ formatos?: readonly string[]; /** Texto de apoio no lugar do padrão (ex.: regras da foto). */ apoio?: ReactNode }) {
  const fmts = formatos ?? formatosAnexo
  const [erro, setErro] = useState<string>()
  const escolher = (f?: File | null) => {
    if (!f) return
    const ext = f.name.split('.').pop()?.toLowerCase() ?? ''
    // App (anexo_field_widget): mensagens de erro do anexo
    if (!fmts.includes(ext)) { setErro('Não foi possível carregar o arquivo. Tente novamente.'); return }
    if (f.size > limiteMb * 1024 * 1024) { setErro(`O arquivo excede o tamanho máximo de ${limiteMb} MB.`); return }
    setErro(undefined)
    onChange({ nome: f.name, tamanho: f.size >= 1024 * 1024 ? `${(f.size / 1024 / 1024).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB` })
  }
  return <div className="flex flex-col items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4">
    <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">
      <IconBaixarArquivo className="size-5" aria-hidden />Escolher arquivo
      <input type="file" aria-label={rotulo} accept={fmts.map((f) => `.${f}`).join(',')} className="sr-only" onChange={(e) => { escolher(e.target.files?.[0]); e.target.value = '' }} />
    </label>
    {arquivo && <p className="flex w-full items-center justify-between gap-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span className="truncate">{arquivo.nome} ({arquivo.tamanho})</span><button type="button" onClick={() => onChange(undefined)} className="shrink-0 font-medium text-[#D41F1F]">Remover</button></p>}
    {erro && <p role="alert" className="w-full text-xs leading-4 tracking-[0.4px] text-[#D41F1F]">{erro}</p>}
    {apoio ?? <p className="text-center text-xs leading-4 font-bold tracking-[0.4px] text-[#8B8B97]">Devem ser enviados arquivos nos formatos: {fmts.join(', ')}. Tamanho máximo permitido é de {limiteMb} MB</p>}
  </div>
}
export function RodapeValor({ rotulo, total, linhas, email }: { rotulo: string; total: string; linhas?: [string, string][]; email?: string }) {
  return <div className="flex flex-col gap-2 bg-[#F2F4F6] px-4 py-3 text-[#15161F]">
    {linhas?.map(([n, v]) => <div key={n} className="flex justify-between gap-3 text-xs leading-4 tracking-[0.4px]"><span>{n}</span><span className="shrink-0">{v}</span></div>)}
    {linhas && linhas.length > 0 && <hr className="border-[#E1E7F8]" />}
    <div className="flex items-center justify-between"><span className="text-sm leading-5 !font-bold tracking-[0.25px]">{rotulo}</span><span className="text-base leading-6 !font-bold tracking-[0.15px]">{total}</span></div>
    {!linhas?.length && <hr className="border-[#E1E7F8]" />}
    <p className="text-xs leading-4 tracking-[0.4px]">Após análise da secretaria, a cobrança ficará disponível no Financeiro e será enviada por e-mail:<br /><b>{email ?? '{e-mail selecionado}'}</b></p>
  </div>
}
export function AcordeaoPeriodo({ rotulo, aberto, onClick, children }: { rotulo: string; aberto: boolean; onClick: () => void; children?: ReactNode }) {
  return <div className="border-b border-[#E1E7F8]"><button type="button" onClick={onClick} aria-expanded={aberto} className="flex h-14 w-full items-center justify-between text-left text-base leading-6 !font-bold tracking-[0.15px] text-[#15161F]">{rotulo}{aberto ? <IconCima className="size-6 text-[var(--edu-p-600)]" aria-hidden /> : <IconBaixo className="size-6 text-[var(--edu-p-600)]" aria-hidden />}</button>
    {aberto && <div className="flex flex-col gap-2 pb-3">{children}</div>}</div>
}
export function CartaoMarcavel({ rotulo, marcado, onChange, className }: { rotulo: string; marcado: boolean; onChange: (v: boolean) => void; className?: string }) {
  return <label className={cn('flex cursor-pointer items-center justify-between gap-3 rounded-lg border bg-white px-4 py-3 text-sm leading-5 !font-bold tracking-[0.1px] text-[var(--edu-p-700)]', marcado ? 'border-[var(--edu-p-600)]' : 'border-[#E1E7F8]', className)}>
    <span className="min-w-0 flex-1">{rotulo}</span>
    <span className="relative grid size-5 shrink-0 place-items-center"><input type="checkbox" checked={marcado} onChange={(e) => onChange(e.target.checked)} className="peer absolute -inset-2 z-10 cursor-pointer opacity-0" aria-label={rotulo} />
      <span aria-hidden className={cn('grid size-5 place-items-center rounded-[3px]', marcado ? 'bg-[var(--edu-p-600)] text-white' : 'border-2 border-[#8B8B97]')}>{marcado && <IconCerto className="size-4" />}</span></span>
  </label>
}
// Fase 4 (Figma ↳ Requerimento - NOVO: Alteração Cadastral 52122/54116, Justificativa de Falta 52316/52434, AAC 97307:54818/54524, Trancamento 56014, Transferência de Polo 56131):
//   CampoData / CampoTextoFlutuante = campo cinza com o rótulo pequeno em cima (dd/mm/aaaa, "Inicio", "Quantidade de dias", "Final" bloqueado a 60%).
//   GrupoRadio                      = rádios lado a lado (Justificativa / Abono).
//   AlertaVermelho                  = faixa rosa com o ícone de erro (data fora do contrato).
//   RodapeResumo                    = faixa cinza com os dados escolhidos, "+07" e "Ver mais".
//   CampoArquivosMultiplos          = vários anexos (até N), com a lista e Remover.
export function CampoData({ rotulo, valor, onChange, desabilitado, min, max, erro }: { rotulo: string; valor?: string; onChange?: (v: string) => void; desabilitado?: boolean; min?: string; max?: string; /** Homolog: contorno vermelho e a mensagem embaixo (ex.: Campo obrigatório). */ erro?: string }) {
  return <div className="flex flex-col gap-1"><label className={cn('flex flex-col rounded-lg bg-[#F2F4F6] px-3 py-1.5', desabilitado && 'opacity-60', erro && 'border border-[#D41F1F]')}><span className="text-[11px] leading-4 tracking-[0.4px] text-[#444655]">{rotulo}</span>
    <input type="date" value={valor ?? ''} min={min} max={max} disabled={desabilitado} onChange={(e) => onChange?.(e.target.value)} aria-label={rotulo} className="min-h-6 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none disabled:text-[#444655]" /></label>{erro && <p role="alert" className="px-3 text-xs leading-4 tracking-[0.4px] text-[#444655]">{erro}</p>}</div>
}
export function CampoTextoFlutuante({ rotulo, valor, onChange, sufixo, desabilitado, placeholder }: { rotulo: string; valor?: string; onChange?: (v: string) => void; sufixo?: string; desabilitado?: boolean; placeholder?: string }) {
  return <label className={cn('flex flex-col rounded-lg bg-[#F2F4F6] px-3 py-1.5', desabilitado && 'opacity-60')}><span className="text-[11px] leading-4 tracking-[0.4px] text-[#444655]">{rotulo}</span>
    <span className="flex items-baseline gap-1"><input value={valor ?? ''} inputMode="numeric" disabled={desabilitado} placeholder={placeholder} onChange={(e) => onChange?.(e.target.value.replace(/\D/g, '').slice(0, 3))} aria-label={rotulo} className="min-h-6 w-full min-w-0 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#8B8B97] disabled:text-[#444655]" />{sufixo && valor && <span className="shrink-0 text-base leading-6 text-[#15161F]">{sufixo}</span>}</span></label>
}
export function CampoLeituraFlutuante({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <div aria-label={`${rotulo}: ${valor}`} className="flex flex-col rounded-lg bg-[#F2F4F6] px-3 py-1.5 opacity-60"><span className="text-[11px] leading-4 tracking-[0.4px] text-[#444655]">{rotulo}</span><span className="min-h-6 text-base leading-6 tracking-[0.5px] text-[#15161F]">{valor}</span></div>
}
export function GrupoRadio({ rotulo, opcoes, valor, onChange }: { rotulo: string; opcoes: string[]; valor?: string; onChange: (v: string) => void }) {
  return <div role="radiogroup" aria-label={rotulo} className="flex gap-6">{opcoes.map((o) => <label key={o} className="flex cursor-pointer items-center gap-3 text-base leading-6 tracking-[0.5px] text-[#15161F]">
    <input type="radio" name={rotulo} checked={valor === o} onChange={() => onChange(o)} className="size-5 accent-[var(--edu-p-600)]" />{o}</label>)}</div>
}
export function AlertaVermelho({ children }: { children: ReactNode }) {
  return <Alerta tipo="destructive" titulo={children} />
}
export function RodapeResumo({ itens }: { itens: string[] }) {
  const [todos, setTodos] = useState(false)
  const visiveis = todos ? itens : itens.slice(0, 2)
  const resto = itens.length - 2
  return <div className="flex max-h-40 flex-col gap-2 overflow-y-auto bg-[#F2F4F6] px-4 py-3 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
    {visiveis.map((i) => <span key={i}>{i}</span>)}
    {resto > 0 && <div className="flex items-center justify-between">{!todos && <span>+{String(resto).padStart(2, '0')}</span>}<button type="button" onClick={() => setTodos((v) => !v)} className="ml-auto text-sm font-medium text-[var(--edu-p-700)]">{todos ? 'Ver menos' : 'Ver mais'}</button></div>}
  </div>
}
export function CampoArquivosMultiplos({ rotulo, arquivos, onChange, max, limiteMb, formatos, apoio }: { rotulo: string; arquivos: { nome: string; tamanho: string }[]; onChange: (a: { nome: string; tamanho: string }[]) => void; max: number; limiteMb: number; formatos?: readonly string[]; apoio?: ReactNode }) {
  return <div className="flex flex-col gap-2">
    {arquivos.length < max && <CampoArquivo rotulo={rotulo} limiteMb={limiteMb} formatos={formatos} apoio={apoio} onChange={(a) => { if (a) onChange([...arquivos, a]) }} />}
    {arquivos.map((a, i) => <p key={`${a.nome}${i}`} className="flex items-center justify-between gap-2 rounded-lg border border-[#E1E7F8] px-3 py-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span className="truncate">{a.nome} ({a.tamanho})</span><button type="button" onClick={() => onChange(arquivos.filter((_, j) => j !== i))} className="shrink-0 font-medium text-[#D41F1F]">Remover</button></p>)}
  </div>
}

/** Campo cinza de texto livre com o rótulo pequeno em cima (homolog: Seu nome, Endereço, Bairro…). erro pinta o contorno e mostra a mensagem. */
export function CampoTextoLivre({ rotulo, valor, onChange, erro, placeholder, semMensagem }: { rotulo: string; valor?: string; onChange?: (v: string) => void; erro?: string; placeholder?: string; /** Só o contorno vermelho, sem o texto (campos estreitos como o Nº). */ semMensagem?: boolean }) {
  return <div className="flex flex-col gap-1"><label className={cn('flex flex-col rounded-lg bg-[#F2F4F6] px-3 py-1.5', erro && 'border border-[#D41F1F]')}><span className="text-[11px] leading-4 tracking-[0.4px] text-[#444655]">{rotulo}</span>
    <input value={valor ?? ''} placeholder={placeholder} onChange={(e) => onChange?.(e.target.value)} aria-label={rotulo} className="min-h-6 w-full min-w-0 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#8B8B97]" /></label>
    {erro && !semMensagem && <p role="alert" className="px-3 text-xs leading-4 tracking-[0.4px] text-[#444655]">{erro}</p>}</div>
}
/** Desktop (homolog): cartão de um dado cadastral. Marcado, ganha a borda na cor do perfil e abre o corpo com os campos do dado; vários podem ficar abertos. */
export function CartaoDadoCadastral({ rotulo, marcado, onChange, children }: { rotulo: string; marcado: boolean; onChange: (v: boolean) => void; children?: ReactNode }) {
  return <div className={cn('overflow-hidden rounded-lg border bg-white', marcado ? 'border-[var(--edu-p-600)]' : 'border-[#E1E7F8]')}>
    <CartaoMarcavel rotulo={rotulo} marcado={marcado} onChange={onChange} className={cn('rounded-none border-0', marcado && 'border-b border-[#E1E7F8]')} />
    {marcado && <div className="flex flex-col gap-4 p-4">{children}</div>}
  </div>
}
