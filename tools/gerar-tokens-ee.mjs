// Gera os tokens do Espaço do Estudante a partir do export oficial do Figma (src/projetos/espaco-do-estudante/tokensEE.json).
// Uso: node tools/gerar-tokens-ee.mjs   (ou: npm run tokens:ee)
// Escreve entre os marcadores `@tokens-ee:start` / `@tokens-ee:end`:
//   - design-system/educaui.css  → paletas, escala do perfil (--edu-p-*), papéis M3, feedback, números, tema escuro por perfil
//   - src/index.css              → tracking e peso de cada estilo da escala tipográfica (dentro do @theme)
//   - docs/design-system.md      → tabela de paletas
//   - design-system/tokens-ee.gerado.ts → paletas, temas e cores nomeadas usadas por index.ts e cores-figma.ts
// O export do Figma trunca os canais de cor (ex.: #199178 no lugar de #1A9278). Valores a ±1 de uma cor já usada no código
// (tools/tokens-ee-exatos.json) são trocados por essa cor; os demais ficam como no JSON. SCTEC não é gerado por enquanto.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const EE = path.join(raiz, 'src/projetos/espaco-do-estudante')
const DS = path.join(EE, 'design-system')
const lerTexto = (f) => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')
const d = JSON.parse(JSON.parse(lerTexto(path.join(EE, 'tokensEE.json'))))
const exatos = JSON.parse(lerTexto(path.join(raiz, 'tools/tokens-ee-exatos.json'))).map((h) => h.toUpperCase())

const canais = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
function cor(v) {
  const h = String(v).toUpperCase()
  if (h.length !== 7) return h
  const c = canais(h)
  const igual = exatos.find((e) => canais(e).every((x, i) => Math.abs(x - c[i]) <= 1))
  return igual ?? h
}
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').toLowerCase()
const palavras = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase())

// ── paletas (COLORS <prime>/Light) ──
const paletas = {}
const extrasPaleta = {}
for (const [k, v] of Object.entries(d.cOLORSPrime.light)) {
  const m = k.match(/^palettes([A-Za-z]+?)(\d+)$/)
  if (m) { (paletas[kebab(m[1])] ??= {})[Number(m[2])] = cor(v); continue }
  if (/SCTEC/.test(k)) continue
  extrasPaleta[kebab(k)] = /^opacity/.test(k) ? String(v).toUpperCase() : cor(v)
}
const tom = (fam, n) => paletas[fam][n]
const porHex = new Map()
for (const [fam, tons] of Object.entries(paletas)) for (const [n, h] of Object.entries(tons)) { if (!porHex.has(h)) porHex.set(h, []); porHex.get(h).push([fam, Number(n)]) }
const ref = (h, fam) => {
  const lista = porHex.get(h)
  if (!lista) return h
  const [f, n] = lista.find(([x]) => x === fam) ?? lista[0]
  return `var(--edu-pal-${f}-${n})`
}

