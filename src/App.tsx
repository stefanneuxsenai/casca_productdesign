import { Link, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/layouts/app-shell'
import { screens } from '@/screens'
import { BarreiraErro } from '@/components/wf/erro'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'

function NotFound() {
  return (
    <EmptyState
      title="Tela não encontrada"
      description="Essa rota ainda não foi desenhada."
      action={<Button variant="outline" nativeButton={false} render={<Link to="/" />}>Voltar ao início</Button>}
    />
  )
}

export default function App() {
  return (
    <Routes>
      {/* Modo mobile: telas de app (telaCheiaMobile) e telas com telaCheia ocupam a tela inteira, sem menu lateral nem topo do sistema */}
      {screens.filter((s) => s.telaCheia || (modoMobile && s.telaCheiaMobile)).map((s) => (
        <Route key={s.path} path={s.path} element={<BarreiraErro><s.component /></BarreiraErro>} />
      ))}
      <Route element={<BarreiraErro><AppShell /></BarreiraErro>}>
        {screens.filter((s) => !(s.telaCheia || (modoMobile && s.telaCheiaMobile))).map((s) => (
          <Route key={s.path} path={s.path} element={<s.component />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
