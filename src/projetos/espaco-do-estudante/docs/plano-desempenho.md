# Plano de implementação — Desempenho

Fonte: Figma "Espaço do Estudante - EducaUI", página ↳ Estudante, seção **Desempenho** (nó `96862:10089`).
Objetivo: telas idênticas ao Figma (medidas, cores, textos, imagens), com a navegação e as animações do protótipo e
todos os cenários da seção. Análise feita a partir da árvore de nós, das interações (reactions) e das notas da seção.

## 1. O que tem na seção

~75 quadros de 360px (telas, folhas modais, diálogos e menus), organizados por 20 notas de cenário. Ficam de fora
os quadros ocultos `Desempenho - estagio` (10365) e `Desempenho - tcc` (10374).

### Entrada: lista de cursos (`Desempenho` 10090)
Cabeçalho "Desempenho" com Voltar, cartões `Card_Course_Type_Status` (Matriculado, curso, tipo, matrícula) numa fila
que desliza, e a barra inferior com "Desempenho" ativo. Cada cartão abre um cenário (entra pela direita):

| Cartão | Tipo | Abre | Abas |
|---|---|---|---|
| Técnico em Desenvolvimento de Sistemas (123123) | Ensino médio integrado | `boletim 1` 10108 | Boletim · Notas · Frequência · Plano de Ensino |
| Ensino médio (123123) | Ensino médio integrado | `RA` 10497 | Boletim · Notas · Frequência · RA |
| Assistente em Processos de Gestão e Controle de Materiais (2016092) | Aprendizagem Industrial | `boletin` 10437 | Boletim · Notas · Frequência · Jovem Aprendiz |
| Superior de Tecnologia em Análise e Desenvolvimento de Sistemas (1141766) | Graduação | `boletin` 10280 | Boletim · Notas · Frequência · AAC/TCC/Estágio |

Variações da lista: `Desempenho` 10394 (graduação) e 10424 (jovem aprendiz), com um cartão só.

### Cenários (notas da seção) e quadros

| # | Cenário | Quadros principais | Folhas e diálogos |
|---|---|---|---|
| A1 | Boletim (técnico) | boletim 1 10108; boletim 2 11273 (Especificações Boletim) | Período 10191; Detalhamento disciplina 10198; Modal - Período 10657 ("Baixar boletim do período"); Modal visualizar boletim 10229 |
| A2 | Notas (técnico) | notas 10123 | notas 10214; notas vazio 10765 (Especificações notas) |
| A3 | Frequências (técnico) | frequência 10136 · 10152 · 10176 (filtrada) | Filter 10728; Dropdown disciplinas 10237; Dropdown mês 10256; Habilidade H1 10613 (dia da falta) |
| A4 | Frequência por UC | Frequência - Graduação 65421 → Frequência - UC 65562 | Month 56563 (seletor de mês/ano) |
| A5 | Plano de Ensino | Plano de Ensino 10693 (UCs) → 10704 (UC) → Competências Gerais 10620 · Funções 10634 · Objetivos Gerais 10627 | — |
| B1 | Jovem Aprendiz | lista 10424; boletin 10437; aba Jovem Aprendiz 10453 → Fichas Avaliativas 10464 · Ocorrências 10780 | Período 10472; Detalhamento 10478; Modal - Período 10666; visualizar 10789/10493 |
| C1 | Graduação | lista 10394; boletin 10280; notas 10295; frequência 10308 | Período 10325 (600px); Detalhamento 10335; notas 10346; Modal - Período 10676 |
| C2 | AAC/TCC/Estágio | AAC/TCC/Estágio 10383 (Card_Info_Details_Typesetting 10393) | notas AAC 10408 |
| D1 | Recomposição de aprendizagem (RA, antigo PPE) | RA 10497; RA vazio 10749 (Especificações RA); Habilidade H1 10578 (Atividade) · 10547 (Histórico de mensagens) · 10643 ("Agora é só esperar!") | resposta 11004; visualizar 10496; nota: "disparar notificação na mudança de status que o docente colocar" |
| D2 | PEI (Plano Educacional Individualizado) | PEI 1 10506 → PEI 2 10527 | Período 10722 (escolher o período leva ao PEI 2) |
| D3 | Regime Domiciliar | 10793 → 10838 → 10869 (atividade) → 10994 (respondida) | Período 10857; Detalhamento 10863 · 11182; resposta 11004 · 11084; confirmação 11164 |
| D4 | Acompanhamento pedagógico | 10817 → 1 10876 → 2 10942 → 3 10968 | confirmação 11170 · 11176; resposta 11004 |
| D5 | Aluno conceito (notas) | notas 11187 → Avaliação e habilidades 10901 | notas 11200 |
| D6 | Índice Acadêmico | Índice Acadêmico 11217 (Engenharia Mecânica) → Índice - 1º semestre 10929 | Informação 11230; Detalhamento 11238 (aprovado) · 11255 (reprovado) |
| E1 | Avaliação por competência (AI) | boletim 3 92977 | Período 92992; Detalhamento 92999; Modal - Período 93015 |
| E2 | Níveis de desempenho | Nível de desempenho 96807 → Habilidade H1 97018 (Instrumento avaliativo · Complementar · TCC) | Níveis de desempenho 93611; tags Efetivo · Em consolidação · Em desenvolvimento · Insuficiente · Não realizado |
| E3 | Registros Pedagógicos | Registros Pedagógicos 98687 | visualizar 10789 |