// ── temas (um por perfil de curso) ──
// Ajustes confirmados no app real (referencias/app-redesign-develop, variables.dart), que divergem do export:
// no escuro, Background = Grey Cool 1000 e Outline Variant = Grey Cool 800, em todos os perfis.
const ajustesEscuro = { schemesBackground: '#15161F', schemesOutlineVariant: '#3A3B43' }
for (const [k, s] of Object.entries(d.m3)) if (/^dark/.test(k)) Object.assign(s, ajustesEscuro)
const lm = d.m3.lightMode
const dm = d.m3.darkMode
const temas = [
  { id: null, nome: 'Padrão', fam: 'blue', claro: [d.md1PadrO.light, lm], escuro: [d.md1PadrO.dark, dm] },
  { id: 'aprendizagem', nome: 'Aprendizagem Industrial', fam: 'amber', claro: [d.m3.lightAprendizagem], escuro: [d.m3.darkAprendizagem] },
  { id: 'profissionais', nome: 'Cursos Profissionais', fam: 'lavender', claro: [d.m3.lightProfissionais], escuro: [d.m3.darkProfissionais] },
  { id: 'unisenai', nome: 'Uni Senai', fam: 'blue-baby', claro: [d.m3.lightUnisenai], escuro: [d.m3.darkUnisenai] },
  { id: 'tecnico', nome: 'Técnico', fam: 'aqua', claro: [d.md6Tecnico.light, lm], escuro: [d.md6Tecnico.dark, dm], realce: ['aqua', 600] },
  { id: 'corporativa', nome: 'Educação Corporativa', fam: 'blue-baby', claro: [d.md7Corporativa.light, lm], escuro: [d.md7Corporativa.dark, dm], realce: ['blue-baby', 600] },
  { id: 'responsavel', nome: 'Responsável', fam: 'aqua', claro: [d.m3.lightResponsVel], escuro: [d.m3.darkResposVel] },
]
const papel = (sets, chave) => { for (const s of sets) if (s[chave] !== undefined) return cor(s[chave]); return undefined }
const escala = { 100: 'schemesPrimaryFixed', 200: 'schemesInversePrimary', 300: 'schemesPrimaryFixedDim', 500: 'schemesSurfacePrimaryTint', 600: 'schemesPrimary', 700: 'schemesPrimaryContainer', 800: 'schemesOnPrimaryFixedVariant', 1000: 'schemesOnPrimaryFixed' }
const escalaDe = (t, sets) => {
  const o = {}
  for (const [n, chave] of Object.entries(escala)) o[n] = papel(sets, chave)
  o[400] = tom(t.fam, 400)
  o[900] = tom(t.fam, 900)
  return o
}
for (const t of temas) { t.p = escalaDe(t, t.claro); t.pEscuro = escalaDe(t, t.escuro) }

// ── papéis M3, feedback, extras, opacidades e camadas de estado ──
const chavesTema = Object.keys(lm).filter((k) => /^(schemes|feedback|extras|opacity|stateLayers)/.test(k)).sort()
const nomeVar = (k) => `--edu-${k.startsWith('schemes') ? 'm3-' + kebab(k.slice(7)) : kebab(k)}`
const linhasPapeis = (sets, base) => chavesTema.map((k) => {
  const v = papel(sets, k)
  if (v === undefined) return null
  const b = base ? papel(base, k) : undefined
  return v === b ? null : `${nomeVar(k)}: ${/^#[0-9A-F]{6}$/.test(v) ? ref(v) : v};`
}).filter(Boolean)

// ── números (espaçamento, raio, larguras de modal) ──
const numeros = { ...d.numbers.mode1 }
const nomeNum = (k) => ({ sMWidth: 'modal-sm-width', mDWidth: 'modal-md-width', lGWidth: 'modal-lg-width' }[k] ?? kebab(k))
const linhasNumeros = [
  ...Object.entries(numeros).map(([k, v]) => `--edu-${nomeNum(k)}: ${v}px;`),
  ...Object.entries(d.modal.mode1).map(([k, v]) => `--edu-${nomeNum(k)}: ${v}px;`),
]

