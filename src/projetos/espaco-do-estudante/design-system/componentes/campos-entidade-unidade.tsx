import { CampoSuspenso, OpcaoSuspensa } from './requerimentos-novo'

// Linha "Entidade + Unidade" dos formulários da Central de Relacionamento DR (Figma "Gestor DR" > Configurar - Transferir conversa, 103977:17242:
// dois Text_Field_Search de 48 lado a lado, Entidade com 158 e Unidade com o resto, gap de 16). Cada campo é um CampoSuspenso com o rótulo
// pequeno em cima depois de escolhido. As opções vêm por props (o DS não conhece as unidades da Central).
export function CamposEntidadeUnidade({ entidades, unidades, entidade, onEntidade, unidade, onUnidade }: {
  entidades: readonly string[]; unidades: readonly string[]
  entidade?: string; onEntidade: (e: string) => void
  unidade?: string; onUnidade: (u: string) => void
}) {
  return <div className="flex gap-4">
    <div className="w-[158px] shrink-0">
      <CampoSuspenso rotulo="Entidade" valor={entidade} placeholder="Entidade" rotuloFlutuante>
        {(fechar) => entidades.map((e) => <OpcaoSuspensa key={e} rotulo={e} selecionada={e === entidade} onClick={() => { onEntidade(e); fechar() }} />)}
      </CampoSuspenso>
    </div>
    <div className="min-w-0 flex-1">
      <CampoSuspenso rotulo="Unidade" valor={unidade} placeholder="Unidade" rotuloFlutuante>
        {(fechar) => unidades.map((u) => <OpcaoSuspensa key={u} rotulo={u} selecionada={u === unidade} onClick={() => { onUnidade(u); fechar() }} />)}
      </CampoSuspenso>
    </div>
  </div>
}
