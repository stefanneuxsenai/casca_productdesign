import { useState } from 'react'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useProfile } from '@/journey/profile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { AvisoInfo } from '../../design-system/componentes/financeiro'
import { CabecalhoTela } from '../../design-system/componentes/pendencias'
import { CartaoPesquisa, GrupoPesquisas, SeletorMatricula } from '../../design-system/componentes/pesquisas'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import iconePesquisas from '../../design-system/ilustracoes/img/pesquisas/pesquisas.svg'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { matriculas, pesquisas, situacaoAtual, titulosGrupos, useEstadoPesquisas, type GrupoPesquisa, type Pesquisa } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { PaginaDesktop } from '../pagina-desktop'

// Pesquisas e Feedback (Figma ↳ Estudante › Pesquisas de satisfação, nó 96862:7338): lista (7339), filtro de matrícula
// (Dropdown matricula 7629), grupo sem pesquisa (Type=Empty 7550) e lista vazia (Type=Empty All 7572). Voltar sai pela
// direita para a Home; as pesquisas entram pela direita. O perfil Responsável vê o aviso da especificação (7648).
// Estados de preview: "grupo-vazio" (Pesquisa de Entrada sem pesquisa) e "vazio" (nenhuma pesquisa).
const grupos: GrupoPesquisa[] = ['entrada', 'saida', 'servicos']
export default function PesquisasFeedback() {
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  const responsavel = useProfile() === 'Responsável'
  const estado = useEstadoPesquisas()
  const [matricula, setMatricula] = useState('todas')
  const todas = status === 'vazio' ? [] : status === 'grupo-vazio' ? pesquisas.filter((p) => p.grupo !== 'entrada') : pesquisas
  const visiveis = todas.filter((p) => matricula === 'todas' || !p.matricula || p.matricula === matricula)
  // Concluída com respostas → Resposta ao feedback; enviada agora → Conclusão; as outras → responder.
  const abrir = (p: Pesquisa) => navegar(`${p.respostas ? rotasEstudante.pesquisasRespostas : estado[p.id]?.enviada ? rotasEstudante.pesquisasConcluida : rotasEstudante.pesquisasResponder}?pesquisa=${p.id}`, 'entrar')
  const corpo = <>
    {responsavel && <AvisoInfo esquema="aviso" titulo="A pesquisa de satisfação do responsável é diferente do dependente." texto="Caso ambas estejam disponíveis, cada uma deverá ser respondida separadamente." />}
    <SeletorMatricula opcoes={matriculas} valor={matricula} onChange={setMatricula} />
    {todas.length === 0
      ? <div className="flex flex-col items-center gap-4 p-4"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhuma pesquisa disponível</p></div>
      : grupos.map((g) => { const lista = visiveis.filter((p) => p.grupo === g); return <GrupoPesquisas key={g} titulo={titulosGrupos[g]} vazio={!lista.length}>
          {lista.map((p) => <CartaoPesquisa key={p.id} titulo={p.titulo} periodo={p.periodo} situacao={situacaoAtual(p, estado)} respostas={p.respostas} onClick={() => abrir(p)} />)}
        </GrupoPesquisas> })}
  </>
  // Desktop (app: survey_screen com SenaiTopAppBar web): título e subtítulo, lista em 692; responder abre na gaveta de 570 (./responder.tsx)
  if (!modoMobile) return <PaginaDesktop ativo="pesquisas" titulo="Pesquisas e Feedback" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    <p className="mt-1 mb-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">Ajude a melhorar a qualidade dos nossos cursos e serviços através de pesquisas.</p>
    <FaixaContexto />
    <div className="flex flex-col gap-6">{corpo}</div>
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="" cor="clara" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <CabecalhoTela icone={iconePesquisas} titulo="Pesquisas e Feedback" descricao="Ajude a melhorar a qualidade dos nossos cursos e serviços através de pesquisas." />
      <div className="flex flex-col gap-6 px-4 py-3">{corpo}</div>
    </TelaMobile>
  </>
}
