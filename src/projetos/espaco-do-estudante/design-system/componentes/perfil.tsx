import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Switch as SwitchPrimitive } from '@base-ui/react/switch'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'
import { useModoDesktop } from './modo-desktop'
import IconRegraErro from '~icons/material-symbols/cancel-outline-rounded'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconCopiado from '~icons/material-symbols/check-rounded'
import IconCasa from '~icons/material-symbols/home-rounded'
import IconCelular from '~icons/material-symbols/phone-android-rounded'
import IconRecado from '~icons/material-symbols/mic-rounded'
import IconTrabalho from '~icons/material-symbols/apartment-rounded'
import IconFax from '~icons/material-symbols/print-rounded'
import IconEstrangeiro from '~icons/material-symbols/language'
import IconComercial from '~icons/material-symbols/location-on-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconRadioSim from '~icons/material-symbols/radio-button-checked'
import IconRadioNao from '~icons/material-symbols/radio-button-unchecked'
import IconMais from '~icons/material-symbols/add-rounded'
import IconVer from '~icons/material-symbols/visibility-rounded'
import IconOcultar from '~icons/material-symbols/visibility-off-rounded'
import IconOk from '~icons/material-symbols/check-circle-rounded'
import IconPonto from '~icons/material-symbols/circle'
import imagemWhatsapp from '../ilustracoes/img/perfil/whatsapp.svg'
import { BotaoLinkPerfil } from './acoes'
import { FolhaModal } from './folha-modal'
// Componentes do Perfil (Figma ↳ Estudante › Perfil, nó 96862:6966):
//   CabecalhoPerfil = topo na cor principal (padding 20/16/16 abaixo da barra de status): avatar 120px, nome 22/28,
//                     e-mail 14/20 e "Matrículas" com os CartaoMatricula (Container_Curso_Matricula: preto 10%, raio 8,
//                     curso 12/16 Bold, matrícula 12/16 e copiar).
//   GrupoLinks      = grupo branco (raio 16, padding 12/16, espaço 16) de Button_Link_Profile com ícones #15161F.
//   InterruptorEduca= Switch M3 (52×32): desligado #E1E3E5 com contorno 2px #757687 e alça 16px; ligado na cor principal
//                     com alça branca 24px.
//   FolhaTexto      = Modal sheet termos de uso: alça e fechar, título 22/28 Bold e o texto 14/20 que rola.
//   CampoLeitura    = campo Fill somente leitura das telas Dados pessoais, Endereço e Polo EaD.

export function CartaoMatricula({ curso, matricula }: { curso: string; matricula: string }) {
  const [copiado, setCopiado] = useState(false)
  const copiar = () => { navigator.clipboard?.writeText(matricula).catch(() => undefined); setCopiado(true); setTimeout(() => setCopiado(false), 2000) }
  return <div className="flex min-w-0 flex-1 flex-col rounded-lg bg-black/10 p-2 text-white">
    <p className="truncate text-xs leading-4 font-bold tracking-[0.4px]">{curso}</p>
    <p className="flex h-5 items-center gap-1 text-xs leading-4 tracking-[0.4px]">{matricula}
      <button type="button" onClick={copiar} aria-label={copiado ? 'Matrícula copiada' : `Copiar matrícula ${matricula}`} className="relative grid size-5 place-items-center rounded-full before:absolute before:-inset-[5px] before:rounded-full active:before:bg-white/15">{copiado ? <IconCopiado className="size-[18px]" /> : <IconCopiar className="size-[18px]" />}</button>
    </p>
  </div>
}

/** Topo do Perfil. `desktop`: versão web do app (profile_appbar e profile_enrollment_component com isLg): cartão na cor do perfil com
 *  raio 12 em todos os cantos, foto à esquerda (140px), nome e e-mail ao centro e as matrículas uma embaixo da outra numa coluna à direita (190px). */
