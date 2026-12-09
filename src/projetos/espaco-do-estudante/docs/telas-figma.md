# Telas do Espaço do Estudante no Figma

Fonte: Figma "Espaço do Estudante - EducaUI" (`frl1ynNmz602W0TTutWIvK`), páginas 🖥️ DESKTOP e 📱 MOBILE, analisadas por perfil e seção. "m" = quadros mobile (320–440 px), "d" = desktop (≥ 1200 px). Contagens incluem variações de estado da mesma tela.

Fora da análise: Thumbnail, Documentation, Playground (Ignorar, Melhorias) e Demandas (Tour EE, wireframe antigo do Financeiro, emotes 0–10), que são rascunhos ou propostas.

## Visão geral por perfil
| Perfil | Mobile | Desktop | Módulos |
|---|---:|---:|---|
| Geral (sem login) | 36 | 24 | Splash, Login, Recuperar conta, Onboarding |
| Estudante | 378 | 114 | 17 módulos (abaixo) |
| Responsável | 98 | 48 | Início, Agenda digital, Mensagens, Memórias, Meus dependentes, Notificações, Perfil, Guia de uso, Central de Ajuda |
| Monitor | 29 | 11 | Home, Acompanhamento de cotista, Notificações, Perfil |
| Administrador | 7 | 7 | Home, Login disfarce |
| SCTEC | — | 23 | Login e Recuperar conta (só desktop, marca SCTEC) |

O app é **mobile first**: o mobile tem cerca de 3 vezes mais quadros. O desktop repete os mesmos módulos com cabeçalho e navegação superior próprios.

## Telas por módulo

### Geral (antes do login)
- **Splash** (m): Splash, início.
- **Login** (m/d): Login, modal de termos de uso.
- **Recuperar conta** (m/d): Recuperar conta, Resetar senha, Alterar senha no primeiro acesso (com estado de erro), QR Code.
- **Onboarding** (m): passos 4 a 9.

### Estudante
| Módulo | Mobile | Desktop | Telas e estados |
|---|---:|---:|---|
| Home | 16 | 15 | Home principal, perguntas (questionário em 6 passos, analisando, resultado), aviso em modal |
| Desempenho | 62 | 40 | Notas, frequência (graduação), boletim, plano de ensino, fichas avaliativas, AAC/TCC/estágio, RA, PEI, regime domiciliar, acompanhamento pedagógico, avaliação e habilidades, competências e objetivos da UC, índice acadêmico, ocorrências, Jovem Aprendiz |
| Requerimento | 181 | 13 | Lista, detalhes, tipos (modal), dados gerais, dados cadastrais, informações, unidade curricular, termos, conclusão, mensagens |
| Financeiro | 9 | 7 | Financeiro, filtro aplicado, gestão de cartões, contratos vigentes, boleto, cartão de crédito |
| Rematrícula | 5 | 5 | Em andamento, concluída, aprovada, em análise |
| Pendência de documentação | 9 | 7 | Lista, documento pendente (4 passos), vazio |
| Documentos | 5 | 3 | Lista, visualizar arquivo |
| Certificados | 3 | 5 | Certificado, visualizar |
| Quadro de horários | 7 | 2 | Quadro, sem aula, vazio, Unisenai |
| Assinatura de documentos | 5 | 5 | Lista, assinados/aguardando vazios, assinado, visualizar |
| Identificação estudantil | 16 | 9 | SESI, SENAI e UNISENAI |
| Carteira de transporte público | 4 | 3 | Carteira, visualizar documento |
| Pesquisas de satisfação | 8 | 1 | Pesquisas e feedback, conclusão, resposta ao feedback |
| Notificações | 7 | 1 | Pendências, avisos, notícias, detalhe da notícia |
| Perfil | 11 | 1 | Dados pessoais, contato, endereço, alterar senha, Polo EaD (com vazio), termos |
| Central de Ajuda | 23 | 1 | Tópicos, entrar em contato (estudante, financeiro, pedagógico, secretaria), conversa aberta/IA/resolvida, transmissão, atendimento |
| Cores - Perfis | 7 | 6 | Temas por tipo de curso: Padrão, Aprendizagem Industrial, Cursos Profissionais, Uni Senai, Técnico, Educação Corporativa, Responsável |

