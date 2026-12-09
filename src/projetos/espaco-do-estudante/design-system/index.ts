// Design System do Espaço do Estudante: EducaUI (Figma "EducaUI - Design System", coleção M3, Light e Dark).
// Os estilos ficam em ./educaui.css (classe ds-educaui no <html> do protótipo) e os ícones próprios em ./icones.
// A vitrine da casca (menu Design System) lê estes dados. Documentação completa: ../docs/design-system.md.
import type { DesignSystemProjeto } from '../../tipos'
import { coresFigmaEducaUI } from './cores-figma'
import { escalasEE, temasEE } from './tokens-ee.gerado'

export const educaUI: DesignSystemProjeto = {
  nome: 'EducaUI',
  classe: 'ds-educaui',
  figma: 'https://www.figma.com/design/qmgrSQPA0ZvIhykZNkmYm8/EducaUI---Design-System',
  fonte: 'Roboto',
  descricao: 'Material 3 adaptado para SESI/SENAI: tokens Light e Dark, botões em pílula, campos com contorno Outline Variant, ícones Material Symbols e ícones próprios do arquivo.',
  documentacao: 'src/projetos/espaco-do-estudante/docs/design-system.md',
  base: 'Material 3 (componentes e diretrizes em m3.material.io), adaptado no Figma EducaUI, com ícones Material Symbols',
  referencias: [
    { rotulo: 'Material 3 · componentes', url: 'https://m3.material.io/components' },
    { rotulo: 'Material Symbols · ícones', url: 'https://fonts.google.com/icons' },
    { rotulo: 'Figma · EducaUI', url: 'https://www.figma.com/design/qmgrSQPA0ZvIhykZNkmYm8/EducaUI---Design-System' },
  ],
  tokens: [
    { name: '--primary', use: 'Ação principal (Schemes/Primary)' },
    { name: '--primary-foreground', use: 'Texto sobre a ação principal (On Primary)' },
    { name: '--secondary', use: 'Contorno de ação secundária (On Surface)' },
    { name: '--secondary-foreground', use: 'Texto de ação secundária' },
    { name: '--accent', use: 'Destaque suave (Primary Fixed)' },
    { name: '--accent-foreground', use: 'Texto sobre destaque (Primary Container)' },
    { name: '--foreground', use: 'Texto principal (On Surface)' },
    { name: '--muted-foreground', use: 'Texto de apoio (Outline)' },
    { name: '--destructive', use: 'Alerta destrutivo (Feedback/Error)' },
    { name: '--border', use: 'Borda de cartões e divisores (Outline Variant)' },
    { name: '--ring', use: 'Anel de foco (Primary Fixed Dim)' },
    { name: '--background', use: 'Superfície base do tema' },
  ],
  escalas: escalasEE.map(({ nome, tons }) => ({ nome, tons })),
  tipografia: [
    ['display-lg', '57 / 64'], ['display-md', '45 / 52'], ['display-sm', '36 / 44'],
    ['headline-lg', '32 / 40'], ['headline-md', '28 / 36'], ['headline-sm', '24 / 32'],
    ['title-lg', '22 / 28'], ['title-md', '16 / 24'], ['title-sm', '14 / 20'],
    ['body-lg', '16 / 24'], ['body-md', '14 / 20'], ['body-sm', '12 / 16'],
    ['label-xl', '16 / 20'], ['label-lg', '14 / 20'], ['label-md', '12 / 16'], ['label-sm', '11 / 16'],
  ],
  raios: [{ rotulo: 'Card', valor: '12 px' }, { rotulo: 'Campo', valor: '8 px' }, { rotulo: 'Botão e tag', valor: 'pílula' }],
  coresNomeadas: coresFigmaEducaUI,
  // Figma "Cores - Perfis": cor principal por tipo de curso (valores em ./tokens-ee.gerado.ts, gerado de ../tokensEE.json; estilos em ./educaui.css)
  temas: temasEE.map(({ id, nome, cor }) => ({ id, nome, cor })),
}
