import { TelaCentral } from '../componentes/tela-central'

// Acompanhamento geral do Gestor (app real: coordenador/coordenador_acompanhamento_geral_screen.dart). Provisório: a tela do Gestor é a
// próxima fase (acompanhamento, dashboard, tickets e setores).
export default function AcompanhamentoGestor() {
  return <TelaCentral ativo="acompanhamento" subperfil="gestor" className="items-center justify-center p-8">
    <div className="flex max-w-md flex-col items-center gap-2 rounded-2xl bg-white px-10 py-12 text-center">
      <p className="text-[22px] leading-7 text-[#15161F]">Acompanhamento geral</p>
      <p className="text-sm leading-5 text-[#444655]">A área do Gestor ainda está em construção no protótipo.</p>
    </div>
  </TelaCentral>
}
