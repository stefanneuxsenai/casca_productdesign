import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconPessoa from '~icons/material-symbols/account-circle-outline'
import IconDesempenho from '~icons/material-symbols/mark-email-read-rounded'
import IconFinanceiro from '~icons/material-symbols/credit-card-rounded'
import IconQuadro from '~icons/material-symbols/calendar-month-rounded'
import IconRequerimentos from '~icons/material-symbols/fact-check-rounded'
import IconAssinatura from '~icons/material-symbols/signature-rounded'
import IconCarteira from '~icons/material-symbols/badge-rounded'
import IconCertificados from '~icons/material-symbols/book-2-rounded'
import IconIdentificacao from '~icons/material-symbols/contact-page-rounded'
import IconDocumentos from '~icons/material-symbols/folder-rounded'
import IconPesquisas from '~icons/material-symbols/help-rounded'
import IconPendencia from '~icons/material-symbols/assignment-add-rounded'
import IconRematricula from '~icons/material-symbols/contract-rounded'
import IconContato from '~icons/material-symbols/mail-rounded'
import IconEndereco from '~icons/material-symbols/home-rounded'
import IconResponsaveis from '~icons/material-symbols/person-rounded'
import IconMedicamentos from '~icons/material-symbols/medication-rounded'
import IconAlergias from '~icons/material-symbols/allergies-rounded'
import IconRestricoes from '~icons/material-symbols/restaurant-rounded'
import IconSaida from '~icons/material-symbols/calendar-month-rounded'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { AvisoInfo } from '../../design-system/componentes/financeiro'
import { CartaoAtalho, CartaoDadosDependente, EsqueletoDependentes, GradeOpcoes, ListaOpcoes, SeletorDependentes, type OpcaoDependente } from '../../design-system/componentes/dependentes'
import { PaginaDesktop } from '../pagina-desktop'
import { LinksPerfil, ListaEmails, ListaTelefones, type LinkPerfil } from '../../design-system/componentes/perfil'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { rotasEstudante } from '../rotas-estudante'
import { Campos, TelaCadastro } from '../perfil/cadastro'
import { definirViaDependente, dependentes, guardarOrdem, ordemGuardada, useDependenteAtual } from './dados'
// Meus dependentes (Figma ↳ Responsável › Meus dependentes, 96910:71898). Fase 1: o hub, o perfil do dependente e as
// telas Dados pessoais, Contato e Endereço (somente leitura). Os outros itens do perfil (Responsáveis, Medicamentos,
// Alergias, Restrições alimentares e Saída antecipada) abrem "em construção" até as próximas fases. Os cartões e as
// opções levam às telas do Estudante já prontas (os dados por dependente entram na fase de integração).
// Hub: cabeçalho verde com os três dependentes (trocar mostra o esqueleto de carregamento por um instante, também ao
// abrir), "Dados pessoais", cartões Desempenho, Financeiro, Quadro de horários e Requerimentos, e "Mais opções" com
// as linhas reordenáveis (a ordem fica guardada enquanto o protótipo está aberto).
const atalhos = [
  { id: 'desempenho', titulo: 'Desempenho', apoio: 'Boletim, notas e frequência', icone: IconDesempenho, cor: '#27862C', rota: rotasEstudante.desempenho },
  { id: 'financeiro', titulo: 'Financeiro', apoio: 'Boletos e IRFF', icone: IconFinanceiro, cor: '#D41F1F', rota: rotasEstudante.financeiro },
  { id: 'quadro', titulo: 'Quadro de horários', apoio: 'Horário, salas e docentes', icone: IconQuadro, cor: '#F5A524', rota: rotasEstudante.quadro },
  { id: 'requerimentos', titulo: 'Requerimentos', apoio: 'Solicitações de documentos', icone: IconRequerimentos, cor: '#0AA5B7', rota: rotasEstudante.requerimentos },
]
const opcoesBase = [
  { id: 'assinaturas', titulo: 'Assinatura de documentos', apoio: 'Acesse e assine seus documentos', icone: IconAssinatura, rota: rotasEstudante.assinaturas },
  { id: 'carteira', titulo: 'Carteira de transporte público', apoio: 'Compartilhar dados', icone: IconCarteira, rota: rotasEstudante.carteira },
  { id: 'certificados', titulo: 'Certificados', apoio: 'Acessar e baixar seus certificados', icone: IconCertificados, rota: rotasEstudante.certificados },
  { id: 'identificacao', titulo: 'Identificação Estudantil', apoio: 'Visualizar', icone: IconIdentificacao, rota: rotasEstudante.identificacao },
  { id: 'documentos', titulo: 'Documentos', apoio: 'Manual, calendário acadêmico e mais', icone: IconDocumentos, rota: rotasEstudante.documentos },
  { id: 'pesquisas', titulo: 'Pesquisas e Feedback', apoio: 'Pesquisa de entrada, saída e serviços', icone: IconPesquisas, rota: rotasEstudante.pesquisas },
  { id: 'pendencias', titulo: 'Pendência de Documentação', apoio: 'Envie os documentos solicitados e acompanhe o fluxo', icone: IconPendencia, rota: rotasEstudante.pendencias },
  { id: 'quadro-lista', titulo: 'Quadro de horários', apoio: 'Horário, salas e docentes', icone: IconQuadro, rota: rotasEstudante.quadro },
  { id: 'rematricula', titulo: 'Rematrícula', apoio: 'Renovação das matrículas', icone: IconRematricula, rota: rotasEstudante.rematricula },
]
// Desktop (homolog): grade 2x2 com Certificados no lugar de Requerimentos, e \"Mais opções\" numa lista simples de 2 colunas
const atalhosDesktop = [atalhos[0], atalhos[1], atalhos[2], { id: 'certificados', titulo: 'Certificados', apoio: 'Cursos, históricos', icone: IconCertificados, cor: '#0AA5B7', rota: rotasEstudante.certificados }]
const idsOpcoesDesktop = ['assinaturas', 'carteira', 'identificacao', 'documentos', 'pesquisas', 'rematricula']
const DURACAO_ESQUELETO = 700
export function MeusDependentes() {
  const navegar = useNavegarComTransicao()
  const navigate = useNavigate()
  const [dependente, escolher] = useDependenteAtual()
  const [carregando, setCarregando] = useState(true)
  const [ordem, setOrdem] = useState(() => ordemGuardada() ?? opcoesBase.map((o) => o.id))
  useEffect(() => {
    setCarregando(true)
    const t = window.setTimeout(() => setCarregando(false), DURACAO_ESQUELETO)
    return () => window.clearTimeout(t)
  }, [dependente.id])
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.inicio, 'sair'))
  const ir = (rota: string) => () => { definirViaDependente(true); navegar(rota, 'entrar') }
  const opcoes: OpcaoDependente[] = ordem.map((id) => opcoesBase.find((o) => o.id === id)).filter((o): o is (typeof opcoesBase)[number] => !!o).map((o) => ({ ...o, onClick: ir(o.rota) }))
  const reordenar = (ids: string[]) => { setOrdem(ids); guardarOrdem(ids) }
  const opcoesDesktop: OpcaoDependente[] = [...idsOpcoesDesktop.map((id) => opcoesBase.find((o) => o.id === id)).filter((o): o is (typeof opcoesBase)[number] => !!o), { id: 'requerimentos', titulo: 'Requerimentos', apoio: 'Solicitações de documentos e serviços', icone: IconRequerimentos, rota: rotasEstudante.requerimentos }].map((o) => ({ ...o, onClick: ir(o.rota) }))
  // Desktop (app: dependents_screen com isLg): seletor no corpo num cartão na cor do perfil, atalhos em 4 colunas e
  // "Mais opções" em grade de 3 colunas (sem a reordenação do mobile)
  if (!modoMobile) return <PaginaDesktop ativo="dependentes" titulo="Meus Dependentes" largura={660} onVoltar={voltar}>
    <div className="rounded-2xl bg-[var(--edu-p-600)] pt-2"><SeletorDependentes itens={dependentes} ativo={dependente.id} onChange={escolher} /></div>
    {carregando ? <EsqueletoDependentes /> : <>
      <CartaoDadosDependente apoio="Medicamentos, responsáveis, alergias e mais" icone={IconPessoa} onClick={ir(rotasEstudante.dependentesPerfil)} />
      <div className="grid grid-cols-2 gap-2">{atalhosDesktop.map((a) => <CartaoAtalho key={a.id} titulo={a.titulo} apoio={a.apoio} icone={a.icone} cor={a.cor} onClick={ir(a.rota)} />)}</div>
      <GradeOpcoes simples opcoes={opcoesDesktop} />
    </>}
  </PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title="Meus dependentes" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" classeTopo="bg-[var(--edu-p-600)]" conteudoClassName="bg-[#F2F4F6]">
      <header className="rounded-b-2xl bg-[var(--edu-p-600)] text-white">
        <BarraTopoApp titulo="Meus dependentes" cor="inversa" onVoltar={voltar} className="pt-3" />
        <SeletorDependentes itens={dependentes} ativo={dependente.id} onChange={escolher} />
      </header>
      <div className="flex flex-col gap-4 p-4">
        {carregando ? <EsqueletoDependentes /> : <>
          <CartaoDadosDependente apoio="Medicamentos, responsáveis, alergias e mais" icone={IconPessoa} onClick={ir(rotasEstudante.dependentesPerfil)} />
          <div className="grid grid-cols-2 gap-2">{atalhos.map((a) => <CartaoAtalho key={a.id} titulo={a.titulo} apoio={a.apoio} icone={a.icone} cor={a.cor} onClick={ir(a.rota)} />)}</div>
          <ListaOpcoes opcoes={opcoes} onReordenar={reordenar} dica="Arraste a alça à direita de cada linha (ou use as setas do teclado) para colocar as opções na ordem que preferir." />
        </>}
      </div>
    </TelaMobile>
  </>
}
// Perfil do dependente ("Ver perfil", 96910:71982): cabeçalho verde com a foto de 120px e o nome, e a lista de áreas.
export function PerfilDependente() {
  const navegar = useNavegarComTransicao()
  const navigate = useNavigate()
  const [d] = useDependenteAtual()
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.dependentes, 'sair'))
  const ir = (rota: string) => () => navegar(rota, 'entrar')
  const cor = 'text-[#15161F]'
  const links: LinkPerfil[] = [
    { id: 'dados', rotulo: 'Dados pessoais', icone: <IconPessoa className={cor} />, onClick: ir(rotasEstudante.dependentesDados) },
    { id: 'contato', rotulo: 'Contato', icone: <IconContato className={cor} />, onClick: ir(rotasEstudante.dependentesContato) },
    { id: 'endereco', rotulo: 'Endereço', icone: <IconEndereco className={cor} />, onClick: ir(rotasEstudante.dependentesEndereco) },
    { id: 'responsaveis', rotulo: 'Responsáveis', icone: <IconResponsaveis className={cor} />, onClick: ir(rotasEstudante.dependentesResponsaveis) },
    { id: 'medicamentos', rotulo: 'Medicamentos', icone: <IconMedicamentos className={cor} />, onClick: ir(rotasEstudante.dependentesMedicamentos) },
    { id: 'alergias', rotulo: 'Alergias', icone: <IconAlergias className={cor} />, onClick: ir(rotasEstudante.dependentesAlergias) },
    { id: 'restricoes', rotulo: 'Restrições alimentares', icone: <IconRestricoes className={cor} />, onClick: ir(rotasEstudante.dependentesRestricoes) },
    { id: 'saida', rotulo: 'Saída antecipada', icone: <IconSaida className={cor} />, onClick: ir(rotasEstudante.dependentesSaida) },
  ]
  // Desktop (app: dependent_personal_data_screen com !isXs): cabeçalho no corpo (foto e nome) e a lista; as subtelas abrem na
  // gaveta de 500 sobre esta página (./etapa.tsx e TelaCadastro com fundo)
  if (!modoMobile) return <PaginaDesktop ativo="dependentes" titulo="Perfil" onVoltar={voltar}>
    <header className="flex flex-col items-center gap-3 rounded-2xl bg-[var(--edu-p-600)] px-6 py-5 text-white">
      <img src={d.foto} alt={`Foto de ${d.nome}`} className="size-[120px] rounded-full object-cover" />
      <h2 className="text-[22px] leading-7 !font-normal !text-white">{d.curto}</h2>
      <p className="text-sm leading-5 tracking-[0.25px] text-white">{d.contato.emails[0]}</p>
    </header>
    <LinksPerfil links={links} />
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" classeTopo="bg-[var(--edu-p-600)]" conteudoClassName="bg-[#F2F4F6]">
      <header className="flex flex-col items-center gap-3 rounded-b-2xl bg-[var(--edu-p-600)] pb-6 text-white">
        <BarraTopoApp titulo="" cor="inversa" onVoltar={voltar} className="w-full pt-3" />
        <img src={d.foto} alt={`Foto de ${d.nome}`} className="mt-2 size-[120px] rounded-full object-cover" />
        <h1 className="px-4 text-center text-[22px] leading-7 !font-normal !text-white">{d.nome}</h1>
      </header>
      <div className="p-4"><LinksPerfil links={links} /></div>
    </TelaMobile>
  </>
}
// Dados pessoais, Contato e Endereço do dependente (96910:71999, 72019, 72012): campos somente leitura e o aviso laranja
// que manda falar com a secretaria.
export function DadosDependente() {
  const [d] = useDependenteAtual()
  return <TelaCadastro titulo="Dados pessoais" largura={570} fundo={<PerfilDependente />} voltarPara={rotasEstudante.dependentesPerfil}>
    <Campos lista={d.pessoal} />
    <AvisoInfo esquema="aviso" tituloRegular titulo="Para alterar as informações, entre em contato com a secretaria da sua unidade." />
  </TelaCadastro>
}
export function EnderecoDependente() {
  const [d] = useDependenteAtual()
  return <TelaCadastro titulo="Endereço" largura={570} fundo={<PerfilDependente />} voltarPara={rotasEstudante.dependentesPerfil}>
    <Campos lista={d.endereco} />
    <AvisoInfo esquema="aviso" tituloRegular titulo="Para realizar a atualização do seu endereço, contate a secretaria da sua unidade." />
  </TelaCadastro>
}
export function ContatoDependente() {
  const [d] = useDependenteAtual()
  const titulo = (t: string) => <h2 className={cn('text-base leading-6 !font-bold tracking-[0.5px]', modoMobile ? '!text-[#15161F]' : '!text-[#8B8B97]')}>{t}</h2>
  return <TelaCadastro titulo="Contato" largura={570} fundo={<PerfilDependente />} voltarPara={rotasEstudante.dependentesPerfil}>
    <section className="flex flex-col gap-4 pt-4">
      {titulo('E-mail')}
      <ListaEmails emails={d.contato.emails} preferencial={0} onPreferencial={() => {}} />
    </section>
    <section className="flex flex-col gap-4 pb-4">
      {titulo('Telefone')}
      <ListaTelefones telefones={d.contato.telefones} onTipo={() => {}} />
    </section>
    <AvisoInfo esquema="aviso" tituloRegular titulo={modoMobile ? 'Para adicionar um contato, fale com a secretaria da sua unidade.' : 'Para adicionar um contato, entre em contato com a secretaria da sua unidade.'} />
  </TelaCadastro>
}
