import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { Switch } from '@/components/ui/switch'
import { IndicadorPaginasSlider, Slider } from './slider'
import { EsqueletoCardBotoes, EsqueletoCardDescricao, EsqueletoCardMenu, EsqueletoPublicacao } from './esqueletos'
export function VitrineSliderEsqueletoSwitch() {
  const [c, setC] = useState(50)
  const [d, setD] = useState(60)
  const [cen, setCen] = useState(30)
  const [ra, setRa] = useState<[number, number]>([20, 70])
  const [pag, setPag] = useState(0)
  return <div className="space-y-6">
    <Bloco titulo="Slider" nota="continuo, discreto, centrado e intervalo; arraste, clique na trilha ou use as setas, Home, End e PageUp/PageDown; o balão com o valor aparece ao arrastar ou focar">
      <div className="grid max-w-[460px] gap-10 rounded-xl bg-white px-6 pt-16 pb-8">
        <Slider rotulo="Contínuo" tipo="continuo" valor={c} onChange={(v) => setC(v as number)} />
        <Slider rotulo="Discreto" tipo="discreto" valor={d} passo={10} onChange={(v) => setD(v as number)} />
        <Slider rotulo="Centrado" tipo="centrado" min={-50} max={50} valor={cen} onChange={(v) => setCen(v as number)} />
        <Slider rotulo="Intervalo" tipo="intervalo" valor={ra} onChange={(v) => setRa(v as [number, number])} />
        <Slider rotulo="Com indicador fixo" tipo="continuo" indicador="sempre" valor={c} onChange={(v) => setC(v as number)} />
        <Slider rotulo="Desabilitado" tipo="discreto" passo={10} valor={50} desabilitado onChange={() => {}} />
        <Slider rotulo="Intervalo desabilitado" tipo="intervalo" valor={[30, 70]} desabilitado onChange={() => {}} />
      </div>
    </Bloco>
    <Bloco titulo="IndicadorPaginasSlider (Slider_Page_Indicator)" nota="pílulas de página; a ativa em azul">
      <div className="rounded-xl bg-white p-4"><IndicadorPaginasSlider total={3} atual={pag} onSelect={setPag} /></div>
    </Bloco>
    <Bloco titulo="Esqueletos (Skeleton Loader)" nota="Card menu, Cards descrição, Card botões e Concluindo_Publi">
      <div className="flex flex-wrap items-start gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <EsqueletoCardMenu /><EsqueletoCardDescricao /><EsqueletoCardBotoes /><div className="rounded-2xl bg-[#EDEFF1] p-6"><EsqueletoPublicacao /></div>
      </div>
    </Bloco>
    <Bloco titulo="Switch" nota="com e sem ícone no marcador (prop `icone`); passe o mouse, use Tab ou segure o clique para ver a camada de estado e o marcador maior">
      <div className="flex flex-wrap items-center gap-10 rounded-xl bg-white p-6">
        <Switch defaultChecked aria-label="Ligado" /><Switch aria-label="Desligado" /><Switch icone defaultChecked aria-label="Ligado com ícone" /><Switch icone aria-label="Desligado com ícone" />
        <Switch defaultChecked disabled aria-label="Ligado desabilitado" /><Switch icone disabled aria-label="Desligado desabilitado" />
      </div>
    </Bloco>
  </div>
}