### Responsável
| Módulo | Mobile | Desktop | Telas e estados |
|---|---:|---:|---|
| Início | 2 | 2 | Home do responsável, home com estudante |
| Agenda digital | 27 | 26 | Avisos, alimentação, tarefas (feitas), avaliações, banheiro, medicamentos, entradas e saídas, sono, ocorrências, buscar publicações; estado vazio de cada categoria |
| Mensagens | 14 | 8 | Lista, buscar, conversa, não lidas, nova mensagem, buscar responsável |
| Memórias | 7 | 6 | Galeria (com vazio), visualização de imagens |
| Meus dependentes | 8 | 4 | Lista, ver perfil, dados pessoais, endereço, contato |
| Notificações, Perfil, Guia de uso (vídeo), Central de Ajuda | 40 | 1 | Iguais aos do Estudante, com o tema Responsável |

### Monitor
- **Acompanhamento de cotista** (17m/9d): lista de alunos, detalhes, ocorrências (frequência, atitude), fichas, respostas e feedback, edição.
- **Home, Notificações, Perfil** (12m/2d).

### Administrador
- **Home** (7m/7d), com o modo **Login disfarce** (ativo e inativo).

## Componentes mais usados nas telas
Instâncias diretas nas telas dos 6 perfis (15.641 no total, 748 componentes distintos). Mostra o que priorizar no Design System.

| Uso | Componente | Situação no código |
|---:|---|---|
| 1.229 | Buttons | feito |
| 645 | Text_Field_Search | feito |
| 620 | status bar | feito (casca, modo Mobile) |
| 540 | Top_App_Bar | parcial |
| 535 | Header_ModalSheet | falta |
| 400 | Tab_Nav | falta |
| 356 | List item: 0 Density | falta |
| 265 | Tag_Basic | feito |
| 238 | Button_Icon | parcial |
| 237 | List_UC_Item_Info | falta (produto) |
| 182 / 133 | Checkboxes / Radio_Buttons | feito |
| ~1.500 | Menu list item (1–27) | feito (Menu); itens do produto a mapear |
| 168 | Card_Summary_Details | falta (produto) |
| 164 | Header_Types | falta |
| 163 / 54 / 37 / 30 | Step_Line, Step_Item_Container, Group_Steps_Mark, Step_item_Mark | falta |
| 157 | Card_Events_Types | falta (produto, calendário) |
| 152 | Button_Link_Profile | falta |
| 143 | Alert_Action | feito |
| 139 | Textarea | parcial |
| 136 / 29 | Message_Type_Balloon, Input_Message_Types | falta (chat) |
| 133 | List_Message_Line_Item_Perfil | falta (produto) |
| 109 | Card_Register Info_Selectable | falta (produto) |
| 95 | Top_Chat_Mobile_State-Layer | falta |
| 83 / 22 / 20 + Empty_* | Ilustra_Ok, Feedback_Positive/Negative, estados vazios | falta (Ilustrações) |
| 79 | Badge_Marker | falta |
| 63 | Search_Bar | feito |
| 54 / 25 | Icon_Circle / Icon_Highlight | feito |
| 48 / 48 | Assistive_Chip / Filter_Chip | falta |
| 40 | Small FAB_Button_Close | falta |
| 40 | Generic_Avatar | parcial |
| 66 / 36 | Upload_File / Upload_Document | parcial |
| 36 | Thumbs_Button | falta |
| 17 | Modal_Date_Picker | feito |
| 29 / 7 | Switch, Mode | feito / falta |

Padrões montados localmente nas telas (`[local]`, `{local}`), candidatos a componente do produto: barras inferiores de pesquisa e de salvar, Nav_Home_Top_Desktop (estudante e responsável), cabeçalhos de Desempenho e Agenda Digital, abas de Notificações/Requerimento/Financeiro/Rematrícula/Assinatura, barra de navegação e lista de conversas.

## O que isso muda no plano
- **Temas por perfil de curso** ("Cores - Perfis") aparecem em todas as telas do Estudante e no Responsável: o EducaUI precisa de variações de cor por tipo de curso. Sobe para a primeira fase.
- **Ordem da Fase 2 por uso real**: Top_App_Bar e Header_Types; Header_ModalSheet; Tab_Nav; listas M3 (densidade 0); etapas (Step_Line e marcadores); Button_Link_Profile; chips assistivo e de filtro; Badge_Marker; FAB pequeno de fechar; Thumbs_Button; Textarea e Upload completos.
- **Ilustrações** (Ilustra_Ok, feedback positivo/negativo e os estados vazios) sobem para junto da Fase 2: aparecem em quase todos os módulos.
- **Fase 3 sob demanda**, começando pelos mais usados: List_UC_Item_Info, Card_Summary_Details, Card_Events_Types, chat (balões, entrada de mensagem, lista de conversas) e Card_Register Info_Selectable.
- Mockups de navegador (Chrome Browser & URL, 251 usos) e teclado não entram no Design System: a casca já simula o aparelho.
