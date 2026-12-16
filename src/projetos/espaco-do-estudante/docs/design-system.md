# Design System EducaUI (base: Figma "EducaUI - Design System")
Fonte: arquivo Figma `qmgrSQPA0ZvIhykZNkmYm8`, lido pelas variáveis do próprio arquivo (coleções M3, Typeface, Typescale, Numbers e COLORS). Os valores abaixo são os do modo **Light_Mode** (padrão) e são exatos; o que for derivado ou estimado está marcado como tal.

## Como consultar este Design System
O catálogo interativo fica em **Design System**, dentro do protótipo. Ele organiza os fundamentos, mostra prévias de componentes e, para cada componente implementado, informa finalidade e arquivo-fonte. Os componentes principais também têm API resumida e exemplo de uso.
Há três fontes diferentes de informação:
| Assunto | Fonte de verdade |
|---|---|
| Escalas e intenção visual EducaUI | Este documento e o arquivo Figma |
| Tokens semânticos efetivamente aplicados | `html.ds-educaui` em `design-system/educaui.css` |
| API e comportamento dos componentes | `src/components/ui` e `src/components/wf` |

Material 3 é a base do arquivo Figma e a referência de componentes do EducaUI: [m3.material.io/components](https://m3.material.io/components) (papéis como Primary, On Primary, Surface, Outline, Container; anatomia, estados e medidas de cada componente). No código, os componentes da casca (React, Base UI e Tailwind CSS) são estilizados conforme o M3/EducaUI pelo `educaui.css`; ícones Material Symbols.

## Escopo
- Vale **só para o layout do protótipo** (AppShell, menu, telas em `src/pages`, `src/components/wf` e `ui`).
- **Não** se aplica à casca de jornadas (`src/journey/journey-shell.tsx`, seletor, fluxograma, anotações).
- Implementação: classe `ds-educaui` no `<html>` do protótipo (iframe `?frame=1`, posta em `src/main.tsx`); tokens em `html.ds-educaui` em `design-system/educaui.css` (carregado por `src/projetos/estilos.ts`; a classe vem de `design-system/index.ts`, aplicada só com o Espaço do Estudante ativo). A casca não recebe a classe.
- **Modos de cor:** estão aplicados o claro e o escuro de todos os perfis (coleção M3 e sets md1, md6 e md7 do `tokensEE.json`). O tema md8 SCTEC fica fora por decisão, para uso futuro.
- **Tema escuro:** `html.ds-educaui.dark` em `design-system/educaui.css`. Superfícies: Surface `#121010` (página), Surface Container Low `#242429` (cartões, campos, menus), Surface Container `#313030` (cabeçalho de tabela, secundário); texto On Surface `#F8FAFC`; bordas Outline Variant `#444655`. A cor Primary é a mesma do claro (`#1932D4`); texto e ícones de destaque sobre fundo escuro usam Inverse Primary `#C0C6FE` e Primary Fixed Dim `#98A4FF` para ter contraste. Valores **derivados** (não vêm do Figma): zebra das tabelas `#2B2B2E`, fundo da coluna de apoio `#1B1A1C` e os contornos das tags de status.

**Marca: azul primário (`#1932D4`), com secundária rosa (`#F86EAB`) e terciária coral (`#FF7352`) disponíveis no Figma.** Nas ações do protótipo, a variante secundária de botão usa apenas contorno e texto escuros (On Surface), com fundo transparente. O botão `outline` usa borda neutra e texto na cor primária; `outline-black` mantém a borda neutra e usa texto escuro. O `destructive-outline` mantém a borda, o fundo e o hover do botão com contorno padrão; apenas texto e ícone usam `--destructive`.

## Fundamentos

### Tipografia — Roboto
Variável `Typeface/Brand` e `Typeface/Plain` = Roboto (modo Baseline). Pesos: Regular, Medium e Bold, sendo que o **Bold do EducaUI é SemiBold (600)**. O modo Wireframe usa Flow Circular e não é aplicado.
Escala Material 3 (coleção Typescale; tamanho / altura de linha em px). No código: utilitários `text-display-lg`, `text-body-md` etc., definidos em `@theme` no `src/index.css`.

| Token | Tamanho | Line-height | Uso sugerido no protótipo |
|---|---|---|---|
| display-lg | 57px | 64px | — |
| display-md | 45px | 52px | — |
| display-sm | 36px | 44px | número de destaque grande |
| headline-lg | 32px | 40px | título de página (`PageHeader`) |
| headline-md | 28px | 36px | números de indicador |
| headline-sm | 24px | 32px | título de seção / sheet |
| title-lg | 22px | 28px | título de card |
| title-md | 16px | 24px | subtítulo de seção |
| title-sm | 14px | 20px | título de item de lista |
| body-lg | 16px | 24px | texto base de formulário |
| body-md | 14px | 20px | texto padrão de tabela e UI |
| body-sm | 12px | 16px | legendas, apoio |
| label-xl | 16px | 20px | rótulo de botão grande |
| label-lg | 14px | 20px | rótulo de botão, campo |
| label-md | 12px | 16px | rótulo pequeno, badge |
| label-sm | 11px | 16px | micro-rótulo |

Os utilitários de formulário do projeto (`text-titulo`, `text-secao`, `text-subsecao`, `text-destaque`, `text-rotulo`) continuam existindo e não foram convertidos para a escala M3.

### Cores
**Papéis semânticos (coleção M3, modo Light_Mode)**
| Papel | Hex | Uso |
|---|---|---|
| Primary | `#1932D4` | ação principal |
| Surface Primary Tint | `#3449E6` | hover da ação principal |
| On Primary Fixed Variant | `#001EB8` | clique da ação principal |
| Primary Container | `#0D2ACF` | texto de destaque sobre superfície clara |
| On Primary | `#FFFFFF` | texto sobre a ação principal |
| Primary Fixed | `#E1E7F8` | fundo de destaque suave |
| Primary Fixed Dim | `#98A4FF` | anel de foco |
| Secondary / Tertiary | `#F86EAB` / `#FF7352` | marca secundária e terciária |
| Background | `#F2F4F6` | fundo da página |
| Surface | `#F8FAFC` | superfície base |
| Surface Container Lowest / Low / Container / High / Highest | `#FFFFFF` / `#F2F4F6` / `#EDEFF1` / `#EAEFF3` / `#E1E3E5` | cartões, cabeçalhos e blocos |
| On Surface | `#15161F` | texto principal |
| On Surface Variant | `#444655` | texto secundário |
| Outline | `#757687` | contorno de campo, texto de apoio |
| Outline Variant | `#E1E7F8` | bordas e divisórias |
| On Surface Variant Middle / Soft | `#8B8B97` / `#ABAAB4` | ícones e texto desabilitado |

**Feedback**
| Tipo | Cor | Container | Texto sobre o container |
|---|---|---|---|
| Erro | `#D41F1F` | `#FFEBEB` | `#900303` |
| Sucesso | `#27862C` | `#D0FFD2` | `#154617` |
| Aviso | `#BB6401` | `#FFE8CD` | — |
| Informação | `#107CD1` | `#D6EDFF` | — |

**Paletas (coleção COLORS, escalas 100 → 1000; tokens `--edu-pal-<família>-<tom>`)**

<!-- @tokens-ee:paletas:start -->
| Família | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 |
|---|---|---|---|---|---|---|---|---|---|---|
| Azul (primária) (`--edu-pal-blue-*`) | #E1E7F8 | #C0C6FE | #98A4FF | #5166FF | #3449E6 | #1932D4 | #0D2ACF | #001EB8 | #00117D | #000533 |
| Erro (vermelho) (`--edu-pal-red-*`) | #FFEBEB | #FFCACA | #FF9090 | #FF6262 | #F63333 | #D41F1F | #B20F0F | #900303 | #6E0000 | #4C0000 |
| Sucesso (verde) (`--edu-pal-green-*`) | #D0FFD2 | #ADFFB0 | #86F78B | #6DDA72 | #57BD5B | #43A047 | #27862C | #256829 | #1D5620 | #154617 |
| Atenção (âmbar) (`--edu-pal-amber-*`) | #FFEDE0 | #FFD4B9 | #FFB689 | #FF9959 | #EE7326 | #D7641D | #AA4607 | #883400 | #562201 | #401901 |
| Aqua (`--edu-pal-aqua-*`) | #EFFFFB | #CEF5ED | #7CF2D8 | #60E6CA | #3FCAAC | #29AD91 | #3A9A87 | #1A9278 | #0A6954 | #01382C |
| Neutros (cinza frio) (`--edu-pal-grey-cool-*`) | #F8FAFC | #F2F4F6 | #D9DBDC | #ABAAB4 | #8B8B97 | #757687 | #444655 | #3A3B43 | #242429 | #15161F |
| Azul bebê (`--edu-pal-blue-baby-*`) | #E1EBF5 | #E9F5FF | #D6EDFF | #86C9FF | #54B3FF | #2196F3 | #107CD1 | #005CA9 | #003C6B | #002949 |
| Lavanda (`--edu-pal-lavender-*`) | #EEE4FF | #DEC6FF | #C79FFF | #B078FF | #944EF6 | #6F3FCF | #5F4F9C | #532692 | #320B67 | #23064C |
| Terracota (`--edu-pal-terracota-*`) | #FFF8F6 | #FFD9D2 | #FFAC99 | #FF7352 | #C85134 | #A7391F | #972D14 | #862208 | #621000 | #2A0300 |
| Rosa (`--edu-pal-pink-*`) | #F9E0F1 | #FFD9E0 | #FF9CC7 | #F86EAB | #E6136E | #BB0056 | #8F0041 | #7A0036 | #520022 | #2B000F |
| Orquídea (`--edu-pal-orchid-*`) | #FFE9FC | #FFD0FA | #FFAFF7 | #FF8FF3 | #FF6EF0 | #E459D6 | #C243B5 | #A03195 | #7E2175 | #5C1455 |
| Amarelo (`--edu-pal-yellow-*`) | #FFF6E5 | #FFE7B7 | #FFD88A | #FFC95C | #FFBD39 | #F6A801 | #DB9500 | #C48709 | #7F5501 | #634301 |
| Laranja (`--edu-pal-orange-*`) | #FFF4E8 | #FFE8CD | #FFC584 | #FFAD51 | #FF961F | #D6760A | #BB6401 | #9A5200 | #773F00 | #552D00 |
| Cinza quente (`--edu-pal-grey-warm-*`) | #FFFFFF | #EDEFF1 | #EAEFF3 | #E1E3E5 | #ADABAA | #787776 | #484646 | #313030 | #1B1A1C | #121010 |
<!-- @tokens-ee:paletas:end -->


### Cores por perfil (mobile e desktop)

**Fonte única: `tokensEE.json`** (export de tokens do Figma, em `src/projetos/espaco-do-estudante/`). Para atualizar cores, tipografia, espaçamento ou raio, substitua esse arquivo e rode `npm run tokens:ee` (`tools/gerar-tokens-ee.mjs`). O script reescreve os trechos marcados com `@tokens-ee` em `educaui.css`, `src/index.css` e nesta página, e gera `design-system/tokens-ee.gerado.ts` (que alimenta `index.ts` e `cores-figma.ts`). O export do Figma trunca os canais de cor (por exemplo `#199178` no lugar de `#1A9278`); valores a ±1 de uma cor já usada no código são trocados por ela (`tools/tokens-ee-exatos.json`). O tema SCTEC está no JSON, mas ainda não é gerado.

O tema do perfil vem do `data-tema` no `<html>` e vale para mobile e desktop. Telas e componentes não usam hex de destaque (`#1932D4` etc.), só os tokens:

- Barra do topo, cabeçalho azul, rodapé azul, estado ativo de menu, botões e links de destaque: `--edu-p-600` (hover `--edu-p-500`, pressionado `--edu-p-800`, fundo suave `--edu-p-100`, foco `--edu-p-300`, Primary Container `--edu-p-700`).
- Card do AVA: `--edu-ava`. Categoria do blog e chips de destaque: `--edu-realce` (Técnico = Aqua.600, Corporativa = Blue Baby.600).
- Paletas fixas, quando a cor não muda com o perfil: `--edu-pal-<família>-<100…1000>`. Papéis M3: `--edu-m3-<papel>` (por exemplo `--edu-m3-primary-container`). Feedback, extras (Agenda Digital, SESI) e opacidades: `--edu-feedback-*`, `--edu-extras-*`, `--edu-opacity-*`.
- Modo escuro: `html.dark` troca os papéis M3 e, em cada perfil, Tint (500), Primary (600) e Container (700) da escala.
- Espaçamento, raio e largura de modal: `--edu-gap-*`, `--edu-paddings-*`, `--edu-radius-*` (none 0, xsm 2, sm 4, md 8, df 12, df2 16, xlg 24, full 1000) e `--edu-modal-{sm,md,lg}-width` (328, 432, 570). Os utilitários `rounded-*` do Tailwind não foram trocados por eles.
- Tipografia: cada `text-<estilo>` da escala M3 recebe também `letter-spacing` e `font-weight` do JSON (por exemplo `text-body-md` = 0.25px e 400; `text-label-lg` = 0.1px e 500). `--edu-text-<estilo>--weight-prominent` guarda o peso em destaque (600).
- Neutros (`#F2F4F6`, `#15161F`, `#8B8B97`, `#E1E7F8` em bordas) e as cores de feedback podem ficar como hex, porque não mudam com o perfil.
- Elevação (sombras M3, do app real `shadows.dart`): `shadow-(--edu-elevacao-1…5)`; no escuro, `.dark` troca os valores. Use no lugar de sombras escritas à mão.
- Texto `text-xsmall` (10/12, tracking 0,4, peso 400, estilo `xsmall` do app real): legendas e eventos do calendário.
- Modo escuro, ajustes do app real (sobre o export): Background `#15161F` e Outline Variant `#3A3B43` em todos os perfis; Padrão escuro segue o md1 Padrão Dark (Primary `#3449E6`, Tint `#5166FF`, Container `#98A4FF`).

**Tema por tipo de matrícula (regra do app real, `figma_service.dart › mapEnrollmentToFamily`)**

| Tipo de matrícula | Tema (`data-tema`) |
|---|---|
| Aprendizagem Industrial | `aprendizagem` (md2) |
| Aperfeiçoamento / Qualificação profissional | `profissionais` (md4) |
| Graduação, Pós-graduação e Extensão profissional | `unisenai` (md5) |
| Curso técnico e Pós-técnico | `tecnico` (md6) |
| Educação Executiva e Cursos SSI | `corporativa` (md7, Educação Corporativa) |
| Educação Infantil, Fundamental, Médio (SESI e SENAI), EJA, Educação Continuada, Cultura | Padrão (md1) |
| Responsável | `responsavel` (md3) |
| Login do SCTEC | md8 SCTEC (fora do protótipo por enquanto) |
### Fundo do protótipo
Liso, `#F2F4F6` (Schemes/Background). **Sem gradiente no fundo.**

### Containers
Cards e tabelas planos: branco, borda 1px Outline Variant `#E1E7F8`, **sem sombra**.

### Menu lateral
Flutuante (`Sidebar variant="floating"`): afastado 12px das bordas, sem sombra, sem preenchimento. Item ativo com texto e ícone na cor primária. Uma divisória vertical `--ds-divisoria` separa o menu do conteúdo. O controle no canto superior alterna entre menu completo e faixa de ícones; cada ícone mostra seu rótulo em tooltip no hover ou foco.

### Indicadores (StatCard)
Ícone em caixa arredondada com fundo suave e ícone na cor do tom. Os nomes dos tons foram mantidos (`orange`, `blue`, `green`, `red`, `amber`, `gray`), mas as cores agora são do EducaUI: `orange` = primária (`#E1E7F8` / `#1932D4`), `blue` = informação, `green` = sucesso, `red` = erro, `amber` = aviso, `gray` = neutro.

### Filtros (DataTable)
Popover com cabeçalho com ícone, "Filtros", contador na cor primária e "Limpar"; cada filtro com rótulo semibold e, até 6 valores, pílulas (ativa: borda e fundo na cor primária suave); acima disso, select.

### Tabelas
Card branco, borda Outline Variant, sem sombra. Cabeçalho de 48px em Primary Fixed (`#E1E7F8`), texto 12px semibold On Surface Variant. Linhas compactas com divisórias leves, zebra em `#F8FAFC` e hover em `#E1E7F8`; 1ª coluna semibold. Ações da linha: ícones na cor primária, círculo azul claro no hover. Detalhes na seção Table.

### Modais e sheets
Flutuantes, afastados das bordas da tela, com cantos arredondados e fundo sólido (modal branco; sheet `#F8FAFC`). O fundo atrás escurece com o Scrim, sem desfoque (modais); sheets laterais não escurecem. Detalhes nas seções Modais e Sheets.

### Raio
Variáveis `Radius/*` (coleção Numbers):
| Token | Valor |
|---|---|
| none | 0 |
| xsm | 2px |
| sm | 4px |
| md | 8px |
| df | 12px (base do tema: `--radius` = 0.75rem) |
| df 2 | 16px |
| xlg | 24px |
| full | 1000px |

### Espaçamento
Variáveis `Gap/Elements/*` e `Paddings/*` (coleção Numbers); escala `Total/*`: 0, 2, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 160.
| Uso | Valor |
|---|---|
| Gap entre elementos: xxxs · xxs · xs · sm · md · lg · xlg · xxlg | 2 · 4 · 8 · 12 · 16 · 32 · 64 · 96 |
| Padding de conteúdo: xs · sm · md · df | 4 · 8 · 12 · 16 |
| Margens do corpo (desktop): lateral · vertical | 64 · 24 |
| Margem do corpo (mobile) | 16 |

O protótipo também aplica a escala de 4/8px com os degraus 4, 8, 12, 16, 24, 32 e 48 (regras `gap-*`, `space-y-*` e `p-*` em `html.ds-educaui`).

### Elevação
- Card "flat": borda 1px Outline Variant, sem sombra.
- Card elevado: sem borda, sombra suave `0 2px 12px rgb(21 22 31 / 8%)`.
- Popovers e toasts: sombra média `0 8px 24px rgb(21 22 31 / 12%)`.

## Componentes

O seletor de datas do protótipo é `SeletorData` (`src/components/wf/seletor-data.tsx`), integrado a todos os `Input type="date"`. O calendário usa superfícies e contornos dos tokens do tema, destaca o dia selecionado e o dia atual, e aparece na vitrine **Design System → Componentes do projeto → Fluxos do projeto**.

**Estado atual:** os tokens do EducaUI já estão aplicados em todos os componentes, e as especificações abaixo foram lidas do Figma e aplicadas (Buttons, Text field, Switch, Search, Alerts, Snackbar, Cards, Tags, Table, Pagination, Tabs, Modais, Sheets, Menu, Date pickers, Tooltips). **Ainda não lidos:** Sliders, Time pickers, Chips (anatomia), Select/Combo box (anatomia do campo de seleção), Formulários, Templates (incluindo e-mail e mensagens do sistema) e Diretrizes de Acessibilidade. Os que foram lidos mas dependem de dados que o Figma não traz estão marcados em cada seção.

### Button (lido do Figma: página Buttons)
Estilos do Figma: Filled, Tonal, Elevated, Outlined, Text e Link; prioridades Default, Neutral e Destructive; estados Enabled, Hovered, Focused, Pressed e Disabled; modos Light e Dark. **Todos os botões são em pílula** (raio total).

| Tamanho | Altura | Padding | Rótulo | Variante do código |
|---|---|---|---|---|
| sm | 32px | 6px 16px | Title Small 14/20, Medium | `size="sm"` (`h-7`) |
| md | 40px | 10px 16px | Title Small 14/20, Medium | `size="default"` (`h-8`) |
| lg | 48px | 12px 16px | Title Medium 16/24, Medium | `size="lg"` (`h-12`) |

Ícone de 18px e espaço de 4px entre ícone e rótulo. Cores (modo claro): Filled Default `#1932D4`, Neutral `#444655`, Destructive `#D41F1F`, texto branco; Outlined com fundo branco e contorno `#E1E7F8`, texto `#001EB8` (token `--primary-strong`); Hovered sobrepõe branco a 8% no Filled. **Disabled:** fundo On Surface a 12% (`rgb(26 27 35 / 12%)`) e texto a 38%.

Mapeamento no protótipo (`src/components/ui/button.tsx`, ajustes em `html.ds-educaui` no `educaui.css`): `default` = Filled, `outline` = Outlined, `ghost` = Text, `link` = Link, `destructive` = Filled Destructive, `neutral` = Filled Neutral (`bg-on-surface-variant`). O texto do `outline` usa `--primary-strong` e o ícone tem 18px nos tamanhos md e lg. **Não implementados:** Tonal e Elevated. O fundo do Tonal no Figma (`#FFDAD2`, rosado) não combina com a marca azul e deve ser confirmado com o time de design antes de entrar. Nas tabelas, os botões `md` caem para 32px para manter as linhas compactas. Os tamanhos `xs` e `icon-xs` não existem no Figma e foram mantidos.
**Regra de uso nas telas:** ações das telas do Espaço do Estudante usam o `Button` acima (`default`, `outline`, `ghost` com `text-primary`, `link`, `destructive-outline`) e não `<button>` com classes próprias. Pendências do design system ainda sem componente: botão do quiz Descubra seu futuro (cantos de 16px, 42px) e botão desabilitado em azul com opacidade.

### Text field (lido do Figma: página Inputs, `Text_Field_Basic`)
Estilos Outlined e Filled; estados Enabled, Hovered, Focused, Error e Disabled; com ou sem ícone à esquerda e à direita, com rótulo, placeholder ou texto. Altura 56px; **raio 4px** (`Radius/sm`) no M3 base. Hover escurece a borda para On Surface (`#15161F`); foco usa a cor primária; erro usa `Feedback/Error`.
No protótipo: `Input`, `Textarea` e `Select` usam **raio 8px** (`--radius-campo` = 0.5rem), como o Combo box do produto (abaixo), e não os 4px do M3 base. O contorno em repouso é **Outline Variant** (decisão registrada acima) e não Outline, como no M3. A altura de 56px corresponde ao campo com rótulo dentro (`variant="inset"`, `CampoGrupo`/`Campo`); campos soltos em filtros e tabelas mantêm a altura compacta atual.

### Switch (lido do Figma: página Switch)
Trilho de 52x32px em pílula. **Ligado:** fundo Primary (`#1932D4`), marcador de 24px. **Desligado:** fundo Surface Container Highest (`#E1E3E5`, escuro `#484646`), contorno de 2px em Outline (`#757687`) e marcador de 16px. **Desabilitado:** 38% de opacidade. A versão com ícone no marcador está na prop ``icone`` do ``Switch``. No protótipo (`html.ds-educaui [data-slot="switch"]`), o tamanho `default` segue o Figma; o `sm` continua o do shadcn. Note que o trilho de 32px de altura é bem maior que o anterior (18px).

### Search (lido do Figma: página Search)
Search bar em pílula (raio 28px), fundo Surface Container High (`#EAEFF3`), tamanhos Small (hug) e Big (56px de altura), largura de 360px, ícone de lupa. Existem ainda a Search View (modal e tela cheia, com lista de resultados) e a Search Simple AI. No protótipo, todo `Input type="search"` fora do campo com rótulo dentro (`variant="inset"`) usa a pílula com fundo `#EAEFF3` e sem contorno. A Search View não foi implementada.

### Checkbox e Radio (lidos do Figma: páginas Checkboxes e Radio button)
Checkbox: estados Selected, Indeterminate, Unselected e variantes de erro; caixa de 18px, raio 2 (marcada ou parcial: fundo na cor principal com ícone de 24px; desmarcada: contorno de 2px `#8B8B97`; erro `#D41F1F`); camada de estado circular de 40px (hover a 8%, foco e clique a 12%; marcada na cor principal, desmarcada `#1A1B23`, erro `#B20F0F`); desabilitado a 38% de opacidade. Implementado em `CaixaSelecao` (`componentes/caixa-selecao.tsx`: `marcado`, `parcial`, `erro`, `disabled`); o `ui/checkbox` da casca (16px) não segue o Figma. No Figma o hover de Unselected usa 8% e os demais estados 12%. Radio: área de 48x48px, estados Selected e Unselected. No protótipo ambos são controles nativos com `accent-color: var(--primary)`; as camadas de estado do Figma não foram reproduzidas.

### Combo box (lido do Figma: página Inputs, `Combo_Box`)
É o campo de seleção do produto. Altura **48px**, padding 8px 12px, espaço de 12px, **raio 8px** (`Radius/md`). Dois tipos: **Outline** (contorno de 1px em Outline Variant `#E1E7F8`) e **Fill** (fundo `#F2F4F6`, sem contorno). Estados Inactive, Activated, Placeholder, Error (contorno `#D41F1F`) e Disabled (60% de opacidade); ícone de lupa à esquerda e seta `arrow_drop_down` à direita; rótulo flutuante sobre a borda; legenda de apoio e contador (`0/24`) em Body Small `#8B8B97`.
No protótipo: o `Select` segue o raio de 8px e o contorno Outline Variant. O tipo Fill, o rótulo flutuante sobre a borda e o contador de caracteres não foram implementados; a altura compacta atual foi mantida.

### Select (lido do Figma: página Select)
A página Select do EducaUI descreve um **botão de menu** (rótulo + seta `arrow_drop_down`), com hierarquias Brand, Light, Neutral e uma variante com contorno de 16px, em tamanhos sm (12/16), md (14/20) e lg (16/24). Não é o campo de formulário. O campo de seleção do formulário segue o Text field (raio 4px), e a página `Combo_Box` dentro de Inputs ainda não foi lida. O botão de menu não existe como componente no protótipo.


### Alerts (lido do Figma: página Alerts, `Alert_Action`)
Tipos Info, Sucesso, Aviso e Erro; hierarquias Primário (ícone dentro de um círculo com padding de 8px), Secundário (ícone solto) e Terciário (sem fundo e sem padding); tamanhos md e sm; título, descrição, ação e fechar opcionais.

| Tamanho | Padding | Raio | Espaço entre itens | Fechar |
|---|---|---|---|---|
| md | 12px 16px | 12px | 16px | 24px |
| sm | 8px 12px | 8px | 12px | 20px |

Fundos (container) e texto vêm dos tokens de feedback, que existem como variáveis CSS e utilitários Tailwind (`bg-info-container`, `text-on-success-container`, `text-warning` etc.), nos modos claro e escuro:
| Tipo | Cor | Container | Texto sobre o container |
|---|---|---|---|
| Info | `--info` `#107CD1` (escuro `#54B3FF`) | `#D6EDFF` (`#003C6B`) | `#003C6B` (`#D6EDFF`) |
| Sucesso | `--success` `#27862C` (`#6DDA72`) | `#D0FFD2` (`#1D5620`) | `#154617` (`#D0FFD2`) |
| Aviso | `--warning` `#BB6401` (`#FFAD51`) | `#FFE8CD` (`#773F00`) | `#883400` (`#FFE8CD`) |
| Erro | `--destructive` `#D41F1F` (`#FF6262`) | `#FFEBEB` (`#4C0000`) | `#900303` (`#FFEBEB`) |

No protótipo: `Alerta` (`src/components/ui/alert.tsx`) cobre o `Alert_Action` inteiro: `tipo` info, success, warning ou destructive; `tamanho` md (12/16, raio 12, texto 16/24) ou sm (8/12, raio 8, texto 12/16, o padrão das telas); `hierarquia` secundario (ícone solto), primario (ícone branco em círculo de 40px na cor do tipo) ou terciario (sem fundo nem padding, texto na cor do tipo); `titulo` (Bold), filhos como descrição, `acao={{ rotulo, onClick }}` (botão link na cor do texto do container), `onFechar`, `icone` e `semIcone`. O `Alert` composto (`AlertTitle`/`AlertDescription`) continua para telas da casca. Os avisos das telas (`AvisoInfo`, `AlertaAcao`, `AvisoLaranja`, `AlertaVermelho`, `AvisoTipo`, `AvisoBoletoVencido` e `AvisoUcsPendentes`) são só invólucros do `Alerta`. **Valores derivados:** o texto sobre os containers Info e Aviso não vem do Figma; usei `#003C6B` (Info Container no escuro) e `Palettes/Amber/800` `#883400`. O texto do alerta usa `text-foreground` (`#15161F`).

### Snackbar (lido do Figma: página Snackbar)
Cartão **Inverse Surface** (`#313030`), raio **4px**, sombra de elevação 3 (`0 1px 3px rgb(0 0 0 / 30%), 0 4px 8px 3px rgb(0 0 0 / 15%)`), largura de 344px e alturas de 48px (uma linha), 68px (duas linhas) e 112px (ação longa). Configurações: só texto, texto com ação, texto com ação longa, com ou sem o botão de fechar. No tema escuro o Inverse Surface é claro (`#EAEFF3`, texto `#242429`). Texto de apoio em `#F2F4F6`; ação em Inverse Primary `#C0C6FE` (escuro: `#1932D4`).
No protótipo os toasts (`sonner`) seguem esse formato. O ícone do tipo usa as cores de feedback do modo oposto ao do tema (para ter contraste sobre o cartão). **Diferença em relação ao Figma:** mantive a barra de progresso de 5 segundos e a pausa no hover, que são comportamentos do protótipo e não existem no M3.

### Cards (lido do Figma: página Cards)
A página tem cerca de 90 cards próprios do produto educacional (calendário, boletim, matrícula etc.) e três estilos genéricos em `.Building Blocks/Card states`: **Outlined** (contorno), **Elevated** (sombra) e **Filled** (fundo preenchido). Todos com **raio 12px**. No protótipo, `Card` usa raio de 12px; `variant="elevated"` usa a sombra M3 nível 1 (`0 1px 3px 1px rgb(0 0 0 / 15%), 0 1px 2px rgb(0 0 0 / 30%)`). O estilo Filled não existe como variante. Os cards específicos do produto educacional não foram lidos (não pertencem ao núcleo da casca).

### Tags e Chips (lidos do Figma: página Chips/Tags)
`Tag_Types` em **pílula** (raio 1000px), estilos **Fill** (`#1932D4`), **Brand** (`#E1E7F8`), **Neutral** (`#F2F4F6`) e **Outline** (fundo `#F8FAFC`, com contorno), tipos texto, ícone e avatar, com ou sem ícone de limpar, tamanhos md e sm (sm com padding 2px 6px). `Tag_Basic` (removível) e os chips M3: Input, Assistive, Filter e Suggestion.
No protótipo, as tags de status (`Badge` com `data-tone`) e os demais badges passaram a ser **pílulas**; as cores dos tons de status continuam as definidas abaixo (o Figma não define cores por status). Os chips (Input, Filter, Assistive e Suggestion) e os estilos Fill/Brand/Neutral/Outline como variantes do `Badge` **não foram implementados**.
`Etiqueta` (`componentes/desempenho-conteudo.tsx`, vitrine "Chips e selos") implementa o `Tag_Basic` do Figma: `esquema` info (`#107CD1`), positivo (`#27862C`), perigo (`#D41F1F`), aviso (`#BB6401`), neutro, marca (`#1932D4`) e secundária (rosa `#F86EAB`); `variante` primário (preenchido, texto branco Medium), secundário (container suave, o padrão; Info `#D6EDFF`/`#003C6B`, Positivo `#D0FFD2`/`#154617`, Perigo `#FFEBEB`/`#900303`, Aviso `#FFE8CD`/`#773F00`, Neutro `#D9DBDC`/`#15161F`, Marca `#E1E7F8`/`#001EB8`, Secundária `#F9E0F1`/`#8F0041`), terciário (só texto Bold 12/16, sem padding) e quaternário (fundo branco, texto na cor); `tamanho` sm 20 (pílula, padding 2/8), md 24 (raio 8, padding 4/8) e lg 28 (raio 8, texto 14/20); `onRemover` mostra o X (Figma: Removable). Os tons de status do `Badge` (`data-tone`) seguem as cores do secundário: texto azul `#003C6B` (contraste corrigido), laranja `#773F00` e cinza `#D9DBDC`/`#15161F`; o contorno em inset continua derivado.

### Badges (lido do Figma: página Badges)
São os **badges de notificação do M3** (contador ou ponto sobre um ícone) e o `Badge_Marker`; não têm relação com as tags de status. Não existem no protótipo e não foram implementados.

### Table (lido do Figma: página Table & Pagination, `Table unit`)
Células de cabeçalho com **48px** de altura e fundo Primary Fixed (`#E1E7F8`); células de corpo com **72px** e fundo Surface (`#F8FAFC`). Tipos de célula: Header, Texto, Tag, Button, Person (avatar) e Slot. O Figma não define zebra, hover nem divisórias.
No protótipo: cabeçalho de **48px** em `#E1E7F8`, raio do card de 12px, zebra alternando branco e `#F8FAFC`, hover da linha em `#E1E7F8`. **A altura das linhas ficou compacta (40px), não 72px**, para manter a densidade das telas do protótipo. Se quiser seguir o Figma à risca, é só trocar `height: 2.5rem` das regras `table-cell` em `html.ds-educaui` para `4.5rem`.

### Pagination (lido do Figma: página Table & Pagination, `Pagination Group base/Button`)
Botões em **pílula** (raio 1000px) de 40px de largura, padding 10px, fundo branco e contorno `#E1E7F8`; versões só com ícone (anterior e próximo) e com ícone e rótulo (padding 10px 16px). **Página ativa:** fundo Primary Container (`#0D2ACF`). Foco e hover: fundo `#F9FAFB`. No Figma os botões formam um grupo ligado (início, meio e fim com bordas coladas).
No protótipo (`GrupoPaginacao` em `src/components/wf/grupo-paginacao.tsx`, usado pelo `Paginador` do `DataTable`): botões de 40px em pílula com contorno `#E1E7F8`, página ativa em `bg-primary-container` com texto branco, hover e foco `#F9FAFB`. Por padrão os botões ficam **separados por 4px**; a prop `ligado` reproduz o grupo ligado do Figma (Leading, Middle, Trailing) e `rotulos` a variante com ícone e rótulo (Anterior e Próximo, padding 10px 16px).

### Tabs (lido do Figma: página Tabs)
Estilo M3: **Primárias** e **Secundárias**, tipos Fixed e Scrollable, configurações Label only, Icon only e Label & icon. Fundo Surface (`#F8FAFC`). Os estados e as cores de texto do rótulo não foram extraídos; usei o padrão M3: ativa na cor primária, inativa em On Surface Variant, camada primária a 8% no hover.
No protótipo (`html.ds-educaui [data-slot="tabs-list"]`): altura de **48px**, fundo transparente com linha de base Outline Variant e rótulo Medium 14px. A aba ativa tem texto e indicador na cor primária: **3px com cantos superiores arredondados** na variante `default` (primárias) e 2px na `line` (secundárias). No escuro, texto e indicador usam `#C0C6FE`. **O visual anterior (pílula cinza com a aba ativa "elevada") foi removido.** A variante Scrollable e o rótulo com ícone estão em ``AbasM3`` (``abas-m3.tsx``).

### Modais (lidos do Figma: página Modais)
Templates de modal do produto: **fundo branco, raio 16px**, largura de 328px (ações, exclusão, feedback) ou 570px (texto com detalhes e imagem). `Modal_Action`: padding 24px, espaço de 24px, conteúdo centralizado. `Modal_Feedback`: padding 24px, espaço de 16px. Há ainda `Header_ModalSheet` (título, voltar e fechar), visualizadores de imagem e arquivo e o modal do Chat AI. O fundo atrás usa o **Scrim** (`#121010` a 32% de opacidade).
No protótipo: `Dialog` com fundo branco, raio de 16px e scrim `rgb(18 16 16 / 32%)`, **sem desfoque** (antes havia blur de 6px). O padding interno do `Dialog` não foi alterado.

### Dialogs (lidos do Figma: página Dialogs, M3)
`Basic dialog`, `List dialog` e `Scrollable list dialog`: fundo Surface Container High (`#EAEFF3`), **raio 28px**, largura de 312px, com ou sem ícone. **Não aplicado:** o protótipo usa o formato dos Modais do produto (acima). Se o time preferir o M3, basta trocar o fundo para `#EAEFF3` e o raio para 28px em `html.ds-educaui [data-slot="dialog-content"]`.

### Sheets (lidos do Figma: página Sheets)
Side sheet de 320px de largura em dois tipos: **Standard** (fundo Surface `#F8FAFC`, com divisória vertical) e **Modal** (fundo `#F2F4F6`, raio 16px, sobre o Scrim). Cabeçalho com padding 12px 12px 16px 4px (com botão voltar) ou 12px 12px 16px 24px. Bottom sheet em branco, raio 16px (ou 24px) nos cantos superiores, com alça de arraste opcional. Há vários `ModalSheet` do produto (upload de arquivo, privacidade, cartão de crédito, comentários).
No protótipo: `Sheet` com fundo **`#F8FAFC`** (Standard), raio de 16px nos cantos internos e scrim sem desfoque; os sheets laterais seguem sem escurecer o fundo. A distinção Standard/Modal não foi feita (todos usam `#F8FAFC`).

### Menu (lido do Figma: página Nav/Menu)
Menu suspenso: fundo Surface Container (`#EDEFF1`), **raio 4px**, elevação 2 (`0 2px 6px 2px rgb(0 0 0 / 15%), 0 1px 2px rgb(0 0 0 / 30%)`), largura de 200px, padding vertical de 8px; item com padding 4px 12px e espaço de 12px; densidades 0, -2 e -4.
No protótipo: `DropdownMenu` e a lista do `Select` usam o fundo `#EDEFF1` (escuro `#313030`), raio de 4px, elevação 2 e itens com cantos retos e padding lateral de 12px. As densidades existem no ``MenuSuspenso`` (``menu-suspenso.tsx``); o ``DropdownMenu`` da casca ainda não as usa.

### Navigation (lido do Figma: página Nav/Navigation)
Define `Navigation Rail`, `Navigation bar`, `Navigation drawer`, o `Nav item` (56x56px, estados Enabled, Hovered, Focused e Pressed, selecionado ou não, com rótulo e badge pequeno ou grande), os menus mobile e desktop (`Nav-Desktop_Menu_Line`) e o topo desktop dos produtos EE e ED, além do `Footer`.
**Não aplicado:** o menu lateral do protótipo continua flutuante, com o item ativo na cor primária. As anatomias da página (indicador do item ativo, rail e rodapé) não foram extraídas em detalhe.

### Top bars (lido do Figma: página Nav/Top bars)
`Top_App_Bar` (M3), `Header_Types` (cabeçalho com título, subtítulo, voltar, cancelar, salvar e até três ícones), o topo de Chat (mobile e desktop) e variantes de login. O fundo do login usa `#000533` (Blue/1000). **Não aplicado:** o `PageHeader` do protótipo mantém o formato atual; as especificações de altura e tipografia do `Top_App_Bar` não foram extraídas.

### Date pickers (lido do Figma: página Date pickers, M3)
`Modal_Date_Picker` (dia, mês, ano e tela cheia com intervalo), `Docked_Input_Date_Picker [desktop]` e `Input_Date_Picker` (data única, intervalo e data com hora). Largura de **360px** (328px no campo), fundo branco, **raio 16px**; célula de dia M3 (círculo de 40px) e menu de mês e ano.
No protótipo (`SeletorData`): popover de 360px, raio 16px e borda Outline Variant; dias em **círculos de 40px**, texto de 14px. Os modos mês, ano, intervalo e tela cheia não existem nele; ficam em `componentes/seletor-data-modal.tsx`: `SeletorDataModal` (Modal_Date_Picker: dia ou `modo="intervalo"`, menu "Mês Ano" que abre a grade de anos 3 colunas com células de 72x36, faixa do intervalo `#E6136E`, `variante="tela-cheia"` com meses empilhados, X e Salvar), `SeletorDataDocado` (Docked_Input_Date_Picker: campo com calendário embaixo e Limpar) e `SeletorDataHora` (Input_Date_Picker "Data e hora": campos Data e Horário que abrem o calendário e o `SeletorHorario`). A edição por digitação (lápis do cabeçalho) não foi reproduzida. No Figma o texto de exemplo está em inglês ("Depart - Return dates"); o protótipo usa "Selecionar período".

### Calendar (lido do Figma: página Calendar)
Calendário completo do produto: `Date_Complet_Calendar` (célula de dia com marcador de evento), `Base_Complet_Calendar`, `Resume_Full_Calendar`, `Card_Events_Types` (avaliação, falta, detalhes, professor e local) e o `Desktop_Calendar_Base` (1024px, contorno de 0,5px em `#757687`, raio 12px). Não pertence ao núcleo da casca e não foi implementado.

### Tooltips (lido do Figma: página Tooltips)
**Plain tooltip:** fundo Inverse Surface (`#313030`), **raio 4px**, padding 4px 8px, texto Body Small 12/16 em `#F2F4F6`; linha única ou multilinha (200px). **Rich tooltip:** fundo `#EDEFF1`, raio 12px, elevação 2, largura de 312px, com subtítulo, texto e até duas ações. Há também um `Tooltip` do produto (raio 8px, sombra `Shadow/lg`, setas em quatro posições).
No protótipo: o tooltip simples segue o Plain tooltip (`#313030`, 4px, 12/16; no tema escuro `#EAEFF3` com texto `#242429`). O Tooltip do produto e o Rich tooltip abrem ao toque em `DicaRica` (`estilo="destaque"` e `"superficie"`). `TooltipEdu` (`componentes/tooltips.tsx`) é o bloco estático do Tooltip do produto com a seta (losango de 8px) em cima, embaixo, à esquerda ou à direita, e a seta à esquerda, no centro ou à direita nas bordas de cima e de baixo.

### Dividers (lido do Figma: página Dividers)
Linha de **1px em Outline Variant** (`#E1E7F8`), em versões full-width, inset (recuo de 16px à esquerda) e middle-inset (16px de cada lado), horizontais e verticais; versão horizontal com subtítulo (Title Small 14/20, `#444655`). `Divider_Data` para dados do produto. No protótipo o `Separator` já usa `--border` (`#E1E7F8`); recuos e subtítulo não foram implementados.

### Progress indicators (lido do Figma: página Progress indicators)
Linear (determinado em 0, 10, 30, 50, 80 e 100%, e indeterminado), circular (determinado e indeterminado; 48px e 20px) e **Steps** (`Step_Line` com 6px de altura, `Step_Item`, `Step_Item_Container` e `Group_Steps_Mark`), além de dois loaders animados. As cores e a espessura da barra não foram extraídas (a página traz só o contêiner de 404x12px). No protótipo a barra de progresso já usa a cor primária e é arredondada; os demais ficam como estão.

### Avatars (lido do Figma: página Avatars)
`Generic_Avatar` (com letra), `Avatar_Kids`, avatares 3D e `Group_Avatar_Profile` (grupo com sobreposição de **-12px**). Tamanhos, tipos e cores: ver `AvatarEdu` abaixo.
`AvatarEdu` (`componentes/avatar.tsx`, vitrine "Chips e selos") implementa o `Generic_Avatar`: `tamanho` xs 24, sm 32, md 40, bg 52, lg 74 e xlg 132; `estilo` redondo ou quadrado (raio 8); `tipo` letra (inicial rosa `#F86EAB` sobre `#F9E0F1`, Schemes/Secondary e Secondary Fixed, texto 12 no xs, 14 do sm ao bg, 32 no lg e 57 no xlg), usuário (ícone de pessoa rosa), selecionado (check `#1932D4` sobre `#E1E7F8`) e imagem; `borda` desenha o contorno branco por fora (1,5, 2, 3, 4, 6 e 8px). `GrupoAvatares` sobrepõe em -12px (`Group_Avatar_Profile`). **Valores derivados:** tamanho do ícone (16, 20, 24, 32, 40 e 62px) e raio do estilo quadrado. Não implementados: o tipo Suport (ícone de atendimento com indicador ativo, hoje coberto pela `BotaoSuporte`), `Avatar_Kids` (3 imagens de 32px) e `Avatar_Emoji`. As iniciais de responsáveis na Rematrícula e na Central de ajuda usam o `AvatarEdu` (a cor passou de `#FBDCEA` para `#F9E0F1`). O `Avatar` da casca (`ui/avatar.tsx`) não mudou.

### Skeleton (lido do Figma: página Skeleton)
Apenas composições de cards do produto (menu, descrição, botões e "Concluindo publicação"); não define o bloco-base. O `Skeleton` do protótipo não mudou.

### Upload file (lido do Figma: página Upload file)
`Upload_File`: cartão com padding de 16px, espaço de 16px, **contorno de 1px em Outline Variant (`#E1E7F8`) e raio 12px**, em três tipos (Default, Upload e Arquivo); área de soltar arquivos com traço tracejado de 2px em `#E1E7F8`. `Upload_Document`: item de arquivo com raio 8px, padding 4px e fundo preto a 5% (ou branco com contorno `#E1E7F8`), para imagem, vídeo e arquivo, nas etapas Progresso, Download e Concluído. Há também `Loader` e `PDF_Loader`.
No protótipo (`AttachField`): padding de 16px, contorno **tracejado de 2px em Outline Variant** (Outline no hover) e raio de 12px. O item de arquivo (`DocumentoItem`) e as etapas de progresso não foram alterados. Em `componentes/carregamento-arquivo.tsx`: `BarraCarregamento` (Loader verde `#3A9A85` e barra azul do PDF_Loader, trilha `#DDDDDD` de 4px, percentual laranja `#FF6F4E`), `ArquivoCarregando` (PDF_Loader: item, barra e "Arquivo enviado com sucesso!", depois só o item com X) e `CartaoEnvio` (Upload_File Default, Upload e Arquivo). `DocumentoAnexado` ganhou `fundo` (cinza, branco ou escuro) para o Color do Upload_Document; progresso, baixar e concluído já existiam.

### Nav/Headers e Lists (páginas lidas, sem especificação-base)
`Nav/Headers` traz cabeçalhos de página do produto (com botões segmentados de seção, como Financeiro, Pedagógico e Secretaria) e `Lists` traz listas de itens do produto com ícone, nome e conteúdo. Nenhuma das duas define um bloco genérico reaproveitável pela casca (medidas e cores ficam dentro de composições do produto). O `PageHeader` do protótipo e as listas não mudaram.

### Ícones (lidos do Figma: página Ícones)
- **Interface: Material Symbols** (Figma "Material design icons"), versão **No fill** por padrão e **Filled** para estado ativo/selecionado. 24px como padrão.
  - Código: `import { Search } from '@/components/icons'`. `src/components/icons.ts` mapeia os nomes antigos (da Lucide) para o glifo Material equivalente; ícone novo entra lá ou é importado direto de `~icons/material-symbols/<nome>` (sem preenchimento: `<nome>-outline`). Busca de nomes: fonts.google.com/icons ou icones.js.org/collection/material-symbols.
  - A Lucide foi removida. Componente novo do shadcn chega importando `lucide-react`: troque o import por `@/components/icons` (acrescentando o glifo no mapa, se faltar).
- **Ícones próprios do EducaUI** (`<IconeEduca nome="…" />`, SVGs em `design-system/icones/svg`, lista em `design-system/icones/catalogo.ts`): tipos de arquivo e pasta, redes sociais, Task_Add / Task_Complete / View_Check, Highlight Page (duotom `#001EB8` + `#98A4FF`), Menu Icons (16px, pares contorno/preenchido), suporte e glifos da Agenda Digital. Redes, menu e Agenda são monocromáticos e usam a cor do texto.
- **Emojis** (`<Emoji nome="…" />`, 16px, `src/assets/emojis`).
- **Icon_Circle** (`IconeCirculo`): círculo de 20, 24 ou 32px; brand (`#F2F4F6` + `#1932D4`), neutro (`#F2F4F6` + `#444655`), secundário (`#F9E0F1` + `#F86EAB`).
- **Icon_Highlight** (`IconeDestaque`): quadrado com padding 6 (sm, raio 4, ícone 18) ou 8 (md, raio 8, ícone 24); primária `#E1E7F8`, secundária `#F9E0F1`, neutra `#F2F4F6` e branca (`rgba(255,255,255,.1)`, para fundo escuro).
- **Landing_Icon** (`IconeLanding`): fundo `#F2F4F6`, raio 8, padding 4 / 8 / 12; padrão `#1932D4`; imagem `#27862C`, vídeo `#FF7352` e documento `#0D2ACF` com borda `#E1E7F8`.
- **Agenda Digital** (`IconeAgenda`): 9 categorias com cor e tom claro (`design-system/icones/agenda-categorias.ts`); sem fundo (glifo 12/16/20/24), fundo claro ou escuro (círculo 20/32/40/52).
- Vitrine: menu Design System → Fundamentos → **Ícones** (busca e cópia do código ao clicar).

### Telas mobile (padrão do protótipo; medidas do Figma EducaUI)
A casca tem os modos Desktop e **Mobile** (botão de celular na barra de ferramentas): no modo Mobile o protótipo roda na tela de um aparelho (Android Small 360 × 640, **Android Large 360 × 800 — padrão**, iPhone SE 375 × 667, iPhone 13 & 14 390 × 844, iPhone 14 & 15 Pro Max 430 × 932), sem largura mínima, com o menu lateral em gaveta. Telas exclusivas de celular usam `TelaMobile`, que no modo Desktop aparece dentro da moldura (`PreviewDeviceFrame`) e no modo Mobile ocupa a tela. Medidas usadas, vindas do Figma: tela de **360px**, margem do corpo de **16px** (`Paddings/Body/L+F` e `Top + botton [mobile]`), barra superior de **56px** (título Title Large 22/28), barra de navegação inferior de **56px** (mais a área do indicador de início de 24px) com 5 itens, ícone de 24px e rótulo Label Small 11/16 Medium; item ativo na cor primária e inativo em cinza, fundo branco a 70% com desfoque de 25px e linha superior `#E1E7F8`. Fonte: tela `Home - Main` do Espaço do Estudante (Figma). **Valor estimado:** a altura de 56px da barra superior (a Home do Estudante não usa barra superior padrão; tem cabeçalho próprio azul). O cabeçalho azul da Home usa Primary, canto inferior de 16px, busca em pílula com fundo preto a 20% e atalhos em pílula. Os templates mobile do Figma (`ModalSheet`, tops de chat e outros) não foram reproduzidos.

### Telas desktop (padrão do protótipo; comportamento do app real na web)
Quando o protótipo não está no modo mobile, as áreas do Estudante e do Responsável seguem o app real no navegador (`VerifyPlatform`: `isLg` > 768, `isXl` > 1248; levantamento em `.agents/tasks/comparativo-app-real/13-desktop-por-area.md`). Peças em `telas/pagina-desktop.tsx`:
- **`PaginaDesktop`**: `TelaCheiaDesktop` + barra do topo + coluna central de **692px** (`maxContentWidth` do app) com o cabeçalho de página `CabecalhoDesktop` (voltar circular e título **22/28** Bold, medido no homolog) + `RodapeInstitucional` claro. Toda tela desktop de área usa esta página; a Home desktop usa a largura do app, 1248px de conteúdo (margens de 96px a 1440), com a coluna de avisos e notícias de 475px.
- **`BarraTopoDesktop`**: `NavTopoEE` do perfil com a navegação inteira do topo. **Mais opções** abre o `MenuServicos desktop` (705 × 466, serviços em 2 colunas). **Notificações** abre o painel de 432px; **Central de ajuda** (570px, medido no homolog, com o título à esquerda e o X à direita no topo) e **Identificação estudantil** (432px) abrem como gaveta sobre a página atual, pelo topo ou pelo menu, e o item da gaveta aberta fica marcado no topo.
- **Gavetas**: `SideSheetModal` com `largura` 432 / 500 / 570 / 600 / 692 vira a gaveta do app (altura toda, colada à direita, fundo branco, scrim preto 50%); `fecharFora={false}` para fluxos que só fecham no X ou Esc (Novo requerimento, Rematrícula); `semCabecalho` quando o conteúdo traz o próprio topo. O que no mobile abre em folha ou tela empilhada abre, no desktop, em gaveta (fluxos inteiros dentro dela) ou em diálogo de 570px (`ModalDesktop grande`).
- **`ModoDesktop`** (`componentes/modo-desktop.ts`): ligado pela `PaginaDesktop` (desligado com `comportamentoApp={false}` nas telas que vieram do Figma Desktop). Dentro dele a `FolhaModal` vira o diálogo do app na web (500px centralizado, raio 28, título 16 Bold à esquerda, sempre com fechar), e as abas podem trocar de comportamento como o app (`useModoDesktop`). Exemplo no Desempenho: Boletim expande a UC na lista (`CartaoUcColapsavel`), Notas e AAC abrem página, Frequência mostra os filtros no topo aplicando na hora, Responder tarefa abre em gaveta de 570.
- **Fluxo em gaveta** (app: Navigator aninhado no endDrawer, ex.: Novo requerimento): cada etapa continua sendo uma rota; no Desktop a tela de fundo fica atrás e a etapa abre num `SideSheetModal` de 500 (`fecharFora={false}`, `semEntrada` nas trocas de etapa). O miolo da gaveta leva `data-component="tela-mobile"`, então as transições Move in/out do mobile (`transicao.ts`) animam dentro dela. Com `GavetaFolhas`, a `FolhaModal` abre empilhada dentro da gaveta (painel com Voltar e título). Peça comum: `telas/etapa-gaveta.tsx` (`EtapaGaveta`, com a tela de fundo, o destino do fechar e um X no canto da gaveta); usada por `EtapaRequerimento` e `EtapaRematricula`.
- **Confirmações e foto no desktop** (app: `early_exit_details_screen` com `isXl`, `dependent_add_guardian_component` com `isWeb`): dentro do `ModoDesktop`, o `DialogoExcluir` tem 400px e põe Cancelar (contorno) e a ação lado a lado; no mobile continua com 328px e os botões empilhados, a ação em cima. No formulário de Responsáveis, a foto aparece sem o lápis (`AvatarEditavel` sem `onEditar`) e abaixo ficam **Carregar foto** (preenchido, abre o seletor e o editor) e **Deletar foto atual** (contorno vermelho).
- **Anexos do requerimento** (app: `SenaiAttachmentTileWidget`, igual no mobile e na web): o cartão em `SecaoAnexos` não tem botão de baixar; clicar nele (`onAbrir`) abre o `VisualizadorArquivo` com o nome do anexo no título e o baixar no topo. A página de exemplo é `img/requerimentos/anexo.svg`.
- **Jovem Aprendiz no desktop** (app: `apprentice_tab`, `apprentice_list_component` e `contract_details_widget` com `!isXs`): a aba entra depois de Frequência, como no mobile. `CartaoEmpresa desktop` põe Responsável, Início e Término lado a lado, e `CartaoFicha desktop` põe Código, Período e Código do Responsável numa linha só. Com seis abas a fila passa de 644px e rola, mantendo a aba ativa à vista.
- **Memórias da Agenda digital** (app: `memories_screen` e `pre_memories_screen`; `design-system/componentes/memorias.tsx`, tela `telas/agenda-digital/memorias.tsx`, rota `/agenda-digital/memorias`). Entrada: botões em contorno **Memórias** (selo vermelho quando há memória nova) e **Buscar publicações** no título da página desktop (`BotaoTituloAgenda`); no mobile, o ícone da pilha do cabeçalho. Na primeira vez da sessão abre por cima a `TelaPreMemorias` (gradiente, "Apresentamos", "Memórias", grade de fotos e Acessar de 300px; o X volta para a agenda; `?intro=1` mostra de novo). A lista tem o `FiltroMesMemorias` à direita e uma `SecaoMemorias` por mês: 3 colunas 16:10 no desktop, 2 colunas com alturas alternadas no mobile, `CartaoMemoria` com a pílula Nova até ser aberta. A foto abre o `VisualizadorMemorias` (Adicionar ou Remover das memórias, Enviar por e-mail e Baixar). O mesmo visualizador abre ao tocar na foto de uma publicação (`PublicacaoAgenda onMidia`; vídeos não abrem). Sem fotos: "Nenhuma memória encontrada" (status `vazio`).
- **Ajustes vindos do homolog** (comparação a 1440 com o app web): barra do topo fixa em 67px (`shrink-0`, antes encolhia em páginas altas); botão flutuante "Atendimento e suporte" (`BotaoSuporte`, 46px, canto inferior direito com 32px e 16px de folga, contador de não lidas) na Home desktop; cartão da lista de Desempenho com a linha "Turma - …" acima da modalidade; Quadro de horários sem matrícula mantém a barra de ferramentas desabilitada acima da ilustração, sem cartão branco. Os filtros da lista de Desempenho seguem o Figma (seis pílulas fixas), não as pílulas agrupadas do app.
- **Documentos no desktop** (medido no homolog): texto de introdução 16px escuro; pasta de 72px com ícone de 50px e nome em Medium 16; seta invertida (para cima com a pasta fechada, para baixo aberta); arquivos com 70px de altura, bloco do ícone de 52px, título regular, 24px de recuo e 16px entre eles (`CartaoPastaColapsavel desktop`, `CartaoArquivo desktop`).
- **Central de ajuda aberta pelo topo:** ao ir para Atendimento e Suporte, Entrar em contato ou uma conversa, a gaveta continua aberta sobre a página de origem (guardada em `telas/origem-ajuda.ts` e resolvida pelo registro de `telas.ts`), sem reanimar nem voltar para a Home; o X volta para essa página. Aberta direto pela rota `/central-ajuda`, a Home fica ao fundo. As telas da rota usam o mesmo topo da gaveta (título à esquerda e X).
- **Quadro de horários no desktop** (medido no homolog): barra com setas redondas, o botão do mês com ícone de calendário e nome do mês (abre o calendário), à direita o seletor de visualização (`SeletorVisaoQuadro`: botão "Semana" ou "Mensal", opções Semanal e Mensal, padrão **Mensal**), "Cursos ▾" em texto e o botão "Baixar quadro". Os cabeçalhos das grades de semana e mês ficam na cor do perfil, com os nomes dos dias em branco. Com dados a coluna tem 900px; sem matrícula, 692px, com a barra desabilitada acima da ilustração.
- **Vitrine:** Requerimentos (`vitrine-requerimentos.tsx`), Rematrícula (`vitrine-rematricula.tsx`) e Meus dependentes (`vitrine-dependentes.tsx`) mostram as peças de cada área com a variante desktop ao lado da mobile. O `DialogoExcluir` desktop aparece dentro de um `ModoDesktop.Provider`.
### Decisões do protótipo que valem enquanto isso
- **Snackbar / toast:** usado para feedback de cadastro, edição, mudança de status e remoção. Remoções reversíveis apresentam a ação **Desfazer**. Formato do Figma (ver Snackbar abaixo), com a barra de progresso de 5 segundos que pausa ao passar o mouse.
- **Alert:** o `Alert` (`src/components/ui/alert.tsx`) tem as variantes `info`, `success`, `warning` e `destructive` do Figma (ver Alerts abaixo). Continua valendo não usar snackbars para erros de validação.
- **Tags de status:** o `Badge` aplica o tom sozinho pelo texto do status (`data-tone`, mapa em `src/components/ui/badge.tsx`). O texto da tag não muda de cor por tom além do definido abaixo. Identificadores continuam em `font-mono` em tom neutro.

| Tom | Fundo | Texto | Status |
|---|---|---|---|
| Verde | `#D0FFD2` | `#154617` | Vigente, Ativo, Assinada, Em dia, Em andamento |
| Azul | `#D6EDFF` | `#107CD1` | A iniciar, Aceita pelo contratante |
| Laranja (aviso) | `#FFE8CD` | `#BB6401` | Em análise, Em risco |
| Vermelho | `#FFEBEB` | `#900303` | Recusada, Evadido |
| Cinza | `#EDEFF1` | `#444655` | Em elaboração, Encerrado, Finalizada, Inativo |

O formato é pílula (Figma: Tag_Types). O contorno de cada tag (`box-shadow` inset) é uma cor **derivada** do container, não vem do Figma. O texto azul `#107CD1` sobre `#D6EDFF` tem contraste abaixo do ideal e deve ser revisado quando o componente Badges for lido.

## Mapeamento para os tokens do projeto (shadcn)
| Token shadcn | Valor EducaUI (modo claro) |
|---|---|
| `--primary` | Primary `#1932D4` (hover `#3449E6`, clique `#001EB8`) |
| `--primary-foreground` | `#FFFFFF` |
| `--foreground` | On Surface `#15161F` |
| `--muted-foreground` | Outline `#757687` |
| `--secondary` | On Surface `#15161F`, contorno de botão secundário |
| `--secondary-foreground` | On Surface `#15161F`, texto de botão secundário |
| `--muted` | Surface Container Low `#F2F4F6` |
| `--accent` | Primary Fixed `#E1E7F8` (texto Primary Container `#0D2ACF`) |
| `--border` / `--input` | Outline Variant `#E1E7F8` (escuro `#444655`) |
| `--outline` | Outline `#757687` (escuro `#D9DBDC`), contorno forte, ainda não usado nos campos |
| `--outline-variant` | Outline Variant `#E1E7F8` (escuro `#444655`) |
| `--ring` | Primary Fixed Dim `#98A4FF` |
| `--destructive` | Feedback/Error `#D41F1F` (cancelar entidades, excluir, remover e inativar) |
| `--radius` | 0.75rem (12px, `Radius/df`) |
| fonte | Roboto |

**Contornos (decisão):** os campos usam **Outline Variant** (`#E1E7F8` no claro, `#444655` no escuro) para manter o visual leve. O **Outline** (`#757687` no claro, `#D9DBDC` no escuro) fica guardado para situações futuras que pedem mais contraste. Os dois existem como `--outline` e `--outline-variant` e como utilitários Tailwind `border-outline`, `border-outline-variant`, `text-outline` etc.

## Decisões de 2026-11 (plano de completar o DS)
- **Dialog**: estilo M3 do Figma (Surface Container High `#EAEFF3`, raio 28px, padding 24px). No modo Mobile continua virando folha inferior.
- **Snackbar**: azul escuro, Blue 900 `#00117D` com texto branco (tema escuro: `#001EB8`).
- **Tabela**: linha de **56 px**, equilíbrio entre os 40 px densos e os 72 px do Figma.
- Plano completo: [`plano-design-system.md`](./plano-design-system.md).

## Temas por perfil de curso (Figma "Cores - Perfis")
A cor principal do EducaUI muda com o tipo de curso do estudante e com o perfil Responsável. As bordas (Outline Variant `#E1E7F8`), os neutros e as cores de feedback não mudam.

| Tema | `data-tema` | Primary | Fonte no Figma |
|---|---|---|---|
| Padrão | (nenhum) | `#1932D4` | M3 Light_Mode / md1_padrão |
| Aprendizagem Industrial | `aprendizagem` | `#D7641D` | M3 Light_Aprendizagem |
| Cursos Profissionais | `profissionais` | `#6F3FCF` | tokensEE.json (M3 Light_Profissionais, Primary = Lavender.600) |
| Uni Senai | `unisenai` | `#005CA9` | M3 Light_Unisenai |
| Técnico | `tecnico` | `#3A9A87` | md6_tecnico |
| Educação Corporativa | `corporativa` | `#107CD1` | md7_corporativa |
| Responsável | `responsavel` | `#1A9278` | M3 Light_Responsável |

- **No código:** a cor principal vem das variáveis `--edu-p-100` a `--edu-p-1000` em `design-system/educaui.css`. Cada posição corresponde a um papel do M3: 600 Primary, 700 Primary Container, 500 Surface Primary Tint, 200 Inverse Primary, 100 Primary Fixed, 1000 On Primary Fixed, 300 Primary Fixed Dim, 800 On Primary Fixed Variant; 400 e 900 são tons da paleta. Cada tema redefine as dez posições.
- **Na casca:** o tema vem do perfil (`ProfileDef.tema` em `dados.ts`). O perfil Estudante tem um subperfil por curso; ao trocar o subperfil, o protótipo troca o tema (`data-tema` no `<html>`, aplicado por `src/journey/profile.ts`).
- **Realce e cartão AVA (Home):** no frame "Cores - Perfis" o Técnico e a Educação Corporativa usam uma cor de destaque diferente do cabeçalho: a categoria do Blog e o cartão do Ambiente Virtual (AVA) ficam em `#29AD91` (Técnico, cabeçalho `#3A9A87`) e `#2196F3` (Corporativa, cabeçalho `#107CD1`). Por isso há `--edu-realce` (padrão = `--edu-p-600`) e `--edu-ava` (Padrão = `--edu-p-500`, `#3449E6`; nos demais temas = `--edu-realce`). Os outros temas têm cabeçalho, AVA e destaque na mesma cor. Conferido por amostragem de pixels dos 7 frames e do protótipo.
- **Na vitrine:** botões "Temas por perfil de curso" para pré-visualizar.
- Cor nova no CSS do EducaUI: use `var(--edu-p-600)` (e demais posições) em vez do hex do azul, para acompanhar o tema.
- SCTEC (verde, `md8_SCTEC`) existe no Figma só para Login e Recuperar conta; não entrou como tema.

## Componentes do EducaUI no projeto
Ficam em `design-system/componentes/` e aparecem na vitrine (seções do projeto). Use nas telas do Espaço do Estudante.

### Cabeçalhos (`componentes/cabecalhos.tsx`)
- **`CabecalhoApp`** = Top_App_Bar + Header_Types. Linha de 40px com padding 16px: `inicio` ("voltar" com seta, "cancelar" ou nó próprio), título 16/24 Bold (centralizado quando há início; `alinhamento="esquerda"` para títulos à esquerda), `subtitulo` 12/16 e `acoes` à direita (`IconeCabecalho` 40px com ícone 24px na cor principal, ou `BotaoCabecalho` de texto, com `destaque` para o botão preenchido como "Publicar").
  - Título grande abaixo da linha (`tituloGrande`): `tamanho` pequeno 22/28 (Tertiary), medio 28/36 (Primary), grande 32/40 (Secundary).
  - `elevacao`: flat (sem fundo), rolagem (on-scroll: branco com sombra) e gradiente (sobre imagem, texto branco). `cor="inversa"` para fundo colorido.
- **`CabecalhoDesktop`** = Header_Types Desktop: botão circular de voltar (32px, contorno Outline Variant) e título 22/28 Bold (medido no homolog).
- **`CabecalhoFolha`** = Header_ModalSheet: título 16/24 Medium e linha inferior `#E1E7F8`; `tipo` fechar (X em círculo `#F2F4F6` de 30px), voltar (seta em círculo com contorno) e duplo (Voltar, título central e X). No modo Mobile a alça de arraste é desenhada pela casca.
- Ainda não feitos: Header_Types de busca (tipo 8; usar `Search_Bar`) e de chat (tipo 14 e Top_Chat; entram com o chat).

### Abas em pílula (`componentes/abas.tsx`, Tab_Nav)
- `AbasPilula`: pílulas com rolagem horizontal e setas do teclado. Inativa branca com contorno `#E1E7F8` e rótulo na cor principal forte (posição 800); ativa `tipo="basico"` (Primary Fixed, posição 100) ou `tipo="destaque"` (Primary Container, posição 700, rótulo branco). `tamanho` md 36px (14/20 Bold) ou sm 28px (12/16 Bold). `aviso` mostra o ponto vermelho de 6px.
- Abas M3 com linha inferior (Primary/Secondary tabs) continuam com `Tabs` da casca.

### Listas (`componentes/lista.tsx`, List item)
- `ItemLista` (e `Lista`/`ItemDaLista` para `ul`/`li`): `linhaSuperior` 12/16 Medium, `titulo` 16/24, `apoio` 14/20 (2 linhas no item de 3 linhas), `textoFinal`, `inicio` (ícone 24px, avatar 40px, Checkbox, Radio, Switch), `fim`, `seta` e `divisoria`.
- Altura mínima: 56 / 72 / 88 px para 1 / 2 / 3 linhas; `densidade` -2 e -4 tiram 8 e 16px. Com `onClick` ou `href` o item inteiro é clicável (camada de estado de 8%); `selecionado` usa Primary Fixed.

### Etapas (`componentes/etapas.tsx`)
- `BarraEtapas` (Step_Line): barra de 6px em Secondary (`#F9E0F1` / `#F86EAB`), com `atual` e `total`.
- `MarcadoresEtapas` (Group_Steps_Mark): números em pílula de 28px ligados por linha de 4px; atual na cor principal, concluída em `#F2F4F6` com check.
- `LinhaDoTempo` (Step_Item_Container, Line_Status_Step_Item): status do mais recente ao mais antigo, ponto de 24px (concluída: rosa com check; atual: contorno com ponto; pendente: contorno cinza) e linha vertical `#E1E7F8`. `recolhivel` mostra só o status atual e um botão para abrir o histórico.

### Botões do app (`componentes/acoes.tsx`)
- `BotaoLinkPerfil` (Button_Link_Profile): atalho em linha com ícone em círculo de 32px (`#F2F4F6`), rótulo 14/20 e seta `#ABAAB4`; `selecionado` (cor principal a 5%), `selo` (estado Notificação) e `interruptor` (estado Switch).
- `BotaoIcone` (Button_Icon, `componentes/acoes.tsx`): círculo só com ícone e `rotulo` obrigatório (aria-label e title). `estilo` preenchido (`#1932D4`, neutra `#444655`, clara branca), contorno (branco com borda `#E1E7F8`, o padrão), tonal (`#EDEFF1`, neutra `#F2F4F6`, clara branca) ou padrão (sem fundo); `cor` primária (ícone `#1932D4`), neutra (`#8B8B97`) ou clara (`#444655`, e branco no estilo padrão); `tamanho` grande 40 (ícone 24), médio 36 (20) ou pequeno 30 (18). Pressionado é uma camada de 12% e desabilitado fica a 38% de opacidade. Usado no voltar dos cabeçalhos, na lixeira do responsável financeiro, no (i) do formato do documento e em "Ver dependentes". Os `size="icon"` do `Button` ficam para a casca. Ainda sem troca: voltar e fechar sem contorno (`busca.tsx`, `quadro-horarios.tsx`, `central-ajuda-conversa.tsx`), baixar em `documentos.tsx` e o envio de `desempenho-ra.tsx`.
- `BotaoPolegar` (Thumbs_Button): útil / não útil, 40px com contorno; ativo com o ícone preenchido na cor principal.
- `FabFechar` (Small FAB_Button_Close): X em círculo de 30px `#F2F4F6`, área de toque de 46px.

### Chips e selos (`componentes/chips.tsx`)
- `ChipAssistivo` (Assistive_Chip): 32px, ícone 18px e rótulo 14/20 Medium na cor principal; contorno `#E1E7F8` ou `elevado`.
- `ChipFiltro` (Filter_Chip): desligado com contorno e texto `#444655`; ligado na cor principal com check; `menu` mostra a seta.
- `MarcadorBadge` (Badge_Marker): número (99+) ou ícone; hierarquias neutra `#EAEFF3`, marca (cor principal), alerta `#D41F1F`, sucesso `#D0FFD2`/`#27862C` e clara (branco 20%); tamanhos sm 16, md 24, lg 28px.
- `CartaoNotificacao` e `SeloNotificacao` (`componentes/notificacao.tsx`, Figma Cards: Card_Notification_Content e Icons_Notification): linha de 360px com padding 16, avatar de 40px com o selo do tipo (20px, borda branca de 2px: comentário `#001EB8`, resposta `#107CD1`, menção `#BB6401`, atividade `#27862C`, reporte `#D41F1F`, medicamento `#107CD1`, publicação `#E6136E` e geral `#3A9A87` sem ícone), título 14 Bold, data 12 `#8B8B97`, descrição 14, citação (barra `#E1E7F8`), anexo (chip `#F8FAFC`) e linhas de apoio. `naoLida` (View=True, fundo `#F2F4F6`), `selecionada` (Select=True, `#E1E7F8`) e `destaque` (`#E1EBF5` a 12%). **Atenção:** o Figma não explica se View=True é "visualizada" ou "não lida"; adotei não lida, como na tela de Notificações. Esses cartões são do app de agenda escolar; a tela de Notificações do Estudante ainda usa as linhas próprias do Figma do projeto. No Financeiro, `CartaoCobranca` já equivale ao Card_Payment_Status_Date (checkbox, tags de situação e parcela, linha digitável, vencimento e valor, "Pagamento via") e, na Rematrícula, `CartaoRegimePermanencia` equivale ao Card_UC_Details_Price_Selectable.
- Diário escolar (`componentes/diario.tsx`, Figma Cards, app de agenda digital; vitrine "Chips e selos"): `CartaoTurma` (Card_Class_ADM_Diaries: nome 14 Bold, `TagDestaque` de 20px com raio 4 e fundo preto a 10%, botão de ícone pequeno), `CartaoSelecionavel` (Card_Check_Box: título e descrição 14, seletor de opção; selecionado com contorno `#1A9278` de 1,5px, cor derivada do Figma e usada também no seletor), `CartaoMensagemAutomatica` (Card_Automatic_Message tipos Período, Data e Dias da semana: cabeçalho com círculo `#F2F4F6`, "De/Até", horário 12 `#8B8B97`, etiqueta, caixa cinza com a mensagem e os botões Deletar e Editar), `CartaoRemedio` (Card_Metadata_Student_Details Type=Remédio mobile: círculo `#D6EDFF` de 32px, nome, dosagem, frequência e horários em tags) e `LinhaAlunoExpansivel` (Card_Details_EarlyDepartureResponsible: avatar de 32px, nome 16 Bold e botão de expandir). Ainda sem criar deste grupo: Card_List_Time_Categories_Sleep, Card_List_Time_Work, Card_List_Option_ItemAction, Button_Group_Option_Emoji, Button_TimeIcon, Input_Time_Period e as demais variantes do Card_Metadata_Student_Details (Desktop, Alergias, Autorizados, Responsáveis e Resultado de busca). Os cartões de "Mensagem Turma" e de "Dias da semana" do Card_Automatic_Message usam o mesmo componente; não conferi o texto exato de cada tipo.
- Diário escolar, lote 2 (`componentes/diario.tsx`): `PeriodoHorario` (Input_Time_Period: caixa de 36px `#EAEFF3`, contorno `#E1E7F8`, raio 8, "00:00 até 00:00"; as variantes Mark e Highlight não foram lidas), `BotaoHorario` (Button_TimeIcon: botão de relógio de 30px ou, com horário, pílula de 32px "Time Set"), `GrupoOpcoesEmoji` (Button_Group_Option_Emoji: dois botões de 48x32 unidos; a opção marcada em `#E1E7F8` é cor derivada), `CartaoAlunoAcoes` (Card_List_Time_Categories_Sleep, 16 Bold, padding 8/16, e Card_List_Option_ItemAction, 16 Medium, padding 12/16, raio 16: avatar de 32px, nome, botão de ícone e linha de ações) e `CartaoHorarioTrabalho` (Card_List_Time_Work: dia 16 Bold com ação e linhas Manhã e Tarde com o período). Os estados Default, All, Afternoon e Morning do Card_List_Time_Work e o tipo "All" do Card_List_Option_ItemAction não foram diferenciados; as linhas de ações entram como filhos. O ícone do botão de abrir (seta para baixo) é derivado.
- Publicações, lote 1 (`componentes/publicacao.tsx`, Figma Cards, grupo Publi do app de agenda digital): `BotaoReacaoPost` (Button_Publi_React_Post: ícone de 20px e contagem 12/16 `#757687`, tipos comentário, detalhes, compartilhar, curtida e polegar; o estado ativo em cor principal e a curtida cheia são derivados), `GrupoInteracaoPost` (Group_Buttons_Interaction_Publi: reações com 16px de espaço e o menu "mais" à direita; os perfis Docente e Responsável diferem só nas reações informadas), `BotaoInfoPost` (Button_Info_Day_Time_Text: chip de 28px `#F8FAFC`, raio 4, texto 14 `#1932D4`), `BotaoTituloPost` (Button_Alternate_Title_Post / Tittle_Link_Buttom: texto de 36px com ícone; estado ativo derivado), `BotaoGerarTexto` (Button_Special_AI: faísca rosa `#F86EAB`; o gradiente do texto é derivado, o Figma usa imagem) e `SeloFixado` (Badge_fixed: alfinete de 16px e "fixado" 12/16 `#444655`). Faltam do grupo Publi: Card_Publi_Line_Scheduled, Card_Publi_EditPost, Publi_Botton_Bar_Post, Buttom_Timer, List_Publi_NewAction, Group_Buttons_Attachment, Header_Publi_New_Type, Publi_Input_Post, Card_Publi_User_CompletView, Card_Publi_User_Creator, Card_Publi_Approve, Icon_Publi_Number, Publi_Header_Types e a versão Responsible, os botões de animação (coração e polegar), Card_Edit_Publi_Scheduled, Card_Widget_Publi_Types, Card_Publi_Group_Resume, Publi_Line_Details_Metadata, Publi_Metadata, Card_Publi_Compacted_Metadata, Card_Publi_Search e Publi_Line_Tittle_Post.
- Publicações, lote 2 (`componentes/publicacao-card.tsx`): `CabecalhoPublicacao` (Publi_Header_Types Type=Normal: círculo de 40px na cor da categoria com ícone de 16px, rótulo 14 Bold na cor da categoria, privacidade 12 `#444655`, autor 14 Bold e cargo; categorias Recado `#CEF5ED`/`#3A9A87`, Alimentação `#FFEDE0`/`#D7641D`, Banheiro `#EEE4FF`/`#596FE4`, Sono `#FFE9FC`/`#C243B5`, Tarefas e Avaliações `#D0FFD2`/`#429923`, Medicamento `#D6EDFF`/`#614AED`, Entradas e Saídas `#FFF6E5`/`#C48709`, Cardápio `#FFEDE0`/`#AA4607` e Ocorrência `#FFCACA`/`#900303`; os ícones são derivados), `LinhaAgendamento` (Card_Edit_Publi_Scheduled: faixa `#F2F4F6` com editar e excluir), `LinhaDetalhePost` (Publi_Line_Details_Metadata, tipos Texto e Link), `AvisoTarefaFeita` (Card_Alert_Task_Feedback_Positive, sem a ilustração), `CartaoPublicacao` (Card_Publi_User_Creator e Card_Publi_User_CompletView: agendamento, cabeçalho, corpo recuado em 48px, mídia, detalhes, ação, feedback e interações; `inativa` a 60% de opacidade é derivado e `contorno` é a visão do responsável com contorno `#F2F4F6`) e `CartaoAprovacaoPublicacao` (Card_Publi_Approve: contorno `#E1E7F8`, raio 16, botões Rejeitar e Aprovar). Não lidos: o estado Aberto e "Texto longo" do Card_Publi_User_Creator, o cabeçalho Agrupado e o Publi_Header_Types_Responsible; os campos de mídia (Group_Image) entram como filhos.
- Publicações, lote 3 (`componentes/publicacao-criar.tsx`, criação de publicação): `CampoPublicacao` (Publi_Input_Post: contorno `#E1E7F8`, raio 16, padding 8/12, texto 16, "Digite aqui ou Gerar texto" como marcador e os anexos embaixo), `GrupoAnexos` (Group_Buttons_Attachment: quatro botões de ícone de 30px com 2px de espaço; os ícones imagem, câmera, anexo e áudio são derivados), `LinhaNovaAcao` (List_Publi_NewAction: 32px, ícone de 20px, rótulo 14 Medium `#444655`, contador `MarcadorBadge` e seta; `inativa` a 38% é derivado), `CabecalhoNovaPublicacao` (Header_Publi_New_Type: ícone da categoria de 40px, título 16 Bold e botão de ícone), `CartaoNovaPublicacao` (Card_Publi_EditPost: pílula branca de 56px recolhida ou aberta com o conteúdo) e `BarraNovaPublicacao` (Publi_Botton_Bar_Post: pílula `#F2F4F6` de 36px com Agendar e Privacidade). Não lidos: os estados Text e Upload do campo, os sub-níveis do Card_Publi_EditPost e o Header Desktop e Delete.
- Publicações, lote 4 (`componentes/publicacao-resumo.tsx`): `ContadorPublicacao` (Icon_Publi_Number: círculo de 20px `#3A9A87`, borda branca de 2px, "+15" em 11 Bold), `CartaoResumoPublicacoes` (Card_Publi_Group_Resume tipos Agrupado e Detalhes: ícone da categoria com o contador, rótulo na cor da categoria, autor e cargo, e os metadados recuados em 48px), `BuscaPublicacoes` (Card_Publi_Search estado Default: pílula de 40px com contorno `#E1E7F8`, texto 14 e botão principal de 32px; o ícone do texto é derivado, o Figma usa uma imagem), `CartaoWidgetPublicacao` (Card_Widget_Publi_Types: branco, raio 12, padding 12/16, hora 12 `#8B8B97` e texto de até 2 linhas), `MetadadosPublicacao` (Publi_Metadata: pilha de `LinhaDetalhePost` com 4px; `LinhaDetalhePost` ganhou `icone`), `CartaoMetadadosCompacto` (Card_Publi_Compacted_Metadata), `AvisoPublicacoesAgendadas` (Card_Publi_Line_Scheduled tipo View: faixa `#F8FAFC` com contorno de 2px, ícone de agenda e link Visualizar) e `LinhaAutorPublicacao` (Publi_Line_Tittle_Post: avatar de 24px e situação). Não lidos: os estados Pesquisa, Filtro completo, Ocorrências, Busca adm e Adm do Card_Publi_Search, o tipo Wake up e o Desktop do Card_Publi_Line_Scheduled, e as variantes de Publi_Metadata além de Alimentação (os identificadores entram como filhos). Do grupo Publi falta só o botão com contagem regressiva (Buttom_Timer) e as animações de coração e polegar, que dependem de Lottie.
- Cotistas (`componentes/cotistas.tsx`, Figma Cards, grupo Cotista): `LinhaEstudanteCotista` (Body_Title_Tag_Cotista: avatar de 32px, nome 14 e situação com ponto de 4px e texto 11 Medium, padrão `#BB6401`), `CartaoFichaCotista` (Card_Interative_Types_Cotista tipos Evaluation form, Incident e Course: branco, raio 12, padding 12, etiqueta, título 14 Medium, período 12 e link), `CartaoEstudanteCotista` (lista de estudantes: raio 8, contorno `#E1E7F8`, nome 16, matrícula 12 `#8B8B97` e contador) e `CartaoResumoCotista` (Card_StatusNumber_Interative_Types_Cotista: cabeçalho com contorno inferior e os contadores de Ficha Avaliativa e Ocorrências). Os ícones dos círculos de 24px são derivados. Não lidos: os tipos Desktop (538, 555 e 827px de largura) e as variantes de cor da etiqueta de cada tipo.
- Home (`componentes/home.tsx`, Figma Cards): `DestaqueIcone` (Icon_Highlight: 30px raio 4 ou 40px raio 8, fundo `#F2F4F6`), `CartaoLinkInterativo` (Card_Links_Interactive Details e Label: branco, raio 12, padding 8, título 14 Bold e descrição 12 `#8B8B97`; `horizontal` = Label horizontal), `CartaoLinkDestaque` (Card_Links_Interactive_Highlighted: `#3449E6`, raio 12, padding 16, ícone de 40px e texto branco; o gradiente decorativo do Figma não foi reproduzido), `CartaoNoticiaImagem` (Card_Body_Blog_Image Mobile: etiqueta, data, título 14 e imagem de 76px com raio 8), `AlertaIcone` (Card_Body_Alert_Icon: Neutral `#000000` a 20% com texto branco, Primary `#F2F4F6` com texto `#15161F` e Highlight `#1932D4` a 8% com texto `#1932D4`), `GrupoAvisosHome` (Group_Slider_Alert: aviso com `PontosSlide`), `CartaoDisciplinaNota` (Card - Detalhado: etiqueta tingida a 8%, Média parcial e Faltas) e `CartaoNotasWidget` (Card_Widget_Grades_Chart Mobile e Empty Mobile, com "Sem novas atualizações"). Ícones dos atalhos são derivados. Não lidos: Desktop do widget de notas, os tipos Data details e Line data do Card_Links_Interactive, Card_Body_Blog_Image Desktop, `Group_Home_*` (composições), `Group_Home_Acompanhamento`, `Group-Home_AgendaDigital` e `Card_Dependent_Kids_Action`.
- Desempenho, cursos e solicitações (`componentes/desempenho-cards.tsx`, Figma Cards): `CartaoUcColapsavel` (Card_Collapsible_UC_Action_Status_Title-Desktop: 540px, raio 12, padding 16/24, título 16 Bold, `Etiqueta` lg e seta), `CartaoCursoTurma` (Card_Status_Course_Class_Number: bloco do edital `#FFDAD2` com texto 12 Bold `#F86EAB`, etiqueta, curso 14 Medium e turma 12), `CartaoResponsavelPorcentagem` (Card_Responsáve_Sliders tipo Visualização: avatar de 40px, nome, CPF e percentual em pílula `#EDEFF1`), `CartaoHistorico` (Card_History: faixa de imagem de 62px `#E1E7F8`, título 16 Bold e linhas 14), `CartaoSolicitacao` (Card_Request_Number_Status Mobile: etiquetas, serviço 16 Bold e caixa com contorno `#E1E7F8` com Contato e Solicitado em) e `CartaoRegistroSelecionavel` (Card_Register Info_Selectable: contorno `#E1E7F8`, cabeçalho de 40px com seletor de 22px e conteúdo quando selecionado). Os tipos Configuração, Desabilitado e Slider do Card_Responsáve_Sliders são os do `CartaoResponsavelFinanceiro` (Rematrícula). Já existiam: Card_UC_Action_Status_Title-Sub (`CartaoDisciplina`), Card_UC_Details_Price_Selectable (`CartaoRegimePermanencia`) e Card_ID_SESI/SENAI/UNISENAI (`CarteirinhaEstudante`). Não encontrei CardDesktop_EvaluationSheet_Info_File_Typesetting pelo nome na página; não lidos: Desktop dos cards, os tipos Slot e Switch do Card_Register e as variantes Alergia, Restrição alimentar, Saída antecipada e Group do Card_History.
- Cards gerais e de notificações (`componentes/cards-gerais.tsx`, Figma Cards): `CartaoNoticiaData` (Card_Notification_News: bloco rosa `#F9E0F1` de 67x56 com mês 14 Bold e dia 22 em `#F86EAB`, título 14 Medium, data 12; contorno `#E1E7F8`), `EstadoAtualizado` (Card_Alert_Feedback_Updated: ícone verde de 48px, título 14 Bold `#27862C` e apoio 12), `CartaoPastaColapsavel` (Card_File_Folder_Collapsible: 540px, raio 12, padding 16/24, pasta e seta), `PerfilResponsavelStatus` (Card_Perfil_Responsible_Status: avatar de 74px, nome 14 e etiqueta de situação), `CartaoEmpilhado` (Stacked card M3: cabeçalho de 72px, mídia de 188px, texto e ações) e `CartaoHorizontal` (Horizontal card M3: monograma de 40px, texto e mídia de 80px), ambos nos estilos contorno (`#E1E7F8`), elevado (sombra derivada) e preenchido (`#F8FAFC`), raio 12. O ícone do estado atualizado é derivado. Já existiam: Card_Payment_Status_Date (`CartaoCobranca`) e Card_Chart_StatusSummary tipo Financeiro (`ResumoCobrancas`, "Resumo" com a barra de pagos, vencidos e a vencer); não implementados os tipos Frequência, Type4, Faltas e Status do Card_Chart_StatusSummary. Com este grupo termina a leitura da página Cards, exceto os tipos Desktop e os `Group_Home_*`.

### Texto longo e arquivos (`componentes/campos.tsx`)
- `CampoTextoLongo` (Textarea): rótulo dentro (16/24 vazio, 12/16 preenchido), `tipo` fill (`#F2F4F6`) ou outline, raio 8px; legenda 12/16 `#8B8B97` com `limite` (contador); `erro` em `#D41F1F`.
- `EnvioArquivo` (Upload_File): cartão com contorno e raio 12px, botão "Anexar arquivo" e formatos aceitos (11/16 Medium). O envio é simulado (progresso no navegador).
- `DocumentoAnexado` (Upload_Document): ícone por tipo (documento, imagem, vídeo), nome 12/16, tamanho 10/12, progresso circular rosa, remover ou baixar.

### Ilustrações (`ilustracoes/`)
- `<Ilustracao nome="…" tamanho={…} />` mostra a ilustração do Figma (SVG em `ilustracoes/svg`; lista e uso em `ilustracoes/catalogo.ts`). Decorativa por padrão; `rotulo` quando a imagem informa algo.
- Estados vazios (14): notificação, dados, mensagem, arquivo, registro, certificado, foto, pessoa, conversa, busca, calendário e carteira. Use com o `EmptyState` da casca: `<EmptyState ilustracao={<Ilustracao nome="vazio-arquivo" />} semBorda title="…" />`.
- Confirmação e feedback: `confirmacao` (Ilustra_Ok, telas de conclusão), `email` (Ilustra_Mail), `feedback-positivo` e `feedback-negativo`.
- Apoio: recuperação de conta, enviado, arquivo, grupo e alerta de tempo.
- Ainda não incluídos: Avatar_Emoji (57) e Grafismo_Escola (5).

### Segmentado e deslizantes (`componentes/selecao.tsx`)
- `BotaoSegmentado` (Button_Segmented): 2 a 5 segmentos em pílula com contorno `#E1E7F8`; selecionado na cor principal a 16% com check; escolha única (radiogroup) ou `multiplo`; 48px ou `pequeno` (40px).
- `Deslizante` (Continuous; Discrete com `pontos`) e `DeslizanteIntervalo` (Range Selection): trilho de 16px (ativo `#F86EAB`, inativo `#F9E0F1`), alça de 24px, pontos de passo na cor principal; `<input type="range">` por baixo (teclado e leitor de tela).

### FAB e dica rica (`componentes/flutuantes.tsx`)
- `Fab` (FAB_Small, FAB_Small_Label): `hierarquia` primária (cor principal), secundária `#E6136E`, terciária `#C85134` ou superfície; `tamanho` pequeno 40 (raio 12), médio 56 (raio 16), grande 96 (raio 28); `estendido` = ícone + rótulo, 56px.
- `BotaoSuporte` (Button_Icon da Home, Icon-Suport): círculo de 44px na cor principal com o ícone de atendimento branco (pontos na cor principal) e `contador` vermelho de 16px no canto; fica fixo na Home (14px da direita, 9px acima da barra inferior) e leva à Central de ajuda - Atendimento.
- `FolhaModal` (`componentes/folha-modal.tsx`, "Modal sheet - …" + Header_ModalSheet): folha branca que sobe da base em 300ms (Ease in) sobre scrim preto 50%, cantos de cima com raio 28, alça (42x5, #444655 a 20%) e fechar Tonal de 30px; `titulo` = barra de 52px com título 16/24 Bold (Type=Double), sem título a alça e o fechar ficam por cima do conteúdo (foto); `rodape` = barra fixa embaixo. Use em todas as folhas do app (aviso, notícia, curso) no lugar do Dialog da casca, que vira folha cinza no modo mobile.
- Desempenho (`componentes/desempenho.tsx`): `BarraTopoApp` (Top_App_Bar + Header_Types Tipo=11, fixa; clara #F2F4F6 ou inversa na cor principal; Voltar com arrow_back_ios e título 16 Bold), `CartaoCurso` (Card_Course_Type_Status), `CabecalhoDesempenho` (Header_Course_Performance: tag de situação, curso 22/28 Bold, turma/tipo/matrícula com Icon_Circle) com `AbasPrimarias` (Primary tabs Inverse: 48px, 14/20 Medium branco, inativas a 60%, indicador de 3px), `SeletorPeriodo` ("Período ▾"), `FolhaPeriodo` (Modal sheet - Período, raio 16, radio) e `DialogoPeriodo` (Modal - Período, 328px, raio 18, itens com arrow_right). `FolhaModal` aceita `divisoria` (linha embaixo do título).
- Conteúdo do Desempenho (`componentes/desempenho-conteudo.tsx`): `Etiqueta` (Tag_Basic Secondary sm/md: info #D6EDFF/#003C6B, positivo #D0FFD2/#154617, perigo #FFEBEB/#900303, aviso #FFE8CD/#773F00, neutro #D9DBDC, marca #E1E7F8/#001EB8), `CartaoDisciplina`, `ListaInfo`/`ItemInfo` (List_Info_Details), `CartaoNota`, `BlocoTexto`, `PainelInfo` (Card_Info_Details_Typesetting), `ResumoFrequencia`, `CartaoFrequencia` (Card_Attendance_DateTime_Status), `PercentualFaltas`, `AlertaAcao` (Alert_Action Aviso), `Paginacao`, `BarraAcoes` ({local} Botton bar - salvar), `CampoSelecao` (Text_Field_Search Fill + Dropdown), `ChipMes` (Tag_Types), `SeletorMes` (Month), `CartaoUcProfessor` (Card_Top_Info_Details) e `VisualizadorBoletim` (Modal visualizar boletim). `FolhaModal` aceita `semFechar` (só a alça, 26px). `BarraTopoApp` tem a cor "branca" para telas internas.
- AAC/TCC/Estágio (`componentes/desempenho-aac.tsx`): `CaixaValores` (caixa #F2F4F6 com rótulo e valor), `CartaoAac` (Type=Info AAC: situação, "Visualizar AAC", cargas horárias, CH faltante), `CartaoResultado` (Type=Grades: critérios com valor e observação) e `CartaoArquivoAac` (Type=AAC File: atividade, código • modalidade, Deferido/Não Deferido, deferimento e CH realizada).
- Jovem Aprendiz (`componentes/desempenho-aprendiz.tsx`): `CartaoEmpresa` (Card_Top_Info_Details Registered information: empresa, monitor com Icon_Circle secundário, responsável e vigência) e `CartaoFicha` (Card_Info_File_Typesetting Evaluation sheet: título, situação, "Ver arquivo", valores, descrição e arquivo). `ItemInfo` ganhou `aviso` (ponto vermelho) e `contador` (Badge_Marker neutro), como no List_Info_Details Type=Badge.
- RA e PEI (`componentes/desempenho-ra.tsx`): `CartaoRa` (habilidades com "Criado em" e situação), `BlocoEnunciado` (enunciado, anexos), `HistoricoEnvios` (arquivos enviados com data), `ConversaRa` (aviso, separadores de data, balões Message_Type_Balloon esquerda branco / direita na cor principal, lidos em done_all) com `CampoMensagem` (Input_Message_Types "Só escrita") e `ResumoEnvio` (Card_Summary_Details). `AbasPrimarias` ganhou `cor="clara"` (sobre branco); `CartaoFicha` aceita `rotuloArquivo`; `CaixaValores` aceita linhas `empilhado`.
- Regime Domiciliar e Acompanhamento pedagógico (`componentes/desempenho-regime.tsx`): `ItemDisciplina` (List_Info_Details com contorno), `CartaoAtividade` (Card_Info_Details_Typesetting Type=Atividade - Regime domiciliar: título, responsável, Detalhes com situação, "Visualizar" e datas; `completo` mostra a data de solicitação, a descrição e o arquivo), `CaixaDatas`, `CartaoAcompanhamento` (Card_Course_Type_Status com Icon_Circle secundário, situação e "Criado por:"), `TopoRegistro` (faixa branca "Top": título, situação opcional e linhas com ícone 16px #F86EAB; `linhasRegistro` monta responsável e data de criação), `CaixaCiencia` (Checkboxes 18px com texto 16/24) e `DialogoConfirmacao` (Modal - confirmação: 328px, raio 12, Feedback_Positive/Negative 72px, título 22/28 Bold centralizado e OK).
- Aluno conceito e Índice Acadêmico (`componentes/desempenho-indice.tsx`): `CartaoHabilidade` (Habilidade com Conceito e texto), `BlocoCapacidades` ("Capacidades Socioemocionais (03)" com cartões de situação), `CartaoIndiceGeral` (título, Button_Icon Outlined Primary info e linha IAA Geral) e `PainelIndices` (Índice Acadêmico com IA e IAA). `CartaoNota` aceita `onAbrir` (troca o conceito pela seta).
- Avaliação por competência (`telas/desempenho/competencia.tsx`, sem componente novo): níveis com `Etiqueta` md — Efetivo positivo, Em consolidação info, Em desenvolvimento aviso, Insuficiente perigo, Não realizado neutro (cores das tags do Figma). `AbasPrimarias` aceita `compacta` (8px de cada lado; `CabecalhoDesempenho abasCompactas`); `CartaoAtividade` aceita `datas` (ex.: "Data") e mostra a `descricao` (opcional; os instrumentos de AI não têm) também fora do modo completo; o arquivo da atividade é opcional.
- Avaliação por competência, atualização: `CartaoInstrumento` (`desempenho-regime.tsx`, Card_Info_Details_Typesetting Type=niveis de desempenho: título, tipo + "Visualizar" e `CaixaDatas`), `CartaoFicha` com `onInfo` (botão de informação na linha da situação), `LinhaDoTempo` com `linhaUnica`/`abertoInicial` e `destaque` (status final em cor), `BlocoCapacidades` com `plano`, `data` e `total`, `CartaoDisciplina`/`AbaBoletim` com `desktop`, `DicaRica` com `alinhar` e seta, `DialogoCentral` com `className` e `semTitulo`.
- Inputs, lote 2 (`componentes/campo-login.tsx`, `barra-mensagem.tsx`, `reacoes.tsx`): `CampoLogin` (Input_Login: rótulo 16, descrição, campo #F8FAFC raio 16 com ícones de 24px, ajuda #8B8B97 ou `erro` #D41F1F), `BarraMensagem` (Input_Message_Types, 12 tipos: padrao, edicao, foco, sem-audio, so-escrita, completo, gravando, gravando-play, gravando-fim, audio-pronto, audio-play e apagando; mobile e desktop mudam a ordem dos ícones; áudio e anexo são só visuais), `BadgeReacaoEmoji` (Badge_React_Emoji, círculo #E1E3E5), `BotaoMaisPontos` (Buttom_More_Dots, 30x30 com degradê radial branco ou primário), `BotaoVisualizarEntrega` (Button_View_Delivery: Visualizado #8B8B97 ou Visualizar #1932D4) e `MenuReacoesEmoji` (DropdownDesktop_Interaction_Emoji, o emoji sob o mouse cresce). O `CampoMensagem` de `desempenho-ra.tsx` segue o tipo Só escrita com envio.
- Listas, lote 2 (`componentes/listas-extras.tsx`): `MiniaturaLista` (56x56, vídeo 100x56) e Monogram/Badge no `ItemLista` (`inicio` e `fim` aceitam qualquer nó), `ListaPagamentoTipoCartao` (List_Payment_Type_Card: ícone de cartão 40px `#F9E0F1`, seta, abre `GrupoCartoes`), `LinhaPagamentoItem`, `ListaDadoInfo` (rótulo 12 e valor 14 Bold), `ItemSelecaoLista` (rádio à esquerda ou à direita), `ItemPeriodoColapsavel` (UC_Collapsable_List_Info_Details), `ItemUsuarioLista` (avatar, nome e ação: caixa, seta, curtir, remover ou texto), `ItemIconeLista` e `TituloBlocoLista`. Mensagens (`mensagens-lista.tsx`): `ItemMensagemPerfil` e `ItemMensagemCentral` (chips dos filhos, hora azul Bold e contador com não lidas, `opcoes`, `arquivar`, etiqueta Transferência ou Resolvido). Avaliação por item da agenda (`avaliacao-itens.tsx`): `EmojiRate` (5 carinhas), `ItemAvaliacao` (comentário com + e lixeira) e `GrupoAvaliacao` ("MARCAR PARA TODOS").
- Modais, lote 2 (`componentes/modais-extras.tsx`): `ModalDesktop` (Modais - Tamanhos: pequeno 328, médio 431, grande 570, raio 12, cabeçalho Close ou Back do `CabecalhoFolha`), `ModalNoticia` (Modal_Text_Details_Image, 570, raio 16), `VisualizadorMemorias` (ModalView_Image_Memories: adicionar ou remover das memórias, enviar por e-mail e baixar; mobile e desktop), `PainelChatIA`/`ModalChatIA` (Modal_ChatAI_Text: inicial, digitando, gerando e resultado, fundo `#E1E5F8`; a geração é simulada ou vem de `gerar`) e `ModalOpiniao` (NPS de 1 a 10 e CSAT de 1 a 7, comentário de 500). Não confirmei a largura do Modal_Feedback (328 no doc, frames de 542 e 744 na página).
- Navegação desktop, menu e cabeçalhos do produto (lote 3): `nav-desktop.tsx` (`NavTopoEE` = Nav_HomeEE_Top_Desktop, barra de 67px azul ou verde com itens, pílula branca no ativo, ponto de novidade, nome e sair; `NavTopoED` = Nav_HomeED_Top_Desktop, barra branca; `RodapeInstitucional` = Footer azul ou claro), `MenuServicos desktop` (Nav-Desktop_Menu_Line: 520px em duas colunas), `menu-suspenso.tsx` (`MenuSuspenso` com densidades 0, -2 e -4 = itens de 56, 48 e 40px, `ItemMenu`, `ListagemDropdown`, `CampoComMenu`, `BotaoIconeComMenu`), `cabecalhos-produto.tsx` (`CabecalhoHomeMobile`, `CabecalhoPerfil`, `CabecalhoRequerimento` mobile e desktop, `CabecalhoMensagem`, `CabecalhoDependentes`, `TrocarDependente`, `AvatarPerfilSeletor`, `CabecalhoDesempenhoDesktop`, `CabecalhoHomeDesktop`; estudante #1932D4 e responsável #1B9074) e `cabecalho-agenda.tsx` (`CabecalhoAgenda` mobile e `CabecalhoAgendaDesktop` na cor da sessão, `ItemSessaoAgenda`, `LinhaSessaoAgenda`, `PulsoAviso`, `BotaoRolagem`). Os atalhos, avisos e nomes dos cabeçalhos são mock; a Home do Responsável (`telas/home-responsavel.tsx`) ainda desenha o próprio cabeçalho e não foi trocada.
- Abas, barras de topo e progresso (lote 4): `abas-m3.tsx` (`AbasM3` = Tabs M3 primária e secundária, só rótulo ou com ícone, Fixed ou `rolavel`; `AbasNeutras` = tab-item-container; `AbasAgenda` = Tab_Neutral_Base, pílula branca com ponto de aviso), `barras-topo.tsx` (`BarraTopo` = Header_Types com voltar, cancelar, salvar, publicar, até 3 ícones, busca, subtítulo e avatar; `TopAppBar` pequena, média e grande; `FundoGradiente` = BG_gradient; `BarraLoginDisfarce` e `LoginDisfarceDesktop` (`#000533`); `BarraChatMobile` e `BarraChatDesktop` com expediente, setor e a barra de atendimento Assumir, Finalizar, Transferência) e `progresso.tsx` (`ProgressoLinear` e `ProgressoCircular` determinados ou indeterminados, `ItemEtapaContainer`, `MarcaEtapa`, `LoaderPinwheel` e `LoaderGrafismo` em CSS no lugar do Lottie; o `@keyframes edu-linear-indet` está em `educaui.css`). Em `BarraTopo` a ordem e o espaçamento dos ícones seguem o Figma por aproximação (os ícones do Header_Types são círculos de exemplo).
- Radio, Select, Busca e Sheets (lote 5): `radio-select.tsx` (`Radio` = Radio_Buttons, área de 48px, círculo de 20px e camada de estado de 40px; `GrupoRadio`; `BotaoSelect` = Select: brand, light, neutral e contorno × lg, md e sm), `busca-educaui.tsx` (`BarraBusca` = Search_Bar de 38 ou 56px com X e avatar, `BuscaVidro` = container de vidro branco a 30%, `VisaoBusca` = Search_View modal e tela cheia com resultados), `sheets.tsx` (`SideSheet` standard `#F8FAFC` com divisória ou modal `#F2F4F6` raio 16, com voltar e rodapé Salvar e Cancelar; `SideSheetModal`; `BottomSheet` com alça de 32x4; `BottomSheetModal`; scrim `#121010` a 32%) e `folhas-produto.tsx` (`PainelFolha` e os templates `FolhaTipoArquivo`, `FolhaPrivacidade`, `FolhaEstudantesDiario`, `FolhaTipoRequerimento`, `FolhaComentarios`, `ComentarioItem` e `CampoComentar`). O doc de Sheets dizia que a distinção Standard e Modal não existia; ela agora está em `SideSheet`. O `FolhaModal` segue com raio 28 nos cantos de cima; o bottom sheet do Figma tem raio 16 a 28 (ver `BottomSheet`).
- Sliders, Skeleton e Switch (lote 6): `slider.tsx` (`Slider` continuo, discreto, centrado e intervalo: trilha de 16px, polegar rosa `#F86EAB` de 24px com vão de 6px, trilha inativa `#F9E0F1`, pontos de 4px, balão escuro com o valor e haste azul, teclado completo; `IndicadorPaginasSlider` = Slider_Page_Indicator), `esqueletos.tsx` (`EsqueletoCardMenu`, `EsqueletoCardDescricao`, `EsqueletoCardBotoes` e `EsqueletoPublicacao` = Concluindo_Publi, em `#DADBDD` sobre o `Skeleton` da casca) e o `Switch` com a prop `icone` (check ligado, X desligado, marcador de 24px) e camadas de estado (hover 8%, foco e clique 12%, marcador de 28px ao pressionar) em `educaui.css`. As variantes Mode Light e Dark do Switch no Figma são marcadas como "não desenvolver" e foram ignoradas.
- Paginação, relógio, tooltip e envio (lote 7, vitrine "Paginação, relógio, tooltip e envio"): `GrupoPaginacao` (`ligado` e `rotulos`), `SeletorRelogio` e `SeletorHorario` 12h, `TooltipEdu` (Tooltip do produto com seta), `BarraCarregamento`, `ArquivoCarregando`, `CartaoEnvio` e `DocumentoAnexado` com `fundo`. Pendências do Figma: propriedades "Variant2" a "Variant6" do PDF_Loader sem nome (interpretadas pelo desenho: 4 etapas de progresso, sucesso e concluído), Header de Table & Pagination com a definição de Switch copiada, títulos do relógio em inglês nas variantes 12h do Keyboard picker, raios 16 e 28 misturados nas variantes do Dial picker.
- Financeiro (`componentes/financeiro.tsx`, vitrine "Financeiro"): `CartaoCobranca` (Card_Payment_Finance: seleção, situação, parcela, linha digitável com copiar, (i) com `DicaCurso` — Tooltip #0D2ACF —, vencimento, valor, "Pagamento via:" e ações 50×30 cartão vinculado / QR-code / boleto), `ResumoCobrancas` (barra Pagos #27862C / Vencido #D41F1F / A vencer #BB6401), `AvisoInfo` (Alert_Action informativo #D6EDFF) e `CaixaSelecao` (Checkboxes 18px, com estado parcial). `CampoSelecao` aceita `abrirPara="baixo"` (menus dentro de folhas) e itens de várias linhas. Ações da cobrança: `DialogoQrCode` (Modal - pagar com qr code: QR com contorno, copiar código de barras e compartilhar), `FolhaCartaoVinculado` com `LinhaCartao` (apelido, bandeira Mastercard e final) e o boleto em `VisualizadorBoletim documento="boleto"` (o título e o baixar ficam abaixo do fechar). Meus cartões: `GrupoCartoes` (List_Card_SENAI_SESI: "Meus cartões" com o logo `Marca`, aviso, linhas com bandeira e "Excluir" #D41F1F, "Novo cartão"), `FolhaNovoCartao` (avisos verde e azul, campos Fill com máscara de número, validade e CVV, validação ao salvar, "Escanear cartão" que simula a leitura) e `DialogoExcluirCartao`. Contratos: `CartaoContrato` (instituição em Tag marca, turma e matrícula), `CartaoFormaPagamento`, `ResumoValores` (Card_Summary_Details) e `DialogoAviso` (info 72px, título, texto e OK). `CabecalhoDesempenho` funciona sem abas e aceita `etiqueta` no lugar da situação.
- Perfil (`componentes/perfil.tsx`, vitrine "Perfil"): `CabecalhoPerfil` (avatar 120px, nome 22/28, e-mail e matrículas) com `CartaoMatricula` (preto 10%, raio 8, copiar), `GrupoLinks`/`LinksPerfil` (grupos brancos raio 16 de `BotaoLinkPerfil` com ícones #15161F), `LinhaInterruptor` com `InterruptorEduca` (Switch M3 52×32) e `FolhaTexto` (folha de texto longo com título 22/28 Bold). `BotaoLinkPerfil` aceita `semSeta`. `CampoLeitura` (campo Fill somente leitura, com ou sem rótulo) nas telas de cadastro; `AvisoInfo` aceita `esquema="aviso"` (#FFE8CD, ícone #BB6401) e `tituloRegular`. Contato e senha: `ListaEmails` (radio do preferencial e "Email preferencial"), `ListaTelefones` (ícone do tipo e menu de 8 tipos, WhatsApp exportado do Figma em `IconeWhatsapp`), `BotaoAdicionar`, `CampoSenha` (mostrar/ocultar) e `RegrasSenha` (regras que ficam verdes quando cumpridas). `CampoLeitura` aceita `fim` (ex.: ícone do tipo de telefone na tela Responsáveis).
- Pendência de Documentação (`componentes/pendencias.tsx`, vitrine "Pendência de Documentação"): `CabecalhoTela` (Header_Destaque_Tela: ícone 48px, título 22/28 e descrição), `CartaoCursoPendencia` (situação com contagem, curso 16/24 Bold e matrícula), `CabecalhoCursoDoc` (cabeçalho do curso sem abas, com matrícula e tipo) e `CartaoDocumento` (List_UC_Item_Info com situação, seta na cor principal e o aviso "Documento reprovado" com contador). Detalhe: `LinhaDoTempoStatus` (marcadores 24px rosa com check, reprovado vermelho com X, atual reprovado com anel; ver mais/menos; olho), `FolhaHistoricoStatus`, `SelecaoTipo`, `EscolherArquivos` (até 3 arquivos) e `DialogoReprovacao`.
- Documentos (`componentes/documentos.tsx`, vitrine "Documentos"): `CartaoPasta` (Card_File_Folder Vertical Folder: pasta amarela 52×42 de `ilustracoes/img/documentos/pasta.svg` e título 16/24 Bold centralizado, 98px, sem fundo) e `CartaoArquivo` (File Container: 56px, branco, borda #E1E7F8, raio 16; ícone PDF em caixa #EDEFF1 raio 8; título 16/24 Bold e "data • tamanho" 12/16 #8B8B97). `VisualizadorArquivo` (ModalView_Image_File_Types: tela cheia sobre preto 50% sem animação; fechar no canto, título 16/24 branco e botão baixar branco 40 com o ícone na cor principal a 64px do topo, imagem 360×544 cover a 130px; no celular da casca as posições contam a partir de baixo da barra de status; baixar salva a imagem do documento). A tela usa `CabecalhoTela` com o ícone `ilustracoes/img/documentos/documentos.svg`; imagens dos documentos exportadas do Figma em `ilustracoes/img/documentos/`. Certificados (mesmo arquivo, vitrine "Documentos e Certificados"): `CartaoArquivoMiniatura` (Card_Arquivo_Date_Size: 160px, miniatura 94px raio 12, título e "data • tamanho" 12/16), `SeletorCurso` (curso 16/24 Bold com reticências, turma 12/16 #8B8B97 e seta; `caixa` com borda #E1E7F8 raio 8 na lista, sem caixa no estado vazio, como no Figma; abre a folha `FolhaPeriodo` "Selecione o curso") e o `VisualizadorArquivo` com `ajuste="contain"` e `acao` (barra "Enviar por e-mail"). Fundo de sobreposição: usar `bg-[rgba(0,0,0,0.5)]` com `data-slot="…-overlay"` (a barra de status não lê a cor `oklab` gerada por `bg-black/50`).
- Assinatura de documentos (`componentes/assinaturas.tsx`, vitrine "Assinatura de documentos"): `CartaoDocumentoAssinatura` (Card_Doc_Image_Title_Local: branco, raio 12, padding 16; miniatura 100px raio 8; "Título - ano" 16/24 Bold; curso, local e estudante 12/16; etiqueta "Aguardando assinatura" ou "Assinado" + data e hora), `VazioAssinatura` (Empty_File 154px, título 16/24 Bold #444655, apoio 14/20 #8B8B97) e o visualizador em três partes: `CabecalhoDocumento` (título 14/20 e fechar Tonal 30), `PaginasDocumento` (páginas 516px sobre #F2F4F6, rolagem vertical) e `BarraDocumento` (barra de páginas: primeira, anterior, próxima e última rolam até a página, a partir da mais visível — `irParaPagina`; e ações baixar / Enviar via e-mail / Assinar, no `rodape` da TelaMobile). Diálogos centralizados (branco, raio 12, padding 24, gap 24, título 22/28 Bold): `DialogoAssinar` (pergunta, Assinar cheio e Cancelar contorno com texto #D41F1F) e `DialogoBaixar` (Loader 20/45/75/100% a cada 0,3 s, barra #D9DBDC com o progresso na cor principal e a porcentagem #FF7352; depois "Arquivo baixado!" com `feedback-positivo` 72px, fecha sozinho em 2,5 s; `onConcluir` faz o download) e `DialogoSucesso` (mesmo modelo do "Arquivo baixado!": check verde e título, sem botão, fecha ao tocar fora ou em 2,5 s; usado no "Documento assinado!", que não existe no Figma). Imagens do termo exportadas do Figma em `ilustracoes/img/assinaturas/`.
- Carteira de transporte público (`componentes/carteira-transporte.tsx`, vitrine "Carteira de transporte público"): `CartaoEmpresaTransporte` (Card_Transport_Sharing: borda #E1E7F8, raio 12, padding 12 16; Icon_Highlight secundário com prédio; empresa 16/24 Bold e situação 14/20; "Compartilhar" cheio 32px ou "Não compartilhar" contorno vermelho + termo e histórico em botões de 32px), `DialogoCompartilhar` (dados compartilhados e "Assinar eletronicamente"), `DialogoRemoverCompartilhamento` (ação cheia #D41F1F) e `FolhaHistoricoAceite` (FolhaModal com data • hora e a ação). Usa o `DialogoCentral` e o `DialogoSucesso` (com `botaoOk`) de `assinaturas.tsx`, o visualizador da Assinatura para o termo e o `VisualizadorArquivo` com "Enviar por e-mail".
- Pesquisas e Feedback (`componentes/pesquisas.tsx`, vitrine "Pesquisas e Feedback"): `CartaoPesquisa` (Card_Action_Date_Status: branco, raio 12, padding 12 16 8; título 14/20, período 12/16 #8B8B97, Tag md Aguardando / Em andamento / Concluído; `respostas` mostra a faixa "Temos respostas pra você!" com o contador na cor principal), `GrupoPesquisas` (título 14/20 Bold; `vazio` = linha branca com o emoji expressionless e "Sem pesquisas disponíveis") e `SeletorMatricula` ("Todas matrículas ▾" 14/20 Medium #444655 que abre o Dropdown matricula: branco, raio 8, sombra, itens com número 12/16 Medium, curso 16/24 e rádio). A tela usa `CabecalhoTela` com `ilustracoes/img/pesquisas/pesquisas.svg` e o `AvisoInfo` laranja só no perfil Responsável. Responder: `CabecalhoPesquisa` (Voltar, título 16/24 Bold cortado em 165px e "Em rascunho" / "Salvando..." à direita), `TituloSecaoPesquisa` (22/28 e o bloco com a linha #E1E7F8 à esquerda), `PerguntaEmojis` (7 respostas de Extremamente insatisfeito a Não se aplica, emojis 32px com 30% quando não escolhidos; faixa "Selecione um valor" #E1E7F8 ou a resposta em #27862C), `PerguntaOpcoes` (rádios 24px, `detalhe` opcional), `PerguntaTexto` / `CampoTextoPesquisa` (#F2F4F6, raio 8, 180px, contador 0/300), `BarraPesquisa` (anterior, Step_Line rosa com o progresso das respostas e próximo, no `rodape`) e `ConclusaoPesquisa` (ilustração `confirmacao`, Card_Summary_Details e Sair). O "Enviar feedback" usa o `DialogoCentral`. Respostas: `CartaoRespostaFeedback` (Card_Info_Details_Feedback: nome 16/24 Medium, "Colaborador(a)" e data 12/16 #8B8B97, seta que abre e fecha; aberto: caixa com borda #E1E7F8 raio 12 com o texto 14/20 e o anexo `DocumentoAnexado` tipo imagem, que abre o `VisualizadorArquivo`; imagem de exemplo `ilustracoes/img/pesquisas/resultados.svg`).
- Identificação Estudantil (`componentes/identificacao.tsx`, vitrine "Identificação Estudantil"): `CarteirinhaEstudante` (Card_ID_SESI / SENAI / UNISENAI: 312×546, raio 24, vidro branco 30% — escuro preto 30% — com `backdrop-blur` 50px, sombra interna branca 30% e 0 10 34 preta 30%; topo com curso 14/20, nome 28/36 Bold, matrícula e CPF / validade; foto 175px no `AnelIdentificacao` de 202px; rodapé com os logos da instituição e o código de barras; `etapa` 0–3 = abertura 220×356 → vidro → conteúdo → anel, transições de 740 ms), `AnelIdentificacao` (conic-gradient com os 4 quartos da instituição, `@keyframes girar-anel` em `educaui.css`, 20 s por volta, para com "reduzir movimento"), `FundoIdentificacao` (grafismos exportados do Figma em `ilustracoes/img/identificacao/`, centrados na largura) e `TopoIdentificacao` (Voltar e título transparentes, brancos no escuro). O modo escuro vem do interruptor "Tema escuro" do Perfil (`temaEscuroLigado()` em `telas/perfil/perfil.tsx`).
- Central de ajuda (`componentes/central-ajuda.tsx`, vitrine "Central de ajuda"): `CabecalhoCentralAjuda` (faq-nav: bloco na cor principal de 196px com o logo de fundo a 25%, Voltar e título 16/24 Regular, "Como podemos ajudar você?" 22/28, busca em vidro branco 30% e as abas FAQ / Atendimento e Suporte com indicador branco 22×3 e ponto vermelho), `CabecalhoTopicoAjuda` (título do tópico 22/28), `ListaAjuda` + `ItemTopicoAjuda` / `ItemPerguntaAjuda` (cartão branco com borda #E1E7F8, raio 12 e sombra Elevation Dark 4; ícone rosa #F86EAB 24, título 14/20 Bold, apoio 12/16 #8B8B97, seta 18), `FolhaRespostaAjuda` (FolhaModal com a pergunta 22/28, a resposta 14/20 e os dois `BotaoPolegar` com borda na cor principal) e `BarraContatoAjuda` (no `rodape`: branca 10% com desfoque 25 e o botão "Entrar em contato"). O logo de fundo foi exportado do Figma (`ilustracoes/img/central-ajuda/logo-fundo.svg`).
- `DicaRica` (Tooltip e Rich Tooltip): abre ao clicar/tocar. `estilo="destaque"` = azul EducaUI (Primary Container, raio 8, texto branco); `"superficie"` = M3 (`#EDEFF1`, raio 12, subtítulo Medium e `acao`). Para dica curta no hover continua o `tooltip` do Button da casca.

### Busca aberta (`componentes/busca.tsx`)
- `BuscaAberta` (Search_View): fundo `#EAEFF3`, voltar, campo 16/24 com foco automático, limpar e divisória `#757687`; resultados como filhos (`ItemLista`) e `vazio` (ex.: `EmptyState` com a ilustração `vazio-busca`). `modo` tela-cheia (cabeçalho de 72px) ou modal (raio 28px). Esc fecha.

### Navegação do app (`componentes/navegacao-app.tsx`)
- `BarraNavegacao` (Nav_Bar_Base, Nav_item): barra inferior de 56px (5 itens de 72px, branco 70% com desfoque), ícone 20px (use os Menu Icons do EducaUI, contorno e preenchido) e rótulo 10/12 Bold; ativo na cor principal, inativo `#ABAAB4`; `contador` em vermelho.
- `TrilhoNavegacao` (Navigation Rail): coluna de 80px `#F8FAFC`, indicador em pílula 56x32 (Primary Fixed) no item ativo, rótulo 12/16; `topo` para menu e FAB.
- `MenuServicos` (`componentes/menu-servicos.tsx`, Nav-Mobile_Menu_Line): cartão branco de 328x619 centralizado sobre scrim preto 50%, raio 16, sombra 0 12 16 6 preto 10%; símbolo do app no topo, fechar no canto, busca de 36px com contorno Outline Variant e lista de serviços (Icon_Highlight 40px, título 14/20 Bold, descrição 12/16, 12px entre itens). Pesquisa ativa: "Cancelar" ao lado da busca e "Em alta" (ícone history) enquanto o campo está vazio; com texto filtra os serviços. Não usa o Dialog da casca para não virar folha inferior no modo mobile.
- `GavetaNavegacao` (Navigation Drawer): painel `#F2F4F6` com raio 16, títulos de seção 14/20 Medium, itens de 56px em pílula; ativo na cor principal com texto branco e contador.
- No kit M3 do Figma, o indicador do Rail e do Drawer aparece em rosa/laranja; no código segue a cor principal, para acompanhar o tema do curso.

### Carrossel (`componentes/carrossel.tsx`)
- `Carrossel`: rolagem horizontal com encaixe, itens com raio 28px e espaço de 8px; `layout` multiplo (itens de 184px) ou destaque (85% e a ponta do próximo); `pontos` mostra o `PontosSlide`. `variante="banner"` (banners da Home): raio 12px, borda Outline Variant, pontos 8px abaixo na cor principal (inativos `#8B8B97`).
- `CartaoCursoRecomendado` (`componentes/curso.tsx`, Card_Body_CourseRecommendation): 266x141, raio 12, foto de fundo; embaixo o título 12/16 num bloco na cor da área (padding 4/16/8/16) e, acima, "tipo • modalidade" 12/16 Bold sobre uma faixa do transparente à cor da área. Usado nos Resultados do teste e na Home depois do teste.
- `PontosSlide` (Dots_Slide): pontos de 6px, ativo `#F86EAB` e inativos `#F9E0F1` (escuro: branco e `#8B8B97`).
- `Carrossel layout="tela-cheia"` (Carousel - Full screen): um item por vez na largura toda, sem raio nem margem lateral.
- `ItemCarrossel` (`.Building Blocks/Carousel-item-text`): rótulo e texto de apoio (opcional) sobre degradê preto embaixo do item.
- `GrupoImagens` (`componentes/grupo-imagens.tsx`, Group_Image): miniaturas de 124px de altura em 285px de largura, raio 8 e borda `#E1E7F8`. 1 imagem, 2 lado a lado, 3 (uma de 191px e duas empilhadas), mais de 3 com `+N` sobre a última (preto 50%) e `video` com botão play de 59px (preto 30%). Serve de `midia` do `CartaoPublicacao`.

### Seletor de horário (`componentes/horario.tsx`)
- `SeletorHorario` (Keyboard picker, 24h ou 12h com AM/PM em `#C8502F`): cartão branco raio 28, hora e minuto em caixas 96x72 com números 57/64 (foco em Primary Fixed), ações Cancelar / OK. Use dentro de Dialog ou folha. `SeletorRelogio` (`componentes/relogio.tsx`, Dial picker): relógio de 256px com mão e marcador de 48px, 12h (anel de 1 a 12) ou 24h (anel interno de 13 a 24), orientação vertical (328px) ou horizontal (572px), escolha de hora e depois minuto (arraste ou clique) e o ícone de teclado que alterna para o `SeletorHorario`.

## Fundamentos complementares

### Marca e imagens (`marca/`)
- `<Marca nome="senai | sesi | sesi-senai" cor="cor | branco | preto" altura={32} />` (Figma Brand: Logo-senai, logo-sesi, logo-sesi-senai). Branco sobre fundo escuro ou colorido; preto para impressão e fundo claro neutro.
- Logos do produto: `espaco-estudante-vertical`, `espaco-estudante-horizontal` (nomes do Figma: "Logo EE-vertical" é o logo largo e "Logo EE-horizontal" o empilhado), `logo` e `escola-sesi`.
- `<Imagem src alt tamanho circulo />` (Image_Size): sm 52px e md 76px (quadrado raio 8 ou círculo), grande 196x126 raio 8; a foto cobre a área (`object-cover`).

### Grids de layout (Figma Grids, Layout breakpoints)
| Classe | Largura (px) | Colunas | Gutter | Margem |
|---|---|---|---|---|
| Compact | 0–599 | 4 | 16 | 16 |
| Medium | 600–839 | 8 | 16 | 32 |
| Expanded | 840–1199 | 12 | 24 | 24 |
| Large | 1200–1599 | 12 | 24 | 200 |
| Extra-large | 1600+ | 12 | 24 | centralizado |
Com região de navegação (Rail/Drawer), a coluna da navegação fica fora da grade.

### Acessibilidade (Figma Diretrizes de Acessibilidade)
- **Design:** contraste mínimo para texto (WCAG AA: 4,5:1 no texto normal, 3:1 no grande); conferir o modo de daltonismo; não usar tamanho de fonte abaixo da escala (mínimo 12px; 10px só nos rótulos da barra de navegação).
- **Código:** estrutura semântica e hierarquia de títulos (um `h1` por tela); foco visível; navegação por TAB em todas as ações, na ordem de leitura.
- **Ações:** botão com texto descreve a ação ("Enviar requerimento", não "OK" solto); botão só de ícone tem `aria-label`; todo campo tem rótulo ligado (`label`).
- **Imagens:** texto alternativo descritivo; imagens de fundo e decorativas ignoradas (`alt=""`, como `Ilustracao` e `IconeEduca` sem `rotulo`).
- **Vídeo:** legendas, transcrição e texto alternativo.
- Os componentes do projeto seguem essas regras (rótulos, `aria-*`, teclado nas abas, segmentado e deslizantes); ao montar telas, confira com a ferramenta de inspeção da casca.

### Quadro de horário e identificação (`componentes/quadro-horario.tsx`, Figma ↳ Cards → Cards - Conjunto)
- `GrupoQuadroHorario` (Group_Home_Calendar_ID_Mobile): título "Quadro de horário" 16/24 Bold + "Hoje" 16/24 Medium `#8B8B97`; faixa com rolagem horizontal e encaixe com o cartão do dia e o de identificação. É o bloco usado na Home.
- `CartaoCalendarioDia` (Card_Calendar_Widget_Date_Event, 304x148, raio 12, padding 12/16): dia da semana 14/20 Bold, dia 36/44, "N eventos" 12/16 `#8B8B97` e até 3 aulas.
- `CartaoCalendarioDiaDesktop` (CardDesktop_Calendar_Widget_Date_Event, 604x186): minicalendário do mês (fins de semana em cinza, dia atual em círculo na cor principal), até 3 aulas e "+N eventos".
- `EventoAula` (Card_Events_Types): `widget` = faixa de 32px na cor da disciplina, título 10/12 Bold e horário/sala 10/12; `desktop` = barra lateral de 5px na cor, fundo `#F8FAFC` e contorno `#E1E7F8`.
- `CartaoIdentificacao` (Card_ID_Widget): `instituicao` sesi (Grafismo_Escola), senai ou unisenai (ícones da marca) × `dispositivo` mobile (108x148, título em cima e foto de 70px) ou desktop (371x102, foto e título lado a lado). Na Home, a instituição segue o curso do perfil na casca (`instituicaoDoTema`: Padrão = SESI, Uni Senai = Uni SENAI, demais = SENAI).


- Entrar em contato (`componentes/central-ajuda-contato.tsx`): `CampoSelecaoAjuda` (campo cinza com rótulo pequeno e seta), `MenuSelecaoAjuda` (menu na largura do campo), `ItemMenuAjuda` / `LinhaOutrosAjuda`, `FolhaSelecaoMatricula` (filtros por situação), `AnexoContato` (botão Escolher arquivo, regras de formato e 2 MB, erros em vermelho), `BarraEnviarAjuda`. A conclusão reutiliza `ConclusaoPesquisa` com a ilustração `email`. O perfil Responsável escolhe antes o `Perfil para atendimento`.
- Atendimento e conversas (`componentes/central-ajuda-conversa.tsx`): `FiltroConversas` (menu Todas conversas, Abertas, Resolvidas, Transmissão e chip Não lidas), `ItemConversa` (avatar 40, título 16/24 Bold, chip #nº • setor, contador azul, hora ou tag Resolvido), `CabecalhoConversa`, `BolhaMensagem` (recebida branca, enviada na cor principal, ✓✓), `MarcaConversa` (Ontem, Atendimento iniciado, Transferência), `CampoMensagem`, `BarraDuvidasTransmissao`, `CartaoResolvido`, `LinhaTempoAtendimento` e `CampoLeitura`. Dados e contador de não lidas em `telas/central-ajuda/conversas.ts`. A imagem da transmissão (`reuniao-de-pais.svg`) foi redesenhada, não exportada do Figma.
- Resolvida e feedback (`central-ajuda-conversa.tsx`): `CartaoResolvido` ganhou `resposta` (polegar cheio, tag verde Atendimento Resolvido ou aviso vermelho com ícone) e `FeedbackAtendimento` (FolhaModal: título 22/28 Bold, pergunta 16/24 Medium, notas 1 a 7 em pílulas, Muito Difícil / Muito Fácil, comentário 0/500 e Enviar). `CampoTextoPesquisa` ganhou `altura`.
- Quadro de horários (`componentes/quadro-horarios.tsx`): `CabecalhoQuadro` (bloco #F2F4F6 com a barra Voltar / título / Cursos e baixar, a data com seta e a faixa Dom a Sáb em pílulas 40x46), `GradeQuadro` (horas de 06:00 a 23:00 a 48px, 0,8px por minuto; os cartões empurram as horas seguintes e a linha vermelha #D41F1F segue o relógio no dia de hoje), `CartaoAula` (cores #DDB71D, #F1757C, #A93A8D e #8993E1, texto branco), `BlocoSemAula` e `DetalheAula` (folha com UC 22/28, linhas Modalidade, Horário, Sala, Polo e Encontro, Observação e, na avaliação, Avaliação aplicada e Solicitar segunda chamada). Dados em `telas/quadro-horarios/dados.ts`.
- Quadro de horários, fase 2: `CalendarioMes` (chip do mês com lista de meses, X, Dom a Sáb com fim de semana cinza, dia escolhido em pílula azul, hoje em negrito e dois traços com +n nos dias com aula), `FolhaCursosQuadro` (Selecionar tudo, Limpar e caixas de seleção; nunca desmarca o último curso) e `FolhaBaixarQuadro` (campos Curso e Visualização, Salvar só com os dois). O A4 semanal ou mensal é montado por `componentes/quadro-a4.ts` como imagem SVG (logo SESI SENAI exportado do Figma em `ilustracoes/img/quadro-horarios/logo-sesi-senai.svg`) e aberto no `VisualizadorArquivo`, que ganhou `aoBaixar`.
- Rematrícula, fase 1 (`componentes/rematricula.tsx`): `CartaoEdital` (miniatura 73x64 #FFD9D2 com o edital em laranja, situação em Etiqueta, curso 14/20 Bold e turma 12/16), `CabecalhoEdital` (bloco na cor principal com curso 22/28, edital, aluno e `LinhaDoTempo` inversa recolhível), `SecaoUnidades`, `SecaoResponsaveis`, `SecaoContrato`, `SecaoFormaPagamento` (com `ResumoValores`), `DialogoExcluirRematricula` (Modal_Delete: Excluir #D41F1F e Cancelar) e `FolhaAjustes`. Dados e store em `telas/rematricula/dados.ts`.
- Rematrícula, fase 2 (`componentes/rematricula.tsx`): `PassosRematricula` (stepper de 4 círculos de 28 com traços de 4px), `BarraRematricula` (Cancelar, progresso rosa #F86EAB e Próximo cinza até liberar), `ResumoCargaHoraria` (faixa #F2F4F6 com as cargas, divisória e Total em R$), `LinhaGrupoUc` (contador N/N, azul quando completo), `CartaoUnidadeCurricular` (marcável, faixa Valor azul ou cinza, "Ver atividades" opcional) e `FolhaAtividades`. A seleção fica no store de `telas/rematricula/dados.ts` (`useWizardRematricula`, `salvarSelecao`, `reiniciarWizard`).
- Rematrícula, fase 3 (`componentes/rematricula.tsx`): `CartaoResponsavelFinanceiro` (avatar rosa, nome, CPF, lixeira em círculo de 40, controle de porcentagem e a linha Total em caixa cinza), `ControleProporcao` (barra rosa #F86EAB até o botão, trilha #FBDCEA com pontos roxos e pílula N%; é um input range de verdade, de 10 em 10, e desabilitado fica em rosa claro), `FolhaResponsaveis` (lista com seleção, aviso laranja e Salvar) e `ResumoCargaHoraria` com as linhas Porcentagem e **Você irá pagar**. Responsáveis e porcentagens ficam no store de `telas/rematricula/dados.ts` (`divisaoResponsaveis`, `salvarResponsaveis`, `definirPercentual`).
- Rematrícula, fase 4 (`componentes/rematricula.tsx`): `LinhaMetodoContrato` (linha com método, parcela e seta), `ListaMetodosPagamento` (Boleto, Pix e os cartões, com Meus cartões, logo SENAI e Novo cartão), `ResumoMetodoParcelas`, `CartaoParcelas` (tabela Parcela, Vencimento e Total por responsável) e `EnvioArquivoDesconto` (seletor de arquivo de verdade, formatos doc, docx, pdf, jpg, jpeg, png, zip, rar, xls e xlsx, 2 MB, e o aviso laranja da análise escolar). Os cartões salvos passaram a um store compartilhado (`telas/financeiro/cartoes.ts`) usado pelo Financeiro e pela Rematrícula.
- Rematrícula, fase 5 (`componentes/rematricula.tsx`): `DialogoCargaHoraria` (confirmação acima do limite, "Estou ciente" / "Cancelar"), `AvisoUcsPendentes` (faixa laranja) e `LinhaGrupoUc` com `desabilitado`; `FeedbackAtendimento` (central-ajuda-conversa) aceita `pergunta`, `maximo`, `rotuloMin`, `rotuloMax` e `placeholder`. `CartaoRegimePermanencia` (cartão de escolha única com título Bold, horário, "Período Completo", "Ver atividades" e faixa Valor azul quando marcado).
- Requerimentos, fase 1 (`componentes/requerimentos.tsx`): `IconeRequerimentos`, `CampoBuscaRequerimentos`, `CartaoRequerimento` (etiqueta + ID, caixa Contato/Solicitado em, Resultado da Solicitação, faixa rosa de mensagem nova), `AvisoBoletoVencido`, `CabecalhoRequerimento` (topo azul com ID copiável, linha do tempo, cartão Valor e abas Geral/Mensagens), `SecaoDetalhesSolicitacao`, `SecaoUcsSelecionadas`, `SecaoObservacao`, `SecaoAnexos`, `CabecalhoAtendimento`, `AnexoMensagem`, `FolhaTipoArquivo` e `FolhaCancelarRequerimento`; `CampoMensagem` ganhou `onAnexar`.
- Requerimentos, fase 2 (`componentes/requerimentos-novo.tsx`): `TituloInformacoesGerais`, `EtiquetaRequerimento`, `LinhaSelecaoRequerimento` (rótulo, etiqueta, valor e seta, cinza quando desabilitado), `CampoSuspenso` com `OpcaoSuspensa` e `NovoEmail`, `CaixaMarcar`, `AvisoTipo`, `BotaoInfoFormato`, `FolhaTiposRequerimento`, `FolhaMatriculas` e `TermoRequerimento` (recorte do termo da Rematrícula).
- Requerimentos, fase 3 (`componentes/requerimentos-servico.tsx`): `TituloServico`, `RotuloCampo`, `AvisoLaranja`, `CampoResponsavel`, `FolhaResponsavelUnico`, `LinhaUcsSelecionadas`, `CampoObservacao`, `CampoArquivo` (formatos e limite em MB validados), `RodapeValor` (UCs, valor total e aviso da cobrança), `AcordeaoPeriodo` e `CartaoMarcavel`.
- Requerimentos, fase 4 (`componentes/requerimentos-servico.tsx`): `CampoData`, `CampoTextoFlutuante`, `CampoLeituraFlutuante`, `GrupoRadio`, `AlertaVermelho`, `RodapeResumo` (dados escolhidos, "+07", Ver mais) e `CampoArquivosMultiplos`; `CampoSuspenso` ganhou `rotuloFlutuante` e `SecaoDetalhesSolicitacao` aceita linhas extras.
- Requerimentos, fase 5 (`componentes/requerimentos-novo.tsx`): `DialogoLimiteMensal` (círculo vermelho com X, texto de 12 e OK) e `DialogoProximosPassos` (ilustração, texto, pontos e Voltar / Próximo / Concluir). Variantes de conclusão: "Tudo certo por aqui!" (sem previsão), "Recebemos sua solicitação!" (Certificado Final) e "Agora é a nossa vez!".
