import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from 'next-themes'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AnnotationsProvider } from '@/components/wf/annotations'
import { JourneyShell } from '@/journey/journey-shell'
import { PinLayer } from '@/annotations/pin-layer'
import { Spotlight } from '@/journey/spotlight'
import { KnowledgeLayer } from '@/knowledge/knowledge-layer'
import './index.css'
import '@/projetos/estilos'
import './mobile.css'
import App from './App.tsx'
import Components from '@/pages/components'
import { Toaster } from '@/components/ui/sonner'
import { MobileDevice } from '@/components/wf/mobile-device'
import { modoMobile } from '@/hooks/use-mobile'
import { appProduct } from '@/projeto'
import { designSystemAtivo } from '@/projetos/design-system-neutro'
import { PrototypeViewer } from '@/journey/prototype-viewer'
import { aparelhoReal, openPrototypeOnPhone } from '@/journey/phone-entry'
import { modoApresentacao } from '@/journey/presentation-mode'
import { PresentationAccess } from '@/journey/presentation-access'
import { mostrarEmailIsolado } from '@/trace/email-templates/isolado'

// Sem ?frame → casca de jornadas; com ?frame=1 → o protótipo (carregado no iframe da casca).
const isFrame = new URLSearchParams(location.search).has('frame')
document.title = appProduct
const isDesign = new URLSearchParams(location.search).has('design')
// ?largura= sem ?frame: página de "Abrir protótipo" na resolução escolhida na casca (src/journey/prototype-viewer.tsx)
const isViewer = !isFrame && !isDesign && Number(new URLSearchParams(location.search).get('largura')) >= 320
// Design System do projeto ativo só no protótipo (classe no <html>, ex.: ds-educaui); sem ela, tema neutro.
// A casca de jornadas fica com o visual próprio.
if (isFrame) {
  if (designSystemAtivo.classe) document.documentElement.classList.add(designSystemAtivo.classe)
  // Desktop: largura fixa (em telas menores, rola em vez de se reorganizar). Mobile (?mobile=1, escolhido na casca):
  // largura do aparelho, sem largura mínima; as telas usam as classes responsivas do Tailwind.
  const mobile = new URLSearchParams(location.search).has('mobile')
  if (mobile) document.documentElement.classList.add('ds-mobile')
  // Celular de verdade: áreas seguras do próprio aparelho e sem barra de status/teclado simulados.
  if (mobile && aparelhoReal) document.documentElement.classList.add('ds-aparelho-real')
  document.querySelector('meta[name="viewport"]')?.setAttribute('content', mobile ? 'width=device-width, initial-scale=1, viewport-fit=cover' : 'width=1440')
}

// Em celular de verdade, a raiz abre o protótipo em tela cheia (src/journey/phone-entry.ts).
// ?email=<id> → só o e-mail, sem a casca (link para compartilhar).
const emailIsolado = new URLSearchParams(location.search).get('email')
if (emailIsolado) mostrarEmailIsolado(emailIsolado)
else if (!openPrototypeOnPhone()) createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="light">
      <TooltipProvider>
        {isViewer ? (
          <PrototypeViewer />
        ) : isDesign ? (
          <MemoryRouter initialEntries={['/design-system']}>
            <AnnotationsProvider><Components /></AnnotationsProvider>
          </MemoryRouter>
        ) : isFrame ? (
          <HashRouter>
            <AnnotationsProvider>
              <App />
              {parent !== window && <PinLayer />}
              {parent !== window && <Spotlight />}
              {parent !== window && <KnowledgeLayer />}
              {modoMobile && <MobileDevice />}
            </AnnotationsProvider>
          </HashRouter>
        ) : (
          <>
            {modoApresentacao ? <PresentationAccess><JourneyShell /></PresentationAccess> : <JourneyShell />}
          </>
        )}
      </TooltipProvider>
      {/* No modo mobile os alertas descem do topo, abaixo da barra de status, sem cobrir a barra de abas */}
      <Toaster position={modoMobile ? 'top-center' : 'bottom-right'} mobileOffset={modoMobile ? { top: 50, left: 12, right: 12 } : undefined} closeButton duration={5000} />
    </ThemeProvider>
  </StrictMode>,
)
