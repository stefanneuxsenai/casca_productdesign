import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Marca } from '../marca/marca'
import simbolo from '../marca/svg/simbolo-espaco-estudante.svg'
import { AvatarEdu } from './avatar'
import IconSair from '~icons/material-symbols/logout-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconTelefone from '~icons/material-symbols/call-rounded'
import IconLocal from '~icons/material-symbols/location-on-rounded'
// Navegação desktop do EducaUI (Figma Nav/Navigation).
//   NavTopoEE       = Nav_HomeEE_Top_Desktop + Nav_TopEE_Item: barra de 67px na cor do perfil (`--edu-p-600`, vem do `data-tema`), símbolo à esquerda,
//                     itens centrais (ícone 20 e rótulo 12; o ativo é uma pílula branca com o ícone na cor da barra; `aviso` = ponto vermelho),
//                     à direita avatar de 40px, com `usuario.nome` (16 Bold), "Perfil: …" opcional e o botão sair.
//                     Como no app real: `iconeAtivo` (ícone preenchido) no item ativo e `icone` (contorno) nos demais; o logo chama `onLogo`
//                     (Home) e o avatar chama `usuario.onClick` (Perfil).
//   NavTopoED       = Nav_HomeED_Top_Desktop + Nav_TopED_Item: barra branca com linha embaixo, itens com ícone e rótulo 12 Bold (ativo azul sobre #F2F4F6,
//                     inativo #8B8B97) e o avatar rosa à direita.
//   RodapeInstitucional = Footer: variante na cor do perfil (`--edu-p-600`) ou clara, SESI e SENAI com redes, endereço, links e copyright.
export type ItemTopo = { id: string; rotulo: string; icone: ReactNode; iconeAtivo?: ReactNode; aviso?: boolean }
export function NavTopoEE({ itens, ativo, onSelect, usuario, onSair, onLogo, className }: {
  itens: ItemTopo[]
  ativo: string
  onSelect: (id: string) => void
  usuario?: { nome?: string; src?: string; perfil?: string; onPerfil?: () => void; /** Substitui o texto "Perfil: …" por um seletor próprio (Administrador). */ seletorPerfil?: ReactNode; onClick?: () => void }
  onSair?: () => void
  onLogo?: () => void
  className?: string
}) {
  return <header className={cn('flex h-[67px] shrink-0 items-center gap-6 px-8 text-white', 'bg-[var(--edu-p-600)]', className)}>
    {onLogo ? <button type="button" onClick={onLogo} aria-label="Ir para o início" className="shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white"><img src={simbolo} alt="" className="h-8 w-[31px] brightness-0 invert" /></button>
      : <img src={simbolo} alt="Espaço do Estudante" className="h-8 w-[31px] shrink-0 brightness-0 invert" />}
    <nav aria-label="Navegação principal" className="flex flex-1 items-center justify-center gap-5">
      {itens.map((i) => {
        const sel = i.id === ativo
        return <button key={i.id} type="button" aria-current={sel ? 'page' : undefined} onClick={() => onSelect(i.id)} className="group flex min-w-14 flex-col items-center gap-0.5 text-xs leading-4 outline-none">
          <span className={cn('relative grid h-8 w-12 place-items-center rounded-full transition-colors group-hover:bg-white/15 group-focus-visible:bg-white/20 group-active:bg-white/25 [&_svg]:size-5', sel && 'bg-white text-[var(--edu-p-600)] group-hover:bg-white')}>
            {sel && i.iconeAtivo ? i.iconeAtivo : i.icone}
            {i.aviso && <span aria-label="Novidades" className="absolute top-1 right-3 size-1.5 rounded-full bg-[#D41F1F]" />}
          </span>
          <span>{i.rotulo}</span>
        </button>
      })}
    </nav>
    <div className="flex shrink-0 items-center gap-3">
      {usuario?.nome && <div className="text-right"><p className="text-base leading-6 font-bold">{usuario.nome}</p>
        {usuario.seletorPerfil}{!usuario.seletorPerfil && usuario.perfil && <button type="button" onClick={usuario.onPerfil} className="flex items-center text-xs leading-4 text-white/90">Perfil: {usuario.perfil}<IconSeta className="size-4" /></button>}</div>}
      {usuario?.onClick ? <button type="button" onClick={usuario.onClick} aria-label="Abrir perfil" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"><AvatarEdu tamanho="md" tipo={usuario.src ? 'imagem' : 'usuario'} src={usuario.src} borda /></button>
        : <AvatarEdu tamanho="md" tipo={usuario?.src ? 'imagem' : 'usuario'} src={usuario?.src} borda />}
      {onSair && <button type="button" aria-label="Sair" onClick={onSair} className="grid size-10 place-items-center rounded-full bg-white text-[var(--edu-p-600)]"><IconSair className="size-5" /></button>}
    </div>
  </header>
}
function Pinwheel({ className }: { className?: string }) {
  return <svg viewBox="0 0 32 32" aria-hidden className={className}><path d="M16 16V2a14 14 0 0 1 14 14z" fill="#D7382E" /><path d="M16 16h14a14 14 0 0 1-14 14z" fill="#27A24A" /><path d="M16 16v14A14 14 0 0 1 2 16z" fill="#F0B429" /><path d="M16 16H2A14 14 0 0 1 16 2z" fill="#14B8C8" /></svg>
}
export function NavTopoED({ itens, ativo, onSelect, onPerfil, className }: { itens: ItemTopo[]; ativo: string; onSelect: (id: string) => void; onPerfil?: () => void; className?: string }) {
  return <header className={cn('flex h-[62px] shrink-0 items-center gap-6 border-b border-[#E1E7F8] bg-white px-8', className)}>
    <Pinwheel className="size-8 shrink-0" />
    <nav aria-label="Navegação principal" className="flex flex-1 items-center justify-center gap-6">
      {itens.map((i) => {
        const sel = i.id === ativo
        return <button key={i.id} type="button" aria-current={sel ? 'page' : undefined} onClick={() => onSelect(i.id)}
          className={cn('relative flex min-w-[104px] flex-col items-center gap-0.5 rounded-lg px-4 py-1.5 text-xs leading-4 font-bold transition-colors hover:bg-[#F2F4F6]', sel ? 'bg-[#F2F4F6] text-[var(--edu-p-600)]' : 'text-[#8B8B97]')}>
          <span className="[&_svg]:size-6">{i.icone}</span>{i.rotulo}
          {i.aviso && <span aria-label="Novidades" className="absolute top-1.5 right-7 size-1.5 rounded-full bg-[#D41F1F]" />}
        </button>
      })}
    </nav>
    <button type="button" aria-label="Perfil" onClick={onPerfil} className="grid size-10 place-items-center rounded-full bg-[#F9E0F1] text-[#F86EAB]"><IconPessoa className="size-6" /></button>
  </header>
}
const redes = [
  { nome: 'Instagram', d: <><rect x="6" y="6" width="12" height="12" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="16" cy="8" r="0.9" fill="currentColor" /></> },
  { nome: 'Facebook', d: <path d="M13.2 19v-6h2l.4-2.4h-2.4V9.2c0-.7.3-1.2 1.3-1.2h1.2V6c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.6H8.8V13h2.1v6z" fill="currentColor" /> },
  { nome: 'LinkedIn', d: <path d="M7 10h2.2v7H7zm1.1-3.2a1.3 1.3 0 1 1 0 2.600 1.300 1.300 0 0 1 0-2.600zM10.800 10h2.100v1c.4-.7 1.200-1.200 2.300-1.200 2.200 0 2.800 1.400 2.800 3.300V17h-2.200v-3.600c0-.9-.1-1.700-1.200-1.700s-1.300.8-1.300 1.700V17h-2.200z" fill="currentColor" /> },
  { nome: 'YouTube', d: <><rect x="5" y="7.5" width="14" height="9" rx="2.800" fill="none" stroke="currentColor" strokeWidth="1.800" /><path d="M10.700 10.200v3.600l3.200-1.800z" fill="currentColor" /></> },
]
// Links das redes (app real, home_footer.dart), na ordem Instagram, Facebook, LinkedIn, YouTube.
const linksRedes = {
  sesi: ['https://www.instagram.com/sesi.sc/', 'http://www.facebook.com/SESIsc', 'http://www.linkedin.com/company/sesi-servi-o-social-da-ind-stria-sc', 'https://www.youtube.com/user/sesisantacatarina'],
  senai: ['https://www.instagram.com/senai.sc/', 'https://m.facebook.com/senaisc', 'https://www.linkedin.com/school/senai-sc/', 'https://www.youtube.com/user/senaiconhecimento'],
}
function Redes({ claro, marca }: { claro?: boolean; marca: 'sesi' | 'senai' }) {
  return <span className="flex items-center gap-2">{redes.map((r, i) => <a key={r.nome} href={linksRedes[marca][i]} target="_blank" rel="noreferrer" aria-label={`${r.nome} do ${marca.toUpperCase()}`} className={cn('grid size-6 place-items-center rounded-full transition-opacity hover:opacity-80', claro ? 'bg-[#ABAAB4] text-white' : 'bg-white text-[var(--edu-p-600)]')}><svg viewBox="0 0 24 24" className="size-6" aria-hidden>{r.d}</svg></a>)}</span>
}
export function RodapeInstitucional({ variante = 'azul', ano = new Date().getFullYear(), className }: { variante?: 'azul' | 'claro'; ano?: number; className?: string }) {
  const azul = variante === 'azul'
  return <footer className={cn('px-[100px] pt-10 pb-8', azul ? 'bg-[var(--edu-p-600)] text-white' : 'bg-white text-[#15161F]', className)}>
    <div className="flex items-start justify-between gap-10">
      <div className="flex flex-col gap-4">
        {(['sesi', 'senai'] as const).map((m) => <div key={m} className="flex items-center gap-3"><span className={cn(!azul && 'opacity-60 grayscale')}><Marca nome={m} cor={azul ? 'branco' : 'preto'} altura={28} /></span><Redes claro={!azul} marca={m} /></div>)}
      </div>
      <div className="w-[570px] max-w-full space-y-3 text-sm leading-5">
        <p className="text-base leading-6 font-medium">Federação das Indústrias do Estado de Santa Catarina Departamento Regional</p>
        <p className="flex items-center gap-3"><IconLocal className={cn('size-5', !azul && 'text-[#ABAAB4]')} />Rod. Admar Gonzaga, 2765 - Florianópolis/SC - 88034-001</p>
        <p className="flex items-center gap-3"><IconTelefone className={cn('size-5', !azul && 'text-[#ABAAB4]')} />(48) 3231 4100</p>
      </div>
    </div>
    <div className={cn('mt-8 flex items-center justify-between border-t pt-5 text-sm leading-5', azul ? 'border-white/20 text-white/60' : 'border-[#E1E7F8] text-[#ABAAB4]')}>
      <span className="flex gap-10"><a href="#privacidade" className="uppercase">Política de privacidade</a><a href="#termos" className="uppercase">Termos de uso</a></span>
      <span>Copyright © {ano} • SESI SENAI</span>
    </div>
  </footer>
}
