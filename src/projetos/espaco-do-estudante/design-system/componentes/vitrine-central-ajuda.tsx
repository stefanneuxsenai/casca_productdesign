import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { AnexoContato, BarraEnviarAjuda, CampoSelecaoAjuda, ItemMenuAjuda, MenuSelecaoAjuda, type ArquivoContato } from './central-ajuda-contato'
import { BolhaMensagem, CartaoResolvido, FiltroConversas, ItemConversa, MarcaConversa } from './central-ajuda-conversa'
import { BarraContatoAjuda, CabecalhoCentralAjuda, CabecalhoTopicoAjuda, FolhaRespostaAjuda, ItemPerguntaAjuda, ItemTopicoAjuda, ListaAjuda, type AbaAjuda } from './central-ajuda'
// Seção da vitrine: componentes da Central de ajuda (registrada em src/projetos/vitrines.ts).
export function VitrineCentralAjuda() {
  const [aba, setAba] = useState<AbaAjuda>('faq')
  const [busca, setBusca] = useState('')
  const [folha, setFolha] = useState(false)
  const [arquivos, setArquivos] = useState<ArquivoContato[]>([])
  const [setor, setSetor] = useState<string>()
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CabecalhoCentralAjuda, ItemTopicoAjuda e BarraContatoAjuda" nota="faq-nav com busca e abas (ponto vermelho nas conversas não lidas), List_Action_Interactive e a barra Entrar em contato (Tópicos 49300)">
      <div className="w-[360px] overflow-hidden rounded-xl bg-[#F2F4F6]">
        <CabecalhoCentralAjuda aba={aba} onAba={setAba} busca={busca} onBusca={setBusca} naoLidas onVoltar={() => undefined} />
        <ListaAjuda>
          <ItemTopicoAjuda icone="conta" titulo="Conta" detalhe="Dados, acesso e e-mails" onClick={() => undefined} />
          <ItemTopicoAjuda icone="financeiro" titulo="Financeiro" detalhe="Boletos, IRPF e seus cartões" onClick={() => undefined} />
        </ListaAjuda>
        <BarraContatoAjuda onClick={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="CabecalhoTopicoAjuda, ItemPerguntaAjuda e FolhaRespostaAjuda" nota="Perguntas do tópico (49450) e Modal sheet - descrição ajuda com Thumbs_Button (49466)">
      <div className="w-[360px] overflow-hidden rounded-xl bg-[#F2F4F6]">
        <CabecalhoTopicoAjuda titulo="Conta" onVoltar={() => undefined} />
        <ListaAjuda><ItemPerguntaAjuda pergunta="Como editar meus dados pessoais?" onClick={() => setFolha(true)} /><ItemPerguntaAjuda pergunta="Como acessar minhas notas?" onClick={() => setFolha(true)} /></ListaAjuda>
      </div>
      <Button variant="outline" onClick={() => setFolha(true)}>Abrir resposta</Button>
      <FolhaRespostaAjuda aberto={folha} onFechar={() => setFolha(false)} pergunta="Como editar meus dados pessoais?" resposta="Na seção de Dados Pessoais, você tem a opção de alterar sua senha e visualizar suas informações. Para quaisquer modificações em outros dados, solicitamos que entre em contato com a secretaria da sua unidade." />
    </Bloco>
    <Bloco titulo="CampoSelecaoAjuda, MenuSelecaoAjuda, AnexoContato e BarraEnviarAjuda" nota="Campos do formulario Entrar em contato (49379 a 49897): selecao em folha ou menu, anexo com validacao de formato e 2 MB, botao Enviar">
      <div className="flex w-[360px] flex-col gap-3 rounded-xl bg-white p-4">
        <CampoSelecaoAjuda rotulo="Matricula" valor="Superior de Tecnologia em Analise e Desenvolvimento de Sistemas" />
        <MenuSelecaoAjuda rotulo="Setor" valor={setor}>{(fechar) => ['Secretaria', 'Financeiro', 'Pedagogico'].map((s) => <ItemMenuAjuda key={s} rotulo={s} selecionado={s === setor} onClick={() => { setSetor(s); fechar() }} />)}</MenuSelecaoAjuda>
        <CampoSelecaoAjuda rotulo="Assunto" desativado />
        <AnexoContato arquivos={arquivos} onChange={setArquivos} />
        <BarraEnviarAjuda onEnviar={() => undefined} desativado={!setor} />
      </div>
    </Bloco>
    <Bloco titulo="FiltroConversas, ItemConversa, BolhaMensagem, MarcaConversa e CartaoResolvido" nota="Atendimento (49320) e conversas (49517 a 49749)">
      <div className="flex w-[360px] flex-col gap-3 rounded-xl bg-white pb-4">
        <FiltroConversas rotulo="Todas conversas" opcoes={[{ id: 'todas', rotulo: 'Todas conversas' }, { id: 'abertas', rotulo: 'Abertas' }]} valor="todas" onValor={() => undefined} naoLidas={false} onNaoLidas={() => undefined} />
        <ItemConversa avatar="doc" titulo="Acesso a conta" detalhe="#123 • Secretaria" naoLidas={3} quando="13:13" />
        <ItemConversa avatar="carteira" titulo="Segunda via de boleto" detalhe="#789 • Financeiro" quando="Ontem" resolvida />
        <div className="flex flex-col gap-3 bg-[#F2F4F6] p-4">
          <MarcaConversa cor="azul">Atendimento iniciado</MarcaConversa>
          <MarcaConversa cor="laranja">Transferência de setor - Secretaria</MarcaConversa>
          <BolhaMensagem de="outro" nome="Laura Moura" setor="Secretaria" hora="15:00">Olá! Como posso ajudar?</BolhaMensagem>
          <BolhaMensagem de="eu" hora="15:01">Preciso de ajuda com o boleto.</BolhaMensagem>
          <CartaoResolvido />
        </div>
      </div>
    </Bloco>
  </div>
}