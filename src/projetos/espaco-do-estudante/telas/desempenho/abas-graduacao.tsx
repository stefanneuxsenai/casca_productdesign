import { useState } from 'react'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { BlocoTexto, Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { CartaoAac, CartaoArquivoAac, CartaoResultado, type AtividadeAac } from '../../design-system/componentes/desempenho-aac'
import { lorem, type Disciplina } from './dados-tecnico'
import { useModoDesktop } from '../../design-system/componentes/modo-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import type { EsquemaEtiqueta } from '../../design-system/componentes/desempenho-conteudo'
// Cenário Graduação (Figma ↳ Estudante › Desempenho: boletin 10280, notas 10295, frequencia 10308, AAC/TCC/Estágio
// 10383 e folhas 10335, 10346, 10408). Boletim, Notas e Frequência usam as abas do Técnico com os dados abaixo.
export const ucsGraduacao: Disciplina[] = [
  { id: 'algoritmos', nome: 'Algoritmos e Programação', situacao: 'Cursando', esquema: 'info', professor: 'Joao Carlos Testi Ferreira' },
  { id: 'fundamentos-informatica', nome: 'Fundamentos de Informática', situacao: 'Concluído', esquema: 'positivo', professor: 'Tatiani Mara Martello' },
  { id: 'relacoes-interpessoais', nome: 'Relações Interpessoais', situacao: 'Concluído', esquema: 'positivo', professor: 'Rubens Neri Portella Filho' },
  { id: 'midias-web', nome: 'Mídias para Web', situacao: 'Concluído', esquema: 'positivo', professor: 'Luciana Schmitz' },
]
// Detalhamento (10335): conceitos e faltas
export const criteriosGraduacao = [{ rotulo: 'Conceito Parcial', valor: '9,00' }, { rotulo: 'Quantidade de faltas', valor: '3' }, { rotulo: 'Conceito Final', valor: '9,00' }]
// Notas (10346)
export const avaliacoesGraduacao: { titulo: string; professor: string; data: string; nota: string; esquema: EsquemaEtiqueta; observacao?: string }[] = [
  { titulo: 'AV02 - Criação de Plano de Implantação', professor: 'Joao Carlos Testi Ferreira', data: '14/08/2024', nota: '9,00', esquema: 'positivo', observacao: lorem },
  { titulo: 'AV01 - Mapeamento de atividades', professor: 'Tatiani Mara Martello', data: '03/09/2024', nota: '10,00', esquema: 'positivo' },
  { titulo: 'Projeto', professor: 'Rubens Neri Portella Filho', data: '27/08/2024', nota: 'Falta', esquema: 'perigo' },
  { titulo: 'Laboratórios', professor: 'Rubens Neri Portella Filho', data: '27/08/2024', nota: '7,00', esquema: 'aviso', observacao: lorem },
  { titulo: 'Laboratórios', professor: 'Rubens Neri Portella Filho', data: '27/08/2024', nota: '7,00', esquema: 'aviso', observacao: lorem },
]
// AAC (folha 10408)
export const atividadesAac: AtividadeAac[] = [
  { titulo: 'Aula Inaugural', codigo: '1402013', modalidade: 'Ensino', deferido: true, data: '19/09/2024', responsavel: 'Luciana Schmitz', chEquivalente: '04:00', chRealizada: '04:00' },
  { titulo: 'Participação em Projetos Integradores', codigo: '1392013', modalidade: 'Ensino', deferido: false, data: '18/09/2024', responsavel: 'Luciana Schmitz', chEquivalente: '04:00', chRealizada: '03:00' },
  { titulo: 'Participação em Congresso', codigo: '6202013', modalidade: 'Extensão', deferido: true, data: '17/09/2024', responsavel: 'Luciana Schmitz', chEquivalente: '20:00', chRealizada: '20:00' },
  ...Array.from({ length: 3 }, (): AtividadeAac => ({ titulo: 'Participação em Cursos Extensão/Atualização', codigo: '6232013', modalidade: 'Extensão', deferido: true, data: '17/09/2024', responsavel: 'Luciana Schmitz', chEquivalente: '08:00', chRealizada: '08:00' })),
]

/** Aba AAC/TCC/Estágio (10383): AAC com cargas horárias, Estágio Obrigatório e TCC com resultado e observação. */
export function AbaAac() {
  const [aac, setAac] = useState(false)
  // App no Desktop (aac_card_widget): Visualizar abre a página das atividades (AacDetailScreen) em vez da folha
  const desktop = useModoDesktop()
  const navegar = useNavegarComTransicao()
  return <div className="flex flex-col gap-3">
    <CartaoAac titulo="AAC - Atividades Acadêmicas Complementares" situacao="Em andamento" faltante="12:00" onVisualizar={() => (desktop ? navegar(`${rotasEstudante.desempenhoDetalhe}?tipo=aac`, 'entrar') : setAac(true))}
      linhas={[{ rotulo: 'CH Necessária', valor: '60:00' }, { rotulo: 'CH Realizada', valor: '48:00' }, { rotulo: 'CH Equivalente Validada', valor: '48:00' }]} />
    <CartaoResultado titulo="Estágio Obrigatório" criterios={[{ rotulo: 'Nota Final', valor: '10,00', esquema: 'marca' }, { rotulo: 'Parecer Final', valor: 'Aprovado', esquema: 'positivo' }]} />
    <CartaoResultado titulo="TCC" criterios={[{ rotulo: 'Nota Final', valor: '9,00', esquema: 'marca' }, { rotulo: 'Parecer Final', valor: 'Aprovado', esquema: 'positivo' }]}>
      <BlocoTexto titulo="Observação">{lorem}</BlocoTexto>
    </CartaoResultado>
    {/* Modal sheet - notas (AAC, 10408): alça e fechar; título "AAC" e situação; atividades que rolam */}
    <FolhaModal aberto={aac} onFechar={() => setAac(false)} rotulo="Atividades Acadêmicas Complementares">
      <span aria-hidden className="block h-[52px] shrink-0 border-b border-[#E1E7F8]" />
      <div className="flex items-center gap-4 border-b border-[#E1E7F8] px-4 py-3"><p className="min-w-0 flex-1 text-[22px] leading-7 text-[#15161F]">AAC</p><Etiqueta>Em Andamento</Etiqueta></div>
      <div className="flex max-h-[472px] flex-col gap-2 overflow-y-auto p-4">{atividadesAac.map((a, i) => <CartaoArquivoAac key={i} atividade={a} />)}</div>
    </FolhaModal>
  </div>
}
