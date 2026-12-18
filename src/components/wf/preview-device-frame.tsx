import { ChevronLeft, ChevronRight, Lock } from '@/components/icons'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PreviewDeviceFrameProps = {
  children: ReactNode
  device: 'desktop' | 'mobile'
  address?: string
  className?: string
}

// Mesma moldura e barra de navegador da casca de jornadas, para prévias dentro do sistema.
export function PreviewDeviceFrame({ children, device, address = 'protoshell.app', className }: PreviewDeviceFrameProps) {
  if (device === 'mobile') return <div className={cn('mx-auto w-[390px] max-w-full rounded-[2.5rem] bg-[#5b5f66] p-2.5 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.25),inset_0_0_0_1px_rgb(255_255_255/0.12)]', className)}>
    <div className="overflow-hidden rounded-[2rem] bg-background ring-1 ring-black/60">
      <div className="flex h-7 items-center justify-center bg-[#5b5f66]" aria-hidden="true"><span className="h-2 w-20 rounded-full bg-[#303238]" /></div>
      {children}
      <div className="flex h-5 items-center justify-center bg-[#5b5f66]" aria-hidden="true"><span className="h-1 w-24 rounded-full bg-[#303238]" /></div>
    </div>
  </div>

  return <div className={cn('flex min-w-0 flex-col', className)}>
    <div className="flex min-w-0 flex-col rounded-lg border border-neutral-300 bg-background shadow-sm">
      <div className="flex min-w-0 flex-col overflow-hidden rounded-[calc(var(--radius-lg,0.5rem)-1px)]">
        <div className="flex shrink-0 items-center gap-3 border-b border-neutral-200 bg-neutral-100 px-3 py-1.5">
          <div className="flex gap-1.5" aria-hidden="true"><span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" /></div>
          <div className="flex gap-2 text-neutral-400" aria-hidden="true"><ChevronLeft className="size-4" /><ChevronRight className="size-4" /></div>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-3 py-1 text-xs text-neutral-500"><Lock className="size-3 shrink-0" /><span className="truncate">{address}</span></div>
        </div>
        {children}
      </div>
    </div>
  </div>
}
