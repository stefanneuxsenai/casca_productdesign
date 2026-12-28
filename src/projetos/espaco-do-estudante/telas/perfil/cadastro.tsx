import { Button } from '@/components/ui/button'
import { useState, type ReactNode } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { useNavigate } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { EtapaGaveta } from '../etapa-gaveta'
import Perfil from './perfil'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { AvisoInfo } from '../../design-system/componentes/financeiro'
import { AbasPilula } from '../../design-system/componentes/abas'
import { CampoLeitura, tiposTelefone, CampoSenha, ListaEmails, ListaTelefones, RegrasSenha, regrasSenha, type TipoTelefone } from '../../design-system/componentes/perfil'
import { BarraAcoes } from '../../design-system/componentes/desempenho-conteudo'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { ErroCarregar } from '../../design-system/componentes/home-desktop'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { contato, dadosPessoais, endereco, polo, responsaveis } from './dados'
import { useDadosAcessados } from '../administrador/dados'
import { useProfile } from '@/journey/profile'
// Telas de cadastro do Perfil, somente leitura (decisão: sem o botão Salvar; a alteração é com a secretaria):
//   Dados pessoais (6993) e Endereço (7029): campos Fill e o aviso da secretaria (Alert_Action #FFE8CD).
//   Polo EaD (7052): nome do polo e o endereço; estado de preview "vazio" mostra o texto do app "Nenhum Polo Ead localizado para esta matrícula." (Figma 7080: "Nenhum Polo Ead cadastrado").
// Topo branco com Voltar (sai pela direita para o Perfil), fundo branco.
/** `fundo` e `voltarPara`: tela de trás da gaveta no Desktop e destino do fechar (padrão: o Perfil; o dependente passa o perfil dele). */
export function TelaCadastro({ titulo, children, rodape, fundo, voltarPara = rotasEstudante.perfil, largura }: { titulo: string; children: ReactNode; rodape?: ReactNode; fundo?: ReactNode; voltarPara?: string; /** Largura da gaveta no desktop (570 nos dependentes, Figma Meus dependentes). */ largura?: 500 | 570 }) {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(voltarPara, 'sair'))
  const status = useScreenStatus()
  // App: esqueleto enquanto carrega e erro genérico com "Tente novamente" (estados de preview carregando e erro)
  const corpo = status === 'carregando'
    ? <div role="status" aria-label="Carregando" className="flex flex-col gap-4 p-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-12 w-full rounded-lg bg-[#DADBDD]" />)}</div>
    : status === 'erro'
      ? <ErroCarregar className="p-8" />
      : <div className="flex flex-col gap-6 p-4">{children}</div>
  // Desktop (app: SenaiDialogPageWeb + SenaiHeaderModalSheet desktop): o Perfil ao fundo e o formulário numa gaveta de 500 que
  // fecha clicando fora, no X ou no Esc; título à esquerda, sem o Voltar
  if (!modoMobile) return <EtapaGaveta fundo={fundo ?? <Perfil />} voltarPara={voltarPara} titulo={titulo} largura={largura} fecharFora fecharCinza conteudoClassName="bg-white" rodape={rodape}>
    <div className="flex h-[54px] items-center border-b border-[#E1E7F8] pr-14 pl-4"><h2 className="truncate text-base leading-6 !font-bold tracking-[0.15px] !text-[#15161F]">{titulo}</h2></div>
    {corpo}
  </EtapaGaveta>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white" rodape={rodape}>
      <BarraTopoApp titulo={titulo} cor="branca" onVoltar={voltar} />
      {corpo}
    </TelaMobile>
  </>
}
export const Campos = ({ lista }: { lista: { rotulo: string; valor: string }[] }) => <div className={modoMobile ? "flex flex-col gap-4" : "flex flex-col gap-5"}>{lista.map((c) => <CampoLeitura key={c.rotulo} rotulo={c.rotulo} valor={c.valor} />)}</div>

