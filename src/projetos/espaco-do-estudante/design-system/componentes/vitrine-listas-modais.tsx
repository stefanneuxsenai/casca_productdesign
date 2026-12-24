import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { AvatarEdu } from './avatar'
import { CamposEntidadeUnidade } from './campos-entidade-unidade'
import { BotaoContorno } from './desempenho-conteudo'
import { ItemLista } from './lista'
import { CaixaSelecao } from './caixa-selecao'
import { ItemIconeLista, ItemPeriodoColapsavel, ItemSelecaoLista, ItemUsuarioLista, LinhaPagamentoItem, ListaDadoInfo, ListaPagamentoTipoCartao, MiniaturaLista, TituloBlocoLista } from './listas-extras'
import { ItemMensagemCentral, ItemMensagemPerfil } from './mensagens-lista'
import { EmojiRate, GrupoAvaliacao, ItemAvaliacao, rotulosAlimentacao } from './avaliacao-itens'
import { ModalChatIA, ModalDesktop, ModalNoticia, ModalOpiniao, PainelChatIA, VisualizadorMemorias } from './modais-extras'
const filhos = [{ nome: '{filho1}', src: '' }, { nome: '{filho1}', src: '' }, { nome: '{filho1}', src: '' }]
export function VitrineListasExtras() {
  const [aberto, setAberto] = useState<string | null>('cartao')
  const [sel, setSel] = useState('a')
  const [periodo, setPeriodo] = useState(true)
  const [marcado, setMarcado] = useState(false)
  const [nota, setNota] = useState<number | undefined>(4)
  const [entidade, setEntidade] = useState<string>()
  const [unidade, setUnidade] = useState<string>()
  return <div className="space-y-6">
    <Bloco titulo="ItemLista: Monogram, Image, Video e Badge" nota="`inicio` e `fim` aceitam qualquer nó; MiniaturaLista (56px, vídeo 100x56)">
      <div className="max-w-[420px] rounded-xl bg-white py-2">
        <ItemLista titulo="Monogram" apoio="Texto de apoio" inicio={<AvatarEdu letra="M" />} fim={<span className="grid size-5 place-items-center rounded-full bg-[var(--edu-p-600)] text-[11px] text-white">3</span>} divisoria />
        <ItemLista titulo="Image" apoio="Texto de apoio" inicio={<MiniaturaLista />} divisoria />
        <ItemLista titulo="Video" apoio="Texto de apoio" inicio={<MiniaturaLista video />} />
      </div>
    </Bloco>
    <Bloco titulo="Pagamento" nota="ListaPagamentoTipoCartao, LinhaPagamentoItem e ListaDadoInfo">
      <div className="max-w-[360px] rounded-xl bg-white">
        <ListaPagamentoTipoCartao titulo="Cartão de crédito" aberto={aberto === 'cartao'} onAlternar={() => setAberto(aberto === 'cartao' ? null : 'cartao')}><LinhaPagamentoItem parcela="1x" valorParcela="R$ 250,00" data="10/08/24" valorTotal="R$ 250,00" onClick={() => {}} /></ListaPagamentoTipoCartao>
        <ListaPagamentoTipoCartao titulo="Boleto" />
        <ListaDadoInfo rotulo="CPF" valor="000.000.000-00" />
      </div>
    </Bloco>
    <Bloco titulo="ItemSelecaoLista e ItemPeriodoColapsavel" nota="rádio à esquerda ou à direita; período com contagem e disciplinas">
      <div className="grid max-w-[560px] gap-4 rounded-xl bg-white p-4">
        <div role="radiogroup"><ItemSelecaoLista titulo="Opção A" descricao="Descrição" selecionado={sel === 'a'} onChange={() => setSel('a')} radio="inicio" /><ItemSelecaoLista titulo="Opção B" descricao="Descrição" selecionado={sel === 'b'} onChange={() => setSel('b')} /></div>
        <ItemPeriodoColapsavel periodo="1º período" quantidade={3} aberto={periodo} onAlternar={() => setPeriodo(!periodo)} disciplinas={['Matemática', 'Português', 'História']} />
      </div>
    </Bloco>
    <Bloco titulo="ItemUsuarioLista, ItemIconeLista e TituloBlocoLista" nota="avatar 40, ações à direita; título de bloco normal e em destaque">
      <div className="max-w-[360px] rounded-xl bg-white py-2">
        <ItemUsuarioLista nome="{nome}" fim={<CaixaSelecao rotulo="Selecionar" marcado={marcado} onChange={setMarcado} />} />
        <ItemUsuarioLista nome="{nome}" />
        <ItemUsuarioLista nome="{nome}" fim="seta" />
        <ItemUsuarioLista nome="{nome}" fim="curtir" />
        <ItemUsuarioLista nome="{nome}" fim={{ acao: 'Acordar' }} />
        <ItemUsuarioLista nome="{nome}" apoio="{email}" fim="remover" />
        <div className="px-4 pt-2"><ItemIconeLista texto="{item}" /><TituloBlocoLista texto="{TEXT}" contagem={8} /><TituloBlocoLista texto="{TEXT}" contagem={8} destaque /></div>
      </div>
    </Bloco>
    <Bloco titulo="CamposEntidadeUnidade" nota="Central DR: Entidade (158) e Unidade lado a lado, gap 16; rótulo pequeno em cima depois de escolher">
      <div className="max-w-[522px] rounded-xl bg-white p-4"><CamposEntidadeUnidade entidades={['SENAI', 'SESI']} unidades={['Florianópolis - Centro', 'Joinville', 'Blumenau']} entidade={entidade} onEntidade={setEntidade} unidade={unidade} onUnidade={setUnidade} /></div>
    </Bloco>
    <Bloco titulo="Linhas de mensagem" nota="ItemMensagemPerfil e ItemMensagemCentral: não lida, lida, opções e Arquivar">
      <div className="grid max-w-[380px] gap-6 rounded-xl bg-white p-2">
        <div><ItemMensagemPerfil nome="{name}" filhos={filhos} hora="13:13" naoLidas={3} /><ItemMensagemPerfil nome="{name}" filhos={filhos} hora="13:13" /><ItemMensagemPerfil nome="{name}" filhos={filhos} hora="13:13" naoLidas={3} opcoes /><ItemMensagemPerfil nome="List item" filhos={filhos} hora="13:13" arquivar /></div>
        <div><ItemMensagemCentral nome="{name}" protocolo="{#964 • setor}" assunto="{Assunto}" situacao="transferencia" hora="13:13" naoLidas={3} /><ItemMensagemCentral nome="{name}" protocolo="{#964 • setor}" assunto="{Assunto}" situacao="resolvido" hora="13:13" /><ItemMensagemCentral nome="{name}" assunto="{Assunto}" hora="13:13" opcoes /><ItemMensagemCentral nome="List item" assunto="{Assunto}" hora="13:13" arquivar /></div>
      </div>
    </Bloco>
    <Bloco titulo="Avaliação por item" nota="EmojiRate, ItemAvaliacao e GrupoAvaliacao (comentário com + e lixeira)">
      <div className="grid max-w-[560px] gap-4 rounded-xl bg-white p-4">
        <EmojiRate valor={nota} onChange={setNota} rotulos={rotulosAlimentacao} />
        <ItemAvaliacao nome="{nome}" valor={nota} onChange={setNota} />
        <GrupoAvaliacao rotulos={rotulosAlimentacao} itens={['Carla Schleif', 'Leo Bator', 'Cristofer Sip', 'João Philips'].map((n) => ({ id: n, nome: n }))} />
      </div>
    </Bloco>
  </div>
}
export function VitrineModaisExtras() {
  const [m, setM] = useState<string | null>(null)
  const [memoria, setMemoria] = useState(false)
  const fechar = () => setM(null)
  const conteudo = <><p className="text-sm leading-5 text-[#15161F]">Você deseja realmente excluir esta postagem?</p><div className="mt-4 flex gap-2"><button type="button" onClick={fechar} className="h-9 flex-1 rounded-full bg-[#D41F1F] text-xs font-medium text-white">Excluir</button><BotaoContorno onClick={fechar} className="flex-1">Cancelar</BotaoContorno></div></>
  return <div className="space-y-6">
    <Bloco titulo="Modais" nota="ModalDesktop (pequeno 328 / médio 431 / grande 570), ModalNoticia, VisualizadorMemorias, ModalChatIA e ModalOpiniao (NPS e CSAT)">
      <div className="flex flex-wrap gap-3 rounded-xl bg-white p-4">
        {[['pequeno', 'Pequeno'], ['medio', 'Médio'], ['grande', 'Grande'], ['voltar', 'Com voltar'], ['noticia', 'Notícia'], ['mem-d', 'Memórias (desktop)'], ['mem-m', 'Memórias (mobile)'], ['ia', 'Chat IA'], ['nps', 'Opinião NPS'], ['csat', 'Opinião CSAT']].map(([id, rotulo]) =>
          <BotaoContorno key={id} onClick={() => setM(id)}>{rotulo}</BotaoContorno>)}
      </div>
    </Bloco>
    <ModalDesktop aberto={m === 'pequeno'} onFechar={fechar} titulo="Excluir" tamanho="pequeno">{conteudo}</ModalDesktop>
    <ModalDesktop aberto={m === 'medio'} onFechar={fechar} titulo="Excluir" tamanho="medio">{conteudo}</ModalDesktop>
    <ModalDesktop aberto={m === 'grande'} onFechar={fechar} titulo="Excluir" tamanho="grande">{conteudo}</ModalDesktop>
    <ModalDesktop aberto={m === 'voltar'} onFechar={fechar} titulo="Detalhes" cabecalho="voltar">{conteudo}</ModalDesktop>
    <ModalNoticia aberto={m === 'noticia'} onFechar={fechar} titulo="Vem aí 8º Encontro do nosso Clube de Leitura online" tempo="Há 3 horas"><p>Prepare-se para mais uma experiência literária incrível! No dia 31 de outubro, às 18h30, acontecerá o 8º Encontro do nosso Clube de Leitura, agora em formato online.</p><p>#rededebibliotecassesisenai #incentivoaleitura #clubedeleitura</p></ModalNoticia>
    <VisualizadorMemorias aberto={m === 'mem-d'} onFechar={fechar} titulo="{title}" naMemoria={memoria} onAlternarMemoria={() => setMemoria(!memoria)} />
    <VisualizadorMemorias aberto={m === 'mem-m'} onFechar={fechar} titulo="{title}" dispositivo="mobile" naMemoria={memoria} onAlternarMemoria={() => setMemoria(!memoria)} />
    <ModalChatIA aberto={m === 'ia'} onFechar={fechar} onUsarTexto={() => {}} />
    <ModalOpiniao aberto={m === 'nps'} onFechar={fechar} descricao="{descrição}" onEnviar={() => {}} />
    <ModalOpiniao aberto={m === 'csat'} onFechar={fechar} tipo="csat" descricao="{descrição}" onEnviar={() => {}} />
    <Bloco titulo="PainelChatIA (fases)" nota="inicial, digitando, gerando e resultado">
      <div className="flex flex-wrap gap-4 rounded-xl bg-white p-4">
        <PainelChatIA fase="inicial" prompt="" />
        <PainelChatIA fase="digitando" prompt="Crie uma postagem entusiasmada para um bom dia de aula e uma pausa pro almoço" />
        <PainelChatIA fase="gerando" prompt="Crie uma postagem entusiasmada para um bom dia de aula" />
        <PainelChatIA fase="resultado" prompt="" resultado="Depois de uma manhã cheia de aprendizados, chega um dos momentos mais importantes do dia: a hora do almoço." />
      </div>
    </Bloco>
  </div>
}
