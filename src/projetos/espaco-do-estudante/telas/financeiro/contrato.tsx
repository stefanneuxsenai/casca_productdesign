import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import { TelaMobile } from '@/components/wf'
import { CabecalhoDesempenhoDesktop } from '../../design-system/componentes/cabecalhos-produto'
import { PaginaDesktop } from '../pagina-desktop'
import { modoMobile } from '@/hooks/use-mobile'
import IconPessoa from '~icons/material-symbols/account-circle'
import IconCarteira from '~icons/material-symbols/account-balance-wallet-rounded'
import { BarraTopoApp, CabecalhoDesempenho } from '../../design-system/componentes/desempenho'
import { BotaoContorno, Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { CartaoFormaPagamento, DialogoAviso, ResumoValores } from '../../design-system/componentes/financeiro'
import { DocumentoAnexado } from '../../design-system/componentes/campos'
import { IconeCirculo } from '../../design-system/icones/icone-educa'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { contratos } from './dados'
// Detalhes de contratos (Figma ↳ Estudante › Financeiro - NOVO › 44929): topo na cor principal com Voltar, cabeçalho
// do curso (instituição no lugar da situação, sem as abas copiadas do Desempenho), aluno e tipo, informações do
// contrato, forma de pagamento com o resumo de valores, "Alterar pagamento" (aviso de que a mudança é só na versão web)
// e o anexo. Endereço: /financeiro/contrato?id=senai|sesi
export default function FinanceiroContrato() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const c = contratos.find((x) => x.id === params.get('id')) ?? contratos[0]
  const [aviso, setAviso] = useState(false)
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(`${rotasEstudante.financeiro}?aba=contratos`, 'sair'))
  const linha = (rotulo: string, valor: string) => <div className="flex items-center justify-between gap-1.5"><dt className="tracking-[0.4px] text-[#444655]">{rotulo}</dt><dd className="text-right font-medium tracking-[0.5px] text-[#15161F]">{valor}</dd></div>
  const corpo = <>
        <section className="flex flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
          <p className="flex items-center gap-3 text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]"><IconeCirculo icone={IconPessoa} estilo="brand" tamanho="md" />{c.aluno}</p>
          <p className="flex gap-1 text-sm leading-5 tracking-[0.25px]"><span className="text-[#444655]">Tipo:</span><span className="font-medium text-[#15161F]">{c.tipo}</span></p>
        </section>
        <section className="flex flex-col gap-4 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
          <div className="flex flex-col gap-2.5">
            <h2 className="text-sm leading-5 !font-medium tracking-[0.1px] !text-[#15161F]">Informações de Contrato</h2>
            <p className="flex gap-1 rounded-lg bg-[#F2F4F6] p-2 text-xs leading-4"><span className="tracking-[0.4px] text-[#444655]">Nº do Contrato: </span><span className="font-medium tracking-[0.5px] text-[#15161F]">{c.numero}</span></p>
          </div>
          <dl className="flex flex-col gap-2 text-xs leading-4">
            {linha('Data do Contrato:', c.data)}
            {linha('Vencimento:', c.vencimento)}
            {linha('Valor do contrato:', c.total)}
            {linha('Parcelas:', c.parcelas)}
            <div className="flex gap-1.5"><dt className="w-[77px] shrink-0 tracking-[0.4px] text-[#444655]">Política de Desconto</dt><dd className="ml-auto max-w-[213px] min-w-0 font-medium tracking-[0.5px] text-[#15161F]">{c.politica}</dd></div>
          </dl>
          <div className="flex flex-col gap-4 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
            <h3 className="text-sm leading-5 !font-medium tracking-[0.1px] !text-[#15161F]">Forma de pagamento</h3>
            <CartaoFormaPagamento cartao={c.cartao} />
            <ResumoValores porcentagem={c.porcentagem} total={c.total} pagar={c.pagar} />
            <BotaoContorno className="h-8 w-full" icone={<IconCarteira aria-hidden />} onClick={() => setAviso(true)}>Alterar pagamento</BotaoContorno>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-sm leading-5 !font-bold tracking-[0.1px] !text-[#15161F]">Anexos</h3>
            <DocumentoAnexado nome="Contrato" tamanho="100 KB" />
          </div>
        </section>
  </>
  // Desktop: página "Detalhes de contratos" com o cartão branco do curso (como o Desempenho) e as seções; na web não há o aviso
  // "apenas na versão web": Alterar pagamento só avisa que a alteração foi pedida (o app web abre o diálogo de 570, não prototipado)
  if (!modoMobile) return <PaginaDesktop ativo="financeiro" titulo="Detalhes de contratos" onVoltar={voltar}>
    <section className="rounded-2xl bg-white px-6 py-5">
      <CabecalhoDesempenhoDesktop className="!p-0" situacao={c.instituicao} curso={c.curso} abas={[]} aba="" onAba={() => undefined}
        linhas={[{ icone: <IconInfo />, texto: `Turma - ${c.turma}` }, { icone: <IconEscola />, texto: c.tipoCurso }, { icone: <IconPessoa />, texto: `Matrícula ${c.matricula}` }]} />
    </section>
    {corpo}
    <DialogoAviso aberto={aviso} onFechar={() => setAviso(false)} titulo="Alteração da forma de pagamento" texto="Fale com a secretaria da sua unidade para concluir a alteração." />
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="Detalhes de contratos" cor="inversa" onVoltar={voltar} />
      <CabecalhoDesempenho curso={{ situacao: c.instituicao, curso: c.curso, turma: `Turma - ${c.turma}`, tipo: c.tipoCurso, matricula: `Matrícula ${c.matricula}` }} etiqueta={<Etiqueta esquema="marca">{c.instituicao}</Etiqueta>} />
      <div className="flex flex-col gap-4 p-4">{corpo}</div>
    </TelaMobile>
    <DialogoAviso aberto={aviso} onFechar={() => setAviso(false)} titulo="Alterações na forma de pagamento apenas na versão web." texto="Acesse pelo navegador para continuar." />
  </>
}
