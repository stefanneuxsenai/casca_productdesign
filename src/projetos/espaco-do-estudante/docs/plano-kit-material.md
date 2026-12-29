# Plano de implementação — Kit Material / Comprar Material (Responsável)
Figma: "Espaço do Estudante - EducaUI", página **Kit Material** (nó `98911:126905`), seções "Rascunho Kit material - desktop" (`98911:128021`) e "Rascunho Kit material - mobile" (`98934:131721`). Novo menu do perfil Responsável: lista de pendências e compras de material didático dos dependentes e a compra em 3 passos (selecionar o material, forma de pagamento e pagamento). Reaproveita a Rematrícula (`EtapaGaveta`, `BarraRematricula`, `IconeMetodo`), o Financeiro (cartões, `FolhaNovoCartao`, QR-Code) e os Meus dependentes.

## 1. Mapa do fluxo (quadros do Figma)
| Bloco | Quadros | Conteúdo | Leva a |
|---|---|---|---|
| Home do Responsável | `98911:128023` (desktop), `98941:201977` (mobile) | bloco "Comprar Material" com a etiqueta Novo e as 4 pendências | cartão → lista |
| Lista | Pendências `98911:128076`, Suas compras `98911:128094`; mobile `98941:201389`, `98941:201733` | título, botão Comprar material, abas em pílula e cartões com descrição | Disponível → passo 1; os demais → Visualizar compra |
| Passo 1 | `98911:128116`; mobile `98941:197122` | "Selecione o material" com cartões marcáveis, resumo e barra Cancelar / progresso / Próximo | passo 2 |
| Passo 2 | `98911:128133`; mobile `98941:197267` | Pix, Cartão de Crédito Recorrente, Crédito em 1 vez e Crédito Parcelado; cartões do SESI e Parcelas | Pix → QR-Code; cartão → pedido concluído |
| Pix | `98911:128169`; mobile `98941:197517` | "Agora falta pouco!", QR-Code, tempo e Copiar código | Sair / Cancelar compra |
| Pedido concluído | `98911:128369`, `128388`, `128407`; mobile `98941:198188`, `98941:198865`, `98941:199786` | aviso, pedido, material, forma de pagamento e resumo | Sair / Cancelar compra |
| Visualizar compra | `98911:128426`, `98941:192429`; mobile `98941:196931`, `98941:197034` | pedido com data, material e pagamento (do usuário ou de outro responsável) | Cancelar compra |
| Modal Cancelar | `98911:128443`; mobile `98944:63923` | "Deseja cancelar esta compra?" | Voltar / Confirmar cancelamento |
Rótulos coloridos (Início, Pix…) e conectores são anotações, não implementar.

## 2. Telas, rotas e componentes
- Rotas (`telas/rotas-estudante.ts`, só Responsável): `/kit-material`, `/kit-material/compra`, `/kit-material/compra/pagamento`, `/kit-material/compra/pix`, `/kit-material/compra/concluida`, `/kit-material/compra/detalhe?id=…`.
- Telas em `telas/kit-material/` (`kit-material.tsx`, `compra.tsx`, `pagamento.tsx`, `pix.tsx`, `concluida.tsx`, `detalhe.tsx`, `etapa.tsx`), dados em `dados.ts` e estado em `compra-estado.ts`. O Desktop usa `PaginaDesktop` na lista e `EtapaGaveta` (gaveta de 570) nos passos; o Mobile usa `TelaMobile`.
- Componentes novos em `design-system/componentes/kit-material.tsx` (vitrine "Kit Material (Comprar Material)"). Alteração em componente existente: `BarraRematricula` ganhou `rotuloProgresso` e `esquerdaPerigo`.

## 3. Fases (todas feitas)
1. Leitura dos quadros e plano.
2. Home do Responsável, Pendências e Compras (Desktop e Mobile).
3. Passos 1 e 2 da compra.
4. Pix, cartão recorrente, crédito em 1 vez e parcelado, parcelas, novo cartão e pedido concluído.
5. Visualizar compra e cancelar compra.
6. Vitrine, `design-system.md`, `fluxo.md` e teste do fluxo.

## 4. Decisões
1. Fases na ordem acima, cada uma aprovada antes de seguir.
2. A forma de cartão recorrente se chama "Cartão de Crédito Recorrente" em todas as telas (alguns quadros do Figma ainda dizem "Cartão de Débito").
3. Desconto de 5% no Pix e no Crédito em 1 vez; o Parcelado e o Recorrente não têm desconto. Parcelas de 01 até 12, com parcela mínima de R$ 50,00 (01 se não escolher).
4. Situação depois da compra: Pix → Aguardando pagamento; 1 vez e recorrente → Pago, aguarde contato (aviso verde); parcelado → Pendência de pagamento (aviso laranja). O quadro do Figma de 1 vez mostra o aviso laranja com a situação Pago; o protótipo usa o verde.
5. Cancelar compra vale para o pedido inteiro (todos os dependentes) e devolve os materiais para "Disponível para compra". Compra de outro responsável e material entregue não cancelam.
6. Textos de modelo ({titulo}, {valor}, {Responsável}, xx/xx/2026) trocados por dados plausíveis; "esta compra" no lugar de "está compra".
7. A barra do topo segue o perfil (itens do Responsável), mesmo nos quadros da lista que mostram os itens do Estudante.
