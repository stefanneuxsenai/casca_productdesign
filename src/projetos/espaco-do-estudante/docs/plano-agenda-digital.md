# Plano: Agenda digital (ResponsÃ¡vel)

Figma: seÃ§Ã£o `96910:71023` (pÃ¡gina â†³ ResponsÃ¡vel). SÃ³ UI e componentes do DS, dados mockados em memÃ³ria.

## O que existe no Figma

**Feed por categoria** (mobile 360, cabeÃ§alho colorido por categoria, avatar do dependente com seletor, atalhos de Ã­cones, barra inferior InÃ­cio, Agenda digital, Mensagens, NotificaÃ§Ãµes, Perfil):

| Tela | Frame | CabeÃ§alho | ConteÃºdo |
|---|---|---|---|
| Recado (Avisos) | `96910:71024`, `71312`, `71325`, `71501` | verde | PublicaÃ§Ã£o fixada, texto com "Ler mais", imagem, curtir/reagir/comentar/compartilhar/menu. Faixa "VocÃª jÃ¡ estÃ¡ atualizado". Separadores de data (Ontem, 11/03/24) |
| AlimentaÃ§Ã£o e CardÃ¡pio | `96910:71035`, `71049` | laranja | Abas AlimentaÃ§Ã£o e CardÃ¡pio (com ponto vermelho). Linhas Tipo e Como comeu |
| Tarefas e AvaliaÃ§Ãµes | `96910:71061`, `71075`, `71089` | verde escuro | Abas Tarefas e AvaliaÃ§Ãµes. Anexo, TÃ­tulo, Entrega, "Marcar como feito", faixa "ParabÃ©ns! Tarefa feita" |
| Banheiro, Sono, Medicamentos, OcorrÃªncia, Entradas e SaÃ­das | `71103`, `71231`, `71113`, `71244`, `71123` | uma cor por categoria | Feed com linhas de dados prÃ³prias |
| Estados vazios | `71254`, `71425` a `71473` | | Um por categoria |

**Busca de publicaÃ§Ãµes** (`96910:71133`, `71148`, `71157`, "EspecificaÃ§Ãµes de Busca" `71346`): campo, filtros, resultados em linha do tempo, Dropdown de Categorias (`71402`).

**Camadas**: Dropdown de dependente (`71169`, `71483`), opÃ§Ãµes da publicaÃ§Ã£o (`71176`), tipo de anexo (`71264`), privacidade (`71281`), marcados (`71490`), Modal privacidade (`71191`), Modal de comentÃ¡rios (`71200`, `ModalSheet_Comment_Variable`), Modal_Delete (`71207`), Date Picker (`71305`), visualizador de imagem (`71310`, `71311`), Modal compartilhar (`71337`), Tooltip (`71500`), Componentes Locais (`71404`).

## Fases propostas

1. Estrutura: cabeÃ§alho com atalhos de categoria, seletor de dependente, barra inferior, rota da aba Agenda digital e abertura pelo "Acessar" e pelas 3 categorias da Home do ResponsÃ¡vel.
2. Componente PublicaÃ§Ã£o (autor, privacidade, linhas de dados, aÃ§Ãµes, menu) e feed Recado.
3. Feeds AlimentaÃ§Ã£o, Tarefas e AvaliaÃ§Ãµes (marcar como feito), Banheiro, Sono, Medicamentos, OcorrÃªncia, Entradas e SaÃ­das, com estados vazios.
4. ComentÃ¡rios, compartilhar, opÃ§Ãµes, excluir e privacidade.
5. Busca de publicaÃ§Ãµes com filtros.

## Pontos em aberto

1. **Escopo.** SÃ³ leitura do responsÃ¡vel (feed, comentar, reagir, marcar tarefa como feita, buscar), ou tambÃ©m a criaÃ§Ã£o de publicaÃ§Ã£o (tipo de anexo, privacidade, marcados, Date Picker)? Esses Ãºltimos sugerem telas de criaÃ§Ã£o, que nÃ£o vi no Figma ainda.
2. **Componentes locais.** O Figma tem "Componentes Locais" (`71404`) e vÃ¡rios `[local]`. Pela regra do DS, devo reportar o que nÃ£o existir no DS como lacuna em vez de inventar. Confirma?
3. **Cores dos cabeÃ§alhos** por categoria seguem o Figma (verde, laranja, verde escuro...) e ignoram o tema do perfil?
4. **Dependente.** O seletor troca o feed entre os dependentes que jÃ¡ existem no protÃ³tipo (Meus dependentes)?
5. **ReaÃ§Ãµes e comentÃ¡rios** ficam em memÃ³ria, com resposta fixa, e somem ao recarregar?
6. **Ordem.** ComeÃ§o pela fase 1 e 2?

