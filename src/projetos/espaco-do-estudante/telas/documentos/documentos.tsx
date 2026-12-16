import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CartaoArquivo, CartaoPasta, VisualizadorArquivo } from '../../design-system/componentes/documentos'
import { CabecalhoTela } from '../../design-system/componentes/pendencias'
import { CartaoPastaColapsavel } from '../../design-system/componentes/cards-gerais'
import iconePasta from '../../design-system/ilustracoes/img/documentos/pasta.svg'
import { PaginaDesktop } from '../pagina-desktop'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import iconeDocumentos from '../../design-system/ilustracoes/img/documentos/documentos.svg'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { pastasDocumentos, type ArquivoDocumento } from './dados'
import { FaixaContexto } from '../faixa-contexto'

// Documentos (Figma ↳ Estudante › Documentos, nó 96862:7262): lista de pastas ([template] Documentos 7263) e os
// arquivos da pasta (Documentos 7274 Manual / 7281 Calendário). Fundo #F2F4F6; Voltar sai pela direita (Move out);
// a pasta entra pela direita (Move in, 300 ms). Estado de preview "vazio": sem documentos.
export default function Documentos() {
  const navegar = useNavegarComTransicao()
  const vazio = useScreenStatus() === 'vazio'
  const pastas = vazio ? [] : pastasDocumentos
  if (!modoMobile) return <DocumentosDesktop />
  return <>
    {!modoMobile && <PageHeader title="Documentos" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="" cor="clara" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <div className="flex flex-col gap-6">
        <CabecalhoTela icone={iconeDocumentos} titulo="Documentos" descricao="Acesse os documentos disponibilizados pela instituição" />
        {pastas.length
          ? <div className="flex gap-4 px-4">{pastas.map((p) => <CartaoPasta key={p.id} titulo={p.titulo} onClick={() => navegar(`${rotasEstudante.documentosPasta}?pasta=${p.id}`, 'entrar')} />)}</div>
          : <div className="flex flex-col items-center gap-4 p-8"><Ilustracao nome="vazio-arquivo" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum documento disponível</p></div>}
      </div>
    </TelaMobile>
  </>
}

/** Arquivos da pasta (Documentos 7274 / 7281): barra branca com Voltar e título, cartões de arquivo. */
export function DocumentosPasta() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const pasta = pastasDocumentos.find((p) => p.id === params.get('pasta')) ?? pastasDocumentos[0]
  const [aberto, setAberto] = useState<ArquivoDocumento>()
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.documentos, 'sair'))
  if (!modoMobile) return <DocumentosDesktop pastaInicial={pasta.id} />
  return <>
    {!modoMobile && <PageHeader title={`Documentos · ${pasta.titulo}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo={pasta.tituloBarra} cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-2 px-4 py-3">
        {pasta.arquivos.map((a) => <CartaoArquivo key={a.id} titulo={a.titulo} data={a.data} tamanho={a.tamanho} onClick={() => setAberto(a)} />)}
      </div>
    </TelaMobile>
    <VisualizadorArquivo arquivo={aberto && { titulo: aberto.tituloVisualizador, imagem: aberto.imagem, nomeDownload: `${aberto.titulo}.png` }} onFechar={() => setAberto(undefined)} />
  </>
}

/** Desktop (app: documents_screen/folders `_buildContentWeb`): página "Documentos" com as pastas em acordeão em 692; a pasta abre
 *  os arquivos ali mesmo (DocumentAccordion). `/documentos/pasta?pasta=` abre a página com aquela pasta aberta. */
function DocumentosDesktop({ pastaInicial }: { pastaInicial?: string }) {
  const navegar = useNavegarComTransicao()
  const vazio = useScreenStatus() === 'vazio'
  const pastas = vazio ? [] : pastasDocumentos
  const [abertas, setAbertas] = useState<string[]>(pastaInicial ? [pastaInicial] : [])
  const [aberto, setAberto] = useState<ArquivoDocumento>()
  const alternar = (id: string) => setAbertas((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))
  return <PaginaDesktop ativo="documentos" titulo="Documentos" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    <p className="mt-1.5 text-base leading-6 tracking-[0.5px] text-[#15161F]">Acesse os documentos disponibilizados pela instituição</p>
    <FaixaContexto />
    {pastas.length
      ? <div className="flex flex-col gap-2">{pastas.map((p) => <CartaoPastaColapsavel desktop key={p.id} aberto={abertas.includes(p.id)} onAlternar={() => alternar(p.id)}
          pasta={<span className="flex items-center gap-2.5"><img src={iconePasta} alt="" className="h-10 w-[50px]" /><span className="text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]">{p.titulo}</span></span>}>
          {p.arquivos.map((a) => <CartaoArquivo desktop key={a.id} titulo={a.titulo} data={a.data} tamanho={a.tamanho} onClick={() => setAberto(a)} />)}
        </CartaoPastaColapsavel>)}</div>
      : <div className="flex flex-col items-center gap-4 p-8"><Ilustracao nome="vazio-arquivo" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum documento disponível</p></div>}
    <VisualizadorArquivo arquivo={aberto && { titulo: aberto.tituloVisualizador, imagem: aberto.imagem, nomeDownload: `${aberto.titulo}.png` }} onFechar={() => setAberto(undefined)} />
  </PaginaDesktop>
}