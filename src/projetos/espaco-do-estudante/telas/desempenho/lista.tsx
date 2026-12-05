import { useState } from 'react'
import { EmptyState, PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useProfile } from '@/journey/profile'
import { AbasPilula } from '../../design-system/componentes/abas'
import { BarraTopoApp, CartaoCurso } from '../../design-system/componentes/desempenho'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { RodapeEstudante } from '../navegacao-estudante'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { cenarios, cursosDoPerfil, situacoes } from './dados'
import { cursosDoDependente, useDependenteAtual, useViaDependente } from '../dependentes/dados'
import { FaixaContexto } from '../faixa-contexto'
// Desempenho — lista de cursos (Figma ↳ Estudante › Desempenho › "Desempenho", nó 96862:10090): barra do topo com
// Voltar (sai pela direita para a Home), filtro de situação (Tab_Nav) que desliza, cartões Card_Course_Type_Status e a
// barra inferior. Cada cartão abre o desempenho do curso entrando pela direita (300ms).
// Os cursos dependem do perfil do estudante na casca (cursosDoPerfil): Padrão com os 4 cartões do Figma, Técnico,
// Uni Senai e Aprendizagem Industrial com os cursos dos seus cenários (cada perfil aplica a cor do curso).
export default function DesempenhoLista() {
  const navegar = useNavegarComTransicao()
  const perfil = useProfile()
  const [situacao, setSituacao] = useState('Matriculado')
  const via = useViaDependente()
  const [dependente] = useDependenteAtual()
  const ids = via && perfil === 'Responsável' ? cursosDoDependente[dependente.id] ?? [] : cursosDoPerfil(perfil)
  const cursos = ids.map((id) => cenarios[id]).filter((c) => c.resumo.situacao === situacao)
  return <>
    {!modoMobile && <PageHeader title="Desempenho" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="desempenho" />}>
      <BarraTopoApp titulo="Desempenho" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <div className="flex flex-col gap-4 px-4 pt-[15px] pb-4">
        <AbasPilula abas={situacoes.map((s) => ({ id: s, rotulo: s }))} valor={situacao} onChange={setSituacao} rotulo="Situação do curso" className="-mx-4 scroll-px-4 px-4" />
        {cursos.length
          ? <div className="flex flex-col gap-2">{cursos.map((c) => <CartaoCurso key={c.id} curso={c.resumo} onClick={() => navegar(`${rotasEstudante.desempenhoCurso}?curso=${c.id}`, 'entrar')} />)}</div>
          : <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-busca" tamanho={88} />} title={`Nenhum curso ${situacao === 'Não Concluinte' ? 'não concluinte' : situacao.toLowerCase()}`} />}
      </div>
    </TelaMobile>
  </>
}
