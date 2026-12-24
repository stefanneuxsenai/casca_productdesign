// Seções que cada projeto acrescenta à vitrine do Design System (menu Design System), por id do projeto.
// Separado de registro.ts porque importa componentes React.
import type { ComponentType } from 'react'
import { VitrineIconesEducaUI } from './espaco-do-estudante/design-system/icones/vitrine-icones'
import { VitrineCabecalhos } from './espaco-do-estudante/design-system/componentes/vitrine-cabecalhos'
import { VitrineAbas, VitrineEtapas, VitrineListas } from './espaco-do-estudante/design-system/componentes/vitrine-navegacao'
import { VitrineBotoes, VitrineCampos, VitrineChips } from './espaco-do-estudante/design-system/componentes/vitrine-acoes'
import { VitrineIlustracoes } from './espaco-do-estudante/design-system/ilustracoes/vitrine-ilustracoes'
import { VitrineBusca, VitrineFlutuantes, VitrineSelecao } from './espaco-do-estudante/design-system/componentes/vitrine-m3'
import { VitrineEntradasChat, VitrineSeletoresData } from './espaco-do-estudante/design-system/componentes/vitrine-entradas'
import { VitrineListasExtras, VitrineModaisExtras } from './espaco-do-estudante/design-system/componentes/vitrine-listas-modais'
import { VitrineCabecalhosProduto, VitrineNavDesktop } from './espaco-do-estudante/design-system/componentes/vitrine-nav-cabecalhos'
import { VitrineAbasBarrasProgresso } from './espaco-do-estudante/design-system/componentes/vitrine-abas-barras-progresso'
import { VitrineRadioBuscaSheets } from './espaco-do-estudante/design-system/componentes/vitrine-radio-busca-sheets'
import { VitrineSliderEsqueletoSwitch } from './espaco-do-estudante/design-system/componentes/vitrine-slider-esqueleto-switch'
import { VitrineTabelaHoraDicaEnvio } from './espaco-do-estudante/design-system/componentes/vitrine-tabela-hora-dica-envio'
import { VitrineCaixaSelecao } from './espaco-do-estudante/design-system/componentes/vitrine-caixa-selecao'
import { VitrineCarrossel, VitrineHorario, VitrineNavegacaoApp } from './espaco-do-estudante/design-system/componentes/vitrine-navegacao-app'
import { VitrineGrids, VitrineMarca } from './espaco-do-estudante/design-system/marca/vitrine-fundamentos'
import { VitrineQuadro } from './espaco-do-estudante/design-system/componentes/vitrine-quadro'
import { VitrineDesempenho } from './espaco-do-estudante/design-system/componentes/vitrine-desempenho'
import { VitrineFinanceiro } from './espaco-do-estudante/design-system/componentes/vitrine-financeiro'
import { VitrinePerfil } from './espaco-do-estudante/design-system/componentes/vitrine-perfil'
import { VitrinePendencias } from './espaco-do-estudante/design-system/componentes/vitrine-pendencias'
import { VitrineDocumentos } from './espaco-do-estudante/design-system/componentes/vitrine-documentos'
import { VitrineAssinaturas } from './espaco-do-estudante/design-system/componentes/vitrine-assinaturas'
import { VitrineCarteiraTransporte } from './espaco-do-estudante/design-system/componentes/vitrine-carteira-transporte'
import { VitrinePesquisas } from './espaco-do-estudante/design-system/componentes/vitrine-pesquisas'
import { VitrineIdentificacao } from './espaco-do-estudante/design-system/componentes/vitrine-identificacao'
import { VitrineCentralAjuda } from './espaco-do-estudante/design-system/componentes/vitrine-central-ajuda'
import { VitrineQuadroHorarios } from './espaco-do-estudante/design-system/componentes/vitrine-quadro-horarios'
import { VitrineMensagens } from './espaco-do-estudante/design-system/componentes/vitrine-mensagens'
import { VitrineAcesso } from './espaco-do-estudante/design-system/componentes/vitrine-acesso'
import { VitrineErros } from './espaco-do-estudante/design-system/componentes/vitrine-erros'
import { VitrineRequerimentos } from './espaco-do-estudante/design-system/componentes/vitrine-requerimentos'
import { VitrineRematricula } from './espaco-do-estudante/design-system/componentes/vitrine-rematricula'
import { VitrineKitMaterial } from './espaco-do-estudante/design-system/componentes/vitrine-kit-material'
import { VitrineDependentes } from './espaco-do-estudante/design-system/componentes/vitrine-dependentes'
import { VitrineMemorias } from './espaco-do-estudante/design-system/componentes/vitrine-memorias'

