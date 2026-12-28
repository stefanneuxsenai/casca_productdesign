import { useNavigate } from 'react-router-dom'
import IconSignature from '~icons/material-symbols/signature-rounded'
import IconBadge from '~icons/material-symbols/badge-rounded'
import IconId from '~icons/material-symbols/assignment-ind'
import IconDeveloperGuide from '~icons/material-symbols/developer-guide-rounded'
import IconChart from '~icons/material-symbols/bar-chart-rounded'
import IconFolder from '~icons/material-symbols/folder-rounded'
import IconCard from '~icons/material-symbols/credit-card'
import IconAssignmentAdd from '~icons/material-symbols/assignment-add-rounded'
import IconHelp from '~icons/material-symbols/help-rounded'
import IconEventNote from '~icons/material-symbols/event-note-rounded'
import IconContract from '~icons/material-symbols/contract-rounded'
import IconFactCheck from '~icons/material-symbols/fact-check-rounded'
import IconFamily from '~icons/material-symbols/family-restroom-rounded'
import IconChatBubble from '~icons/material-symbols/chat-bubble-rounded'
import IconCompra from '~icons/material-symbols/local-mall-rounded'
import { FolhaModal } from '../design-system/componentes/folha-modal'
import type { CursoRecomendado } from '../design-system/componentes/curso'
import fotoCursoPadrao from '../design-system/ilustracoes/img/descubra/curso-energia-folha.jpg'
import { MenuServicos, type ServicoMenu } from '../design-system/componentes/menu-servicos'
import { rotasEstudante, type DestinoEstudante } from './rotas-estudante'
// Partes da Home do Estudante que abrem por cima da tela (Figma ↳ Estudante, seção Home):
//   MenuMaisOpcoes = "Nav-Mobile_Menu_Line" (nó 96862:8769): todos os serviços, com busca (atalho "Mais opções" e busca da Home).
//   FolhaCurso     = "Modal sheet - detalhes do curso": recomendação de curso, aberta pelo banner de desconto.
// Ícones Material Symbols Rounded preenchidos, como no Figma; destinos lidos das interações do protótipo.
const servicos: (ServicoMenu & { id: DestinoEstudante })[] = [
  { id: 'assinaturas', rotulo: 'Assinatura de documentos', apoio: 'Acesse e assine seus documentos', icone: IconSignature },
  { id: 'carteira', rotulo: 'Carteira de transporte público', apoio: 'Compartilhar dados', icone: IconBadge },
  { id: 'identificacao', rotulo: 'Identificação Estudantil', apoio: 'Visualizar', icone: IconId },
  { id: 'certificados', rotulo: 'Certificados', apoio: 'Acessar e baixar seus certificados', icone: IconDeveloperGuide },
  { id: 'desempenho', rotulo: 'Desempenho', apoio: 'Boletim, notas e frequência', icone: IconChart },
  { id: 'documentos', rotulo: 'Documentos', apoio: 'Manual, calendário acadêmico e mais', icone: IconFolder },
  { id: 'financeiro', rotulo: 'Financeiro', apoio: 'Boletos, IRFF e seus cartões', icone: IconCard },
  { id: 'pendencias', rotulo: 'Pendência de Documentação', apoio: 'Envie os documentos solicitados e acompanhe o fluxo', icone: IconAssignmentAdd },
  { id: 'pesquisas', rotulo: 'Pesquisa de satisfação', apoio: 'Pesquisa de entrada, saída e serviços', icone: IconHelp },
  { id: 'quadro', rotulo: 'Quadro de horários', apoio: 'Horário de aulas, salas e docentes', icone: IconEventNote },
  { id: 'rematricula', rotulo: 'Rematrícula', apoio: 'Renovação das matrículas', icone: IconContract },
  { id: 'requerimentos', rotulo: 'Requerimentos', apoio: 'Solicitações de documentos e serviços', icone: IconFactCheck },
  { id: 'ajuda', rotulo: 'Central de ajuda', apoio: 'Perguntas frequentes e atendimento via suporte', icone: IconChatBubble },
]
// "Em alta" da Pesquisa ativa: cada busca leva ao serviço correspondente.
const emAlta: { id: string; rotulo: string; destino: DestinoEstudante }[] = [
  { id: 'atestado', rotulo: 'Atestado de frequências', destino: 'requerimentos' },
  { id: 'docs-rematricula', rotulo: 'Documentos de rematricula', destino: 'rematricula' },
]
/** Menu com todos os serviços (Nav-Mobile_Menu_Line). `focarBusca`: abre na Pesquisa ativa (busca da Home). */
// Menu do Responsável (Figma 96910:71760 e 99092:43786): Comprar Material no topo, depois Meus dependentes e Mensagens primeiro, depois os serviços do estudante na ordem do
// Figma (Assinatura … Pesquisas e Feedback) e os demais.
const ordemResponsavel = ['assinaturas', 'carteira', 'identificacao', 'certificados', 'desempenho', 'documentos', 'financeiro', 'pesquisas']
const servicosResponsavel: (ServicoMenu & { id: DestinoEstudante })[] = [
  { id: 'kitMaterial', rotulo: 'Comprar Material', apoio: 'Material didático dos seus dependentes', icone: IconCompra },
  { id: 'dependentes', rotulo: 'Meus dependentes', apoio: 'Editar dados, medicamentos, financeiro, acessar notas e mais', icone: IconFamily },
  { id: 'mensagens', rotulo: 'Mensagens', apoio: 'Converse com a escola', icone: IconChatBubble },
  ...ordemResponsavel.map((id) => servicos.find((s) => s.id === id)!).map((s) => (s.id === 'pesquisas' ? { ...s, rotulo: 'Pesquisas e Feedback' } : s)),
  ...servicos.filter((s) => !ordemResponsavel.includes(s.id)),
]
/** `desktop`: diálogo de 705x466 do app. `onDestino`: chamado antes de navegar; se devolver true, a tela cuida do destino
 *  (no Desktop, Central de ajuda e Identificação abrem como gaveta em vez de rota). */
