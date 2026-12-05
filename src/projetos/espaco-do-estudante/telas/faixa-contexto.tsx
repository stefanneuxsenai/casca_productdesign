import type { ComponentType } from 'react'
import { useLocation } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useProfile } from '@/journey/profile'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import { BarraTopoApp } from '../design-system/componentes/desempenho'
import { Ilustracao } from '../design-system/ilustracoes/ilustracao'
import type { NomeIlustracao } from '../design-system/ilustracoes/catalogo'
import { rotasEstudante } from './rotas-estudante'
import { useNavegarComTransicao } from './transicao'
import { useDependenteAtual, useMatriculaResponsavel, useViaDependente } from './dependentes/dados'
// Contexto do Responsável nas áreas do Estudante (Figma ↳ Responsável › Meus dependentes › "Especificação - Redirecionamento"):
//   Responsável sem matrícula própria → estado vazio com "Acessar meus dependentes" (Botão de Redirecionamento);
//   Responsável e Estudante → a área normal com o alerta laranja "… vinculado(a) às suas matrículas" e o link "Ir para
//   dependentes" (Alerta de Redirecionamento);
//   área aberta pelo hub Meus dependentes → a área normal com a faixa do dependente selecionado.
// `FaixaContexto` entra logo abaixo da barra do topo de cada tela; `comRedirecionamento` embrulha as telas que têm o estado vazio.
type Area = { rotulo: string; alerta?: string }
const areas: Record<string, Area> = {
  [rotasEstudante.desempenho]: { rotulo: 'Desempenho', alerta: 'Desempenho' },
  [rotasEstudante.assinaturas]: { rotulo: 'Assinatura de documentos', alerta: 'Assinatura de documentos' },
  [rotasEstudante.certificados]: { rotulo: 'Certificados', alerta: 'Certificado' },
  [rotasEstudante.rematricula]: { rotulo: 'Rematrícula', alerta: 'Rematrícula' },
  [rotasEstudante.pesquisas]: { rotulo: 'Pesquisas e Feedback', alerta: 'Pesquisas e Feedback' },
  [rotasEstudante.quadro]: { rotulo: 'Quadro de horários', alerta: 'Quadro de horários' },
  [rotasEstudante.financeiro]: { rotulo: 'Financeiro' },
  [rotasEstudante.requerimentos]: { rotulo: 'Requerimentos' },
  [rotasEstudante.carteira]: { rotulo: 'Carteira de transporte público' },
  [rotasEstudante.identificacao]: { rotulo: 'Identificação Estudantil' },
  [rotasEstudante.documentos]: { rotulo: 'Documentos' },
  [rotasEstudante.pendencias]: { rotulo: 'Pendência de Documentação' },
}
export function FaixaContexto() {
  const { pathname } = useLocation()
  const responsavel = useProfile() === 'Responsável'
  const matricula = useMatriculaResponsavel()
  const via = useViaDependente()
  const [dependente] = useDependenteAtual()
  const navegar = useNavegarComTransicao()
  const area = areas[pathname]
  if (!responsavel || !area) return null
  if (via) return <div className="flex items-center gap-2 px-4 pt-2 pb-1">
    <span className="inline-flex items-center gap-2 rounded-full bg-[#CEF5ED] py-1 pr-3 pl-1 text-xs leading-4 font-medium tracking-[0.4px] text-[#15161F]">
      <img src={dependente.foto} alt="" aria-hidden className="size-6 rounded-full object-cover" />Dados de {dependente.nome}
    </span>
  </div>
  if (matricula === 'estudante' && area.alerta) return <div className="mx-4 mt-3 flex gap-3 rounded-lg bg-[#FFE8CD] p-3 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
    <IconInfo className="size-5 shrink-0 text-[#C25E00]" aria-hidden />
    <div className="flex flex-col gap-1">
      <p className="font-bold">{area.alerta} vinculado(a) às suas matrículas</p>
      <p className="font-bold">Quer consultar de um dependente? Acesse “Dependentes” e selecione o estudante.</p>
      <button type="button" onClick={() => navegar(rotasEstudante.dependentes, 'entrar')} className="w-fit text-left text-sm leading-5 font-bold tracking-[0.1px] text-[#773F00] underline-offset-2 active:opacity-70">Ir para dependentes</button>
    </div>
  </div>
  return null
}
const vazios: Record<string, { titulo: string; texto: string; ilustracao: NomeIlustracao }> = {
  [rotasEstudante.desempenho]: { titulo: 'Desempenho', texto: 'Nenhuma matrícula disponível', ilustracao: 'vazio-registro' },
  [rotasEstudante.assinaturas]: { titulo: 'Assinatura de documentos', texto: 'Nenhum documento disponível', ilustracao: 'vazio-arquivo' },
  [rotasEstudante.certificados]: { titulo: 'Certificados', texto: 'Nenhum certificado disponível', ilustracao: 'vazio-certificado' },
  [rotasEstudante.rematricula]: { titulo: 'Rematrícula', texto: 'Nenhuma rematrícula disponível', ilustracao: 'vazio-arquivo' },
  [rotasEstudante.pesquisas]: { titulo: 'Pesquisas e Feedback', texto: 'Nenhuma pesquisa disponível', ilustracao: 'vazio-registro' },
  [rotasEstudante.quadro]: { titulo: 'Quadro de horários', texto: 'Nenhuma matrícula com status Matriculado/Regular disponível', ilustracao: 'vazio-calendario' },
}
function TelaVazioRedirecionamento({ caminho }: { caminho: string }) {
  const navegar = useNavegarComTransicao()
  const v = vazios[caminho]
  return <>
    {!modoMobile && <PageHeader title={v.titulo} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo={v.titulo} onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <div className="flex flex-col items-center gap-4 px-4 pt-16">
        <Ilustracao nome={v.ilustracao} tamanho={108} />
        <div className="flex w-full flex-col gap-1 text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">
          <p>{v.texto}</p>
          <p>Para consultar os dados dos seus dependentes, acesse o menu "Meus Dependentes"</p>
        </div>
        <button type="button" onClick={() => navegar(rotasEstudante.dependentes, 'entrar')} className="flex h-8 items-center gap-1 rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-bold tracking-[0.1px] text-white active:opacity-90"><IconVoltar className="size-[18px]" aria-hidden />Acessar meus dependentes</button>
      </div>
    </TelaMobile>
  </>
}
/** Embrulha uma tela do Estudante: no Responsável sem matrícula própria (e fora do hub) mostra o estado vazio. */
export function comRedirecionamento(Tela: ComponentType, caminho: string): ComponentType {
  return function ComRedirecionamento() {
    const responsavel = useProfile() === 'Responsável'
    const matricula = useMatriculaResponsavel()
    const via = useViaDependente()
    if (responsavel && matricula === 'responsavel' && !via && vazios[caminho]) return <TelaVazioRedirecionamento caminho={caminho} />
    return <Tela />
  }
}
