import { useState } from 'react'
import { EtapaRematricula } from './etapa'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { FeedbackAtendimento } from '../../design-system/componentes/central-ajuda-conversa'
import { ConclusaoPesquisa } from '../../design-system/componentes/pesquisas'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { registrarOpiniao, reiniciarWizard, responsavelPrincipal } from './dados'
// Conclusão da Rematrícula (Figma ↳ Rematricula - NOVO: conclusão `47246` do responsável financeiro e `13084` de quem não é responsável).
// Responsável: "Novo requerimento" / "Agora falta pouco!" (parcelas no Financeiro após a confirmação da unidade); Sair abre a folha "Queremos
// saber sua opinião!" (nota de 1 a 10 e comentário, `47196`) e, ao enviar ou fechar, volta aos editais (edital 2025/1 em aprovação).
// Não responsável (`?status=nao-responsavel`): "Nova rematrícula" / "Atenção!" e Sair direto. Textos: "Sistema" virou "Sistemas", "rematricula" virou "rematrícula".
export default function RematriculaConcluida() {
  const navegar = useNavegarComTransicao()
  const naoResponsavel = useScreenStatus() === 'nao-responsavel'
  const [agora] = useState(() => new Date())
  const [opiniao, setOpiniao] = useState(false)
  const z = (n: number) => String(n).padStart(2, '0')
  const linhas: [string, string][] = [['Data', `${z(agora.getDate())}/${z(agora.getMonth() + 1)}/${agora.getFullYear()}`], ['Hora', `${z(agora.getHours())}:${z(agora.getMinutes())} horas`], [naoResponsavel ? 'Estudante' : 'Responsável', responsavelPrincipal.nome]]
  const sair = () => { reiniciarWizard(); navegar(rotasEstudante.rematricula, 'sair', { replace: true }) }
  const titulo = naoResponsavel ? 'Nova rematrícula' : 'Novo requerimento'
  return <>
    <EtapaRematricula conteudoClassName="bg-white">
      <div className="px-4 pt-1 pb-2 text-center text-base leading-6 font-bold text-[#15161F]">{titulo}</div>
      <ConclusaoPesquisa titulo={naoResponsavel ? 'Atenção!' : 'Agora falta pouco!'}
        texto={naoResponsavel ? 'Para concluir a rematrícula, os demais responsáveis devem informar a forma de pagamento e assinar o contrato.' : 'Rematrícula enviada para análise! As parcelas ficarão disponíveis no Financeiro após a confirmação da unidade.'}
        resumo="Técnico em Desenvolvimento de Sistemas" linhas={linhas} onSair={naoResponsavel ? sair : () => setOpiniao(true)} />
    <FeedbackAtendimento aberto={opiniao} onFechar={sair} onEnviar={(n, t) => { registrarOpiniao(n, t); sair() }}
      pergunta="Como você avalia sua experiência com a rematrícula?" maximo={10} rotuloMin="Difícil" rotuloMax="Fácil" placeholder="Comentar" />
    </EtapaRematricula>
  </>
}
