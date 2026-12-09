import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { AvisoUcsPendentes, BarraRematricula, LinhaGrupoUc, PassosRematricula, ResumoCargaHoraria } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { brl, cargaMaxima, cargaMinima, gruposDe, passo1Completo, reiniciarWizard, resumoWizard, useWizardRematricula } from './dados'
// Passo 1 da Rematrícula: "Selecione as Unidades Curriculares" (Figma ↳ Rematricula - NOVO: Passo 22 `46939`, com as UCs
// marcadas `46987`). Stepper 1 a 4, três grupos com o contador N/N (azul quando completo), faixa com Carga Horária Mínima,
// Máxima e Total e o valor em R$, e a barra Cancelar / progresso / Próximo (cinza até todas as UCs da turma estarem
// marcadas). Cada grupo abre a lista de UCs (entra pela direita); Cancelar volta aos editais e limpa a seleção.
export default function UcsRematricula() {
  const navegar = useNavegarComTransicao()
  const w = useWizardRematricula()
  const [params] = useSearchParams()
  const basica = params.get('status') === 'educacao-basica'
  const grupos = gruposDe(basica ? 'basica' : 'padrao')
  const sufixo = basica ? '&status=educacao-basica' : ''
  const r = resumoWizard(w, grupos)
  const completo = passo1Completo(w, grupos)
  // App (rematricula_curricular_unit_selection_component): o Próximo valida e avisa por toast
  const proximo = () => {
    if (!r.marcadas) { toast.error('Nenhuma Unidade Curricular selecionada', { description: 'É necessário selecionar ao menos uma unidade curricular.' }); return }
    if (r.horas < cargaMinima) { toast.error('Carga horária mínima não atingida', { description: `A carga horária mínima é de ${cargaMinima} horas` }); return }
    navegar(rotasEstudante.rematriculaResponsavel, 'entrar')
  }
  return <>
    {!modoMobile && <PageHeader title="Rematrícula · Unidades Curriculares" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white"
      rodape={<><ResumoCargaHoraria minima={`${cargaMinima} horas`} maxima={`${cargaMaxima} horas`} total={`${r.horas} horas`} valor={r.marcadas ? brl(r.valor) : 'R$ 000,00'} />
        <BarraRematricula rotuloEsquerda="Cancelar" onEsquerda={() => { reiniciarWizard(); navegar(rotasEstudante.rematricula, 'sair') }} onProximo={proximo} progresso={completo ? 0.25 : 0} /></>}>
      <div data-barra-topo className="sticky top-0 z-20 bg-white pt-1 pb-2 shadow-[0_1px_0_#FFFFFF]">
        <h1 className="py-1 text-center text-base leading-6 !font-bold !text-[#15161F]">Rematrícula</h1>
        <PassosRematricula atual={1} />
      </div>
      <div className="flex flex-col gap-4 px-4 pt-3 pb-4">
        <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Selecione as Unidades Curriculares</h2>
        {basica && <AvisoUcsPendentes />}
        <div className="flex flex-col gap-2">
          {grupos.map((g) => {
            const n = w.selecao[g.id].length
            return <LinhaGrupoUc key={g.id} desabilitado={g.desabilitado} titulo={g.titulo} contador={`${n}/${g.contadorTotal}`} completo={g.ucs.length > 0 && n === g.ucs.length} onClick={() => navegar(`${rotasEstudante.rematriculaUcsLista}?grupo=${g.id}${sufixo}`, 'entrar')} />
          })}
        </div>
      </div>
    </TelaMobile>
  </>
}
