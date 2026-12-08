// Tipos do catálogo de dados da biblioteca oficial SENAI (Design System). Só dados: este módulo e os
// arquivos de dados não importam a biblioteca React (testes/architecture e senai-catalog garantem).
// Cada dado traz o status da evidência e as fontes (ids de `SenaiMeta.sources`).

/** Situação da evidência de um dado. */
export type DataStatus = 'documentado' | 'codigo' | 'inferido' | 'desconhecido'

export type SourceKind = 'zeroheight' | 'storybook' | 'npm' | 'figma'
export type CatalogSource = { id: string; kind: SourceKind; label: string; url?: string }

export type SenaiMeta = {
  /** Data da extração (AAAA-MM-DD). */
  extractedAt: string
  generator: { script: string; command: string; referenceVersion: string }
  package: { name: string; version: string; publishedAt: string }
  /** Última versão listada na página "Versões e atualizações" do Zeroheight. */
  changelog?: { latest: string; date: string; source: string }
  /** Resultado de cada fonte consultada na extração. */
  sourceStatus: { id: string; label: string; ok: boolean }[]
  zeroheight: { name: string; baseUrl: string; updatedAt: string }
  storybook: {
    baseUrl: string
    /** Cabeçalho Last-Modified do index.json publicado. */
    indexLastModified?: string
    /** O Storybook não declara a versão do pacote; esta marca só compara datas de publicação. */
    sameDayAsPackage: boolean
    note: string
  }
  figma: { library: string; libraryId?: number; readmeUrl?: string }
  sources: CatalogSource[]
}

export type TokenEntry = { key: string; value: string }
export type Tokens = { status: DataStatus; sources: string[]; items: TokenEntry[] }
export type DocNote = { text: string; sources: string[] }

export type ColorScale = { id: string; steps: TokenEntry[] }
export type TextStyleToken = { group: string; name: string; weightName: string; family: string; fontSize: string; lineHeight: string; fontWeight: string; letterSpacing: string }
export type ElevationToken = { group: string; name: string; css: string }
export type FontFace = { family: string; weight?: string; host: string }
export type GridArtboard = { name: string; width: number; height: number }

export type SectionRole = 'estados' | 'tamanhos' | 'variantes' | 'responsivo' | 'acessibilidade' | 'tema-escuro' | 'diferencas-figma' | 'uso' | 'especificacoes' | 'configuracao' | 'geral'
export type DocTable = { header: string[]; rows: string[][] }
export type DocSection = { heading: string; role: SectionRole; tab?: string; paragraphs: string[]; bullets: string[]; tables: DocTable[] }

export type SenaiFoundations = {
  colors: {
    scales: ColorScale[]
    scalesStatus: DataStatus
    gradients: TokenEntry[]
    documented: { name: string; value: string; statement: string }[]
    sources: string[]
  }
  typography: {
    textStyles: TextStyleToken[]
    textStylesStatus: DataStatus
    themeFamilies: Tokens
    themeSizes: { key: string; fontSize: string; lineHeight: string }[]
    themeSizesStatus: DataStatus
    themeWeights: Tokens
    fontFaces: FontFace[]
    documentedFamily: DocNote
    downloads: string[]
    sources: string[]
  }
  spacing: { scale: Tokens; doc: DocNote }
  radii: Tokens
  borderWidths: Tokens
  breakpoints: Tokens
  elevation: { items: ElevationToken[]; status: DataStatus; sources: string[] }
  grids: { items: GridArtboard[]; doc: DocNote; detailsStatus: DataStatus; sources: string[] }
  icons: { sections: DocSection[]; sources: string[] }
  visualStyle: { sections: DocSection[]; sources: string[] }
}

export type SenaiProp = { name: string; type: string; optional: boolean; options?: string[]; description?: string; default?: string }
export type StoryRef = { id: string; name: string }
export type StorybookTitle = { title: string; docsId?: string; stories: StoryRef[] }
/** `inherits`: tipos externos dos quais as props herdam (atributos nativos do React etc.), que o snapshot não expande. */
export type ReactExport = { name: string; propsType?: string; props: SenaiProp[]; resolved: boolean; inherits: string[] }

export type SenaiComponent = {
  /** Sempre `senai-<nome>`: o prefixo evita colisão com composições do SMARTLAB e com a Casca. */
  id: string
  name: string
  /** Frase de apresentação da página oficial (Zeroheight), quando existe. */
  summary?: string
  presence: { zeroheight: boolean; storybook: boolean; react: boolean }
  /** Documentação só descritiva (sem componente próprio), como a visão geral de Textfield. */
  overviewOnly?: boolean
  zeroheight?: { uid: string; pageId: number; url: string; tabs: string[]; headings: string[] }
  /** `match`: 'pagina' = a página oficial incorpora as stories; 'nome' = ligação inferida pelo nome. */
  storybook?: { match: 'pagina' | 'nome'; titles: StorybookTitle[] }
  react?: { match: 'storybook' | 'nome' | 'manual' | 'nenhum'; exports: ReactExport[] }
  docProps: { group: string; props: SenaiProp[] }[]
  sections: DocSection[]
  /** Comparação indicativa entre props do código e da tabela do Zeroheight (só quando há uma tabela e um export). */
  propsCheck?: { onlyInCode: string[]; onlyInDocs: string[]; inherits: string[] }
  sources: string[]
}

export type SenaiDivergence = {
  id: string
  topic: 'cor' | 'tipografia' | 'componente' | 'documentacao' | 'exemplos'
  title: string
  /** Toda divergência nasce pendente: a escolha entre as fontes é da equipe, não do catálogo. */
  status: 'pendente'
  claims: { source: string; says: string }[]
  /** Ids dos componentes (senai-*) ou 'fundacoes' afetados. */
  affects?: string[]
  note?: string
}

export type SenaiCatalog = {
  meta: SenaiMeta
  foundations: SenaiFoundations
  components: SenaiComponent[]
  /** Ids dos componentes pedidos como prioridade pela equipe (Button, Header, Card...). */
  featured: string[]
  divergences: SenaiDivergence[]
}