### Navegação e animações do protótipo
- Telas internas (cartão, item de lista, "Visualizar", dia da falta): **entram pela direita** (Move in, 300ms) → `useNavegarComTransicao(…, 'entrar')`.
- Voltar do cabeçalho: **sai pela direita** (Move out) → `'sair'`.
- Troca de aba (Boletim/Notas/Frequência/…): instantânea; a fila de abas desliza na horizontal.
- Folhas (Período, Detalhamento, notas, Filtro, resposta, Informação): sobem da base (Move in TOP) → `FolhaModal`.
- Diálogos centralizados (Modal - Período, confirmação, Month) e menus suspensos (disciplinas, mês): instantâneos.
- Botões sem destino no Figma ficam sem navegação; "Solicitar segunda chamada" vai para `Requerimento - Dados Gerais`
  (fora da seção) → tela "em construção". Barra inferior igual às outras telas.

## 2. Componentes

Já existem e serão reaproveitados: `TelaMobile`, `RodapeEstudante`, `FolhaModal`, `transicao.ts`, `ItemLista`,
`MarcadorBadge`, chips de filtro, campos (busca, textarea), seleção (radio, checkbox), Modal_Date_Picker, ilustrações de
estado vazio, visualização de imagem (FolhaNoticia).

A construir no Design System do projeto (com variantes, seção na vitrine e doc), na ordem de uso na seção:

| Componente do Figma | Usos | Onde |
|---|---|---|
| `[local] Header Desempenho` (Componentes Locais 10691) | 27 | topo de todas as telas com abas: Voltar, curso, matrícula, seletor de período |
| `Building Blocks/Primary tabs` (fila `tab-item-container`) | todas | abas com indicador, rolagem horizontal |
| `Frame 29562` / `Frame 26086921` (pílula "Período") | 21 | abre a folha Período |
| `List_Info_Details` | 58 | listas de UC, notas, plano de ensino, índice |
| `Card_UC_Action_Status_Title-Sub` | 26 | boletim (status Cursando/Aprovado/Reprovado) |
| `Card_Info_Details_Typesetting` | 25 | AAC/TCC, regime domiciliar, habilidade |
| `Card_Attendance_DateTime_Status` | 21 | frequência por dia |
| `Card_Info_File_Typesetting` | 20 | arquivos (ocorrências, registros) |
| `Listagem de criterios` | 15 | avaliação e habilidades, níveis |
| `Card_Course_Type_Status` | 6 | lista de cursos |
| `Pagination Group`, `Filter_Chip`, `List_UC_Item_Info`, `Card_Top_Info_Details`, `Card_Summary_Details`, `Header_Course_Performance` | 1–5 | pontuais |
| `Message_Type_Balloon` (chat) | 3 | histórico de mensagens (RA) |
| `Upload_Document` / `Upload_File`, `Alert_Action`, `Feedback_Positive/Negative`, `Empty_Data` / `Empty_File`, `Ilustra_Ok` | 1–2 | envio de resposta, alertas, vazios |
| Tags de nível (Tag_Basic: Efetivo=Positive, Em consolidação=Info, Em desenvolvimento=Warning, Insuficiente=Danger, Não realizado=Neutral) | — | níveis de desempenho |
| `Month` (seletor de mês/ano) e menus `Dropdown disciplinas` / `Dropdown mês` | — | frequência |

## 3. Rotas, estados e dados

- `/desempenho` (substitui a tela "em construção"): lista de cursos.
- `/desempenho/:curso` com a aba no endereço (`?aba=boletim|notas|frequencia|…`), uma tela por cenário de curso:
  `tecnico`, `ensino-medio`, `jovem-aprendiz`, `graduacao`, `competencia`.
- Telas internas como sub-rotas (para o Voltar e a animação): ex. `/desempenho/tecnico/plano/:uc`,
  `/desempenho/tecnico/plano/:uc/competencias`, `/desempenho/ensino-medio/ra/:habilidade`,
  `/desempenho/jovem-aprendiz/fichas`, `/desempenho/ensino-medio/indice/1-semestre`.
- Estados de preview (seletor da casca) para as variações do Figma: boletim padrão × especificações (boletim 2);
  notas com dados × vazio; frequência sem filtro × filtrada; RA com dados × vazio; programa do ensino médio
  (RA, PEI, Regime Domiciliar, Acompanhamento, Índice Acadêmico, Aluno conceito); regime domiciliar pendente × respondido.
- Dados fictícios num arquivo `telas/desempenho/dados.ts`; cores fixas de status e de nível vindas do Figma, cor
  principal pelo tema do curso (`--edu-p-*`).
