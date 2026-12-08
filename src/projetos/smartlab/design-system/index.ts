// Design System do SMARTLAB: composições próprias do projeto (reconstruídas da homologação) e a biblioteca oficial
// SENAI (design-system-senai-react), documentada a partir das fontes públicas. As telas do SMARTLAB usam CSS próprio
// (sem classe de tema), então não há `classe`: a vitrine lê cores, tipografia e raios dos dados do tema SENAI
// (./senai/generated/foundations.ts) e das cores que as telas usam. Composições em ./composicoes.ts.
import type { DesignSystemProjeto } from '../../tipos'
import { composicoesSmartlab } from './composicoes'
import { senaiFoundations as base } from './senai/generated/foundations'
// Total do catálogo gerado (./senai/generated/components.ts, 358 KB). Fica fora deste arquivo para a vitrine carregar o catálogo só sob demanda; atualize ao rodar o ds:sync.
const COMPONENTES_SENAI = 58
const NOMES_TAMANHO: Record<string, string> = { xxxs: 'XXXS', xxs: 'XXS', xs: 'XS', s: 'S', m: 'M', l: 'L', xl: 'XL', xxl: 'XXL', xxxl: 'XXXL', '4xl': '4XL' }
export const designSystemSmartlab: DesignSystemProjeto = {
  nome: 'SMARTLAB · componentes e fundamentos',
  fonte: 'Open Sans',
  fonteCss: "'Open Sans', system-ui, sans-serif",
  descricao: 'Consulta do Design System do SMARTLAB. A biblioteca oficial SENAI é documentada a partir das fontes públicas (Zeroheight, Storybook e pacote), com a origem e o status de cada informação. As composições do SMARTLAB aparecem à parte, lidas do código do projeto.',
  base: 'Composições próprias em CSS (prefixo smartlab-) e, como referência, a biblioteca oficial SENAI (design-system-senai-react)',
  catalogoProprio: {
    biblioteca: { numero: COMPONENTES_SENAI, rotulo: 'componentes da biblioteca SENAI' },
    proprios: { numero: composicoesSmartlab.length, rotulo: 'composições do SMARTLAB' },
  },
  referencias: [
    { rotulo: 'SENAI · Zeroheight', url: 'https://zeroheight.com/5ff6f5b91' },
    { rotulo: 'SENAI · Storybook', url: 'https://storage.googleapis.com/prd-ux-desing-system' },
    { rotulo: 'SENAI · pacote npm', url: 'https://www.npmjs.com/package/design-system-senai-react' },
  ],
  // Escalas do tema SENAI (primary, secondary, danger, success, warning... e as camadas translúcidas).
  escalas: base.colors.scales.map((escala) => ({ nome: escala.id, tons: escala.steps.map((tom) => tom.value) })),
  // Cores semânticas: as duas da identidade SENAI e as que as telas do SMARTLAB usam, com a função de cada uma.
  tokens: [
    { name: 'Principal (identidade SENAI)', use: 'Azul da marca; destaque do perfil Docente', valor: '#164194' },
    { name: 'Secundária (identidade SENAI)', use: 'Laranja da marca; ações e progresso', valor: '#E84910' },
    { name: 'Destaque do Estudante', use: 'Perfil Estudante, abas e item atual (primary 700)', valor: '#BF340F' },
    { name: 'Destaque escuro', use: 'Item atual de listas e títulos de destaque (primary 800)', valor: '#982B14' },
    { name: 'Link e unidade', use: 'Unidade, turma e links (#0052B3)', valor: '#0052B3' },
    { name: 'Texto principal', use: 'Títulos e corpo do texto', valor: '#22272A' },
    { name: 'Texto secundário', use: 'Legendas e apoio', valor: '#617379' },
    { name: 'Borda', use: 'Contorno de cartões, campos e cabeçalho', valor: '#E4E8E9' },
    { name: 'Erro', use: 'Ocorrências e alertas', valor: '#C11414' },
    { name: 'Sucesso', use: 'Conclusão e conexão ativa', valor: '#1F8A4C' },
  ],
  notaTokens: 'Cores fixas das telas do SMARTLAB (CSS próprio, sem variáveis de tema). A identidade SENAI vem do pacote; as demais foram medidas na homologação.',
  tipografia: base.typography.themeSizes.map((tamanho): [string, string] => [NOMES_TAMANHO[tamanho.key] ?? tamanho.key, `${tamanho.fontSize} / ${tamanho.lineHeight}`]),
  raios: base.radii.items.map((raio) => ({ rotulo: raio.key, valor: raio.value })),
  notaEspacamento: `Escala de espaçamento do tema SENAI: ${base.spacing.scale.items.map((item) => `${item.key} ${item.value}`).join(', ')}.`,
}
