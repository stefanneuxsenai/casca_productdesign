import { useState } from 'react'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useProfile } from '@/journey/profile'
import { BarraTopoApp, FolhaPeriodo } from '../../design-system/componentes/desempenho'
import { CartaoArquivoMiniatura, SeletorCurso, VisualizadorArquivo } from '../../design-system/componentes/documentos'
import { CabecalhoTela } from '../../design-system/componentes/pendencias'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import iconeCertificado from '../../design-system/ilustracoes/img/certificados/certificado.svg'
import { cursosDoPerfil } from '../desempenho/dados'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { certificadosPorCurso, type Certificado } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { PaginaDesktop } from '../pagina-desktop'

// Certificados (Figma ↳ Estudante › Certificados, nó 96862:7293): lista (Certificado 7313) e estado vazio
// (Sem Certificado 7315). Fundo #F2F4F6; Voltar sai pela direita para a Home. O seletor do curso abre a folha com os
// cursos do perfil (decisão do plano; sem interação no Figma) e a lista muda conforme o curso. Os cartões abrem o
// visualizador (7294, variante "Botão de ação" com "Enviar por e-mail", ainda sem ação). No vazio o seletor fica
// sem a caixa, como no Figma. Estado de preview "vazio": o curso escolhido sem certificados.
export default function Certificados() {
  const navegar = useNavegarComTransicao()
  const perfil = useProfile()
  const vazioPreview = useScreenStatus() === 'vazio'
  const cursos = cursosDoPerfil(perfil)
  const [cursoId, setCursoId] = useState(cursos[0])
  const [folha, setFolha] = useState(false)
  const [aberto, setAberto] = useState<Certificado>()
  const atual = certificadosPorCurso[cursos.includes(cursoId) ? cursoId : cursos[0]]
  const certificados = vazioPreview ? [] : atual.certificados
  const vazio = certificados.length === 0
  const sobreposicoes = <>
    <FolhaPeriodo aberto={folha} onFechar={() => setFolha(false)} titulo="Selecione o curso" periodos={cursos.map((id) => certificadosPorCurso[id].curso)} valor={atual.curso}
      onEscolher={(nome) => { const id = cursos.find((c) => certificadosPorCurso[c].curso === nome); if (id) setCursoId(id); setFolha(false) }} />
    <VisualizadorArquivo arquivo={aberto && { titulo: aberto.titulo, imagem: aberto.imagem, nomeDownload: `${aberto.titulo}.png` }} onFechar={() => setAberto(undefined)}
      ajuste="contain" acao={{ rotulo: 'Enviar por e-mail' }} />
  </>
  // Desktop (app: certificate_screen com isLg): página "Certificados"; seletor do curso e os certificados em grade de 3 colunas
  // dentro de um cartão branco
  if (!modoMobile) return <PaginaDesktop ativo="certificados" titulo="Certificados" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    <p className="-mt-2 text-sm leading-5 tracking-[0.25px] text-[#444655]">Acesse seus diplomas, certificado e históricos.</p>
    <FaixaContexto />
    <section className="flex flex-col gap-4 rounded-2xl bg-white p-6">
      <SeletorCurso curso={atual.curso} detalhe={atual.detalhe} caixa={!vazio} onClick={() => setFolha(true)} />
      {vazio
        ? <div className="flex flex-col items-center gap-4 p-4"><Ilustracao nome="vazio-certificado" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum certificado</p></div>
        : <div className="grid grid-cols-3 gap-3 [&>*]:!w-full">{certificados.map((c) => <CartaoArquivoMiniatura key={c.id} titulo={c.titulo} data={c.data} tamanho={c.tamanho} miniatura={c.imagem} onClick={() => setAberto(c)} />)}</div>}
    </section>
    {sobreposicoes}
  </PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title="Certificados" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="" cor="clara" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <div className="flex flex-col gap-6">
        <CabecalhoTela icone={iconeCertificado} titulo="Certificado" descricao="Acesse seus diplomas, certificado e históricos. " />
        <div className="flex flex-col gap-4 px-4">
          <SeletorCurso curso={atual.curso} detalhe={atual.detalhe} caixa={!vazio} onClick={() => setFolha(true)} />
          {vazio
            ? <div className="-mx-4 flex flex-col items-center gap-4 p-4"><Ilustracao nome="vazio-certificado" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum certificado</p></div>
            : <div className="flex flex-wrap gap-2">{certificados.map((c) => <CartaoArquivoMiniatura key={c.id} titulo={c.titulo} data={c.data} tamanho={c.tamanho} miniatura={c.imagem} onClick={() => setAberto(c)} />)}</div>}
        </div>
      </div>
    </TelaMobile>
    <FolhaPeriodo aberto={folha} onFechar={() => setFolha(false)} titulo="Selecione o curso" periodos={cursos.map((id) => certificadosPorCurso[id].curso)} valor={atual.curso}
      onEscolher={(nome) => { const id = cursos.find((c) => certificadosPorCurso[c].curso === nome); if (id) setCursoId(id); setFolha(false) }} />
    <VisualizadorArquivo arquivo={aberto && { titulo: aberto.titulo, imagem: aberto.imagem, nomeDownload: `${aberto.titulo}.png` }} onFechar={() => setAberto(undefined)}
      ajuste="contain" acao={{ rotulo: 'Enviar por e-mail' }} />
  </>
}