export function CabecalhoPerfil({ nome, email, avatar, matriculas, estado = 'ok', desktop, semMatriculas }: { nome: string; email: string; avatar: string; matriculas: { curso: string; numero: string }[]; /** App: esqueleto enquanto carrega e erro Não foi possível carregar as matrículas. */ estado?: 'ok' | 'carregando' | 'erro'; desktop?: boolean; /** Perfil sem matrículas (Monitor): esconde o bloco de matrículas. */ semMatriculas?: boolean }) {
  // Homolog: foto de 140px, nome e e-mail ao centro e as matrículas numa coluna de 190px à direita
  if (desktop) return <header className="flex items-center gap-4 rounded-xl bg-[var(--edu-p-600)] p-5 text-white">
    <img src={avatar} alt={`Foto de ${nome}`} className="size-[140px] shrink-0 rounded-full object-cover" />
    <div className="flex min-w-0 flex-1 flex-col"><h1 className="text-[22px] leading-7 !font-normal !text-white">{nome}</h1><p className="truncate text-sm leading-5 tracking-[0.25px]">{email}</p></div>
    {!semMatriculas && <div className="flex w-[190px] shrink-0 flex-col gap-3 self-start">
      <div className="flex flex-col gap-1">
        <p className="text-xs leading-4 tracking-[0.4px]">Matrículas</p>
        {estado === 'carregando' && <div className="flex flex-col gap-2" role="status" aria-label="Carregando matrículas">{[0, 1].map((i) => <Skeleton key={i} className="h-[52px] w-full rounded-lg bg-black/10" />)}</div>}
        {estado === 'erro' && <p role="alert" className="rounded-lg bg-black/10 p-2 text-xs leading-4 tracking-[0.4px]">Não foi possível carregar as matrículas</p>}
        {estado === 'ok' && <div className="flex flex-col gap-2">{matriculas.map((m) => <CartaoMatricula key={m.numero} curso={m.curso} matricula={m.numero} />)}</div>}
      </div>
    </div>}
  </header>
  return <header className="flex flex-col items-center gap-3 bg-[var(--edu-p-600)] px-4 pt-5 pb-4 text-white">
    <img src={avatar} alt={`Foto de ${nome}`} className="size-[120px] rounded-full object-cover" />
    <div className="flex w-full flex-col items-center">
      <h1 className="text-[22px] leading-7 !font-normal !text-white">{nome}</h1>
      <p className="text-sm leading-5 tracking-[0.25px]">{email}</p>
    </div>
    {!semMatriculas && <div className="flex w-full flex-col gap-1">
      <p className="text-xs leading-4 tracking-[0.4px]">Matrículas </p>
      {estado === 'carregando' && <div className="flex gap-2" role="status" aria-label="Carregando matrículas">{[0, 1].map((i) => <Skeleton key={i} className="h-[52px] flex-1 rounded-lg bg-black/10" />)}</div>}
      {estado === 'erro' && <p role="alert" className="rounded-lg bg-black/10 p-2 text-xs leading-4 tracking-[0.4px]">Não foi possível carregar as matrículas</p>}
      {estado === 'ok' && <div className="flex gap-2">{matriculas.map((m) => <CartaoMatricula key={m.numero} curso={m.curso} matricula={m.numero} />)}</div>}
    </div>}
  </header>
}

