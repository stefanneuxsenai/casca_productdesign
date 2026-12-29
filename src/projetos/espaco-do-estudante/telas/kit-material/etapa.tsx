import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { modoMobile } from '@/hooks/use-mobile'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
import { PassosKit } from '../../design-system/componentes/kit-material'
import { EtapaGaveta } from '../etapa-gaveta'
import { rotasEstudante } from '../rotas-estudante'
import KitMaterial from './kit-material'
import { encerrarCompraKit } from './compra-estado'
// Etapa do passo a passo da compra de Kit Material: TelaMobile no mobile; no Desktop, gaveta de 570 sobre a lista de Comprar Material
// (Figma "KIT MATERIAIS - Compra 1/2…" 98911:128116…). Cabeçalho: no Desktop "Kit Material" à esquerda e o X cinza (Header_ModalSheet,
// 98066:109634); no Mobile a ação à esquerda (Cancelar no passo 1, Voltar depois) e o título "Comprar Material" ao centro. Ver ../etapa-gaveta.tsx.
// Sem `passo` (Visualizar compra) o cabeçalho não leva os 3 passos e, no Mobile, vira "Voltar" + "Detalhes da compra" (98941:196931).
export function EtapaKit({ passo, comPassos, rotuloEsquerda, onEsquerda, rodape, children }: { passo?: number; /** Mostra os 3 passos concluídos sem virar o passo a passo (Visualizar compra com o pagamento não aprovado). */ comPassos?: boolean; rotuloEsquerda?: string; onEsquerda?: () => void; rodape?: ReactNode; children: ReactNode }) {
  const navigate = useNavigate()
  const fechar = () => { if (passo && passo > 3) encerrarCompraKit(); navigate(rotasEstudante.kitMaterial) }
  const cabecalho = modoMobile
    ? <div data-barra-topo className="sticky top-0 z-20 bg-white pt-1 pb-2">
      <div className="relative flex h-8 items-center justify-center px-4">
        {rotuloEsquerda && <button type="button" onClick={onEsquerda} className="absolute left-4 flex items-center text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-800)]">{!passo && <IconVoltar className="mr-1 size-[18px]" aria-hidden />}{rotuloEsquerda}</button>}
        <h1 className={passo ? 'text-base leading-6 !font-normal !text-[#15161F]' : 'text-base leading-6 !font-bold !text-[#15161F]'}>{passo ? 'Comprar Material' : 'Detalhes da compra'}</h1>
      </div>
      {(passo || comPassos) && <PassosKit atual={passo ?? 4} />}
    </div>
    : <div className="sticky top-0 z-20 bg-white">
      <div className="relative flex items-center border-b border-[#E1E7F8] px-4 py-3">
        <h1 className="min-w-0 flex-1 text-base leading-6 !font-bold !text-[#15161F]">Kit Material</h1>
        <button type="button" aria-label="Fechar" onClick={fechar} className="grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#444655] hover:bg-[#E1E7F8]"><IconFechar className="size-[18px]" aria-hidden /></button>
      </div>
      {(passo || comPassos) && <div className="pt-4 pb-1"><PassosKit atual={passo ?? 4} /></div>}
    </div>
  return <EtapaGaveta fundo={<KitMaterial />} voltarPara={rotasEstudante.kitMaterial} titulo="Kit Material" largura={570} semFechar conteudoClassName="bg-white" rodape={rodape}>
    {cabecalho}
    <div className="flex flex-col gap-4 px-4 pt-4 pb-4">{children}</div>
  </EtapaGaveta>
}