export function MenuMaisOpcoes({ aberto, onFechar, focarBusca, responsavel, desktop, onDestino }: { aberto: boolean; onFechar: () => void; focarBusca?: boolean; responsavel?: boolean; desktop?: boolean; onDestino?: (destino: DestinoEstudante) => boolean | void }) {
  const navigate = useNavigate()
  const ir = (destino: DestinoEstudante) => { onFechar(); if (onDestino?.(destino)) return; navigate(rotasEstudante[destino]) }
  return <MenuServicos desktop={desktop} aberto={aberto} onFechar={onFechar} buscaAtiva={focarBusca} servicos={responsavel ? servicosResponsavel : servicos} emAlta={emAlta}
    onSelecionar={(id) => ir(id as DestinoEstudante)} onSelecionarEmAlta={(id) => { const b = emAlta.find((e) => e.id === id); if (b) ir(b.destino) }} />
}
// Modal sheet - detalhes do curso (Figma nó 96862:8762), na FolhaModal do EducaUI: foto de 143px com faixa
// (transparente → cor da área) e "tipo • modalidade" 14/20 Bold; bloco do título 22/28 na cor da área (padding 0/16/8/16);
// "tipo • modalidade" em branco com mesclagem Overlay (fica azul-claro sobre a faixa);
// descrição 14/20 com 16px de margem; embaixo, a barra com o botão "Saiba mais" (Filled, 40px, cor principal).
// Sem `curso`, mostra o do Figma (Técnico em Sistemas de Energia Renovável).
const cursoPadrao: CursoRecomendado = { tipo: 'Curso técnico', modalidade: 'Presencial', titulo: 'Técnico em Sistemas de Energia Renovável', imagem: fotoCursoPadrao, cor: '#185093' }
export function FolhaCurso({ aberto, onFechar, curso }: { aberto: boolean; onFechar: () => void; curso?: CursoRecomendado | null }) {
  const c = curso ?? cursoPadrao
  return <FolhaModal aberto={aberto} onFechar={onFechar} rotulo={c.titulo}
    rodape={<div className="px-2.5 py-2"><button type="button" onClick={onFechar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Saiba mais</button></div>}>
    <div className="relative flex h-[143px] items-end gap-1 overflow-hidden rounded-t-xl px-4 text-sm leading-5 font-bold tracking-[0.3px] text-white">
      <img src={c.imagem} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[47px]" style={{ background: `linear-gradient(to bottom, transparent, ${c.cor})` }} />
      <span className="relative flex gap-1 mix-blend-overlay"><span>{c.tipo}</span><span aria-hidden>•</span><span>{c.modalidade}</span></span>
    </div>
    <p className="flex min-h-16 items-center px-4 pb-2 text-[22px] leading-7 text-white" style={{ background: c.cor }}>{c.titulo}</p>
    <div className="flex flex-col gap-6 p-4">
      <p className="text-sm leading-5 tracking-[0.3px] text-[#15161F]">Atuar no desenvolvimento e na implementação de projetos de sistemas de energia renovável, assegurar sua funcionalidade e realizar a gestão do consumo de energia e da eficiência energética, considerando a legislação, normas, padrões e requisitos técnicos, de qualidade, saúde e segurança e de meio ambiente</p>
    </div>
  </FolhaModal>
}