export function GrupoLinks({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-4 rounded-2xl bg-white px-4 py-3">{children}</div>
}
export type LinkPerfil = { id: string; rotulo: string; icone: ReactNode; onClick?: () => void }
export function LinksPerfil({ links }: { links: LinkPerfil[] }) {
  return <GrupoLinks>{links.map((l) => <BotaoLinkPerfil key={l.id} rotulo={l.rotulo} icone={l.icone} onClick={l.onClick} />)}</GrupoLinks>
}

export function InterruptorEduca({ ligado, onChange, rotulo }: { ligado: boolean; onChange: (v: boolean) => void; rotulo: string }) {
  return <SwitchPrimitive.Root checked={ligado} onCheckedChange={onChange} aria-label={rotulo}
    className={cn('relative inline-flex h-8 w-[52px] shrink-0 items-center rounded-full border-2 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]/40', ligado ? 'border-[var(--edu-p-600)] bg-[var(--edu-p-600)]' : 'border-[#757687] bg-[#E1E3E5]')}>
    <SwitchPrimitive.Thumb className={cn('block rounded-full transition-all', ligado ? 'ml-[22px] size-6 bg-white' : 'ml-1.5 size-4 bg-[#757687]')} />
  </SwitchPrimitive.Root>
}
/** Linha do Button_Link_Profile com o interruptor (ex.: Tema escuro). */
export function LinhaInterruptor({ rotulo, icone, ligado, onChange }: { rotulo: string; icone: ReactNode; ligado: boolean; onChange: (v: boolean) => void }) {
  return <div className="flex min-h-8 w-full items-center gap-3 p-0.5">
    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F2F4F6] [&_svg]:size-5">{icone}</span>
    <span className="min-w-0 flex-1 text-sm leading-5 text-[#15161F]">{rotulo}</span>
    <InterruptorEduca ligado={ligado} onChange={onChange} rotulo={rotulo} />
  </div>
}

export function FolhaTexto({ aberto, onFechar, titulo, paragrafos }: { aberto: boolean; onFechar: () => void; titulo: string; paragrafos: string[] }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} rotulo={titulo} className="h-[650px] max-h-[calc(100dvh-var(--safe-top,0px)-8px)]">
    <div className="flex flex-col gap-6 px-4 pt-12 pb-4">
      <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</h2>
      <div className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{paragrafos.map((p, i) => <p key={i}>{p}</p>)}</div>
    </div>
  </FolhaModal>
}

/** Text_Field_Search Type=Fill somente leitura (#F2F4F6, raio 8, padding 8/12): rótulo 12/16 e valor 16/24; sem rótulo,
 *  o valor quebra em várias linhas (ex.: nome do Polo EaD). */
export function CampoLeitura({ rotulo, valor, fim }: { rotulo?: string; valor: string; /** Conteúdo à direita, fora do campo (ex.: ícone do tipo de telefone, 18px). */ fim?: ReactNode }) {
  // Desktop (homolog): campo de 44px com o valor em cinza (somente leitura)
  const desktop = useModoDesktop()
  const campo = <div className={cn("flex min-w-0 flex-1 flex-col justify-center rounded-lg bg-[#F2F4F6] px-3 text-[#15161F]", desktop ? "min-h-11 py-0.5 [&>span:last-child]:text-[#757687]" : "min-h-12 py-2")}>
    {rotulo && <span className="text-xs leading-4 tracking-[0.4px]">{rotulo}</span>}
    <span className={cn('text-base leading-6 tracking-[0.5px]', rotulo && 'truncate')}>{valor}</span>
  </div>
  return fim ? <div className="flex items-center gap-3">{campo}<span className="shrink-0 text-[var(--edu-p-600)]">{fim}</span></div> : campo
}