export function PerfilDados() {
  const acessado = useDadosAcessados()
  // Monitor (Figma ↳ Monitor › Dados pessoais): nome completo dele; os demais campos seguem o mock
  const nome = useProfile() === 'Monitor' ? 'Felipe Araujo Silva Nunes' : acessado?.nome
  return <TelaCadastro titulo="Dados pessoais">
    <Campos lista={nome ? dadosPessoais.map((c) => (c.rotulo === 'Nome' ? { ...c, valor: nome } : c)) : dadosPessoais} />
    <AvisoInfo esquema="aviso" tituloRegular titulo="Para alterar as informações, entre em contato com a secretaria da sua unidade." />
  </TelaCadastro>
}

export function PerfilEndereco() {
  return <TelaCadastro titulo="Endereço">
    <Campos lista={endereco} />
    <AvisoInfo esquema="aviso" tituloRegular titulo="Para realizar a atualização do seu endereço, contate a secretaria da sua unidade." />
  </TelaCadastro>
}

export function PerfilPolo() {
  const vazio = useScreenStatus() === 'vazio'
  return <TelaCadastro titulo="Polo EaD">
    {vazio
      ? <div className="flex flex-col items-center gap-4 p-4"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum Polo Ead localizado para esta matrícula.</p></div>
      : <>
          <section className="flex flex-col gap-4"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Polo EaD</h2><CampoLeitura valor={polo.nome} /></section>
          <section className="flex flex-col gap-4"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Endereço</h2><Campos lista={polo.endereco} /></section>
        </>}
  </TelaCadastro>
}

/** Botão "Salvar" da barra ({local} Botton bar - salvar): desativado (#1A1B23 12%) até haver alteração. */
function BotaoSalvar({ ativo, onClick }: { ativo: boolean; onClick: () => void }) {
  return <BarraAcoes><Button disabled={!ativo} onClick={onClick} semTooltip>Salvar</Button></BarraAcoes>
}

// Contato (7005): como no app, só o e-mail preferencial e o tipo do telefone mudam; não há adicionar nem editar números
// (aviso da secretaria sempre visível). Estado de preview "vazio" mostra "Nenhum e-mail cadastrado" e "Nenhum Telefone cadastrado".
// "Salvar" (Figma) fica ativo depois de alguma alteração e confirma "Contato atualizado".
let contatoGuardado = { emails: [...contato.emails], preferencial: 0, telefones: contato.telefones.map((t) => ({ ...t })) as { numero: string; tipo: TipoTelefone }[] }
export function PerfilContato() {
  const vazio = useScreenStatus() === 'vazio'
  const [dados, setDados] = useState(contatoGuardado)
  const [alterado, setAlterado] = useState(false)
  const [salvo, setSalvo] = useState(false)
  const mudar = (d: typeof dados) => { setDados(d); setAlterado(true) }
  const salvar = () => { contatoGuardado = { ...dados, emails: dados.emails.filter((e, i) => e.trim() || i === dados.preferencial), telefones: dados.telefones.filter((t) => t.numero.trim()) }; setDados(contatoGuardado); setAlterado(false); setSalvo(true) }
  return <TelaCadastro titulo="Contato" rodape={<BotaoSalvar ativo={alterado} onClick={salvar} />}>
    <section className="flex flex-col gap-4 pt-4">
      <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">E-mail</h2>
      {vazio
        ? <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum e-mail cadastrado</p>
        : <ListaEmails emails={dados.emails} preferencial={dados.preferencial} onPreferencial={(i) => mudar({ ...dados, preferencial: i })} />}
    </section>
    <section className="flex flex-col gap-4 pb-4">
      <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Telefone</h2>
      {vazio
        ? <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum Telefone cadastrado</p>
        : <ListaTelefones telefones={dados.telefones} onTipo={(i, tipo) => mudar({ ...dados, telefones: dados.telefones.map((t, j) => (j === i ? { ...t, tipo } : t)) })} />}
    </section>
    <AvisoInfo esquema="aviso" tituloRegular titulo="Para adicionar um contato, fale com a secretaria da sua unidade." />
    <DialogoConfirmacao aberto={salvo} onFechar={() => setSalvo(false)} titulo="Contato atualizado" />
  </TelaCadastro>
}

