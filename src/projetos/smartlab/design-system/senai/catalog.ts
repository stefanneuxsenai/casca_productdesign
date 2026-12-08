// Catálogo da biblioteca oficial SENAI: junta o snapshot gerado (npm run ds:sync) com as divergências
// calculadas. É só dado: NÃO importa a biblioteca React (um teste de arquitetura garante).
// A Casca o recebe pelo registro src/design-system.ts, sempre sob demanda (import dinâmico).
import { buildDivergences } from './divergences.ts'
import { senaiComponents } from './generated/components.ts'
import { senaiFeatured } from './generated/featured.ts'
import { senaiFoundations } from './generated/foundations.ts'
import { senaiMeta } from './generated/meta.ts'
import type { SenaiCatalog } from './types.ts'

export const senaiCatalog: SenaiCatalog = {
  meta: senaiMeta,
  foundations: senaiFoundations,
  components: senaiComponents,
  featured: senaiFeatured,
  divergences: buildDivergences(senaiFoundations, senaiComponents, senaiMeta),
}

export type { SenaiCatalog, SenaiComponent, SenaiDivergence, SenaiFoundations, SenaiMeta, SenaiProp, DocSection, DataStatus } from './types.ts'