import { VitrineComposicoesSmartlab, VitrineSenaiComponentes, VitrineSenaiFundamentos } from './smartlab/design-system/vitrine-smartlab'
export type SecaoVitrine = { id: string; titulo: string; nota?: string; Componente: ComponentType }

export const secoesVitrinePorProjeto: Record<string, SecaoVitrine[]> = {
  'espaco-do-estudante': [
    { id: 'marca-educaui', titulo: 'Marca e imagens', nota: 'Figma: Foundations → Brand e Imagery', Componente: VitrineMarca },
    { id: 'grids-educaui', titulo: 'Grids de layout', nota: 'Figma: Foundations → Grids (Layout breakpoints)', Componente: VitrineGrids },
    { id: 'cabecalhos-educaui', titulo: 'Cabeçalhos', nota: 'Figma: Nav/Top bars (Top_App_Bar, Header_Types) e Modais (Header_ModalSheet)', Componente: VitrineCabecalhos },
    { id: 'abas-educaui', titulo: 'Abas em pílula', nota: 'Figma: Nav/Tabs → Tab_Nav (basico e destaque, md e sm, com aviso)', Componente: VitrineAbas },
    { id: 'listas-educaui', titulo: 'Listas', nota: 'Figma: Lists → List item 0 / -2 / -4 Density', Componente: VitrineListas },
    { id: 'etapas-educaui', titulo: 'Etapas', nota: 'Figma: Progress indicators → Step_Line, Step_item_Mark, Step_Item_Container, Line_Status_Step_Item', Componente: VitrineEtapas },
    { id: 'botoes-educaui', titulo: 'Botões do app', nota: 'Figma: Buttons → Button_Link_Profile, Thumbs_Button, Small FAB_Button_Close', Componente: VitrineBotoes },
    { id: 'chips-educaui', titulo: 'Chips e selos', nota: 'Figma: Chips/Tags → Assistive_Chip, Filter_Chip; Badges → Badge_Marker', Componente: VitrineChips },
    { id: 'campos-educaui', titulo: 'Texto longo e arquivos', nota: 'Figma: Inputs → Textarea; Upload file → Upload_File, Upload_Document', Componente: VitrineCampos },
    { id: 'selecao-educaui', titulo: 'Segmentado e deslizantes', nota: 'Figma: Buttons → Button_Segmented; Sliders → Continuous, Discrete, Range Selection', Componente: VitrineSelecao },
    { id: 'flutuantes-educaui', titulo: 'FAB e dica rica', nota: 'Figma: Buttons → FAB_Small, FAB_Small_Label; Tooltips → Tooltip, Rich Tooltip', Componente: VitrineFlutuantes },
    { id: 'busca-educaui', titulo: 'Busca aberta', nota: 'Figma: Search → Search_View full-screen, Search_View_Modal', Componente: VitrineBusca },
    { id: 'navegacao-app-educaui', titulo: 'Navegação do app', nota: 'Figma: Nav/Navigation → Nav_Bar_Base, Navigation Rail, Navigation Drawer', Componente: VitrineNavegacaoApp },
    { id: 'quadro-educaui', titulo: 'Quadro de horário e identificação', nota: 'Figma: ↳ Cards → Cards - Conjunto (Group_Home_Calendar_ID_Mobile, Card_Calendar_Widget_Date_Event, Card_ID_Widget)', Componente: VitrineQuadro },
    { id: 'desempenho-educaui', titulo: 'Desempenho', nota: 'Figma ↳ Estudante › Desempenho: Top_App_Bar Tipo=11, Card_Course_Type_Status, Header_Course_Performance, Primary tabs, Modal sheet - Período, Modal - Período', Componente: VitrineDesempenho },
    { id: 'financeiro-educaui', titulo: 'Financeiro', nota: 'Figma ↳ Estudante › Financeiro - NOVO: Card_Payment_Finance, Resumo, Alert_Action, Checkboxes, Tooltip', Componente: VitrineFinanceiro },
    { id: 'requerimentos-educaui', titulo: 'Requerimentos', nota: 'Figma ↳ Estudante › Requerimento - NOVO e app na web: busca, cartão, cabeçalho mobile e desktop, seções do detalhe, campos dos serviços, folhas e diálogos', Componente: VitrineRequerimentos },
    { id: 'rematricula-educaui', titulo: 'Rematrícula', nota: 'Figma ↳ Estudante › Rematrícula e app na web: edital mobile e desktop, seções do resumo (em colunas no desktop), etapas e diálogos', Componente: VitrineRematricula },
    { id: 'kit-material-educaui', titulo: 'Kit Material (Comprar Material)', nota: 'Figma ↳ Responsável › Kit Material: situações, cartão do material mobile e desktop, bloco da Home, passos da compra, forma de pagamento, Pix, pedido e cancelamento', Componente: VitrineKitMaterial },
    { id: 'dependentes-educaui', titulo: 'Meus dependentes', nota: 'Figma ↳ Responsável › Meus dependentes e app na web: hub, Mais opções em grade, registros, responsáveis autorizados e DialogoExcluir mobile e desktop', Componente: VitrineDependentes },
    { id: 'memorias-educaui', titulo: 'Memórias da Agenda digital', nota: 'App na web (memories_screen e pre_memories_screen): foto com a etiqueta Nova, mês com as fotos em grade (2 colunas no mobile, 3 no desktop), filtro de mês, botões do título e a abertura animada', Componente: VitrineMemorias },
    { id: 'perfil-educaui', titulo: 'Perfil', nota: 'Figma ↳ Estudante › Perfil: cabeçalho, Container_Curso_Matricula, Button_Link_Profile, Switch, Modal sheet termos de uso', Componente: VitrinePerfil },
    { id: 'pendencias-educaui', titulo: 'Pendência de Documentação', nota: 'Figma ↳ Estudante › Pendência de Documentação - NOVO: Header_Destaque_Tela, Card_Course_Type_Status, List_UC_Item_Info', Componente: VitrinePendencias },
    { id: 'documentos-educaui', titulo: 'Documentos e Certificados', nota: 'Figma ↳ Estudante › Documentos e Certificados: Card_File_Folder, Card_Arquivo_Date_Size, seletor do curso, ModalView_Image_File_Types', Componente: VitrineDocumentos },
    { id: 'assinaturas-educaui', titulo: 'Assinatura de documentos', nota: 'Figma ↳ Estudante › Assinatura de documentos: Card_Doc_Image_Title_Local, Empty_File, [template] Modal_Signature', Componente: VitrineAssinaturas },
    { id: 'carteira-transporte-educaui', titulo: 'Carteira de transporte público', nota: 'Figma ↳ Estudante › Carteira de transporte púbico: Card_Transport_Sharing, diálogos de compartilhar/remover, Histórico de aceite', Componente: VitrineCarteiraTransporte },
    { id: 'pesquisas-educaui', titulo: 'Pesquisas e Feedback', nota: 'Figma ↳ Estudante › Pesquisas de satisfação: Card_Action_Date_Status, Dropdown matricula, grupo sem pesquisa', Componente: VitrinePesquisas },
    { id: 'identificacao-educaui', titulo: 'Identificação Estudantil', nota: 'Figma ↳ Estudante › Identificação estudantil: Card_ID_SESI / SENAI / UNISENAI e Grafismo Identificação, com a animação de abertura', Componente: VitrineIdentificacao },
    { id: 'central-ajuda-educaui', titulo: 'Central de ajuda', nota: 'Figma ↳ Estudante › Central de Ajuda - Novo: faq-nav, List_Action_Interactive, Modal sheet - descrição ajuda', Componente: VitrineCentralAjuda },
  { id: 'erros-educaui', titulo: 'Telas de erro (desktop)', nota: 'Figma ↳ Estudante › Desktop: Erro 404, Erro de busca, Erro Geral, Sistema em Manutenção, Sistema fora do Ar e Modal - Error', Componente: VitrineErros },
  { id: 'acesso-educaui', titulo: 'Acesso: login e recuperar conta (desktop)', nota: 'Figma ↳ Recuperar conta: cartão de acesso, campo de código, passos da verificação de identidade e estados finais', Componente: VitrineAcesso },
  { id: 'mensagens-educaui', titulo: 'Mensagens (Responsável)', nota: 'Figma ↳ Responsável › Mensagens (desktop): lista de conversas, filtros, balões, campo de mensagem, modal Perfil e confirmação de ocultar', Componente: VitrineMensagens },
  { id: 'quadro-horarios-educaui', titulo: 'Quadro de horários', nota: 'Figma ↳ Estudante › Quadro de horários: cabeçalho com faixa de dias, Card_Events_Types, calendário do mês e Cursos em exibição', Componente: VitrineQuadroHorarios },
    { id: 'carrossel-educaui', titulo: 'Carrossel', nota: 'Figma: Carousel e Dots_Slide', Componente: VitrineCarrossel },
    { id: 'caixa-selecao-educaui', titulo: 'Checkboxes', nota: 'Figma: Checkboxes → Selected, Indeterminate, Unselected e erro', Componente: VitrineCaixaSelecao },
    { id: 'seletores-data-educaui', titulo: 'Seletores de data', nota: 'Figma: Date pickers → Modal, Docked e Input (data, intervalo, data e hora)', Componente: VitrineSeletoresData },
    { id: 'entradas-chat-educaui', titulo: 'Login, mensagem e reações', nota: 'Figma: Inputs → Input_Login, Input_Message_Types, Badge_React_Emoji, More_Dots, View_Delivery, Dropdown emoji', Componente: VitrineEntradasChat },
    { id: 'listas-extras-educaui', titulo: 'Listas e avaliação', nota: 'Figma: Lists → pagamento, dados, seleção, usuários, mensagens e avaliação por item', Componente: VitrineListasExtras },
    { id: 'modais-extras-educaui', titulo: 'Modais', nota: 'Figma: Modais → tamanhos, notícia, memórias, Chat IA e opinião (NPS e CSAT)', Componente: VitrineModaisExtras },
    { id: 'nav-desktop-educaui', titulo: 'Navegação desktop e menu', nota: 'Figma: Nav/Navigation e Nav/Menu → topo EE e ED, menu desktop, rodapé e menus suspensos', Componente: VitrineNavDesktop },
    { id: 'cabecalhos-produto-educaui', titulo: 'Cabeçalhos do produto', nota: 'Figma: Nav/Headers → Home, perfil, requerimento, mensagens, dependentes, desempenho e Agenda Digital', Componente: VitrineCabecalhosProduto },
    { id: 'abas-barras-progresso-educaui', titulo: 'Abas, barras de topo e progresso', nota: 'Figma: Nav/Tabs, Nav/Top bars e Progress indicators', Componente: VitrineAbasBarrasProgresso },
    { id: 'radio-busca-sheets-educaui', titulo: 'Radio, select, busca e sheets', nota: 'Figma: Radio button, Select, Search e Sheets (side, bottom e folhas do produto)', Componente: VitrineRadioBuscaSheets },
    { id: 'slider-esqueleto-switch-educaui', titulo: 'Slider, skeleton e switch', nota: 'Figma: Sliders, Skeleton e Switch', Componente: VitrineSliderEsqueletoSwitch },
    { id: 'tabela-hora-dica-envio-educaui', titulo: 'Paginação, relógio, tooltip e envio', nota: 'Figma: Table & Pagination, Time pickers, Tooltips e Upload file', Componente: VitrineTabelaHoraDicaEnvio },
    { id: 'horario-educaui', titulo: 'Seletor de horário', nota: 'Figma: Time pickers → Keyboard picker', Componente: VitrineHorario },
    { id: 'ilustracoes-educaui', titulo: 'Ilustrações', nota: 'Figma: Ilustrações → estados vazios, confirmação, feedback e apoio', Componente: VitrineIlustracoes },
    { id: 'icones-educaui', titulo: 'Ícones próprios do EducaUI', nota: 'Figma EducaUI, página Ícones: arquivos, redes, emojis, Highlight Page, Menu, Agenda Digital e ícones com fundo', Componente: VitrineIconesEducaUI },
  ],
  smartlab: [
    { id: 'composicoes-smartlab', titulo: 'Composições do SMARTLAB', nota: 'Componentes do projeto (prefixo smartlab-), lidos de src/projetos/smartlab/design-system/composicoes.ts', Componente: VitrineComposicoesSmartlab },
    { id: 'senai-fundamentos', titulo: 'Biblioteca SENAI: fundamentos', nota: 'Cores, tipografia, espaçamento, raios e elevação do pacote design-system-senai-react', Componente: VitrineSenaiFundamentos },
    { id: 'senai-componentes', titulo: 'Biblioteca SENAI: componentes', nota: 'Componentes oficiais, com as props extraídas do pacote e a página no Zeroheight', Componente: VitrineSenaiComponentes },
  ],
}
