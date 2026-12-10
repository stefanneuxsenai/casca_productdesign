import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { ItemMensagemPerfil } from './mensagens-lista'
import { AreaMensagensVazia, BalaoMensagem, CabecalhoChatDesktop, CampoMensagemDesktop, ChipPilulaFiltro, FiltroDependente, ItemContatoConversa, ModalConfirmarDesktop, ModalPerfilDocente, TituloListaConversas } from './mensagens-desktop'
import dependente1 from '../ilustracoes/img/responsavel/dependente-1.png'
import dependente2 from '../ilustracoes/img/responsavel/dependente-2.png'
// Seção da vitrine: Mensagens do Responsável no desktop (Figma ↳ Responsável › Mensagens, 96950:108500; registrada em src/projetos/vitrines.ts).
const filhos = [{ nome: 'Luiza M.', src: dependente1 }, { nome: 'Marcos A.', src: dependente2 }]
const opcoes = [{ id: 'todos', rotulo: 'Todos dependentes' }, { id: 'luiza', rotulo: 'Luiza Melo Medeiros' }, { id: 'marcos', rotulo: 'Marcos Almeida Medeiros' }]
export function VitrineMensagens() {
  const [soNaoLidas, setSoNaoLidas] = useState(false)
  const [dep, setDep] = useState('todos')
  const [texto, setTexto] = useState('')
  const [modal, setModal] = useState<'perfil' | 'ocultar' | null>(null)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="ItemMensagemPerfil (desktop)" nota="List_Message_Line_Item_Perfil, Dispositivo=Desktop: nome 16/24 Bold, chips 14/20 com avatar de 18px, hora 12; `selecionada` pinta a conversa aberta">
      <div className="w-[396px] bg-white"><ItemMensagemPerfil desktop nome="Pedro dos Santos" filhos={[filhos[0]]} hora="13:13" naoLidas={3} /><ItemMensagemPerfil desktop selecionada nome="Maria Vicentina" filhos={filhos} hora="Ontem" /></div>
    </Bloco>
    <Bloco titulo="Filtros e títulos da lista" nota="FiltroDependente (Todos dependentes ▾), ChipPilulaFiltro (Todas / Não lidas) e TituloListaConversas (CONVERSAS n)">
      <div className="flex w-[396px] flex-col gap-2 bg-white py-2">
        <div className="flex items-center justify-between px-4"><FiltroDependente valor={dep} opcoes={opcoes} onChange={setDep} /><div className="flex gap-2"><ChipPilulaFiltro rotulo="Todas" selecionado={!soNaoLidas} onClick={() => setSoNaoLidas(false)} /><ChipPilulaFiltro rotulo="Não lidas" selecionado={soNaoLidas} onClick={() => setSoNaoLidas(true)} /></div></div>
        <TituloListaConversas titulo="Conversas" numero={2} />
        <ItemContatoConversa nome="José Carlos" filhos={[filhos[0]]} />
      </div>
    </Bloco>
    <Bloco titulo="AreaMensagensVazia" nota="Nenhuma conversa selecionada (Empty_MessageBallon 164) e Você ja leu todas as mensagens (Empty_Message 170)">
      <div className="flex h-[300px] gap-4 bg-[#F2F4F6] p-4"><AreaMensagensVazia /><AreaMensagensVazia tipo="sem-nao-lidas" /></div>
    </Bloco>
    <Bloco titulo="CabecalhoChatDesktop" nota="Top_Chat_Desktop: avatar 32, nome 16/24 Bold, cargo 12/16, Ver perfil; com a faixa Fora do expediente">
      <div className="w-[760px] rounded-2xl bg-white pb-2"><CabecalhoChatDesktop nome="José Carlos" cargo="Docente" foraExpediente onVerPerfil={() => setModal('perfil')} /></div>
    </Bloco>
    <Bloco titulo="BalaoMensagem" nota="Message_Type_Balloon: recebida/enviada, check simples e duplo, Editada, reação, arquivo, áudio e oculta. Passe o mouse para reagir; o ⋯ (Editar, Ocultar) só aparece nas enviadas">
      <div className="flex w-[760px] flex-col gap-3 rounded-2xl bg-[#F2F4F6] p-4">
        <BalaoMensagem lado="esquerda" texto="Poderia confirmar se ela vai à visita técnica de sexta?" hora="13:12" />
        <BalaoMensagem lado="direita" texto="Confirmo a visita técnica de sexta." hora="13:20" editada reacao="❤" />
        <BalaoMensagem lado="direita" texto="Enviada, ainda sem leitura." hora="13:21" />
        <BalaoMensagem lado="direita" texto="Lida pelo docente." hora="13:22" visto />
        <BalaoMensagem lado="esquerda" texto="Segue o material da aula." hora="13:23" anexo={{ tipo: 'arquivo', nome: 'Material-aula-12.pdf', tamanho: '1,2 MB' }} />
        <BalaoMensagem lado="esquerda" texto="" hora="13:24" anexo={{ tipo: 'audio', duracao: '0:42' }} />
        <BalaoMensagem lado="direita" texto="" hora="13:25" visto oculta />
      </div>
    </Bloco>
    <Bloco titulo="CampoMensagemDesktop" nota="Input_Message_desktop: imagem, vídeo, áudio e PDF (só visuais), pílula Escrever mensagem e enviar; em edição troca por [x] e confirmar">
      <div className="flex w-[760px] flex-col gap-2 rounded-2xl bg-white"><CampoMensagemDesktop valor={texto} onChange={setTexto} onEnviar={() => setTexto('')} /><CampoMensagemDesktop editando valor="Confirmo a visita técnica de sexta." onChange={() => undefined} onEnviar={() => undefined} /></div>
    </Bloco>
    <Bloco titulo="Modais" nota="ModalPerfilDocente (Figma 96950:108581, 570px) e ModalConfirmarDesktop (Modal_Delete, 570px)">
      <div className="flex gap-2"><Button variant="outline" onClick={() => setModal('perfil')}>Perfil do docente</Button><Button variant="outline" onClick={() => setModal('ocultar')}>Ocultar mensagem</Button></div>
      <ModalPerfilDocente aberto={modal === 'perfil'} onFechar={() => setModal(null)} nome="Pedro dos Santos" cargo="Docente" estudantes={[filhos[0]]} />
      <ModalConfirmarDesktop aberto={modal === 'ocultar'} titulo="Ocultar" texto="Você deseja realmente ocultar esta mensagem?" rotuloConfirmar="Ocultar" onFechar={() => setModal(null)} onConfirmar={() => setModal(null)} />
    </Bloco>
  </div>
}