// Alterar senha (7037): senha atual, nova e repetir; as regras ficam verdes quando cumpridas; "Salvar" ativa com a senha
// atual preenchida, todas as regras cumpridas e a repetição igual; confirma "Senha atualizada com sucesso!" (app) e volta ao Perfil.
// Aviso do app: a senha vale também no e-commerce.
export function PerfilSenha() {
  const navegar = useNavegarComTransicao()
  const [atual, setAtual] = useState('')
  const [nova, setNova] = useState('')
  const [repetir, setRepetir] = useState('')
  const [salvo, setSalvo] = useState(false)
  const valida = !!atual && regrasSenha.every((r) => r.ok(nova)) && nova === repetir
  return <TelaCadastro titulo="Alterar senha" rodape={<BotaoSalvar ativo={valida} onClick={() => setSalvo(true)} />}>
    <div className="flex flex-col gap-4">
      <CampoSenha rotulo="Senha atual" valor={atual} onChange={setAtual} />
      <CampoSenha rotulo="Nova senha" valor={nova} onChange={setNova} />
      <div className="flex flex-col gap-1">
        <CampoSenha rotulo="Repetir senha" valor={repetir} onChange={setRepetir} />
        {repetir && repetir !== nova && <p className="px-4 text-xs leading-4 tracking-[0.4px] text-[#D41F1F]">Senha não corresponde</p>}
      </div>
    </div>
    <RegrasSenha senha={nova} />
    <p className="text-sm leading-5 tracking-[0.25px] text-[#444655]">A senha alterada aqui também será aplicada no e-commerce (caso você tenha conta).</p>
    <DialogoConfirmacao aberto={salvo} onFechar={() => { setSalvo(false); navegar(rotasEstudante.perfil, 'sair') }} titulo="Senha atualizada com sucesso!" />
  </TelaCadastro>
}

// Responsáveis (perfil Responsável da casca; Especificações › Responsáveis 1–3): abas em pílula por responsável (trocam
// na hora), "Dados Pessoais" e "Contatos" somente leitura (sem Salvar), telefones com o ícone do tipo.
export function PerfilResponsaveis() {
  const [aba, setAba] = useState(responsaveis[0].id)
  const r = responsaveis.find((x) => x.id === aba) ?? responsaveis[0]
  const titulo = (t: string) => <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">{t}</h2>
  return <TelaCadastro titulo="Responsáveis">
    <AbasPilula abas={responsaveis.map((x) => ({ id: x.id, rotulo: x.aba }))} valor={aba} onChange={setAba} rotulo="Responsáveis" className="-mx-4 px-4" />
    <section className="flex flex-col gap-4">{titulo('Dados Pessoais')}<Campos lista={[{ rotulo: 'Nome', valor: r.nome }, { rotulo: 'CPF', valor: r.cpf }, { rotulo: 'RG', valor: r.rg }, { rotulo: 'Nascimento', valor: r.nascimento }]} /></section>
    <section className="flex flex-col gap-4">{titulo('Contatos')}
      <CampoLeitura rotulo="E-mail" valor={r.email} />
      {r.telefones.map((t, i) => { const tipo = tiposTelefone.find((x) => x.id === t.tipo) ?? tiposTelefone[1]; return <CampoLeitura key={i} rotulo="Telefone" valor={t.numero} fim={<span title={t.tipo} aria-label={t.tipo}>{tipo.icone('size-[18px]')}</span>} /> })}
    </section>
  </TelaCadastro>
}