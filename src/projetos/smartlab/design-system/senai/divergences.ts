// Divergências entre as fontes oficiais (Zeroheight, Figma, Storybook e pacote). Cada afirmação sai dos
// dados do snapshot, nunca de texto escrito à mão, e toda divergência nasce "pendente": o catálogo
// registra o conflito e NÃO escolhe um lado. Sem imports da biblioteca React.
import type { SenaiComponent, SenaiDivergence, SenaiFoundations, SenaiMeta } from './types.ts'

const find = (components: SenaiComponent[], id: string) => components.find((component) => component.id === id)
const stepOf = (foundations: SenaiFoundations, scale: string, key: string) => foundations.colors.scales.find((item) => item.id === scale)?.steps.find((step) => step.key === key)?.value
const sectionText = (component: SenaiComponent | undefined, role: string) => (component?.sections ?? []).filter((section) => section.role === role).flatMap((section) => [...section.paragraphs, ...section.bullets])
const pageSource = (component: SenaiComponent | undefined) => component?.sources.find((source) => source.startsWith('zh:')) ?? 'zh:guia'

export function buildDivergences(foundations: SenaiFoundations, components: SenaiComponent[], meta: SenaiMeta): SenaiDivergence[] {
  const list: SenaiDivergence[] = []
  const colorSource = foundations.colors.sources.find((source) => source.startsWith('zh:')) ?? 'zh:guia'
  const typographySource = foundations.typography.documentedFamily.sources[0]
  const tokensSource = foundations.elevation.sources.find((source) => source !== foundations.typography.documentedFamily.sources[0]) ?? 'zh:guia'

  // 1. Cor primária.
  const [firstColor, secondColor] = foundations.colors.documented
  if (firstColor && secondColor) {
    const input = find(components, 'senai-text-input')
    const focus = sectionText(input, 'diferencas-figma').map((text) => text.match(/Primary 800 \((#[0-9A-Fa-f]{6})\)/)).find(Boolean)
    list.push({
      id: 'cor-primaria', topic: 'cor', status: 'pendente', affects: ['fundacoes'],
      title: 'Qual é a cor primária: azul ou laranja?',
      claims: [
        { source: colorSource, says: `A página Colors chama o azul ${firstColor.value} de cor ${firstColor.name} e o laranja ${secondColor.value} de cor ${secondColor.name}.` },
        { source: 'npm:theme', says: `No tema do pacote, colors.primary é a escala laranja (600 = ${stepOf(foundations, 'primary', '600')}) e colors.secondary é a escala azul (900 = ${stepOf(foundations, 'secondary', '900')}).` },
        ...(focus ? [{ source: pageSource(input), says: `A página Text Input descreve o foco em "Primary 800 (${focus[1]})", valor da escala laranja do tema (primary.800 = ${stepOf(foundations, 'primary', '800')}).` }] : []),
      ],
      note: 'Nenhum lado foi escolhido. As escalas são exibidas com os nomes do código (primary, secondary), sem rótulo de marca.',
    })
  }

  // 2. Tipografia de títulos.
  const styles = foundations.typography.textStyles
  const neo = styles.filter((style) => /Neo Sans/i.test(style.family))
  const open = styles.filter((style) => /Open Sans/i.test(style.family))
  const faces = foundations.typography.fontFaces.filter((face) => /Neo Sans/i.test(face.family))
  const heading = foundations.typography.themeFamilies.items.find((item) => item.key === 'heading')?.value
  list.push({
    id: 'tipografia-titulos', topic: 'tipografia', status: 'pendente', affects: ['fundacoes'],
    title: 'Fonte de títulos: Open Sans ou Neo Sans Pro?',
    claims: [
      { source: typographySource, says: foundations.typography.documentedFamily.text || 'A página Typography não declara a família no texto.' },
      { source: tokensSource, says: `Nos tokens, ${neo.length} estilos (Title e Heading) usam Neo Sans Pro e ${open.length} estilos (Body) usam Open Sans.` },
      { source: 'npm:theme', says: `No tema do pacote, fontFamily.heading = ${heading ?? 'não encontrado'}.` },
      { source: 'npm:css', says: `O CSS do tema declara ${faces.length} @font-face de Neo Sans Pro (${faces.map((face) => face.weight ?? 'regular').join(' e ')}), servidos por ${[...new Set(faces.map((face) => face.host))].join(', ')}. Os estilos de peso 500 não têm arquivo correspondente.` },
      { source: tokensSource, says: `Pesos: no tema, fontWeights.medium = ${foundations.typography.themeWeights.items.find((item) => item.key === 'medium')?.value}; nos tokens, os estilos medium de Body usam ${[...new Set(styles.filter((style) => style.group === 'Body' && style.weightName === 'medium').map((style) => style.fontWeight))].join(', ')} e os de Title e Heading usam ${[...new Set(styles.filter((style) => style.group !== 'Body' && style.weightName === 'medium').map((style) => style.fontWeight))].join(', ')}.` },
      { source: foundations.typography.sources.find((source) => !['npm:theme', 'npm:css', typographySource, tokensSource].includes(source)) ?? 'zh:guia', says: `Arquivos de fonte oferecidos nos Downloads: ${foundations.typography.downloads.join(', ') || 'nenhum'}. Não há arquivo de Neo Sans Pro.` },
    ],
    note: 'Nenhuma fonte foi escolhida e nenhuma é carregada pela Casca para a vitrine. Os estilos são exibidos como valores, não como amostra tipográfica.',
  })

  // 3. Altura do Button: Figma x código.
  const button = find(components, 'senai-button')
  const heightNote = sectionText(button, 'tamanhos').find((text) => /^Nota:/.test(text))
  if (button && heightNote) list.push({
    id: 'button-altura', topic: 'componente', status: 'pendente', affects: ['senai-button'],
    title: 'Altura do Button: Figma x código',
    claims: [{ source: pageSource(button), says: heightNote }],
    note: 'A própria página registra a diferença. O catálogo mostra os dois valores.',
  })

  // 4. Tamanho padrão do Icon.
  const iconSize = foundations.icons.sections.flatMap((section) => [...section.paragraphs, ...section.bullets]).find((text) => /padr[aã]o ainda [ée] 50/i.test(text))
  if (iconSize) list.push({
    id: 'icone-tamanho', topic: 'documentacao', status: 'pendente', affects: ['senai-icons'],
    title: 'Tamanho padrão do Icon: 24 (Figma) x 50 (versão publicada)',
    claims: [{ source: foundations.icons.sources[0], says: iconSize }],
  })

  // 5. Changelog defasado.
  if (meta.changelog) list.push({
    id: 'changelog-defasado', topic: 'documentacao', status: 'pendente', affects: ['fundacoes'],
    title: 'Histórico de versões do Zeroheight x versão do pacote',
    claims: [
      { source: meta.changelog.source, says: `A página Versões e atualizações lista como última a ${meta.changelog.latest} (${meta.changelog.date}).` },
      { source: 'npm:theme', says: `O pacote está na versão ${meta.package.version}, publicada em ${meta.package.publishedAt}.` },
    ],
  })

  // 6. Correções prometidas para a "próxima versão".
  const upcoming = components.map((component) => ({ component, sections: component.sections.filter((section) => [...section.paragraphs, ...section.bullets, ...section.tables.flatMap((table) => table.rows.flat())].some((text) => /pr[óo]xima vers[ãa]o/i.test(text))) })).filter((item) => item.sections.length)
  if (upcoming.length) list.push({
    id: 'proxima-versao', topic: 'documentacao', status: 'pendente', affects: upcoming.map((item) => item.component.id),
    title: `Correções documentadas para a "próxima versão" (${upcoming.length} componentes)`,
    claims: upcoming.map((item) => ({ source: pageSource(item.component), says: `${item.component.name}: ${item.sections.map((section) => section.heading).join('; ')}.` })),
    note: 'Quando a página descreve o comportamento da versão atual e o da próxima, vale o da versão extraída (' + meta.package.version + ').',
  })

  // 7. Storybook sem versão declarada.
  list.push({
    id: 'storybook-versao', topic: 'exemplos', status: 'pendente', affects: ['fundacoes'],
    title: 'O Storybook não declara a versão do pacote',
    claims: [{ source: 'sb:index', says: `${meta.storybook.note} Publicação do índice: ${meta.storybook.indexLastModified ?? 'sem data'}; ${meta.storybook.sameDayAsPackage ? 'mesmo dia' : 'dia diferente'} da publicação do pacote (${meta.package.publishedAt}).` }],
  })

  // 8. Componentes sem correspondência completa.
  const onlyStorybook = components.filter((component) => !component.presence.zeroheight)
  const noPackage = components.filter((component) => !component.presence.react)
  const orphan = find(components, 'senai-card-removed')
  list.push({
    id: 'cobertura-fontes', topic: 'componente', status: 'pendente', affects: [...new Set([...onlyStorybook, ...noPackage].map((component) => component.id))],
    title: 'Componentes que não existem nas três fontes',
    claims: [
      { source: 'sb:index', says: `${onlyStorybook.length} grupos do Storybook não têm página no Zeroheight: ${onlyStorybook.map((component) => component.name).join(', ')}.` },
      { source: 'npm:types', says: `${noPackage.length} itens não têm export correspondente no pacote: ${noPackage.map((component) => component.name).join(', ')}.` },
      ...(orphan ? [{ source: 'sb:index', says: `O grupo "${orphan.storybook?.titles[0]?.title}" está publicado no Storybook, mas sem página e sem export.` }] : []),
    ],
  })

  // 9. Ligações inferidas pelo nome.
  // Grupos só do Storybook ligam ao Storybook por definição; o que se infere é a página do Zeroheight ou o export.
  const inferredStory = (component: SenaiComponent) => component.presence.zeroheight && component.storybook?.match === 'nome'
  const inferred = components.filter((component) => component.react?.match === 'nome' || component.react?.match === 'manual' || inferredStory(component))
  list.push({
    id: 'ligacoes-inferidas', topic: 'componente', status: 'pendente', affects: inferred.map((component) => component.id),
    title: `Ligações entre fontes inferidas (${inferred.length})`,
    claims: inferred.map((component) => ({ source: component.sources[0] ?? 'zh:guia', says: `${component.name}: ${[inferredStory(component) ? 'grupo do Storybook ligado pelo nome da página' : '', component.react?.match === 'nome' ? `export do pacote ligado pelo nome (${component.react.exports.map((item) => item.name).join(', ')})` : '', component.react?.match === 'manual' ? `export do pacote ligado manualmente (${component.react.exports.map((item) => item.name).join(', ')})` : ''].filter(Boolean).join('; ')}.` })),
    note: 'São correspondências deduzidas, não declaradas pelas fontes. A interface as marca como inferidas.',
  })

  return list
}
