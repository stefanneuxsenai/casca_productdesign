import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useProfile } from '@/journey/profile'
import IconEmail from '~icons/material-symbols/mail-rounded'
import IconChat from '~icons/material-symbols/chat-rounded'
import { BotaoLinkPerfil } from '../design-system/componentes/acoes'
import { BarraTopoApp } from '../design-system/componentes/desempenho'
import { GrupoLinks, InterruptorEduca } from '../design-system/componentes/perfil'
import { RodapeEstudante } from './navegacao-estudante'
import { rotasEstudante } from './rotas-estudante'
import { comTransicao, useNavegarComTransicao } from './transicao'
// Configurações de notificação (Figma ↳ Estudante › Notificações: Notificações Push 6805 / 6835 e Especificações 6866;
// via e-mail 6891; via WhatsApp 6904). Fundo #F2F4F6 com grupos brancos (raio 16) de itens com título 14/20, descrição
// 12/16 #8B8B97 e o interruptor. "Manter todas as notificações" liga/desliga todas as push (6805 ↔ 6835). E-mail e
// WhatsApp entram pela direita a partir de "Outros tipos de notificações". As escolhas ficam guardadas enquanto o
// protótipo está aberto. Estado de preview "carregando" (app real): itens "Carregando..." pulsando no lugar das push.
type Item = { id: string; titulo: string; descricao: string }
const push = {
  gerais: [
    { id: 'pendencias', titulo: 'Pendências ', descricao: 'Receba notificações relacionadas a novas pendências geradas no sistema.' },
    { id: 'avisos', titulo: 'Avisos', descricao: 'Desative ou ative notificações relacionadas aos avisos gerais do app.' },
    { id: 'noticias', titulo: 'Notícias', descricao: 'Desative ou ative notificações sempre que uma nova notícia for cadastrada.' },
  ],
  especificas: [
    { id: 'assinatura', titulo: 'Assinatura de documentos', descricao: 'Desative ou ative notificações quando existir alguma pendência relacionada à assinatura de documentos.' },
    { id: 'desempenho', titulo: 'Desempenho', descricao: 'Receba notificações sempre que for cadastrada uma nova nota, prova ou atualização de acompanhamentos' },
    { id: 'financeiro', titulo: 'Financeiro', descricao: 'Desative ou ative notificações relacionadas a boletos novos, em atraso e antes do vencimento.' },
    { id: 'rematricula', titulo: 'Rematrícula', descricao: 'Receba notificações relacionadas ao rematrícula, atualização de status ou em casos que exista uma pendência.' },
    { id: 'pesquisas', titulo: 'Pesquisas e Feedback', descricao: 'Desative ou ative notificações quando novas pesquisas ou feedback são disponibilizadas para responder.' },
    { id: 'requerimento', titulo: 'Requerimento', descricao: 'Receba notificações referente a pendências, status do seu requerimento e boletos.' },
  ],
} satisfies Record<string, Item[]>
const email: Item[] = [
  { id: 'e-pendencias', titulo: 'Pendências ', descricao: 'Desative ou ative notificações relacionadas a novas pendências geradas no sistema.' },
  { id: 'e-financeiro', titulo: 'E-mail do financeiro', descricao: 'Desative ou ative notificações relacionadas a boletos novos, em atraso e antes do vencimento.' },
  { id: 'e-rematricula', titulo: 'E-mail de rematrícula', descricao: 'Receba notificações relacionadas a períodos de rematrícula , status da sua rematrícula ou pendencias atrelado ao seu usuário ou dependentes.' },
  { id: 'e-requerimento', titulo: 'E-mail de requerimento', descricao: 'Receba notificações referente a pendências, status do seu requerimento e boletos.' },
  { id: 'e-pesquisas', titulo: 'E-mail de pesquisas e feedbacks', descricao: 'Desative ou ative notificações quando novas pesquisas ou feedback são disponibilizadas para responder.' },
  { id: 'e-mensagens', titulo: 'E-mail sobre mensagens', descricao: 'Desative ou ative notificações quando uma nova mensagem for recebida.' },
]
const whatsapp: Item[] = [
  { id: 'w-rematricula', titulo: 'Mensagem de rematrícula', descricao: 'Receba notificações relacionadas a períodos de rematrícula , status da sua rematrícula ou pendencias atrelado ao seu usuário ou dependentes.' },
  { id: 'w-requerimento', titulo: 'Mensagem de requerimento', descricao: 'Receba notificações referente a pendências, status do seu requerimento e boletos.' },
  { id: 'w-chats', titulo: 'Mensagem sobre chats', descricao: 'Desative ou ative notificações quando uma nova mensagem for recebida.' },
]
const pushIds = [...push.gerais, ...push.especificas].map((i) => i.id)
let ligadas = new Set<string>([...pushIds, ...email.map((i) => i.id), ...whatsapp.map((i) => i.id)])

