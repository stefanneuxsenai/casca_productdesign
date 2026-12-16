import { useState } from 'react'
import { modoMobile } from '@/hooks/use-mobile'
import { CartaoEmpresa, CartaoFicha } from '../../design-system/componentes/desempenho-aprendiz'
import { ItemInfo, ListaInfo, VisualizadorBoletim } from '../../design-system/componentes/desempenho-conteudo'
import imagemArquivo from '../../design-system/ilustracoes/img/desempenho/boletim.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { lorem, type Disciplina } from './dados-tecnico'
// Cenário Jovem Aprendiz (Figma ↳ Estudante › Desempenho: boletin 10437, aba Jovem Aprendiz 10453, Fichas Avaliativas
// 10464, Ocorrências 10780, visualizar 10789). Boletim usa a aba do Técnico com as UCs abaixo; Notas e Frequência são as
// do Técnico (o Figma aponta para os mesmos quadros).
export const ucsAprendiz: Disciplina[] = [
  { id: 'logistica', nome: 'Introdução à Logística e Gestão de Estoques', situacao: 'Cursando', esquema: 'info', professor: 'Richard Figueiredo Preto' },
  { id: 'armazenagem', nome: 'Armazenagem e Movimentação de Materiais', situacao: 'Concluído', esquema: 'positivo', professor: 'Richard Figueiredo Preto' },
  { id: 'inventario', nome: 'Controle de Inventário e Prevenção de Perdas', situacao: 'Concluído', esquema: 'positivo', professor: 'Richard Figueiredo Preto' },
  { id: 'erp', nome: 'Sistemas Integrados de Gestão (ERP)', situacao: 'Concluído', esquema: 'positivo', professor: 'Richard Figueiredo Preto' },
]
const detalhe = (tipo: string) => `${rotasEstudante.desempenhoDetalhe}?tipo=${tipo}`

/** Aba Jovem Aprendiz (10453): empresa, monitor e vigência; Fichas Avaliativas (com novidade) e Ocorrências. */
export function AbaJovemAprendiz() {
  const navegar = useNavegarComTransicao()
  const desktop = !modoMobile
  return <div className="flex flex-col gap-4">
    <CartaoEmpresa desktop={desktop} empresa="IBRAP INDUSTRIA BRASILEIRA DE ALUMINIO E PLASTICOS SA" monitor="Richard Figueiredo Preto"
      linhas={[{ rotulo: 'Responsável', valor: 'Rafaela Mendes Apolinario Pereira' }, { rotulo: 'Inicio', valor: '12/06/2024' }, { rotulo: 'Término', valor: '04/08/2025' }]} />
    <ListaInfo>
      <ItemInfo titulo="Fichas Avaliativas" aviso contador={2} onClick={() => navegar(detalhe('fichas'), 'entrar')} />
      <ItemInfo titulo="Ocorrências" contador={2} onClick={() => navegar(detalhe('ocorrencias'), 'entrar')} />
    </ListaInfo>
  </div>
}

/** Fichas Avaliativas (10464): fichas de acompanhamento na empresa, respondidas ou não. */
export function ListaFichas() {
  const desktop = !modoMobile
  return <div className="flex flex-col gap-4">
    <CartaoFicha desktop={desktop} titulo="Ficha de Acompanhamento na Empresa - Jovem Aprendiz - A14.0" situacao="Não Respondido" esquema="perigo" linhas={[{ rotulo: 'Código', valor: '220962' }, { rotulo: 'Período', valor: '01/10/2024 à 31/10/2024' }, { rotulo: 'Código do Responsável', valor: '5099' }]} />
    <CartaoFicha desktop={desktop} titulo="Ficha de Acompanhamento na Empresa - Jovem Aprendiz - A13.0" situacao="Respondido" esquema="positivo" linhas={[{ rotulo: 'Código', valor: '435478' }, { rotulo: 'Período', valor: '01/08/2024 à 31/08/2024' }, { rotulo: 'Código do Responsável', valor: '6633' }]} />
  </div>
}

/** Ocorrências (10780): registros com situação, descrição, arquivo e "Ver arquivo" (abre a visualização 10789). */
export function ListaOcorrencias() {
  const [arquivo, setArquivo] = useState<string | null>(null)
  const desktop = !modoMobile
  return <div className="flex flex-col gap-4">
    <CartaoFicha desktop={desktop} titulo="Atitude / Capacidade social, organizativa e metodológica" situacao="Em acompanhamento" esquema="aviso" onVerArquivo={() => setArquivo('Atitude / Capacidade social, organizativa e metodológica')}
      linhas={[{ rotulo: 'Código', valor: '700373' }, { rotulo: 'Período', valor: '21/10/2024' }]} descricao={lorem} arquivo={{ nome: 'ocorrencia-atitude.pdf', tamanho: '1,2 MB' }} />
    <CartaoFicha desktop={desktop} titulo="Frequência" situacao="Cancelado" esquema="perigo" comBorda={false} onVerArquivo={() => setArquivo('Frequência')}
      linhas={[{ rotulo: 'Código', valor: '700373' }, { rotulo: 'Período', valor: '18/10/2024' }]} descricao={lorem} arquivo={{ nome: 'ocorrencia-frequencia.pdf', tamanho: '860 KB' }} />
    <VisualizadorBoletim aberto={!!arquivo} onFechar={() => setArquivo(null)} titulo={arquivo ?? ''} imagem={imagemArquivo} />
  </div>
}