// ── CSS do educaui.css ──
const L = []
L.push('/* Paletas (COLORS): --edu-pal-<família>-<100…1000>. */')
const pal = Object.entries(paletas).map(([fam, tons]) => Object.entries(tons).sort((a, b) => a[0] - b[0]).map(([n, h]) => `--edu-pal-${fam}-${n}: ${h};`).join(' '))
L.push('html.ds-educaui {', ...pal.map((l) => '  ' + l), '  ' + Object.entries(extrasPaleta).map(([k, v]) => `--edu-${k}: ${v};`).join(' '), '}')
const linhasEscala = (p, fam) => Object.entries(p).sort((a, b) => a[0] - b[0]).map(([n, h]) => `--edu-p-${n}: ${ref(h, fam)};`).join(' ')
const base = temas[0]
L.push('', '/* Perfil Padrão: escala --edu-p-* (Primary = 600), papéis M3 do modo claro, feedback, extras, opacidades e números. */')
L.push('html.ds-educaui {', '  ' + linhasEscala(base.p, base.fam), '  --edu-realce: var(--edu-p-600); --edu-ava: var(--edu-p-500);')
L.push(...linhasPapeis([lm]).map((l) => '  ' + l))
L.push(...linhasNumeros.map((l) => '  ' + l))
// Elevação M3 do app real (shadows.dart, m3ElevationLight1…5 / m3ElevationDark1…5): o JSON não traz sombras.
const elevacao = {
  claro: ['0 1px 3px 1px rgb(0 0 0 / 0.15), 0 1px 2px 0 rgb(0 0 0 / 0.3)', '0 2px 6px 2px rgb(0 0 0 / 0.15), 0 1px 2px 0 rgb(0 0 0 / 0.3)', '0 1px 3px 0 rgb(0 0 0 / 0.3), 0 4px 8px 3px rgb(0 0 0 / 0.15)', '0 6px 10px 4px rgb(0 0 0 / 0.15)', '0 12px 16px 6px rgb(0 0 0 / 0.1)'],
  escuro: ['0 1px 2px 0 rgb(0 0 0 / 0.3), 0 1px 3px 1px rgb(0 0 0 / 0.15)', '0 1px 2px 0 rgb(0 0 0 / 0.3), 0 2px 6px 2px rgb(0 0 0 / 0.15)', '0 1px 3px 0 rgb(0 0 0 / 0.3), 0 4px 8px 3px rgb(0 0 0 / 0.15)', '0 2px 3px 0 rgb(0 0 0 / 0.3), 0 6px 10px 4px rgb(0 0 0 / 0.15)', '0 4px 4px 0 rgb(0 0 0 / 0.3), 0 8px 12px 6px rgb(0 0 0 / 0.15)'],
}
L.push(...elevacao.claro.map((s, i) => `  --edu-elevacao-${i + 1}: ${s};`), '}')
for (const t of temas.slice(1)) {
  L.push('', `/* ${t.nome} (claro) */`)
  const r = t.realce ? `--edu-realce: ${ref(tom(...t.realce), t.fam)};` : ''
  L.push(`html.ds-educaui[data-tema="${t.id}"] {`, '  ' + linhasEscala(t.p, t.fam), `  ${r} --edu-ava: var(--edu-realce);`.replace('  ', '  '))
  L.push(...linhasPapeis(t.claro, [lm]).map((l) => '  ' + l), '}')
}
L.push('', '/* Modo escuro: papéis M3 do JSON (Dark_*). Nos perfis, só Tint (500), Primary (600) e Container (700) mudam; o resto da escala segue a do claro. */')
L.push('html.ds-educaui.dark {', ...linhasPapeis([dm], [lm]).map((l) => '  ' + l), ...elevacao.escuro.map((s, i) => `  --edu-elevacao-${i + 1}: ${s};`), '}')
for (const t of temas) {
  const mudou = [500, 600, 700].filter((n) => t.pEscuro[n] !== t.p[n]).map((n) => `--edu-p-${n}: ${ref(t.pEscuro[n], t.fam)};`)
  const papeis = linhasPapeis(t.escuro, [dm])
  if (!mudou.length && !papeis.length) continue
  L.push(`html.ds-educaui.dark${t.id ? `[data-tema="${t.id}"]` : ':not([data-tema])'} {`, ...(mudou.length ? ['  ' + mudou.join(' ')] : []), ...papeis.map((l) => '  ' + l), '}')
}
const cssTokens = L.join('\n')

// ── tipografia (index.css, dentro do @theme) ──
const estilos = { displayLarge: 'display-lg', displayMedium: 'display-md', displaySmall: 'display-sm', headlineLarge: 'headline-lg', headlineMedium: 'headline-md', headlineSmall: 'headline-sm', titleLarge: 'title-lg', titleMedium: 'title-md', titleSmall: 'title-sm', bodyLarge: 'body-lg', bodyMedium: 'body-md', bodySmall: 'body-sm', labelExtraLarge: 'label-xl', labelLarge: 'label-lg', labelMedium: 'label-md', labelSmall: 'label-sm' }
const peso = (n) => ({ Regular: 400, Medium: 500, SemiBold: 600, Bold: 600 }[n] ?? 400)
const ts = d.typescale.baseline
const T = ['/* Tracking e peso por estilo (Typescale/Baseline). Label …--weight-prominent = peso do texto em destaque (Weight Prominent). */']
for (const [k, u] of Object.entries(estilos)) {
  const tr = ts[`${k}Tracking`]
  T.push(`--text-${u}--letter-spacing: ${tr === 0 ? '0' : tr + 'px'};`, `--text-${u}--font-weight: ${peso(ts[`${k}Weight`])};`)
  if (ts[`${k}WeightProminent`]) T.push(`--edu-text-${u}--weight-prominent: ${peso(ts[`${k}WeightProminent`])};`)
}
// Estilo extra do app real (styles.dart, "xsmall"): legendas e eventos do calendário.
T.push('--text-xsmall: 0.625rem;', '--text-xsmall--line-height: 0.75rem;', '--text-xsmall--letter-spacing: 0.4px;', '--text-xsmall--font-weight: 400;')
const cssTipografia = T.map((l, i) => (i ? '    ' : '    ') + l).join('\n')

