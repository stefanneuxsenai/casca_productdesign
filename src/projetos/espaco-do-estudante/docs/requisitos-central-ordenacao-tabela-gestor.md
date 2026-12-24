# Requisitos: ordenação da tabela de atendimentos do Gestor

Central de Relacionamento, tela Acompanhamento (Gestor, Gestor DR), aba "Todos atendimentos".
Figma: `Table Tickets` (`100795:177036`) e ícones de ordenação (`104099:44069`), página Gestor.
Código: `central-relacionamento/componentes/painel-gestor.tsx` (`TabelaTickets`, `proximaOrdem`) e `central-relacionamento/gestor/acompanhamento.tsx`.

Natureza: **Figma** = definido no Figma. **Interpretação** = decisão tomada na prototipação, aceita pela usuária, a validar com o produto real.

## Requisitos funcionais

| Ref | Requisito | Natureza |
|---|---|---|
| RF01 | As colunas **Setor, Status, Data e Operador** ordenam a tabela. ID, Assunto, Ação e Requisitante não ordenam. | Figma |
| RF02 | O título de cada coluna ordenável é um botão com o ícone de ordenação de 24px a 8px do texto. | Figma |
| RF03 | O ícone é `expand_all` sem ordem, `keyboard_arrow_up` na ordem crescente e `keyboard_arrow_down` na decrescente. | Figma |
| RF04 | O ícone da coluna ordenada usa a cor principal (`#1932D4` no tema azul). O texto do título não muda de cor. | Figma |
| RF05 | O clique no título cicla: crescente, decrescente, sem ordem. | Interpretação |
| RF06 | Só uma coluna fica ordenada por vez. Clicar em outra coluna começa o ciclo nela e desfaz a anterior. | Interpretação |
| RF07 | Cada clique em um título volta a tabela para a página 1. | Interpretação |
| RF08 | A coluna ordenada expõe `aria-sort` (`ascending`, `descending` ou `none`) no cabeçalho. | Interpretação |

## Regras de negócio

| Ref | Regra | Natureza |
|---|---|---|
| RN01 | **Setor**: ordem alfabética em português (Financeiro, Pedagógico, Secretaria, Supervisão). | Interpretação |
| RN02 | **Status**: ordem alfabética pelo texto da etiqueta, não pela ordem do fluxo. Crescente: Aguardando retorno, Em atendimento, Em fila, Encerramento solicitado, Fechado, Resolvido. | Interpretação |
| RN03 | **Data**: ordem cronológica. Crescente mostra os mais antigos primeiro; decrescente, os mais recentes. | Interpretação |
| RN04 | **Operador**: ordem alfabética pelo nome. "Sem operador" conta como vazio: primeiro no crescente e último no decrescente. | Interpretação |
| RN05 | Atendimentos com o mesmo valor na coluna ordenada desempatam pelo número do atendimento, sempre do menor para o maior, inclusive na ordem decrescente. | Interpretação |
| RN06 | A busca e os filtros (Exibir status, Entidade, Unidade, Setor) agem primeiro; a ordenação é aplicada sobre o resultado. | Interpretação |
| RN07 | Com uma coluna ordenada, o título tem prioridade sobre o "Ordenar" do modal de filtro. Sem ordem no título, vale o "Ordenar" do filtro (Padrão ou Mais antigos). | Interpretação |

## Critérios de aceite

- **CA01**: clicar em "Operador" três vezes mostra "Sem operador" primeiro, depois os nomes de Z a A, e na terceira volta à ordem do filtro.
- **CA02**: clicar em "Data" mostra 20/11/2026 antes de 25/11/2026 na ordem crescente.
- **CA03**: ordenar por "Setor" depois por "Status" deixa só "Status" ativo e "Setor" volta ao ícone `expand_all`.
- **CA04**: com a ordem ativa e a página 3 aberta, um novo clique no título mostra a página 1.
- **CA05**: Gestor e Gestor DR têm o mesmo comportamento.

## Decisão em aberto

- O Status poderia seguir o fluxo (Em fila, Em atendimento, Encerramento solicitado, Resolvido) em vez de alfabética. Hoje vale RN02.