- Registro em `telas.ts` (perfil Estudante, `telaCheiaMobile`), passos de jornada em `dados.ts` e regras em `docs/fluxo.md`.

## 4. Fases (uma por vez, com sua revisão entre elas)

1. **Base** (feita): Header Desempenho, abas, pílula de período, folha Período, Modal - Período, lista de cursos e rotas.
2. **Técnico (A1–A5)** (feita): Boletim, Notas, Frequência (filtro, menus, mês, dia da falta), Plano de Ensino e subtelas. Boletim, Notas e Frequência servem também ao ensino médio.
3. **Graduação (C1–C2)** (feita): abas próprias, AAC/TCC/Estágio.
4. **Jovem Aprendiz (B1)** (feita): aba Jovem Aprendiz, Fichas Avaliativas, Ocorrências.
5. **Ensino médio I (D1–D2)** (feita): RA (atividade, histórico de mensagens, envio) e PEI.
6. **Ensino médio II (D3–D4)** (feita): Regime Domiciliar e Acompanhamento pedagógico (respostas e confirmações).
7. **Ensino médio III (D5–D6)** (feita): Aluno conceito e Índice Acadêmico.
8. **Avaliação por competência (E1–E3)** (feita): boletim por competência, Níveis de desempenho, Registros Pedagógicos.
   Atualização (Figma 98487:131570 e versão desktop 98628:107088): histórico de status da UC (`LinhaDoTempo` com `linhaUnica`, status final colorido), botão de informação que abre a folha "Informações importantes" (`significadoNiveis`), `CartaoInstrumento` (tipo + Visualizar + Data), folha de capacidades sem fechar com data por capacidade e Registros Pedagógicos como última aba. Desktop (`telas/desempenho/competencia-desktop.tsx`, só quando `!modoMobile` e curso `jovem-aprendiz`): `NavTopoEE` + coluna de 692px, `CabecalhoDesempenhoDesktop`, Boletim com `CartaoDisciplina desktop`, página de capacidades com `Paginacao` (5 por página) e diálogo central "Informação importante" (`DialogoCentral` com `semTitulo`).

Em cada fase: ler a árvore de cada quadro (medidas, cores, fontes), exportar imagens e ícones do Figma, montar com os
componentes do DS, ligar as interações do protótipo, comparar com capturas do Figma e registrar no `fluxo.md`.

## 5. Pontos para decidir

1. **Entrada dos cenários sem cartão**: a lista só tem 4 cartões (técnico, ensino médio → RA, jovem aprendiz,
   graduação). PEI, Regime Domiciliar, Acompanhamento, Aluno conceito, Índice Acadêmico e Avaliação por competência
   não têm caminho no protótipo. Opções: (a) estado de preview "programa" no seletor da casca; (b) cartões a mais na lista.
2. **Destinos inconsistentes no Figma**: algumas abas apontam para outro cenário (ex.: em Registros Pedagógicos a aba
   "Registros Pedagógicos" leva ao Plano de Ensino; em Níveis de desempenho, Boletim e Frequência levam ao técnico).
   Proposta: manter cada aba dentro do próprio cenário.
3. **Índice Acadêmico** usa o curso "Engenharia Mecânica" (graduação) com abas do ensino médio: manter como está no Figma?
4. **Aprendizagem 360**: existe também o rascunho "Rescunho - desempenho" (97767:93928) com níveis de competência; a fase 8
   segue só a seção Desempenho, a menos que você queira incluir o rascunho.
5. **Notificação ao mudar status** (nota do RA): fica só registrada no `fluxo.md`, sem simular a notificação?

## 6. Organização por perfil (depois das 8 fases)

- Ponto 1 resolvido misturando perfis e abas: cada perfil de estudante da casca mostra os seus cursos na lista (`cursosDoPerfil` em `telas/desempenho/dados.ts`) e aplica a cor do curso.
  - Padrão (e Cursos Profissionais / Educação Corporativa, sem cenário no Figma): os 4 cartões do Figma; o ensino médio reúne RA, PEI, Regime Domiciliar e Acompanhamento como abas (7 abas que deslizam).
  - Técnico: `tecnico` (notas, Plano de Ensino), `tecnico-conceito` (Técnico em Eletromecânica, aluno conceito) e e o aluno conceito. Os modelos de Boletim/Notas não se misturam, por isso são cursos separados; no Figma os dois usam o cabeçalho do TDS. A avaliação por competência (Figma 98487:131570, "Avaliação por competência AI") foi para o curso `jovem-aprendiz` (perfil **Aprendizagem Industrial**, um cartão só): abas Boletim, Níveis de desempenho (no lugar das Notas), Frequência, Registros Pedagógicos e Jovem Aprendiz; UCs de logística no Boletim e nos Níveis, instrumentos sem descrição e com datas de 2026. O cenário `competencia` deixou de existir.
  - Uni Senai: `graduacao` e `indice` (Engenharia Mecânica). Aprendizagem Industrial: `jovem-aprendiz` (como os quadros 10394 e 10424, de um curso).
- O seletor de estado ficou só com variações de tela; uma jornada por perfil em `dados.ts` do projeto.
