// Desenho técnico ilustrativo (o original mostra uma imagem do passo; nenhuma imagem é copiada).
export function Desenho({ peca }: { peca: string }) {
  return (
    <svg className="smartlab-desenho" viewBox="0 0 460 318" role="img" aria-label={`Desenho técnico ilustrativo: ${peca}`}>
      <rect width="460" height="318" fill="#f7f9fa" />
      <g fill="none" stroke="#22272a" strokeWidth="2"><rect x="90" y="90" width="230" height="110" /><circle cx="150" cy="145" r="16" /><circle cx="260" cy="145" r="16" /></g>
      <g stroke="#617379" strokeWidth="1" fill="#617379" fontSize="12" fontFamily="inherit">
        <line x1="90" y1="230" x2="320" y2="230" /><line x1="90" y1="222" x2="90" y2="238" /><line x1="320" y1="222" x2="320" y2="238" /><text x="190" y="252" stroke="none">50 mm</text>
        <line x1="350" y1="90" x2="350" y2="200" /><line x1="342" y1="90" x2="358" y2="90" /><line x1="342" y1="200" x2="358" y2="200" /><text x="362" y="150" stroke="none">10 mm</text>
      </g>
      <text x="90" y="60" fontSize="14" fill="#383e41" fontFamily="inherit">{peca}</text>
    </svg>
  )
}
