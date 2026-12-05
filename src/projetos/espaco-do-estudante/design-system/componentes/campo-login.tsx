import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
// CampoLogin (Figma Input_Login): rótulo 16/24, descrição 14 opcional, campo de 16px de raio em #F8FAFC (padding 12/16/12/12,
// ícones de 24px nas pontas, valor 16/24 #444655) e ajuda 14/20 #8B8B97. `erro` troca a ajuda pela mensagem em #D41F1F e
// põe contorno vermelho. Os tipos Filled e Placeholder do Figma são o campo com e sem valor.
export function CampoLogin({ rotulo, descricao, valor, onChange, placeholder, iconeInicio, iconeFim, ajuda, erro, tipo = 'text', autoComplete, className }: {
  rotulo?: string
  descricao?: string
  valor: string
  onChange: (v: string) => void
  placeholder?: string
  iconeInicio?: ReactNode
  iconeFim?: ReactNode
  ajuda?: string
  erro?: string
  tipo?: string
  autoComplete?: string
  className?: string
}) {
  const id = useId()
  return <div className={cn('flex w-[240px] max-w-full flex-col gap-2', className)}>
    {rotulo && <label htmlFor={id} className="text-base leading-6 text-[#15161F]">{rotulo}</label>}
    {descricao && <p className="text-base leading-[22px] text-[#757575]">{descricao}</p>}
    <div className="flex flex-col gap-1">
      <div className={cn('flex items-center gap-2 rounded-2xl bg-[#F8FAFC] py-3 pr-4 pl-3 [&_svg]:size-6 [&_svg]:shrink-0 [&_svg]:text-[#444655]', erro ? 'border border-[#D41F1F]' : 'border border-transparent focus-within:border-[var(--edu-p-600)]')}>
        {iconeInicio}
        <input id={id} type={tipo} value={valor} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={!!erro || undefined} aria-describedby={erro || ajuda ? `${id}-ajuda` : undefined}
          className="min-w-0 flex-1 bg-transparent text-base leading-6 text-[#444655] outline-none placeholder:text-[#8B8B97]" />
        {iconeFim}
      </div>
      {(erro || ajuda) && <p id={`${id}-ajuda`} role={erro ? 'alert' : undefined} className={cn('text-sm leading-5', erro ? 'text-[#D41F1F]' : 'text-[#8B8B97]')}>{erro || ajuda}</p>}
    </div>
  </div>
}
