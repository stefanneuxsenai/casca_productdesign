# Plano: Home do Responsável (Espaço do Estudante)

Fonte: Figma "Espaço do Estudante - EducaUI", página "↳ Responsável" (mobile), seção **Inicio** (`96910:71681`). Imagens de referência em `.agents/tmp/resp` (apagar antes de commitar).
Estado atual: o perfil Responsável usa a Home do Padrão (atalhos Requerimentos, Certificados…, Quadro de horário, AVA) no tema verde.

## O que o Figma mostra

A página "↳ Responsável" é um app à parte, com seções: Início, Meus dependentes (muito grande), Agenda digital (muito grande), Mensagens, Memórias, Notificações, Perfil, Guia de uso e Central de Ajuda. Este plano cobre só **Início**.

### Telas da seção Início
| Tela | Nó | Conteúdo |
|---|---|---|
| **Início (Responsável)** | `96910:71682` | Cabeçalho verde com círculos decorativos, "Thays Medeiros", "Matrícula: Responsável ▾", busca, atalhos **Financeiro, Rematrícula, Assinaturas, Mais opções**. Sem Quadro de horário. "Meus dependentes" (3 fotos + botão ›), "Agenda digital" com **Acessar** e 3 categorias (Alimentação 1 nova, Banheiro 2 novos, Sono 1 nova), Blog SESI SENAI. |
| **Resp. e Estudante** | `96910:71700` | "Jorge F.", atalhos **Requerimentos, Certificados, Assinaturas, Mais opções**, Quadro de horário, Meus dependentes, Agenda digital, **Acessar** (AVA em azul + E-mail estudantil + Biblioteca), Blog. |
| **Resp. e Estudante, sem Agenda Digital** | `96910:71737` | Igual à anterior, sem o bloco Agenda digital; a barra inferior vira Início, **Desempenho, Financeiro**, Notificações, Perfil. |
| **Início, sem atualizações** | `96910:71726` | Responsável com o bloco Agenda digital vazio: "😊 Sem atualizações disponíveis hoje". |
| **Dropdown matrícula** | `96910:71786` | Lista com rádios: "Responsável" e "1141766 · Técnico em Desenvolvimento de Sistemas". |
| **Mais opções (menu)** | `96910:71760`, `96910:71782` | Folha com logo, fechar, busca e lista: Meus dependentes, Mensagens, Assinatura de documentos, Carteira de transporte público, Identificação Estudantil, Certificados, Desempenho, Documentos, Financeiro, Pesquisas e Feedback… |
| **Menu com busca ativa** | `96910:71785` | "Cancelar" ao lado da busca e "Em alta": Atestado de frequências, Documentos de rematricula. |
| **Guia de Uso** | `96910:71693` | Cartão branco 328x56 (ícone, título e subtítulo), sem frame de destino nesta seção. |
| **Barras inferiores** | `96910:71691`, `96910:71692`, `96910:71789` | Responsável: Início, **Agenda digital, Mensagens**, Notificações, Perfil. Responsável sem agenda: Início, Desempenho, Financeiro, Notificações, Perfil. |

### Diferenças para a Home do Estudante que já existe
- Atalhos do Responsável: Financeiro, Rematrícula, Assinaturas, Mais opções (e não Requerimentos, Certificados…).
- Blocos novos: Meus dependentes e Agenda digital. Sem Quadro de horário e sem "Acessar" (AVA) no Responsável puro.
- Barra inferior com Agenda digital e Mensagens, que ainda não existem no protótipo.
- Cabeçalho com dois círculos decorativos e seletor de matrícula com a opção "Responsável".

## Pontos em aberto (responda para eu fechar o escopo)

1. **Escopo.** Só a Home (Início) com as 4 variações, o dropdown de matrícula e o menu Mais opções? Meus dependentes, Agenda digital, Mensagens, Memórias etc. ficam como áreas seguintes (cada uma com o seu plano). Está bom?
2. **Destinos ainda sem tela.** Meus dependentes, Agenda digital (Acessar e as 3 categorias), Mensagens e a aba Agenda digital da barra: abrir uma tela "em construção" (com o título e o frame de origem), como fizemos antes? Financeiro, Rematrícula, Assinaturas, Notificações e Perfil abrem as telas que já existem.
3. **Variações.** Escolher pelo seletor de estado da casca, no perfil Responsável: Padrão (Thays), Responsável e Estudante (Jorge), Responsável e Estudante sem Agenda Digital e Agenda digital sem atualizações. Pode ser assim?
4. **Dropdown de matrícula.** Escolher "1141766 · Técnico em Desenvolvimento de Sistemas" troca a Home para a variação Responsável e Estudante (Jorge F.)? E "Responsável" volta para a Home da Thays?
5. **Nomes.** Usar "Thays Medeiros" e "Jorge F." do Figma na Home (o usuário da casca para o Responsável hoje é Marina Fernandes).
6. **Imagens.** Posso exportar do Figma as fotos dos 3 dependentes, os avatares (Thays e Jorge) e os círculos decorativos do cabeçalho? Hoje o protótipo usa iniciais nos avatares.
7. **Cartão AVA.** Na variação Responsável e Estudante o AVA aparece em azul (gradiente), no tema verde. No frame "Cores - Perfis" o AVA do Responsável é verde. Sigo o frame da Home (azul) ou o das cores (verde)?
8. **Barra inferior.** Responsável puro: Início, Agenda digital, Mensagens, Notificações, Perfil. Responsável e Estudante sem agenda: igual à do Estudante (Desempenho e Financeiro). Com agenda (Jorge): Início, Agenda digital, Mensagens, Notificações, Perfil. Confirma? Nesses casos Desempenho e Financeiro só pelo menu Mais opções?
9. **Guia de Uso.** O cartão não tem destino nem posição na Home. Fica fora desta etapa (seção "Guia de uso" separada)?
10. **Menu Mais opções.** O Figma mostra só os 10 primeiros itens (a lista rola). Complete com os itens do menu do Estudante (Pendência de Documentação, Requerimentos…) ou o Responsável tem a lista própria?
11. **Dados da agenda.** Agenda digital: "1 nova", "2 novos", "1 nova" como no Figma; "Acessar" abre a Agenda digital (em construção). O ícone 😊 de "Sem atualizações" vem do Figma (emote)?

## Decisões

Escopo: Home (Início) com as 4 variações, dropdown de matrícula, Mais opções e barra inferior; as demais áreas do Responsável ficam como "em construção" (a resposta "faz tudo" foi lida assim; confirmar). Variações pelo seletor de estado e pela lista de matrículas. AVA azul (quadro da Home). Fotos e círculos exportados do Figma. Menu com os 10 itens do Figma mais os do Estudante.

## Fases

1. Home da Thays, barra do Responsável e assets. Feito.
2. Variações (Jorge, sem agenda, sem atualizações) e dropdown. Feito.
3. Menu Mais opções e telas em construção. Feito.
4. Documentação e jornada. Feito.
