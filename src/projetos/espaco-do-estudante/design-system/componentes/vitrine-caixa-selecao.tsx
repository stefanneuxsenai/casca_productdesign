import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { CaixaSelecao } from './caixa-selecao'
const tipos = [
  { rotulo: 'Selected', marcado: true },
  { rotulo: 'Indeterminate', marcado: false, parcial: true },
  { rotulo: 'Unselected', marcado: false },
]
export function VitrineCaixaSelecao() {
  const [a, setA] = useState(false)
  return <div className="space-y-6">
    <Bloco titulo="CaixaSelecao (Checkboxes)" nota="18px, raio 2; passe o mouse, use Tab ou clique para ver a camada de estado de 40px; desabilitada a 38%">
      <div className="space-y-3 rounded-xl bg-white p-6 text-sm text-[#15161F]">
        {[false, true].map((erro) => tipos.map((t) => <div key={`${erro}-${t.rotulo}`} className="flex items-center gap-8">
          <span className="w-44">{erro ? 'Error ' : ''}{t.rotulo}</span>
          <CaixaSelecao rotulo={t.rotulo} marcado={t.marcado} parcial={t.parcial} erro={erro} />
          <span className="text-xs text-[#8B8B97]">Enabled</span>
          <CaixaSelecao rotulo={`${t.rotulo} desabilitada`} marcado={t.marcado} parcial={t.parcial} erro={erro} disabled />
          <span className="text-xs text-[#8B8B97]">Disabled</span>
        </div>))}
      </div>
    </Bloco>
    <Bloco titulo="CaixaSelecao interativa" nota="controle pelo `marcado` e `onChange`">
      <label className="flex w-fit items-center gap-3 rounded-xl bg-white p-4 text-[#15161F]"><CaixaSelecao rotulo="Aceito os termos" marcado={a} onChange={setA} /> Aceito os termos</label>
    </Bloco>
  </div>
}
