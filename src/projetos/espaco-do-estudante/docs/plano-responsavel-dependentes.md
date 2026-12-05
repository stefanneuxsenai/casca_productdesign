# Plano: Meus dependentes (perfil Responsável)
Fonte: Figma "Espaço do Estudante - EducaUI", página "↳ Responsável", seção **Meus dependentes** (`96910:71898`, 26759x34007). Home já feita (commit 920b360); aqui só esta área.
## O que o Figma mostra
**Hub (3 estados + carregando)**
| Tela | Nó | Conteúdo |
|---|---|---|
| Carregando | `96910:71927` | Esqueleto: cabeçalho verde com 3 dependentes (Luisa M., Marco A., Mateus A.), cartão largo, 4 cartões, lista. |
| Luisa selecionada | `96910:71899` | Cabeçalho verde "Voltar / Meus dependentes" com 3 avatares (o ativo com anel branco, os outros esmaecidos). **Dados pessoais** ("Medicamentos, responsáveis, alergias e mais"), 4 cartões **Desempenho, Financeiro, Quadro de horários, Requerimentos**, e **Mais opções** (i) com lista reordenável (alça de arrastar): Assinatura de documentos, Carteira de transporte público, Certificados, Identificação Estudantil, Documentos, Pesquisas e Feedback, Pendência de Documentação, Quadro de horários, Rematrícula. |
| Marcos / Mateus | `96910:73638`, `96910:71954` | Igual, outro dependente ativo (nome grafado "Marcos A." e "Matheus A." aqui e "Marco A." e "Mateus A." no esqueleto). |
**Dados pessoais** (`96910:71982` "Ver perfil" e as subtelas): foto grande do dependente, nome, e lista Dados pessoais, Contato, Endereço, Responsáveis, Medicamentos, Alergias, Restrições alimentares, Saída antecipada.
| Subárea | Nós | Telas |
|---|---|---|
| Dados pessoais / Contato / Endereço | `96910:71999`, `72019`, `72012`, dropdown tipo de telefone | Campos somente leitura e aviso laranja "Para alterar… secretaria". |
| Responsáveis | `96910:73933` | Lista, editar foto, dark mode ativo, novo responsável, dropdown tipo de autorização, modais de excluir e folhas de detalhes (muitas variações). |
| Medicamentos | `96910:73232` | Lista, histórico de administração, cadastro em folhas (~12 passos), detalhamento de data, excluir. |
| Alergias | `96910:73514` | Lista, cadastro, dropdown, confirmar, excluir, folha de detalhes. |
| Restrições alimentares | `96910:72070` | Igual a Alergias. |
| Saída antecipada | `96910:72432` | Lista e cartão, nova saída em 2 passos, editar, folhas, confirmar, excluir. |
**Áreas por dependente (já existem para o Estudante, com os dados do dependente):** Financeiro `96910:72171` (filtro, cartões, contratos, QR code), Desempenho `96910:72937` (boletim, parecer, notas, frequência), Carteira de transporte `96910:72861`, Identificação estudantil `96910:72805`, Documentos `96910:73616`, Rematrícula `96910:73666`, Requerimento `96910:73681`, Assinatura `96910:73151`, Certificados e Pesquisas (em "Redirecionamento" `96910:73882`), Pendência de Documentação `96922:87831`, Quadro de horários (só o estado vazio `97436:97031`).
## Pontos em aberto
1. **Escopo da primeira entrega.** Sugestão: fase 1 o hub (estados, troca de dependente, esqueleto) e "Dados pessoais" com as 3 telas somente leitura; fase 2 Alergias e Restrições alimentares; fase 3 Medicamentos; fase 4 Responsáveis; fase 5 Saída antecipada; fase 6 ligar as áreas por dependente (Financeiro, Desempenho etc.). Está bom?
2. **Áreas por dependente.** Reaproveitar as telas do Estudante já feitas (Financeiro, Desempenho, Requerimentos, Documentos…), trocando só os dados e o cabeçalho pelo do dependente, ou abrir "em construção" por enquanto?
3. **Dependentes e dados.** Usar Luisa Melo Medeiros, Marcos A. e Mateus A. com as fotos do Figma (exportar as 3 fotos grandes). Uso a grafia do hub principal (Luisa M., Marcos A., Matheus A.) ou a do esqueleto (Marco A., Mateus A.)? A Home mostra "Marco/Mateus"?
4. **Variação por dependente.** Cada dependente tem dados diferentes (cursos, boletos, medicamentos)? Mantenho dados mínimos e só o nome e a foto mudam, como combinado para os mocks.
5. **Mais opções reordenável.** A alça de arrastar muda de verdade a ordem (salva na sessão) ou só aparece? E o botão (i) abre uma explicação? O Figma não mostra o conteúdo.
6. **Variação do hub.** Mostrar o esqueleto de carregamento por alguns segundos ao abrir e ao trocar de dependente, ou só como estado do seletor?
7. **Quadro de horários duplicado** (cartão e lista) e "Rematrícula em andamento": mantenho como no Figma.
8. **Dark mode** ("Dark mode ativo" na seção Responsáveis): é uma configuração do perfil ou fica fora?
## Decisões (preencher após as respostas)
Fases na ordem sugerida (1 a 6, ver pergunta 1): confirmadas.
- Áreas por dependente reaproveitam as telas do Estudante (por enquanto os cartões e opções abrem as telas do Estudante; os dados por dependente entram na fase 6).
- Nomes: Luiza M., Marcos A., Mateus A. (nome completo Luiza Melo Medeiros e família Medeiros). Cada dependente tem dados pessoais, contato e endereço próprios.
- Mais opções: a alça reordena de verdade (arrasto ou setas do teclado, ordem guardada na sessão); o (i) abre uma dica explicando.
- Esqueleto de carregamento ao abrir e ao trocar de dependente (700 ms).
- Dark mode da seção Responsáveis: parado por enquanto.
## Andamento
1. Fase 1 feita: hub, perfil do dependente, Dados pessoais, Contato e Endereço (somente leitura). Código em `telas/dependentes/` e `design-system/componentes/dependentes.tsx`.
2. Fase 2 feita: Alergias e Restrições alimentares (`telas/dependentes/area-saude.tsx`, uma tela configurável): lista, vazio, formulário com lista de opções e Outros, anexo, confirmação, detalhes, editar e deletar. Dados por dependente: Luiza tem uma alergia, Marcos uma restrição e Mateus nenhuma.
3. Fase 3 feita: Medicamentos (`telas/dependentes/medicamentos.tsx`, `design-system/componentes/medicamentos.tsx`): lista com situação (Ativo, Desativado, Expirado), Histórico de administração com Detalhamento de data, assistente de 4 etapas (identificação, periodicidade, horários, observação ou dias, data final), editar e deletar. As etapas por tipo seguem a posição das telas no Figma: contínuo = horários todos os dias, eventual = observação, diário = dias da semana e horários.
4. Fase 4 feita: Responsáveis (`telas/dependentes/responsaveis.tsx`, `design-system/componentes/responsaveis.tsx`): lista em grade com Expirado, Detalhes (variações: login existente, cadastro incompleto, com Reenviar credenciais), formulário com tipo de autorização (contínua ou temporária) e Agenda Digital, editor de foto (tirar, buscar, deletar, zoom, rotação e arrasto) e deletar. O Dark mode ativo da seção fica parado.
5. Fase 5 feita: Saída antecipada (`telas/dependentes/saida-antecipada.tsx`): lista, vazio, formulário (dias da semana, Recorrente ou Eventual, período, horário e justificativa), Detalhes, editar e deletar.
6. Fase 6 feita (`telas/faixa-contexto.tsx`): A) Redirecionamento do Figma (96910:73882): Responsável sem matrícula própria vê o estado vazio com "Acessar meus dependentes" em Desempenho, Assinatura, Certificados, Rematrícula, Pesquisas e Quadro de horários; Responsável e Estudante vê a área normal com o alerta laranja e "Ir para dependentes". A matrícula em uso vem da Home. B) Áreas abertas pelo hub mostram a faixa "Dados de <dependente>" (Desempenho, Financeiro, Quadro, Requerimentos, Assinatura, Carteira, Certificados, Documentos, Pesquisas, Pendências, Rematrícula); só Desempenho (cursos) e Financeiro (quantidade de cobranças) mudam os dados por dependente, as demais mostram os mesmos dados do protótipo. A Identificação Estudantil não recebeu a faixa.
