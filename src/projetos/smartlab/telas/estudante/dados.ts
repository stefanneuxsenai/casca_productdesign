// Dados fictícios do perfil Estudante do SMARTLAB. Tudo em memória: nada é gravado no navegador nem enviado.
// Fonte da estrutura: docs/smartlab-hml/estudante (EST-001 e EST-002). Os campos e formatos seguem o que foi
// observado na homologação; os valores (unidades, turmas, práticas além das duas observadas, peças e passos)
// são fictícios. Status "Em andamento" e "Finalizada" existem como filtros no original, mas o cartão nunca foi
// visto: a representação deles é simulada (ver docs/smartlab-hml/estudante/reconstrucao.md).

export type TipoMaquina = 'torno' | 'fresa'
export type StatusPratica = 'nao-iniciado' | 'em-andamento' | 'finalizada'

// imagem: só os passos observados têm a imagem original (recuperada da homologação por decisão de 17/11/2026).
export type Passo = { letra: string; titulo: string; instrucao: string; imagem?: string }
export type Peca = { nome: string; atividade: string; passos: Passo[] }
export type Pratica = {
  id: string
  unidade: string
  turma: string
  titulo: string
  tipoMaquina: TipoMaquina
  descricao: string
  pecas: Peca[]
  // Progresso inicial: quantos passos já estavam concluídos ao abrir o protótipo (0 = não iniciada).
  passosConcluidos: number
  ultimaSessao?: string
}

export const tiposDeMaquina: { valor: 'todas' | TipoMaquina; rotulo: string }[] = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'torno', rotulo: 'Torno Mecânico' },
  { valor: 'fresa', rotulo: 'Fresa Mecânica' },
]

// Máquinas por tipo, como listadas no seletor do original (dados de interface observados).
export const maquinasPorTipo: Record<TipoMaquina, string[]> = {
  fresa: ['Fresa 2', 'Fresa 3', 'Fresa 5', 'Fresa 6', 'Fresa 7', 'Fresa 8', 'Fresa 9', 'Fresa Teste'],
  torno: ['Torno 1', 'Torno 2', 'Torno 4', 'Torno 6', 'Torno 7', 'Torno 8', 'Torno 9', 'Torno 11', 'Torno Teste'],
}

const LETRAS = 'ABCDEFGHIJ'
const passos = (lista: [string, string][]): Passo[] => lista.map(([titulo, instrucao], i) => ({ letra: LETRAS[i], titulo, instrucao }))

import imgFresadoraEixoA from './assets/passo-fresadora-eixo-A.png'
import imgTornoToraA from './assets/passo-torno-tora-A.png'

// Sequências de passos reaproveitadas pelas práticas fictícias (conteúdo técnico ilustrativo).
const fresamento = (peca: string, medida: string) => passos([
  [`Esquadrejar peça - ${medida}`, 'Fixar o bloco na morsa sobre calços paralelos. Facear a primeira face e esquadrejar as demais faces progressivamente, desbarbando as arestas a cada virada.'],
  ['Ajustar o comprimento', `Posicionar ${peca} com o topo para fora da morsa e fresar até o comprimento indicado no desenho, conferindo com paquímetro.`],
  ['Marcar as coordenadas', 'Zerar o DRO na aresta de referência e localizar os centros dos furos conforme o desenho técnico.'],
  ['Furar os centros', 'Executar a furação de centro e, em seguida, a furação no diâmetro final com rotação adequada ao material.'],
  ['Escarear e rebarbar', 'Escarear os furos indicados a 90° e remover as rebarbas com lima.'],
  ['Conferir medidas', 'Medir largura, comprimento, espessura e posição dos furos. Registrar as medidas na ficha da peça.'],
])
const torneamento = (peca: string, medida: string) => passos([
  [`Facear e centrar - ${medida}`, `Fixar ${peca} na placa universal, facear o topo e fazer o furo de centro com broca de centro.`],
  ['Desbastar o diâmetro', 'Desbastar o diâmetro externo em passes sucessivos, deixando sobremetal para o acabamento.'],
  ['Tornear o acabamento', 'Ajustar o avanço e a rotação para acabamento e tornear até o diâmetro final.'],
  ['Chanfrar as arestas', 'Chanfrar as arestas a 45° conforme o desenho técnico.'],
  ['Cortar no comprimento', 'Sangrar a peça no comprimento final, com fluido de corte e baixa rotação.'],
  ['Conferir medidas', 'Medir diâmetros e comprimentos com paquímetro e micrômetro. Registrar as medidas na ficha da peça.'],
])