// ── Contato (7005 sem edição / 7015 com edição, menu Dropdown tipo de telefone 7124) e Alterar senha (7037) ──
const mascara = (url: string) => ({ maskImage: `url("${url}")`, WebkitMaskImage: `url("${url}")`, maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' })
/** Ícone do WhatsApp (exportado do Figma), na cor do texto. */
export function IconeWhatsapp({ className }: { className?: string }) {
  return <span aria-hidden className={cn('inline-block bg-current', className)} style={mascara(imagemWhatsapp)} />
}
export const tiposTelefone = [
  { id: 'Residencial', icone: (c: string) => <IconCasa className={c} /> },
  { id: 'Celular', icone: (c: string) => <IconCelular className={c} /> },
  { id: 'WhatsApp', icone: (c: string) => <IconeWhatsapp className={c} /> },
  { id: 'Recado', icone: (c: string) => <IconRecado className={c} /> },
  { id: 'Trabalho', icone: (c: string) => <IconTrabalho className={c} /> },
  { id: 'Fax', icone: (c: string) => <IconFax className={c} /> },
  { id: 'Estrangeiro', icone: (c: string) => <IconEstrangeiro className={c} /> },
  { id: 'Comercial', icone: (c: string) => <IconComercial className={c} /> },
] as const
export type TipoTelefone = (typeof tiposTelefone)[number]['id']

/** Campo Fill de 48px (272px de largura nas linhas de contato): valor 16/24, editável ou somente leitura. */
function CampoContato({ valor, onChange, rotulo, placeholder, tipo = 'text' }: { valor: string; onChange?: (v: string) => void; rotulo: string; placeholder?: string; tipo?: 'text' | 'email' | 'tel' }) {
  return <span className="flex h-12 min-w-0 flex-1 items-center rounded-lg bg-[#F2F4F6] px-3 py-2">
    {onChange
      ? <input type={tipo} value={valor} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={rotulo} className="w-full bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#8B8B97]" />
      : <span className="truncate text-base leading-6 tracking-[0.5px] text-[#15161F]" aria-label={rotulo}>{valor}</span>}
  </span>
}
/** E-mails com o radio do preferencial (o preferencial ganha "Email preferencial" 12/16 na cor principal embaixo). */
export function ListaEmails({ emails, preferencial, onPreferencial, onEditar }: { emails: string[]; preferencial: number; onPreferencial: (i: number) => void; onEditar?: (i: number, v: string) => void }) {
  const desktop = useModoDesktop()
  return <div role="radiogroup" aria-label="E-mail preferencial" className="flex flex-col gap-4">
    {emails.map((e, i) => <div key={i} className="flex flex-col gap-1">
      <div className="flex items-center gap-6">
        <CampoContato valor={e} rotulo={`E-mail ${i + 1}`} tipo="email" placeholder="Novo e-mail" onChange={onEditar ? (v) => onEditar(i, v) : undefined} />
        <button type="button" role="radio" aria-checked={i === preferencial} aria-label={`Tornar ${e || 'este e-mail'} preferencial`} onClick={() => onPreferencial(i)} className="relative grid size-8 shrink-0 place-items-center rounded-full text-[var(--edu-p-600)] before:absolute before:-inset-1 before:rounded-full active:before:bg-[#15161F]/10">
          {i === preferencial ? <IconRadioSim className="size-6" /> : <IconRadioNao className="size-6 text-[#444655]" />}
        </button>
      </div>
      {i === preferencial && <p className="text-xs leading-4 tracking-[0.4px] text-[var(--edu-p-600)]">{desktop ? 'E-mail preferencial' : 'Email preferencial'}</p>}
    </div>)}
  </div>
}
/** Telefones: campo e, à direita, o ícone do tipo com a seta que abre o menu de tipos (Dropdown #EDEFF1, raio 4). */
export function ListaTelefones({ telefones, onTipo, onEditar }: { telefones: { numero: string; tipo: TipoTelefone }[]; onTipo: (i: number, t: TipoTelefone) => void; onEditar?: (i: number, v: string) => void }) {
  const semSeta = useModoDesktop() && !onEditar // homolog: somente leitura, só o ícone do tipo
  const [aberto, setAberto] = useState<number | undefined>()
  const caixa = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (aberto === undefined) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(undefined) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  return <div ref={caixa} className="flex flex-col gap-4">
    {telefones.map((t, i) => { const tipo = tiposTelefone.find((x) => x.id === t.tipo) ?? tiposTelefone[1]; return <div key={i} className="relative flex items-center gap-3">
      <CampoContato valor={t.numero} rotulo={`Telefone ${i + 1}`} tipo="tel" placeholder="Novo telefone" onChange={onEditar ? (v) => onEditar(i, v) : undefined} />
      <button type="button" aria-haspopup="listbox" aria-expanded={aberto === i} aria-label={`Tipo do telefone: ${t.tipo}`} onClick={() => setAberto(aberto === i ? undefined : i)} className="flex h-[30px] w-11 shrink-0 items-center text-[var(--edu-p-600)]">
        {tipo.icone('size-[18px]')}{!semSeta && <IconSeta className="-ml-1 size-[30px] text-[#444655]" />}
      </button>
      {aberto === i && <ul role="listbox" aria-label="Tipo de telefone" className="absolute top-full right-0 z-20 mt-1 w-[200px] rounded bg-[#EDEFF1] py-2 shadow-(--edu-elevacao-2)">
        {tiposTelefone.map((x) => <li key={x.id}><button type="button" role="option" aria-selected={x.id === t.tipo} onClick={() => { onTipo(i, x.id); setAberto(undefined) }} className="flex h-10 w-full items-center gap-3 px-3 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#15161F]/[0.08]">{x.icone('size-6 text-[#444655]')}{x.id}</button></li>)}
      </ul>}
    </div> })}
  </div>
}
/** Link "Adicionar e-mail" / "Adicionar telefone" (Buttons text): + e rótulo 14/20 Medium na cor principal. */
export function BotaoAdicionar({ rotulo, onClick }: { rotulo: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="flex h-5 w-fit items-center gap-1 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)]"><IconMais className="size-[18px]" aria-hidden />{rotulo}</button>
}

/** Campo de senha Fill (48px): rótulo 16/24 enquanto vazio; mostrar/ocultar a senha. */
export function CampoSenha({ rotulo, valor, onChange, erro, autoComplete = 'new-password' }: { rotulo: string; valor: string; onChange: (v: string) => void; /** Mensagem de erro abaixo do campo (contorno e texto vermelhos). */ erro?: string; autoComplete?: string }) {
  const [ver, setVer] = useState(false)
  return <div className="flex flex-col gap-1"><label className={cn('flex h-12 items-center gap-3 rounded-lg bg-[#F2F4F6] px-3 py-2', erro && 'border border-[#D41F1F]')}>
    <span className="flex min-w-0 flex-1 flex-col">
      {valor && <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span>}
      <input type={ver ? 'text' : 'password'} value={valor} onChange={(e) => onChange(e.target.value)} placeholder={rotulo} aria-label={rotulo} autoComplete={autoComplete} aria-invalid={!!erro || undefined} className="w-full bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#15161F]" />
    </span>
    {valor && <button type="button" onClick={() => setVer((v) => !v)} aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'} className="grid size-6 shrink-0 place-items-center text-[#444655]">{ver ? <IconOcultar className="size-6" /> : <IconVer className="size-6" />}</button>}
  </label>{erro && <p role="alert" className="text-xs leading-4 tracking-[0.4px] text-[#D41F1F]">{erro}</p>}</div>
}
export const regrasSenha = [
  { rotulo: '8 caracteres ou mais', ok: (s: string) => s.length >= 8 },
  { rotulo: 'Letras maiúsculas e minúsculas', ok: (s: string) => /[a-z]/.test(s) && /[A-Z]/.test(s) },
  { rotulo: 'Pelo menos um número', ok: (s: string) => /\d/.test(s) },
  { rotulo: 'Não pode conter acentos', ok: (s: string) => s.length > 0 && !/[\u00C0-\u017F]/.test(s) },
]
/** "Sua senha deve conter": marcador (brightness_1) cinza; cada regra cumprida fica verde com check. */
export function RegrasSenha({ senha, comErro }: { senha: string; /** Depois de tentar salvar: as regras não cumpridas ficam vermelhas, como no Figma de Alterar senha com erro. */ comErro?: boolean }) {
  return <div className="flex flex-col gap-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]">
    <p>Sua senha deve conter</p>
    <ul className="flex flex-col gap-2">{regrasSenha.map((r) => { const ok = r.ok(senha); return <li key={r.rotulo} className={cn('flex items-center gap-2', ok && 'text-[#27862C]', !ok && comErro && 'text-[#D41F1F]')}>
      {ok ? <IconOk className="size-[18px]" aria-label="cumprida" /> : comErro ? <IconRegraErro className="size-[18px] text-[#D41F1F]" aria-hidden /> : <IconPonto className="size-[18px] text-[#8B8B97]" aria-hidden />}{r.rotulo}
    </li> })}</ul>
  </div>
}