import { useState } from 'react'
import { toast } from 'sonner'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import IconInfo from '~icons/material-symbols/info-rounded'
import { BarraRematricula, CartaoRegimePermanencia, FolhaAtividades, PassosRematricula } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { regimesPermanencia } from './dados'
// Educação infantil: "Selecione o Turno" (app; Figma: "Selecione o Regime de Permanência") (Figma ↳ Rematricula - specs: Passo 17 `12925`). Stepper no passo 1, uma única
// opção marcável (Parcial Matutino, Vespertino ou Integral) e a barra Voltar / progresso / Próximo (cinza até escolher). A Integral
// abre a folha de atividades. Voltar leva aos editais; Próximo segue para o responsável financeiro.
export default function RegimeRematricula() {
  const navegar = useNavegarComTransicao()
  const [escolhido, setEscolhido] = useState<string>()
  const [atividades, setAtividades] = useState<{ titulo: string; itens: string[] }>()
  return <>
    {!modoMobile && <PageHeader title="Rematrícula · Regime de Permanência" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white"
      rodape={<BarraRematricula rotuloEsquerda="Voltar" onEsquerda={() => navegar(rotasEstudante.rematricula, 'sair')} onProximo={() => (escolhido ? navegar(rotasEstudante.rematriculaResponsavel, 'entrar') : toast.error('Nenhum turno selecionado', { description: 'É necessário selecionar um turno.' }))} progresso={escolhido ? 0.25 : 0} />}>
      <div data-barra-topo className="sticky top-0 z-20 bg-white pt-1 pb-2 shadow-[0_1px_0_#FFFFFF]">
        <h1 className="py-1 text-center text-base leading-6 !font-bold !text-[#15161F]">Rematrícula</h1>
        <PassosRematricula atual={1} />
      </div>
      <div className="flex flex-col gap-6 px-4 pt-4 pb-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Selecione o Turno</h2>
          <div className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full bg-[#F2F4F6]"><IconInfo className="size-4 text-[var(--edu-p-600)]" aria-hidden /></span><span className="text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)]">Turma - T TDES 2024/1 M1</span></div>
        </div>
        <div className="flex flex-col gap-2">
          {regimesPermanencia.map((r) => <CartaoRegimePermanencia key={r.id} regime={r} marcado={escolhido === r.id} onChange={(v) => setEscolhido(v ? r.id : undefined)} onAtividades={r.atividades ? () => setAtividades({ titulo: r.nome, itens: r.atividades ?? [] }) : undefined} />)}
        </div>
      </div>
    </TelaMobile>
    <FolhaAtividades aberto={!!atividades} onFechar={() => setAtividades(undefined)} titulo={atividades?.titulo ?? ''} atividades={atividades?.itens ?? []} />
  </>
}