// As duas práticas da conta investigada mantêm título, peças e o Passo A observados (conteúdo de interface).
// Unidade, turma e o restante do conteúdo são fictícios.
export const praticas: Pratica[] = [
  {
    id: '101', unidade: 'VALE_LAB03', turma: '530112 - T MECA 2026/1 V1', titulo: 'Carro de Boi - Fresadora', tipoMaquina: 'fresa', passosConcluidos: 0,
    // Descrição observada (texto de conteúdo da prática).
    descricao: 'Usinagem completa da Base do Carro (Peça 01) em alumínio na fresadora: largura e comprimento antes da espessura (chapa fina), bolsão com fresa de topo, furações por coordenadas, escareamento e furos dos fueiros. Usinagem completa do Eixo do Carro (Peça 02) em alumínio na fresadora: esquadrejamento da seção 10 × 10 mm, comprimento 50 mm, furações de fixação na base, furações nos topos e roscamento M5 com macho na bancada. Usinagem completa do Cabeçalho do Carro (Peça 03) em alumínio na fresadora: esquadrejamento, comprimento 140 mm, rebaixo dos dois lados, furações, confecção de raios e roscamento manual M5 na bancada. Furações excêntricas e acabamento da Roda do Carro (Peça 04) em Nylon P na fresadora: execução dos furos de alívio ao redor do centro e verificação na bancada. Competências trabalhadas: - Fresamento plano, ajuste de largura e comprimento, controle de espessura de chapa fina, fresamento de bolsão com cantos R8, furação por coordenadas no DRO, escareamento 90° e medição com paquímetro. - Fresamento plano, esquadrejamento, furação em topo, furação por coordenadas, roscamento manual M5 × 0,8 com desandador na bancada e medição com paquímetro. - Fresamento plano, esquadrejamento em peça longa, fresamento de rebaixo lateral, furação por coordenadas, modelagem de raio de ponta com verificador de raio, roscamento manual M5 na bancada e medição com paquímetro. - Furação em fresadora por coordenadas, usinagem de nylon em morsa, controle de rotação e acabamento de superfícies plásticas.',
    pecas: [
      { nome: 'Eixo do Carro', atividade: 'Atividade principal - Usinagem completa do Eixo do Carro (Peça 02) em Alumínio na fresadora e bancada: esquadrejamento 10 × 10 mm, ajuste do comprimento 50 mm, furações de fixação do eixo e da roda (Ø4,2 mm) e roscamento manual M5 na bancada.', passos: [{ letra: 'A', titulo: 'Esquadrejar peça - seção 10 × 10 mm', instrucao: 'Fixar o blank na morsa sobre calços com rolete no mordente móvel. Facear a 1ª face com cabeçote Ø50 e esquadrejar as 4 faces progressivamente até atingir a seção de 10 × 10 mm, desbarbando as arestas a cada virada.', imagem: imgFresadoraEixoA }, ...fresamento('o eixo', 'seção 10 × 10 mm').slice(1)] },
      { nome: 'Cabeçalho do Carro', atividade: 'Atividade principal - Usinagem completa do Cabeçalho do Carro (Peça 03) em alumínio na fresadora: esquadrejamento, comprimento 140 mm, rebaixo dos dois lados e furações.', passos: fresamento('o cabeçalho', 'comprimento 140 mm') },
      { nome: 'Base do Carro', atividade: 'Atividade principal - Usinagem completa da Base do Carro (Peça 01) em alumínio na fresadora: largura e comprimento, bolsão com fresa de topo e furações por coordenadas.', passos: fresamento('a base', 'chapa fina') },
      { nome: 'Roda do Carro', atividade: 'Atividade principal - Furações excêntricas e acabamento da Roda do Carro (Peça 04) em Nylon na fresadora.', passos: fresamento('a roda', 'furos de alívio').slice(0, 4) },
    ],
  },
  {
    id: '102', unidade: 'VALE_LAB03', turma: '530112 - T MECA 2026/1 V1', titulo: 'Carro de Boi - Torno', tipoMaquina: 'torno', passosConcluidos: 0,
    // Descrição observada (texto de conteúdo da prática).
    descricao: 'Usinagem completa das 5 Toras do Carro (Peça 06) em Nylon P no torno em lote: faceamento e comprimento, torneamento externo Ø18 mm, cone de 20° e cone de 30° (60° incluso). Usinagem completa dos 6 Fueiros do Carro (Peça 05) em alumínio no torno: faceamento dos dois lados a 50 mm com chanfro 1, torneamento do rebaixo Ø4 × 8 mm com chanfro 2 e conferência na bancada. Usinagem da Roda do Carro (Peça 04, 2 unidades) em Nylon P no torno: fixação do tarugo, faceamento reto, furo de centro, furo passante Ø5,5, torneamento externo Ø49, faceamento cônico frontal de 12° e sangramento. Competências trabalhadas: - Torneamento cilíndrico externo, faceamento em lote, controle dimensional de comprimento, torneamento cônico com carro superior, usinagem de nylon, medição com paquímetro. - Torneamento cilíndrico externo, faceamento sem contraponto em peça curta, chanframento, torneamento de rebaixo, medição com paquímetro e controle de ajuste pino/furo. - Torneamento cilíndrico externo, faceamento plano e em ângulo com carro superior, furação concêntrica em torno, sangradura de nylon, medição com paquímetro.',
    pecas: [
      // Atividade e Passo A observados; os demais passos são fictícios.
      { nome: 'Tora do Carro', atividade: 'Atividade principal - Usinagem completa em lote das 5 Toras do Carro (Peça 06) em Nylon P: faceamento nos dois lados (78 mm), torneamento externo Ø18 mm em dois lados e usinagem dos cones de 20° e 30° (60° incluso).', passos: [{ letra: 'A', titulo: 'Faceamento dos dois lados e comprimento 78 mm (5 peças)', instrucao: 'Fixar cada barra de Nylon na placa com balanço de aproximadamente 55 mm. Facear a primeira face nas 5 peças. Virar as peças e facear a segunda face com controle dimensional até o comprimento final de 78 mm em todo o lote.', imagem: imgTornoToraA }, ...torneamento('a tora', 'Ø 18 mm').slice(1)] },
      { nome: 'Fueiro do Carro', atividade: 'Atividade principal - Torneamento dos Fueiros do Carro em alumínio: faceamento, diâmetro escalonado e corte no comprimento.', passos: torneamento('o fueiro', 'Ø 6 mm') },
      { nome: 'Roda do Carro', atividade: 'Atividade principal - Torneamento da Roda do Carro em Nylon: faceamento, diâmetro externo e furo central.', passos: torneamento('a roda', 'Ø 40 mm') },
    ],
  },
  {
    id: '103', unidade: 'VALE_LAB03', turma: '530112 - T MECA 2026/1 V1', titulo: 'Eixo Escalonado - Torno', tipoMaquina: 'torno', passosConcluidos: 3, ultimaSessao: '12/11/2026 às 14:20',
    descricao: 'Torneamento de um eixo escalonado em aço SAE 1020 com três diâmetros, chanfros e canal de saída de rosca. Competências trabalhadas: torneamento cilíndrico, faceamento, sangramento e medição com micrômetro.',
    pecas: [
      { nome: 'Eixo', atividade: 'Atividade principal - Torneamento do eixo escalonado em aço SAE 1020 com três diâmetros e chanfros.', passos: torneamento('o eixo', 'Ø 25 mm') },
      { nome: 'Bucha', atividade: 'Atividade principal - Torneamento da bucha de apoio com furo passante.', passos: torneamento('a bucha', 'Ø 30 mm').slice(0, 4) },
    ],
  },
  {
    id: '104', unidade: 'VALE_LAB03', turma: '530112 - T MECA 2026/1 V1', titulo: 'Morsa de Bancada - Fresadora', tipoMaquina: 'fresa', passosConcluidos: 9, ultimaSessao: '13/11/2026 às 09:05',
    descricao: 'Fresamento das peças da morsa de bancada: corpo, mordente fixo e mordente móvel, com rasgos, furações e roscas. Competências trabalhadas: fresamento de rasgos, furação por coordenadas, roscamento manual e controle dimensional.',
    pecas: [
      { nome: 'Corpo da Morsa', atividade: 'Atividade principal - Fresamento do corpo da morsa em aço: esquadrejamento, rasgo de guia e furações de fixação.', passos: fresamento('o corpo', 'bloco 60 × 40 mm') },
      { nome: 'Mordente Fixo', atividade: 'Atividade principal - Fresamento do mordente fixo: esquadrejamento e furações escareadas.', passos: fresamento('o mordente fixo', 'chapa 12 mm').slice(0, 5) },
      { nome: 'Mordente Móvel', atividade: 'Atividade principal - Fresamento do mordente móvel: esquadrejamento, rasgo e furo roscado.', passos: fresamento('o mordente móvel', 'chapa 12 mm').slice(0, 5) },
    ],
  },
  {
    id: '105', unidade: 'CENTRO_A07', turma: '548230 - T USIN 2026/1 V2', titulo: 'Martelo de Bola - Torno', tipoMaquina: 'torno', passosConcluidos: 0,
    descricao: 'Torneamento do cabo e da cabeça do martelo de bola, com recartilhado no cabo e raio na cabeça. Competências trabalhadas: torneamento externo, recartilhado e torneamento de raio.',
    pecas: [
      { nome: 'Cabo', atividade: 'Atividade principal - Torneamento do cabo com recartilhado e rosca de fixação.', passos: torneamento('o cabo', 'Ø 22 mm') },
      { nome: 'Cabeça', atividade: 'Atividade principal - Torneamento da cabeça com raio e furo roscado.', passos: torneamento('a cabeça', 'Ø 28 mm') },
    ],
  },
  {
    id: '106', unidade: 'CENTRO_A07', turma: '548230 - T USIN 2026/1 V2', titulo: 'Suporte em L - Fresadora', tipoMaquina: 'fresa', passosConcluidos: 12, ultimaSessao: '05/11/2026 às 16:40',
    descricao: 'Fresamento de um suporte em L em alumínio com furos oblongos para regulagem. Competências trabalhadas: fresamento plano, fresamento de rasgo oblongo e furação por coordenadas.',
    pecas: [
      { nome: 'Suporte', atividade: 'Atividade principal - Fresamento do suporte em L: esquadrejamento, rebaixo e rasgos oblongos.', passos: fresamento('o suporte', 'cantoneira 50 × 50 mm') },
      { nome: 'Calço', atividade: 'Atividade principal - Fresamento do calço de apoio com dois furos passantes.', passos: fresamento('o calço', 'chapa 8 mm') },
    ],
  },
  {
    id: '107', unidade: 'CENTRO_A07', turma: '548230 - T USIN 2026/1 V2', titulo: 'Bucha Roscada - Torno', tipoMaquina: 'torno', passosConcluidos: 6, ultimaSessao: '04/11/2026 às 10:15',
    descricao: 'Torneamento de uma bucha roscada em latão com furo central e rosca interna. Competências trabalhadas: furação no torno, torneamento interno e roscamento com macho.',
    pecas: [{ nome: 'Bucha', atividade: 'Atividade principal - Torneamento da bucha roscada em latão com furação e rosca interna.', passos: torneamento('a bucha', 'Ø 18 mm') }],
  },
  {
    id: '108', unidade: 'VALE_LAB05', turma: '561904 - T MECA 2026/2 V1', titulo: 'Engrenagem Reta - Fresadora', tipoMaquina: 'fresa', passosConcluidos: 0,
    descricao: 'Fresamento dos dentes de uma engrenagem reta com cabeçote divisor. Competências trabalhadas: uso do cabeçote divisor, fresamento de perfil e controle dimensional.',
    pecas: [{ nome: 'Engrenagem', atividade: 'Atividade principal - Fresamento dos dentes da engrenagem reta com cabeçote divisor.', passos: fresamento('a engrenagem', 'disco Ø 60 mm') }],
  },
  {
    id: '109', unidade: 'VALE_LAB05', turma: '561904 - T MECA 2026/2 V1', titulo: 'Pino Guia - Torno', tipoMaquina: 'torno', passosConcluidos: 1, ultimaSessao: '14/11/2026 às 08:30',
    descricao: 'Torneamento de pinos guia em aço com tolerância de ajuste e chanfros de entrada. Competências trabalhadas: torneamento de precisão e medição com micrômetro.',
    pecas: [
      { nome: 'Pino Guia', atividade: 'Atividade principal - Torneamento do pino guia com ajuste e chanfros.', passos: torneamento('o pino', 'Ø 10 mm') },
      { nome: 'Arruela', atividade: 'Atividade principal - Torneamento da arruela de encosto.', passos: torneamento('a arruela', 'Ø 20 mm').slice(0, 3) },
    ],
  },
  {
    id: '110', unidade: 'VALE_LAB05', turma: '561904 - T MECA 2026/2 V1', titulo: 'Base de Fixação - Fresadora', tipoMaquina: 'fresa', passosConcluidos: 0,
    descricao: 'Fresamento de uma base de fixação com rasgos em T e furos roscados. Competências trabalhadas: fresamento de rasgo em T, furação e roscamento.',
    pecas: [{ nome: 'Base', atividade: 'Atividade principal - Fresamento da base com rasgos em T e furos roscados.', passos: fresamento('a base', 'bloco 100 × 60 mm') }],
  },
  {
    id: '111', unidade: 'PORTO_B12', turma: '572011 - T ELME 2026/1 V1', titulo: 'Polia Simples - Torno', tipoMaquina: 'torno', passosConcluidos: 6, ultimaSessao: '30/10/2026 às 15:00',
    descricao: 'Torneamento de uma polia simples em alumínio com canal em V. Competências trabalhadas: torneamento de perfil, furação central e controle de concentricidade.',
    pecas: [{ nome: 'Polia', atividade: 'Atividade principal - Torneamento da polia com canal em V e furo central.', passos: torneamento('a polia', 'Ø 50 mm') }],
  },
  {
    id: '112', unidade: 'PORTO_B12', turma: '572011 - T ELME 2026/1 V1', titulo: 'Cubo Calibrador - Fresadora', tipoMaquina: 'fresa', passosConcluidos: 4, ultimaSessao: '15/11/2026 às 11:45',
    descricao: 'Fresamento de um cubo calibrador com faces paralelas e perpendiculares. Competências trabalhadas: esquadrejamento de precisão e verificação com relógio comparador.',
    pecas: [{ nome: 'Cubo', atividade: 'Atividade principal - Fresamento do cubo calibrador com faces paralelas.', passos: fresamento('o cubo', 'cubo 40 mm') }],
  },
]

export const totalPassos = (p: Pratica) => p.pecas.reduce((soma, peca) => soma + peca.passos.length, 0)
export const statusDe = (concluidos: number, total: number): StatusPratica => concluidos <= 0 ? 'nao-iniciado' : concluidos >= total ? 'finalizada' : 'em-andamento'
// Rótulos: "Não iniciado" é observado; "Em andamento" é o rótulo do filtro; "Finalizado" é simulado.
// Descrição curta como no original: corte nas primeiras 25 palavras, seguido de "..." (observado nas duas práticas).
export const resumirDescricao = (texto: string, palavras = 25) => { const p = texto.split(/\s+/); return p.length > palavras ? p.slice(0, palavras).join(' ') : null }
export const rotuloStatus: Record<StatusPratica, string> = { 'nao-iniciado': 'Não iniciado', 'em-andamento': 'Em andamento', finalizada: 'Finalizado' }
// Formato observado: duas casas decimais com ponto ("0.00%").
export const formatarProgresso = (valor: number) => `${valor.toFixed(2)}%`
export const progressoDe = (concluidos: number, total: number) => (total ? Math.min(100, (concluidos / total) * 100) : 0)