// ── TS gerado ──
const rotulos = { blue: 'Azul (primária)', red: 'Erro (vermelho)', green: 'Sucesso (verde)', amber: 'Atenção (âmbar)', aqua: 'Aqua', 'grey-cool': 'Neutros (cinza frio)', 'grey-warm': 'Cinza quente', 'blue-baby': 'Azul bebê', lavender: 'Lavanda', terracota: 'Terracota', pink: 'Rosa', orchid: 'Orquídea', yellow: 'Amarelo', orange: 'Laranja' }
const ordem = ['blue', 'red', 'green', 'amber', 'aqua', 'grey-cool', 'blue-baby', 'lavender', 'terracota', 'pink', 'orchid', 'yellow', 'orange', 'grey-warm']
const escalasTs = ordem.filter((f) => paletas[f]).map((f) => ({ nome: rotulos[f], familia: f, tons: Array.from({ length: 10 }, (_, i) => tom(f, (i + 1) * 100)) }))
const temasTs = temas.map((t) => ({ ...(t.id ? { id: t.id } : {}), nome: t.nome, cor: t.p[600], corEscura: t.pEscuro[600] }))
const nomeCor = (k) => (k.startsWith('feedback') ? 'Feedback/' : '') + palavras(k.replace(/^(schemes|feedback)/, ''))
const coresTs = (sets, sufixo) => chavesTema.filter((k) => /^(schemes|feedback)/.test(k)).map((k) => ({ name: nomeCor(k) + sufixo, value: papel(sets, k) })).filter((c) => /^#[0-9A-F]{6}$/.test(c.value ?? ''))
const nomeadas = [...coresTs([lm], ''), ...coresTs([dm], ' (escuro)')]
const ts_ = `// GERADO por tools/gerar-tokens-ee.mjs a partir de ../tokensEE.json. Não edite à mão: rode \`npm run tokens:ee\`.
export const escalasEE: { nome: string; familia: string; tons: string[] }[] = ${JSON.stringify(escalasTs, null, 2)}
export const temasEE: { id?: string; nome: string; cor: string; corEscura: string }[] = ${JSON.stringify(temasTs, null, 2)}
export const coresFigmaEE: { name: string; value: string }[] = ${JSON.stringify(nomeadas, null, 2)}
`

// ── doc ──
const docTabela = ['| Família | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 |', '|---|---|---|---|---|---|---|---|---|---|---|', ...escalasTs.map((e) => `| ${e.nome} (\`--edu-pal-${e.familia}-*\`) | ${e.tons.join(' | ')} |`)].join('\n')

// ── escrita entre marcadores ──
function injeta(arquivo, bloco, abre, fecha) {
  const f = path.resolve(arquivo)
  const t = lerTexto(f)
  const i = t.indexOf(abre)
  const j = t.indexOf(fecha)
  if (i < 0 || j < 0 || j < i) throw new Error(`Marcadores não encontrados em ${f}`)
  const fimLinha = t.indexOf('\n', i)
  const novo = t.slice(0, fimLinha + 1) + bloco + '\n' + t.slice(j)
  if (novo !== t) fs.writeFileSync(f, novo, 'utf8')
}
injeta(path.join(DS, 'educaui.css'), cssTokens, '/* @tokens-ee:start', '/* @tokens-ee:end')
injeta(path.join(raiz, 'src/index.css'), cssTipografia, '/* @tokens-ee:start', '/* @tokens-ee:end')
injeta(path.join(EE, 'docs/design-system.md'), docTabela, '<!-- @tokens-ee:paletas:start', '<!-- @tokens-ee:paletas:end')
fs.writeFileSync(path.join(DS, 'tokens-ee.gerado.ts'), ts_, 'utf8')
console.log(`ok: ${Object.keys(paletas).length} paletas, ${temas.length} temas, ${chavesTema.length} papéis, ${nomeadas.length} cores nomeadas`)
