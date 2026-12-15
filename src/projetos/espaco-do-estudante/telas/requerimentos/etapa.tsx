import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { GavetaFolhas, ModoDesktop } from '../../design-system/componentes/modo-desktop'
import { SideSheetModal } from '../../design-system/componentes/sheets'
import { rotasEstudante } from '../rotas-estudante'
import ListaRequerimentos from './lista'
// Etapa do assistente "Novo requerimento" (informações gerais, informações do serviço, UCs, dados cadastrais, extras, termos e
// concluído). No mobile é a TelaMobile de sempre. No Desktop segue o app na web (requests_screen `_onNovoRequerimento`): a lista
// fica ao fundo e a etapa abre numa gaveta de 500px à direita, que não fecha ao clicar fora (só no Esc ou nas ações da etapa).
// Cada etapa é uma rota; a gaveta só desliza na primeira abertura e as trocas de etapa usam a mesma transição do mobile
// (Move in / Move out, ./transicao.ts), dentro da gaveta, como o Navigator aninhado do app. As folhas das etapas (matrícula,
// tipo, responsável, tipos de documento) abrem empilhadas dentro da gaveta (GavetaFolhas).
// Fechar no Esc volta para a lista e guarda o rascunho, como o Voltar do mobile.
let gavetaAberta = false
export function EtapaRequerimento({ conteudoClassName, rodape, children }: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  if (modoMobile) return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName={conteudoClassName} rodape={rodape}>{children}</TelaMobile>
  return <EtapaNaGaveta conteudoClassName={conteudoClassName} rodape={rodape}>{children}</EtapaNaGaveta>
}
function EtapaNaGaveta({ conteudoClassName, rodape, children }: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  const navigate = useNavigate()
  const [animar] = useState(() => !gavetaAberta)
  const [painel, setPainel] = useState<HTMLElement | null>(null)
  useEffect(() => { gavetaAberta = true; return () => { gavetaAberta = false } }, [])
  return <>
    <ListaRequerimentos />
    <SideSheetModal aberto onFechar={() => navigate(rotasEstudante.requerimentos)} titulo="Novo requerimento" largura={500} fecharFora={false} semCabecalho semEntrada={!animar}>
      <ModoDesktop.Provider value>
        <GavetaFolhas.Provider value={painel}>
          {/* data-component="tela-mobile": a transição entre etapas anima este retângulo, como faz com a tela do celular */}
          <div ref={setPainel} data-component="tela-mobile" className="relative flex h-full flex-col overflow-hidden border-l-2 border-[#E1E7F8] bg-white">
            <div className={cn('min-h-0 flex-1 overflow-y-auto', conteudoClassName)}>{children}</div>
            {rodape && <div className="shrink-0">{rodape}</div>}
          </div>
        </GavetaFolhas.Provider>
      </ModoDesktop.Provider>
    </SideSheetModal>
  </>
}
