# Notificações da compra de material (Responsável e Estudante)

Modelo de notificações no app e por push para a compra de material didático (Kit Material). Serve de referência para produto, design e desenvolvimento.

Status: proposta em validação. Os textos, os prazos e os exemplos são fictícios, como no protótipo.

## 1. Princípios

- **Push só quando exige ação ou muda algo importante.** O app mostra todos os eventos na central de notificações. O push cobre um subconjunto.
- **Uma notificação por pedido ou por dependente.** Se o mesmo pedido tem dois materiais, a mensagem é uma só.
- **Cada notificação abre direto na tela certa:** a lista de Comprar Material ou o Visualizar compra do pedido.
- **Textos curtos**, com o nome do dependente e o número do pedido. O push não leva valores, para não aparecer na tela bloqueada.
- **Categoria própria "Compra de material"** nas configurações de notificação, para o usuário ligar ou desligar.

## 2. Onde aparece no app

A central de Notificações tem três abas:

- **Pendências:** o que pede uma ação do usuário. Aparece com um ícone: alerta vermelho para o que é urgente e sacola para os demais.
- **Avisos:** informação sem ação. Aparece com ponto de não lido, e "Marcar como lidas" limpa os pontos.
- **Notícias:** não faz parte deste modelo.

## 3. Responsável

| Evento | Aba | Push | Texto sugerido | Abre |
|---|---|---|---|---|
| Material liberado para compra | Pendências | Sim | "Material disponível! O material de {dependente} já pode ser comprado até {data}." | Comprar Material |
| Prazo acabando (7 dias e 1 dia antes) | Pendências | Sim | "Falta 1 dia: o material de {dependente} pode ser comprado só até {data}." | Comprar Material |
| Pix perto de expirar (1 hora antes) | Pendências | Sim | "Seu Pix do pedido {nº} expira em 1 hora. Pague para garantir o material de {dependente}." | Visualizar compra (QR-Code) |
| Pagamento não aprovado | Pendências | Sim | "Não conseguimos aprovar o pagamento do pedido {nº} de {dependente}. Revise a forma de pagamento." | Visualizar compra recusado |
| Pagamento confirmado (Pix ou crédito em 1 vez) | Avisos | Sim | "Compra confirmada: pedido {nº}. O material de {dependente} está aguardando retirada." | Visualizar compra |
| Crédito parcelado aguardando o cartão | Avisos | Não | "Aguardando a confirmação do seu cartão. Pedido {nº}." | Visualizar compra |
| Outro responsável comprou | Avisos | Sim | "{Responsável} comprou o material de {dependente}. Não precisa pagar de novo." | Visualizar compra |
| Material entregue | Avisos | Sim | "Material entregue a {dependente}." | Visualizar compra |
| Compra cancelada | Avisos | Sim | "Pedido {nº} cancelado. O reembolso será feito via {forma de pagamento}." | Comprar Material |
| Material disponível novamente (depois de cancelar ou liberar de novo) | Avisos | Sim | "O material de {dependente} está liberado para compra novamente." | Comprar Material, com o alerta |

### Pagamento não aprovado, em detalhe

- **Push (tela bloqueada):** "Pagamento não aprovado. Não conseguimos aprovar o pedido {nº}. Toque para revisar."
- **No app:** notificação em Pendências. Ao tocar, abre o Visualizar compra do pedido.
- **Visualizar compra:**
  - os 3 passos concluídos no topo;
  - aviso vermelho "Pagamento não aprovado. O cartão final {final} foi recusado pela operadora. Use outro cartão ou escolha outra forma de pagamento.";
  - tag do pedido "Pagamento não aprovado";
  - no card de forma de pagamento, a linha vermelha "Cartão recusado pela operadora" e o botão "Trocar forma de pagamento";
  - no rodapé, "Cancelar compra".
- **Trocar forma de pagamento** volta ao passo de pagamento com o material do pedido.

## 4. Estudante

Só para o estudante maior de idade, que pode receber avisos. Sem valores, prazos, cancelamento ou reembolso, que são assuntos do responsável financeiro.

| Evento | Aba | Push | Texto sugerido |
|---|---|---|---|
| Material comprado | Avisos | Sim | "Seu material didático foi comprado pelo seu responsável." |
| Material entregue | Avisos | Sim | "Seu material foi entregue." |

## 5. Regras de envio

- **Horário silencioso:** sem push entre 21h e 8h, exceto o aviso de Pix perto de expirar.
- **Sem repetição:** um lembrete por marco de prazo, sem insistir depois.
- **Sem duplicidade:** se há dois responsáveis para o mesmo dependente, só quem não comprou recebe "outro responsável comprou".
- **Selo "Novo":** o banner de Comprar Material na Home pode mostrar o selo enquanto houver material liberado e não lido.

## 6. Decisões já tomadas

- Mantém o aviso "Pix expira em 1 hora". Depois que expira, não há novo aviso (o Figma não tem mais o estado de Pix expirado).
- Estudante maior de idade recebe os avisos informativos acima.
- O material não tem o aviso de "pronto para retirada". O ciclo é: compra confirmada, aguardando retirada, entregue.
- Cartão recusado já existe no fluxo: tela, aviso, notificação e push.

## 7. Pontos em aberto

- **Prazos do lembrete:** 7 dias e 1 dia antes são valores provisórios. Falta confirmar o calendário da escola.
- **Estudante menor de idade:** não recebe nada neste modelo. Confirmar se há outro caminho.
- **Push do estudante:** confirmar se o estudante recebe push ou só o aviso no app.

## 8. No protótipo

- **Notificações no app:** perfil Responsável, em Notificações. Pendências e Avisos trazem os eventos da seção 3.
- **Push:** modelo visual na vitrine do design system, bloco "Notificação: pagamento não aprovado" (seção Kit Material). Os demais pushes ainda não têm modelo visual.
- **Pedido recusado:** seletor de estado da tela Visualizar compra, variação "Pagamento não aprovado: cartão recusado".
- **Ainda não feito:** avisos do Estudante, modelo visual dos demais pushes e a categoria "Compra de material" nas configurações.