function useLigadas() {
  const [estado, setEstado] = useState(ligadas)
  const atualizar = (s: Set<string>) => { ligadas = s; setEstado(s) }
  const alternar = (id: string, v: boolean) => { const s = new Set(estado); if (v) s.add(id); else s.delete(id); atualizar(s) }
  return { estado, alternar, atualizar }
}
/** Item com título, descrição e interruptor (Button_Link_Profile Type=Switch com descrição). */
function ItemInterruptor({ item, ligado, onChange }: { item: Item; ligado: boolean; onChange: (v: boolean) => void }) {
  return <div className="flex items-center gap-3">
    <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{item.titulo}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{item.descricao}</span></span>
    <InterruptorEduca ligado={ligado} onChange={onChange} rotulo={item.titulo.trim()} />
  </div>
}
const Titulo = ({ children }: { children: ReactNode }) => <h2 className="text-sm leading-5 !font-bold tracking-[0.1px] !text-[#15161F]">{children}</h2>
function TelaConfig({ titulo, voltarPara, children }: { titulo: string; voltarPara: string; children: ReactNode }) {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(voltarPara, 'sair'))
  return <>
    {!modoMobile && <PageHeader title={titulo} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="notificacoes" />}>
      <BarraTopoApp titulo={titulo} cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-4 px-4 py-2">{children}</div>
    </TelaMobile>
  </>
}
const Grupo = ({ itens, l, carregando }: { itens: Item[]; l: ReturnType<typeof useLigadas>; carregando?: boolean }) => carregando
  ? <div className="animate-pulse" aria-busy="true"><GrupoLinks>{itens.map((i) => <ItemInterruptor key={i.id} item={{ id: i.id, titulo: 'Carregando...', descricao: 'Carregando...' }} ligado={false} onChange={() => {}} />)}</GrupoLinks></div>
  : <GrupoLinks>{itens.map((i) => <ItemInterruptor key={i.id} item={i} ligado={l.estado.has(i.id)} onChange={(v) => l.alternar(i.id, v)} />)}</GrupoLinks>

export default function ConfigNotificacoes() {
  const navegar = useNavegarComTransicao()
  const l = useLigadas()
  const carregando = useScreenStatus() === 'carregando'
  // Monitor (Figma ↳ Monitor › Configuração): só "Manter todas" e Pendências, Avisos e Notícias; sem as específicas nem e-mail/WhatsApp
  const eMonitor = useProfile() === 'Monitor'
  const ids = eMonitor ? push.gerais.map((i) => i.id) : pushIds
  const todas = ids.every((id) => l.estado.has(id))
  const manter = (v: boolean) => { const s = new Set(l.estado); ids.forEach((id) => (v ? s.add(id) : s.delete(id))); l.atualizar(s) }
  return <TelaConfig titulo="Notificações Push" voltarPara={rotasEstudante.notificacoes}>
    <GrupoLinks><ItemInterruptor item={{ id: 'todas', titulo: 'Manter todas as notificações ', descricao: 'Desative ou ative todas as notificações push. Ainda é possível encontrar as notificações dentro do app.' }} ligado={todas} onChange={manter} /></GrupoLinks>
    <Grupo itens={push.gerais} l={l} carregando={carregando} />
    {!eMonitor && <>
    <Titulo>Notificações específicas </Titulo>
    <Grupo itens={push.especificas} l={l} carregando={carregando} />
    <Titulo>Outros tipos de notificações</Titulo>
    <GrupoLinks><BotaoLinkPerfil rotulo="Notificações via e-mail" icone={<IconEmail />} onClick={() => navegar(rotasEstudante.configNotificacoesEmail, 'entrar')} /></GrupoLinks>
    <GrupoLinks><BotaoLinkPerfil rotulo="Notificações via Whatsapp" icone={<IconChat />} onClick={() => navegar(rotasEstudante.configNotificacoesWhatsapp, 'entrar')} /></GrupoLinks>
    </>}
  </TelaConfig>
}

export function ConfigNotificacoesEmail() {
  const l = useLigadas()
  return <TelaConfig titulo="Notificações via  e-mail" voltarPara={rotasEstudante.configNotificacoes}>
    {email.map((i) => <Grupo key={i.id} itens={[i]} l={l} />)}
  </TelaConfig>
}
export function ConfigNotificacoesWhatsapp() {
  const l = useLigadas()
  return <TelaConfig titulo="Notificações via Whatsapp" voltarPara={rotasEstudante.configNotificacoes}>
    {whatsapp.map((i) => <Grupo key={i.id} itens={[i]} l={l} />)}
  </TelaConfig>
}
