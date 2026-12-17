import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import IconFechar from '~icons/material-symbols/close-rounded'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { GavetaFolhas, ModoDesktop } from '../design-system/componentes/modo-desktop'
import { SideSheetModal, type LarguraGaveta } from '../design-system/componentes/sheets'
// Etapa de um fluxo que o app abre, no Desktop, numa gaveta com navegação própria (endDrawer com Navigator aninhado):
// Novo requerimento (requests_screen) e Rematrícula (RematriculaScreen.asDrawer). No mobile é a TelaMobile de sempre.
// No Desktop: a tela de fundo (`fundo`, ex.: a lista) fica atrás e a etapa abre numa gaveta de 500px à direita, que não fecha
// ao clicar fora (`fecharFora` libera, como os formulários do Perfil, SenaiDialogPageWeb); o X no canto e o Esc fecham e voltam
// para `voltarPara`, guardando o progresso (como o Voltar do mobile).
// Cada etapa é uma rota: a gaveta só desliza na primeira abertura e as trocas de etapa usam a transição Move in / Move out
// (./transicao.ts) dentro da gaveta, que leva data-component="tela-mobile". As folhas das etapas abrem empilhadas dentro da
// gaveta (GavetaFolhas) e os diálogos ficam no meio da tela (ModoDesktop).
let gavetaAberta = false
type Props = { fundo: ReactNode; voltarPara: string; /** A gaveta já estava aberta na página anterior (ex.: Central de ajuda aberta pelo topo): não reanima. */ jaAberta?: boolean; titulo: string; fecharFora?: boolean; /** Padrão 500; 600 no documento da assinatura. */ largura?: LarguraGaveta; /** Sem o X do canto (a etapa já tem o próprio fechar). */ semFechar?: boolean; /** Gaveta abaixo da barra do topo, com o X pequeno cinza do homolog (Novo requerimento). */ abaixoDaBarra?: boolean; /** Roda ao fechar pelo X ou Esc (ex.: descartar o rascunho). */ aoFechar?: () => void; /** X pequeno em círculo cinza no canto (painéis de cadastro do homolog). */ fecharCinza?: boolean; conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }
export function EtapaGaveta({ fundo, voltarPara, jaAberta, titulo, fecharFora, largura, semFechar, abaixoDaBarra, aoFechar, fecharCinza, conteudoClassName, rodape, children }: Props) {
  if (modoMobile) return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName={conteudoClassName} rodape={rodape}>{children}</TelaMobile>
  return <EtapaNaGaveta fundo={fundo} voltarPara={voltarPara} jaAberta={jaAberta} titulo={titulo} fecharFora={fecharFora} largura={largura} semFechar={semFechar} abaixoDaBarra={abaixoDaBarra} aoFechar={aoFechar} fecharCinza={fecharCinza} conteudoClassName={conteudoClassName} rodape={rodape}>{children}</EtapaNaGaveta>
}
function EtapaNaGaveta({ fundo, voltarPara, jaAberta, titulo, fecharFora = false, largura = 500, semFechar, abaixoDaBarra, aoFechar, fecharCinza, conteudoClassName, rodape, children }: Props) {
  const navigate = useNavigate()
  const [animar] = useState(() => !gavetaAberta && !jaAberta)
  const [painel, setPainel] = useState<HTMLElement | null>(null)
  useEffect(() => { gavetaAberta = true; return () => { gavetaAberta = false } }, [])
  const fechar = () => { aoFechar?.(); navigate(voltarPara) }
  return <>
    {fundo}
    <SideSheetModal aberto onFechar={fechar} titulo={titulo} largura={largura} fecharFora={fecharFora} semCabecalho semEntrada={!animar} abaixoDaBarra={abaixoDaBarra}>
      <ModoDesktop.Provider value>
        <GavetaFolhas.Provider value={painel}>
          <div ref={setPainel} data-component="tela-mobile" className="relative flex h-full flex-col overflow-hidden border-l-2 border-[#E1E7F8] bg-white">
            {/* Sem barra de rolagem nativa: o app (Flutter) não a desenha na gaveta, e ela tirava 15px de largura e descentralizava o conteúdo */}
            <div className={cn('min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', conteudoClassName)}>{children}</div>
            {rodape && <div className="shrink-0">{rodape}</div>}
            {/* App (rematricula_screen com isXl, HeaderModalSheetWidget): fechar no canto da gaveta */}
            {!semFechar && <button type="button" aria-label="Fechar" onClick={fechar} className={cn('absolute z-20 grid place-items-center rounded-full text-[#444655] hover:bg-[#15161F]/[0.08]', abaixoDaBarra ? 'top-[11px] right-4 size-[30px] bg-[#F2F4F6]' : fecharCinza ? 'top-3 right-6 size-[30px] bg-[#F2F4F6]' : 'top-2 right-2 size-10')}><IconFechar className={abaixoDaBarra || fecharCinza ? 'size-[18px]' : 'size-6'} aria-hidden /></button>}
          </div>
        </GavetaFolhas.Provider>
      </ModoDesktop.Provider>
    </SideSheetModal>
  </>
}
