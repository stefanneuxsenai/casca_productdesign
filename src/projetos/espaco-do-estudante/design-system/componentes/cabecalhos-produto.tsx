import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { Etiqueta } from './desempenho-conteudo'
import IconAjuda from '~icons/material-symbols/chat-rounded'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconCurso from '~icons/material-symbols/school-rounded'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconAviso from '~icons/material-symbols/campaign-rounded'
import IconExpandir from '~icons/material-symbols/arrow-drop-down-rounded'
import IconTrocar from '~icons/material-symbols/unfold-more-rounded'
import IconGrupo from '~icons/material-symbols/groups-rounded'
// Cabeçalhos de página do produto (Figma Nav/Headers). Cor do perfil via `--edu-p-600` (data-tema); o prop `tema` ficou só por compatibilidade.
//   CabecalhoHomeMobile        = Header_Home_Mobile: avatar, nome 22 Bold, chip "Matrícula: … ▾", Ajuda, busca, atalhos em pílulas e aviso com pontos; `simples` = nome, Sair e aviso.
//   CabecalhoPerfil            = Header_Perfil: avatar de 74px centralizado (ou ao lado), nome 16, e-mail 12, tag do perfil e cartões de matrícula.
//   CabecalhoRequerimento      = Header_Requirement e DesktopHeader_Requirement: título 22 Bold, código com copiar, tipo e matrícula (ícones #F9E0F1),
//                                situação, valor com "Ver boleto" ou aviso laranja e abas Geral e Mensagens (ponto vermelho).
//   CabecalhoMensagem          = HeaderMobile/Desktop_message e authorizations: busca em pílula, "Todas turmas", abas, ação e busca ativa com Cancelar.
//   CabecalhoDependentes       = Header_Dependentes: faixa verde com os dependentes (o ativo com anel branco, os outros esmaecidos); `desktop` aumenta os avatares.
//   TrocarDependente           = Change_Dependents e Perfil_Type_Select: avatar com setas de troca; `AvatarPerfilSeletor` = Perfil_Seleção.
//   CabecalhoDesempenhoDesktop = DesktopHeader_Course_Performance_Info: situação, curso 22 Bold, linhas com ícone, abas e link opcional.
//   CabecalhoHomeDesktop       = Headers_Home_Desktop: boas-vindas 36, usuário, "Acessar" e as últimas notificações.
const cor = { estudante: 'var(--edu-p-600)', responsavel: 'var(--edu-p-600)' } as const
export type TemaCabecalho = keyof typeof cor
export type AtalhoCabecalho = { id: string; rotulo: string; icone: ReactNode }
export function CabecalhoHomeMobile({ nome, src, matricula, perfil, tema = 'estudante', atalhos = [], aviso, avisoIndice = 0, avisoTotal = 4, busca = 'Não achou algo? Busque aqui!', simples, onAjuda, onBusca, onSair, onAtalho, className }: {
  nome: string; src?: string; matricula?: string; perfil?: string; tema?: TemaCabecalho; atalhos?: AtalhoCabecalho[]; aviso?: string; avisoIndice?: number; avisoTotal?: number; busca?: string
  simples?: boolean; onAjuda?: () => void; onBusca?: () => void; onSair?: () => void; onAtalho?: (id: string) => void; className?: string
}) {
  return <header className={cn('w-[360px] max-w-full rounded-b-3xl px-3 pt-4 pb-3 text-white', className)} style={{ background: cor[tema] }}>
    <div className="flex items-start gap-2">
      <AvatarEdu tamanho="md" tipo={src ? 'imagem' : 'usuario'} src={src} borda />
      <div className="min-w-0 flex-1"><p className="truncate text-[22px] leading-7 font-bold">{nome}</p>
        {matricula && !simples && <span className="mt-0.5 inline-flex items-center rounded-full bg-black/20 pr-1 pl-2 text-[10px] leading-4">{matricula}<IconSeta className="size-4" /></span>}</div>
      {simples ? <button type="button" onClick={onSair} className="text-xs leading-4">Sair</button>
        : <div className="flex flex-col items-end gap-1"><button type="button" onClick={onAjuda} className="flex items-center gap-1 text-xs leading-4">Ajuda <IconAjuda className="size-4" /></button>{perfil && <span className="flex items-center text-[10px] leading-4">{perfil}<IconSeta className="size-4" /></span>}</div>}
    </div>
    {!simples && <button type="button" onClick={onBusca} className="mt-4 flex h-8 w-full items-center gap-2 rounded-full bg-black/20 px-3 text-left text-xs leading-4 text-white/80"><IconBusca className="size-4 text-white" />{busca}</button>}
    {!simples && atalhos.length > 0 && <div className="mt-3 grid grid-cols-4 gap-2">{atalhos.map((a) => <button key={a.id} type="button" onClick={() => onAtalho?.(a.id)} className="flex flex-col items-center gap-1 text-[10px] leading-3 font-medium"><span className="grid h-8 w-full place-items-center rounded-full bg-white/10 [&_svg]:size-5">{a.icone}</span>{a.rotulo}</button>)}</div>}
    {aviso && <><div className="mt-3 flex items-center gap-2 rounded-lg bg-black/20 p-2 text-xs leading-4"><span className="grid size-8 shrink-0 place-items-center rounded bg-white/15"><IconAviso className="size-5" /></span>{aviso}</div>
      <div className="mt-2 flex justify-center gap-1" aria-hidden>{Array.from({ length: avisoTotal }, (_, i) => <span key={i} className={cn('size-1.5 rounded-full', i === avisoIndice ? 'bg-white' : 'bg-white/40')} />)}</div></>}
  </header>
}
export function CabecalhoPerfil({ nome, email, src, perfil, tag, matriculas = [], layout = 'vertical', className }: {
  nome: string; email: string; src?: string; perfil?: string; tag?: string; matriculas?: { curso: string; codigo: string }[]; layout?: 'vertical' | 'horizontal'; className?: string
}) {
  const horizontal = layout === 'horizontal'
  return <header className={cn('flex rounded-xl bg-[var(--edu-p-600)] p-4 text-white', horizontal ? 'items-start gap-4' : 'flex-col items-center gap-1 text-center', className)}>
    {perfil && !horizontal && <button type="button" className="ml-auto flex items-center text-[10px] leading-4">Perfil: {perfil}<IconSeta className="size-4" /></button>}
    <AvatarEdu tamanho="lg" tipo={src ? 'imagem' : 'usuario'} src={src} borda />
    <div className={cn(horizontal && 'flex-1')}><p className="text-base leading-6">{nome}</p><p className="text-xs leading-4">{email}</p>{tag && <span className="mt-2 inline-block rounded-full bg-white px-2 text-[10px] leading-4 text-[var(--edu-p-600)]">{tag}</span>}</div>
    {matriculas.length > 0 && <div className={cn('grid gap-2', horizontal ? 'w-[260px]' : 'w-full grid-cols-2 text-left')}>{!horizontal && <p className="col-span-2 text-xs leading-4">Matrículas</p>}
      {matriculas.map((m) => <div key={m.codigo} className="rounded bg-black/20 p-1.5 text-[10px] leading-4"><p className="truncate font-bold">{m.curso}</p><p className="flex items-center gap-1">{m.codigo}<IconCopiar className="size-3" /></p></div>)}</div>}
  </header>
}
function LinhaIcone({ icone, children, escuro }: { icone: ReactNode; children: ReactNode; escuro?: boolean }) {
  return <p className={cn('flex items-center gap-2 text-sm leading-5', escuro ? 'text-white' : 'text-[#15161F]')}><span className={cn('grid size-6 shrink-0 place-items-center rounded-full [&_svg]:size-4', escuro ? 'bg-white text-[var(--edu-p-600)]' : 'bg-[#F9E0F1] text-[#F86EAB]')}>{icone}</span>{children}</p>
}
function Abas({ abas, aba, onAba, escuro, pontos }: { abas: string[]; aba: string; onAba: (a: string) => void; escuro?: boolean; pontos?: string[] }) {
  return <div role="tablist" className="flex gap-6">{abas.map((a) => <button key={a} type="button" role="tab" aria-selected={a === aba} onClick={() => onAba(a)}
    className={cn('relative flex items-center gap-1 pb-2 text-sm leading-5 whitespace-nowrap', a === aba ? (escuro ? 'font-medium text-white' : 'font-medium text-[var(--edu-p-600)]') : escuro ? 'text-white/70' : 'text-[#444655]')}>{a}
    {pontos?.includes(a) && <span aria-label="Novidades" className="size-1.5 rounded-full bg-[#D41F1F]" />}
    {a === aba && <span className={cn('absolute inset-x-0 bottom-0 mx-auto h-1 w-8 rounded-t-full', escuro ? 'bg-white' : 'bg-[var(--edu-p-600)]')} />}</button>)}</div>
}
export function CabecalhoRequerimento({ modo = 'mobile', titulo, codigo, tipo, matricula, status, valor, avisoBoleto, abas = ['Geral', 'Mensagens'], aba, onAba, mensagensNovas, className }: {
  modo?: 'mobile' | 'desktop'; titulo: string; codigo: string; tipo: string; matricula: string; status: { rotulo: string; data: string }[]; valor?: { texto: string; onBoleto?: () => void; indisponivel?: boolean }
  avisoBoleto?: { titulo: string; texto: string }; abas?: string[]; aba: string; onAba: (a: string) => void; mensagensNovas?: boolean; className?: string
}) {
  const escuro = modo === 'mobile'
  return <header className={cn('flex flex-col gap-3 p-4', escuro ? 'w-[360px] max-w-full bg-[var(--edu-p-600)] pt-14 text-white' : 'bg-white', className)}>
    <h1 className={cn('text-[22px] leading-7 !font-bold', escuro ? '!text-white' : '!text-[#15161F]')}>{titulo}</h1>
    <div className={cn('flex gap-4', escuro ? 'flex-col gap-2' : 'flex-wrap items-center')}>
      <LinhaIcone escuro={escuro} icone={<IconInfo />}>Código: {codigo}<IconCopiar className="size-4" aria-hidden /></LinhaIcone>
      <LinhaIcone escuro={escuro} icone={<IconCurso />}>{tipo}</LinhaIcone>
      <LinhaIcone escuro={escuro} icone={<IconPessoa />}>Matrícula: {matricula}</LinhaIcone>
    </div>
    <div className={cn('flex items-start gap-2', !escuro && 'rounded-xl border border-[#E1E7F8] p-3')}>
      <ol className="flex flex-1 flex-col gap-1.5">{status.map((s, i) => <li key={i} className="flex items-center gap-2 text-xs leading-4"><span className={cn('size-5 shrink-0 rounded-full', i === 0 ? 'border border-[#F86EAB] bg-white' : 'bg-[#F86EAB]')} /><span className="font-bold">{s.rotulo}</span><span className="text-[11px] opacity-80">{s.data}</span></li>)}</ol>
      <span className={cn('grid size-8 place-items-center rounded-full', escuro ? 'bg-white text-[var(--edu-p-600)]' : 'border border-[#E1E7F8] text-[#15161F]')}><IconExpandir className="size-5" /></span>
    </div>
    {valor && <div className={cn('flex items-center justify-between rounded-lg px-3 py-2', escuro ? 'bg-white text-[#15161F]' : 'bg-[#F2F4F6]')}><span><span className="block text-xs leading-4 text-[#8B8B97]">Valor</span><span className="text-base leading-6">{valor.texto}</span></span>
      {valor.indisponivel ? <span className="text-sm text-[#8B8B97]">Boleto indisponível</span> : <button type="button" onClick={valor.onBoleto} className="text-sm leading-5 font-medium text-[var(--edu-p-600)]">Ver boleto</button>}</div>}
    {avisoBoleto && <div className="rounded-lg bg-[#FFE8CD] p-3 text-xs leading-4 text-[#15161F]"><p className="font-bold">{avisoBoleto.titulo}</p><p>{avisoBoleto.texto}</p></div>}
    <div className="px-2 pt-1"><Abas abas={abas} aba={aba} onAba={onAba} escuro={escuro} pontos={mensagensNovas ? [abas[1]] : undefined} /></div>
  </header>
}
export function CabecalhoMensagem({ busca = 'Buscar ou iniciar conversa', valor = '', onBusca, buscaAtiva, onCancelar, turma, abas, aba, onAba, acao, disponibilidade, escuro, className }: {
  busca?: string; valor?: string; onBusca?: (v: string) => void; buscaAtiva?: boolean; onCancelar?: () => void; turma?: string; abas?: string[]; aba?: string; onAba?: (a: string) => void; acao?: { rotulo: string; onClick?: () => void }; disponibilidade?: string; escuro?: boolean; className?: string
}) {
  return <header className={cn('flex w-[400px] max-w-full flex-col gap-3 p-4', escuro ? 'bg-[#F2F4F6]' : 'bg-white', className)}>
    {disponibilidade && <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E1E7F8] px-2 py-1 text-xs leading-4"><span className="size-2 rounded-full bg-[#27862C]" />{disponibilidade}<IconSeta className="size-4" /></span>}
    <div className="flex items-center gap-3"><label className={cn('flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full px-3', escuro ? 'bg-white' : 'bg-[#EAEFF3]')}><IconBusca className="size-5 text-[var(--edu-p-600)]" />
      <input value={valor} onChange={(e) => onBusca?.(e.target.value)} placeholder={busca} aria-label={busca} className="min-w-0 flex-1 bg-transparent text-base leading-6 text-[#15161F] outline-none placeholder:text-[#444655]" /></label>
      {buscaAtiva && <button type="button" onClick={onCancelar} className="text-sm leading-5 font-medium text-[var(--edu-p-600)]">Cancelar</button>}</div>
    {(turma || acao) && <div className="flex items-center justify-between">{turma && <button type="button" className="flex items-center text-base leading-6 font-medium text-[#15161F]">{turma}<IconSeta className="size-6" /></button>}
      {acao && <button type="button" onClick={acao.onClick} className="h-9 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium text-[var(--edu-p-600)]">{acao.rotulo}</button>}</div>}
    {abas && aba && onAba && <Abas abas={abas} aba={aba} onAba={onAba} />}
  </header>
}
export function TrocarDependente({ src, grupo, onClick, rotulo = 'Trocar dependente' }: { src?: string; grupo?: boolean; onClick?: () => void; rotulo?: string }) {
  return <button type="button" aria-label={rotulo} onClick={onClick} className="relative grid size-10 place-items-center">
    {grupo ? <span className="grid size-10 place-items-center rounded-full bg-[#F9E0F1] text-[#F86EAB]"><IconGrupo className="size-6" /></span> : <AvatarEdu tamanho="md" tipo={src ? 'imagem' : 'usuario'} src={src} />}
    <span className="absolute -right-1 -bottom-0.5 grid size-4 place-items-center rounded-full bg-white text-[#444655] shadow"><IconTrocar className="size-3" /></span>
  </button>
}
export function AvatarPerfilSeletor({ selecionado, tamanho = 'sm', src }: { selecionado?: boolean; tamanho?: 'sm' | 'md'; src?: string }) {
  return <span className={cn('inline-grid place-items-center rounded-full', tamanho === 'sm' ? 'size-[52px]' : 'size-[74px]', selecionado ? 'ring-2 ring-[#E1E7F8]' : 'opacity-50')}><AvatarEdu tamanho={tamanho === 'sm' ? 'bg' : 'lg'} tipo={src ? 'imagem' : 'usuario'} src={src} /></span>
}
export function CabecalhoDependentes({ dependentes, ativo, onSelect, desktop, className }: { dependentes: { id: string; nome: string; src?: string }[]; ativo: string; onSelect: (id: string) => void; desktop?: boolean; className?: string }) {
  return <header className={cn('flex items-end justify-center gap-5 bg-[var(--edu-pal-aqua-800)] px-4 pt-14 pb-3 text-white', desktop ? 'rounded-lg pt-8 pb-4' : 'w-[360px] max-w-full rounded-b-3xl', className)}>
    {dependentes.map((d) => { const sel = d.id === ativo; return <button key={d.id} type="button" aria-pressed={sel} onClick={() => onSelect(d.id)} className={cn('flex flex-col items-center gap-1 text-xs leading-4 transition-opacity', sel ? 'opacity-100' : 'opacity-50')}>
      <AvatarEdu tamanho={desktop ? 'xlg' : 'bg'} tipo={d.src ? 'imagem' : 'usuario'} src={d.src} borda={sel} />{d.nome}</button> })}
  </header>
}
export function CabecalhoDesempenhoDesktop({ situacao, curso, linhas, abas, aba, onAba, link, className }: { situacao?: string; curso: string; linhas: { icone: ReactNode; texto: string }[]; abas: string[]; aba: string; onAba: (a: string) => void; link?: { rotulo: string; onClick?: () => void }; className?: string }) {
  return <header className={cn('flex flex-col gap-2 bg-white p-4', className)}>
    <div className="flex items-center justify-between">{situacao ? <Etiqueta esquema="info">{situacao}</Etiqueta> : <span />}{link && <button type="button" onClick={link.onClick} className="text-sm leading-5 text-[var(--edu-p-600)]">{link.rotulo}</button>}</div>
    <h1 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{curso}</h1>
    {linhas.map((l, i) => <LinhaIcone key={i} icone={l.icone}>{l.texto}</LinhaIcone>)}
    {abas.length > 0 && <div className="mt-2 px-2"><Abas abas={abas} aba={aba} onAba={onAba} /></div>}
  </header>
}
export function CabecalhoHomeDesktop({ tema = 'estudante', nome, src, matriculas, atalhos = [], notificacoes, onVerTudo, className }: {
  tema?: TemaCabecalho; nome?: string; src?: string; matriculas?: boolean; atalhos?: AtalhoCabecalho[]; notificacoes: { id: string; texto: string; tempo: string }[]; onVerTudo?: () => void; className?: string
}) {
  return <header className={cn('flex min-h-[172px] items-center justify-between gap-10 rounded-b-[28px] px-[200px] py-8 text-white', className)} style={{ background: cor[tema] }}>
    <div className="flex flex-col gap-4"><h1 className="text-[36px] leading-[44px] !font-medium !text-white">Bem-vindo(a) ao<br />Espaço do Estudante</h1>
      {nome && <div className="flex items-center gap-3"><AvatarEdu tamanho="md" tipo={src ? 'imagem' : 'usuario'} src={src} borda /><div><p className="text-xl leading-7 font-bold">{nome}</p>{matriculas && <p className="flex items-center text-xs leading-4">Minhas Matrículas<IconSeta className="size-4" /></p>}</div></div>}
      {atalhos.length > 0 && <div><p className="text-xs leading-4 font-bold">Acessar</p><div className="mt-2 flex gap-6">{atalhos.map((a) => <span key={a.id} className="flex items-center gap-3 text-xs leading-4"><span className="grid size-10 place-items-center rounded-lg bg-white/15 [&_svg]:size-6">{a.icone}</span>{a.rotulo}</span>)}</div></div>}</div>
    <div className="w-[370px] shrink-0"><div className="mb-2 flex items-center justify-between text-sm leading-5 font-bold">Últimas notificações<button type="button" onClick={onVerTudo} className="text-xs font-medium">Ver tudo</button></div>
      <ul className="flex flex-col gap-2">{notificacoes.map((n) => <li key={n.id} className="flex items-center gap-3 rounded-lg bg-white/15 p-3 text-xs leading-5 font-bold"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F86EAB]"><IconAviso className="size-5" /></span><span className="flex-1">{n.texto}</span><span className="self-start text-[10px] font-normal">{n.tempo}</span></li>)}</ul></div>
  </header>
}
