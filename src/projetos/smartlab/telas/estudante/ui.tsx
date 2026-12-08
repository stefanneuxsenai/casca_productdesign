import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, X } from '../../icones'

// Peças de interface compartilhadas pelas telas do Estudante. Comportamento observado no original
// (docs/smartlab-hml/estudante/telas), com as correções de acessibilidade decididas (D-03).

type Opcao = { valor: string; rotulo: string }

// Seletor em menu (no original, um div sem foco visível; aqui, botão com lista acessível).
export function Seletor({ rotulo, opcoes, valor, placeholder = 'Selecione', onChange, className = '' }: { rotulo: string; opcoes: Opcao[]; valor: string | null; placeholder?: string; onChange: (valor: string) => void; className?: string }) {
  const [aberto, setAberto] = useState(false)
  const [ativo, setAtivo] = useState(0)
  const id = useId()
  const raiz = useRef<HTMLDivElement>(null)
  const lista = useRef<HTMLUListElement>(null)
  const atual = opcoes.find((o) => o.valor === valor)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!raiz.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    lista.current?.focus()
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  const escolher = (o: Opcao) => { onChange(o.valor); setAberto(false) }
  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAtivo((i) => Math.min(opcoes.length - 1, i + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAtivo((i) => Math.max(0, i - 1)) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolher(opcoes[ativo]) }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setAberto(false); (raiz.current?.querySelector('button') as HTMLButtonElement | null)?.focus() }
    else if (e.key === 'Tab') setAberto(false)
  }
  return (
    <div ref={raiz} className={`smartlab-seletor ${className}`} data-component="smartlab-seletor">
      <span className="smartlab-seletor__rotulo" id={`${id}-rotulo`}>{rotulo}</span>
      <button type="button" className="smartlab-seletor__campo" aria-haspopup="listbox" aria-expanded={aberto} aria-labelledby={`${id}-rotulo ${id}-valor`}
        onClick={() => { setAtivo(Math.max(0, opcoes.findIndex((o) => o.valor === valor))); setAberto((a) => !a) }}>
        <span id={`${id}-valor`} className={atual ? '' : 'smartlab-seletor__placeholder'}>{atual?.rotulo ?? placeholder}</span>
        <ChevronDown aria-hidden size={18} className="smartlab-seletor__seta" />
      </button>
      {aberto && (
        <ul ref={lista} className="smartlab-seletor__lista" role="listbox" tabIndex={-1} aria-labelledby={`${id}-rotulo`} aria-activedescendant={`${id}-${ativo}`} onKeyDown={teclas}>
          {opcoes.map((o, i) => (
            <li key={o.valor} id={`${id}-${i}`} role="option" aria-selected={o.valor === valor} className={`smartlab-seletor__opcao${i === ativo ? ' is-ativa' : ''}`}
              onPointerEnter={() => setAtivo(i)} onClick={() => escolher(o)}>{o.rotulo}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Modal. O original não tem botão de fechar e ignora Esc: isso é reproduzido quando `bloqueante`.
// Correções: foco preso dentro do diálogo, foco inicial e retorno do foco (D-03, D-09).
export function Modal({ titulo, aberto, onFechar, bloqueante = false, children, className = '', icone }: { titulo: string; aberto: boolean; onFechar?: () => void; bloqueante?: boolean; children: ReactNode; className?: string; icone?: ReactNode }) {
  const painel = useRef<HTMLDivElement>(null)
  const id = useId()
  useEffect(() => {
    if (!aberto) return
    const anterior = document.activeElement as HTMLElement | null
    const focaveis = () => [...(painel.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])') ?? [])]
    ;(focaveis()[0] ?? painel.current)?.focus()
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !bloqueante) { onFechar?.() }
      if (e.key !== 'Tab') return
      const itens = focaveis(); if (!itens.length) return
      const primeiro = itens[0], ultimo = itens[itens.length - 1]
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus() }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus() }
    }
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('keydown', tecla); anterior?.focus?.() }
  }, [aberto, bloqueante, onFechar])
  if (!aberto) return null
  return (
    <div className="smartlab-modal" data-component="smartlab-modal">
      <div className="smartlab-modal__fundo" onClick={bloqueante ? undefined : onFechar} />
      <div ref={painel} className={`smartlab-modal__painel ${className}`} role="dialog" aria-modal="true" aria-labelledby={`${id}-titulo`} tabIndex={-1}>
        {icone}
        <h3 id={`${id}-titulo`} className="smartlab-modal__titulo">{titulo}</h3>
        {children}
      </div>
    </div>
  )
}

// Gaveta lateral à direita (no original, um "drawer" de 750 px com camada escura atrás).
export function Gaveta({ titulo, aberto, onFechar, children }: { titulo: string; aberto: boolean; onFechar: () => void; children: ReactNode }) {
  const painel = useRef<HTMLDivElement>(null)
  const id = useId()
  useEffect(() => {
    if (!aberto) return
    const anterior = document.activeElement as HTMLElement | null
    painel.current?.querySelector<HTMLElement>('button')?.focus()
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') onFechar() }
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('keydown', tecla); anterior?.focus?.() }
  }, [aberto, onFechar])
  return (
    <div className={`smartlab-gaveta${aberto ? ' is-aberta' : ''}`} aria-hidden={!aberto}>
      <div className="smartlab-gaveta__fundo" onClick={onFechar} />
      <div ref={painel} className="smartlab-gaveta__painel" data-component="smartlab-gaveta" role="dialog" aria-modal="true" aria-labelledby={`${id}-titulo`} inert={!aberto || undefined}>
        <div className="smartlab-gaveta__topo">
          <p id={`${id}-titulo`} className="smartlab-gaveta__titulo">{titulo}</p>
          <button type="button" className="smartlab-gaveta__fechar" aria-label="Fechar" onClick={onFechar}>
            <X aria-hidden size={32} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

// Indicador circular de progresso (svg 100 x 100, traço 8, texto com duas casas decimais).
export function ProgressoCircular({ valor, rotulo }: { valor: number; rotulo: string }) {
  const r = 46, c = 2 * Math.PI * r
  return (
    <svg className="smartlab-progresso" data-component="smartlab-progresso" viewBox="0 0 100 100" width="56" height="56" role="img" aria-label={`Progresso: ${rotulo}`}>
      <circle cx="50" cy="50" r={r} className="smartlab-progresso__trilha" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="50" r={r} className="smartlab-progresso__valor" strokeWidth="8" fill="none" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - valor / 100)} transform="rotate(-90 50 50)" />
      <text x="50" y="50" dominantBaseline="central" textAnchor="middle" className="smartlab-progresso__texto">{rotulo}</text>
    </svg>
  )
}
