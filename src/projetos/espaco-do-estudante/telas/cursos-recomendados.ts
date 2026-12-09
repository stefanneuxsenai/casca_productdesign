import type { CursoRecomendado } from '../design-system/componentes/curso'
import fotoTecnologia from '../design-system/ilustracoes/img/descubra/curso-tecnologia.png'
import fotoEnergia from '../design-system/ilustracoes/img/descubra/curso-energia.png'
import fotoGestao from '../design-system/ilustracoes/img/descubra/curso-gestao.png'
// Cursos recomendados pelo teste "Descubra seu futuro" (Figma ↳ Estudante › Home › Sugestão de curso): aparecem nos
// Resultados, por área, e na Home depois do teste ("Oportunidades de Aprendizado"). Dados fictícios.
export const areasRecomendadas: { area: string; cursos: CursoRecomendado[] }[] = [
  { area: '🧑‍💻 Tecnologia', cursos: [
    { tipo: 'Técnico', modalidade: 'EAD', titulo: 'Ensino Médio com Itinerário de Aprofundamento da Formação Geral Básica', imagem: fotoTecnologia, cor: '#000645' },
    { tipo: 'Técnico', modalidade: 'EAD', titulo: 'Excel avançado', imagem: fotoTecnologia, cor: '#000645' },
  ] },
  { area: '🌞 Energia', cursos: [
    { tipo: 'Curso profissional', modalidade: 'Presencial', titulo: 'Dimensionador e Instalador de Sistemas Fotovoltaicos com Carregador de Veículos Elétricos', imagem: fotoEnergia, cor: 'var(--edu-pal-blue-baby-700)' },
    { tipo: 'Curso profissional', modalidade: 'Presencial', titulo: 'Dimensionador e Instalador de Sistemas Fotovoltaicos com Carregador de Veículos Elétricos', imagem: fotoEnergia, cor: 'var(--edu-pal-blue-baby-700)' },
  ] },
  { area: '📈 Gestão, Logística e Segurança do Trabalho', cursos: [
    { tipo: 'Curso profissional', modalidade: 'EAD', titulo: 'Noções de Macroeconomia para Negócios Internacionais', imagem: fotoGestao, cor: '#003C6B' },
    { tipo: 'Curso profissional', modalidade: 'Presencial', titulo: 'Planejamento e Controle da Produção', imagem: fotoGestao, cor: '#003C6B' },
  ] },
]
