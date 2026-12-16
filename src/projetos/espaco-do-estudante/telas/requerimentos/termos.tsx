import { Button } from '@/components/ui/button'
import { useEffect } from 'react'
import { EtapaRequerimento, TopoNovoRequerimento } from './etapa'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import { CaixaMarcar, TermoRequerimento } from '../../design-system/componentes/requerimentos-novo'
import termo from '../../design-system/ilustracoes/img/rematricula/termo-rematricula.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarRascunho, concluirRascunho, infoCompleta, matriculas, primeiroEmail, rascunhoCompleto, reiniciarRascunho, tipoDo, tiposRequerimento, useRascunhoRequerimento } from './novo'
// Novo requerimento, "Termos do Requerimento" (Figma ↳ Requerimento - NOVO: Termos 51994): Cancelar no topo, o termo de aceite (mesma imagem do
// termo da Rematrícula), "Li e concordo com os termos" e Voltar / Concluir (cinza até aceitar). Concluir grava o requerimento e abre a conclusão.
// Aberta direto (sem o passo 1), o rascunho recebe valores de exemplo para a tela poder ser vista.
export default function TermosRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  useEffect(() => {
    if (rascunhoCompleto(r) && (!tipoDo(r)?.servico || infoCompleta(r))) return
    const t = tiposRequerimento.find((x) => x.id === 'Certidão de Conclusão de Curso')
    atualizarRascunho({ matriculaId: matriculas[0].id, tipoId: t?.id, email: primeiroEmail(), formato: t?.formatos[0] })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const cancelar = () => { reiniciarRascunho(); navegar(rotasEstudante.requerimentos, 'sair') }
  const concluir = () => { concluirRascunho(); navegar(rotasEstudante.requerimentoConcluido, 'entrar') }
  return <>
    <EtapaRequerimento conteudoClassName="bg-white"
      rodape={<>{!modoMobile && <div className="bg-white px-4 py-4"><CaixaMarcar rotulo="Li e concordo com os termos" marcada={r.aceite} onChange={(v) => atualizarRascunho({ aceite: v })} /></div>}<BarraRematricula rotuloEsquerda="Voltar" onEsquerda={() => navegar(tipoDo(r)?.servico ? `${rotasEstudante.requerimentoInformacoes}?p=${tipoDo(r)?.servico?.passos.length}` : rotasEstudante.requerimentoNovo, 'sair')} onProximo={concluir} proximoRotulo="Concluir" progresso={1} desativado={!r.aceite || !rascunhoCompleto(r)} plana={!modoMobile} /></>}>
      {!modoMobile && <TopoNovoRequerimento />}
      {modoMobile && <div data-barra-topo className="sticky top-0 z-20 grid h-12 grid-cols-[1fr_auto_1fr] items-center bg-white shadow-[0_1px_0_#FFFFFF]">
        <Button variant="ghost" onClick={cancelar} className="justify-self-start text-primary">Cancelar</Button>
        <h1 className="text-base leading-6 !font-bold !text-[#15161F]">Novo requerimento</h1><span />
      </div>}
      <div className="flex flex-col gap-4 pt-4">
        <div className="flex flex-col gap-1 px-4"><h2 className="text-base leading-6 !font-bold !text-[#15161F]">Termos do Requerimento</h2><p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Leia e aceite os termos deste requerimento</p></div>
        <TermoRequerimento imagem={termo} />
        {modoMobile && <div className="px-4 pb-4"><CaixaMarcar rotulo="Li e concordo com os termos" marcada={r.aceite} onChange={(v) => atualizarRascunho({ aceite: v })} /></div>}
      </div>
    </EtapaRequerimento>
  </>
}