## DecisÃµes

1. Só leitura (ver feed, reagir, comentar, marcar tarefa como feita, buscar). Sem criação de publicação.
2. Comparar com o que já existe no DS/código; o que não existir vira componente novo.
3. Cores dos cabeçalhos por categoria (Figma).
4. O seletor de dependente troca o feed entre os dependentes de Meus dependentes.
5. Reações e comentários ficam em memória.
6. Começar pelas fases 1 e 2.

## Andamento

- Fases 1 e 2 feitas: 	elas/agenda-digital/agenda-digital.tsx (rota /agenda-digital, ?sessao=), dados em 	elas/agenda-digital/dados.ts, componentes novos em design-system/componentes/agenda-feed.tsx (PublicacaoAgenda, SeparadorData, AnexoPublicacao) com bloco na vitrine. Reaproveitados do DS: CabecalhoAgenda (ganhou titulo, ponto e onDependente), AbasAgenda (ganhou preencher), EstadoAtualizado, BotaoReacaoPost, GrupoInteracaoPost, SeloFixado, LinhaDetalhePost (ganhou aoFim), AvisoTarefaFeita, MenuSuspenso.
- Funciona: abrir pela Home (Acessar e as 3 categorias), trocar sessão e dependente, curtir, útil, Marcar como feito.
- Fase 3 feita: feeds de Banheiro, Sono, Medicamento, Entradas e Saídas e Ocorrências, abas Cardápio (anexo com download e miniatura de vídeo) e Avaliações, e estados vazios por sessão (seletor de estado da casca: Sem registros, ou ?status=vazio). Imagens do Figma em design-system/ilustracoes/img/agenda/. Suposições: os textos vazios de Tarefa, Sono, Medicamento, Entradas e Saídas e Ocorrência seguem o padrão Nenhum registro de ... (só vi Aviso, Alimentação e Banheiro); Não dormiu bem com Ela dormiu muito bem! no Figma virou Dormiu bem; a arte do check em Parabéns! Tarefa feita é aproximada.
- Fase 4 feita: comentários (folha com responder, menu Editar/Excluir nos comentários próprios, edição inline, exclusão com confirmação e resposta nova em memória), Compartilhar (prévia, Whatsapp, Copiar link com snackbar), menu ⋯ com Reportar postagem e folha Reportar publicação (Enviar só com um motivo, depois confirmação). Folhas novas em olhas-produto.tsx (FolhaOpcoesComentario, FolhaReportar, FolhaCompartilhar), FolhaPainel em olha-modal.tsx, SnackbarAgenda em genda-feed.tsx; Radio, PainelFolha e FolhaComentarios ganharam a cor opcional.
- Suposições: Whatsapp só mostra o aviso Abrindo o WhatsApp; o ícone do Whatsapp é o chat do Material (o Figma usa o logo); confirmações Publicação reportada! e Comentário excluído não existem no Figma. Privacidade e Marcados são de criação de publicação (fora do escopo só leitura).
- Fase 5 feita: busca de publicações (?busca=1, abre pelos ícones de busca e de filtro do cabeçalho). Cartão de filtros (Categoria, Privacidade, Ocorrências só quando a categoria é Ocorrências, De, Até, Publicado por, Marcados com caixas, Tipo de anexo, Possui o texto), Limpar e Buscar; Buscar mostra a pílula Buscando... com o carregador e depois os resultados com o cabeçalho por categoria; sem resultado mostra Nenhuma publicação encontrada. Componentes novos em genda-busca.tsx (com bloco na vitrine); PublicacaoAgenda ganhou o cabeçalho por categoria.
- Suposições: o ícone de pilha do cabeçalho (ilter no Figma, com selo) abre a mesma busca; Marcados escolhe de quais dependentes são os resultados (Todos = o dependente do cabeçalho); as datas dos rótulos Ontem e Quarta-feira são calculadas a partir de hoje; a lista de Privacidade e de Publicado por é mínima.
- Área concluída. Pendências: nenhuma tela do Figma sem destino, fora a criação de publicação (fora do escopo).
