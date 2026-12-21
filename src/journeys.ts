import { projetoAtivo } from '@/projetos/registro'
// Jornadas: sequências de telas para apresentar fluxos.
// `path` é qualquer rota do protótipo (ver src/screens.ts), inclusive com parâmetros.
// Perfil de acesso: quem está vendo a tela. Nome de um perfil de src/journey/profiles.ts
// (crie/edite pela casca). Definido na jornada e, se preciso, sobrescrito por etapa.
export type Profile = string

// focus: onde o guia destaca na tela — seletor CSS ou "text=Texto do botão/título" (sem focus: só o cartão com a explicação).
/** Situação do que a etapa mostra: já funciona, funciona com dados ou cálculo simulados, ou ainda está só previsto. */
export type StepAvailability = 'implementado' | 'simulado' | 'previsto'
export const availabilityLabel: Record<StepAvailability, string> = {
  implementado: 'Funciona no protótipo',
  simulado: 'Simulado no protótipo',
  previsto: 'Previsto, ainda não disponível',
}
// Campos opcionais da etapa (guia do protótipo): action = o que o usuário pode fazer aqui; result = o que acontece depois;
// availability = situação no protótipo; gap = lacuna relacionada, quando parte da etapa ainda não está definida.
export type Step = { title: string; path: string; note?: string; profile?: Profile; focus?: string; action?: string; result?: string; availability?: StepAvailability; gap?: string }
// description: objetivo da jornada (aparece no painel de Jornadas). dispositivo: a casca troca para Desktop ou Mobile
// (ou Tablet) ao abrir a jornada (sem isso, mantém o modo atual).
export type Journey = { id: string; title: string; description?: string; profile: Profile; steps: Step[]; dispositivo?: 'desktop' | 'tablet' | 'mobile'; /** Só tem versão Desktop: a casca desativa Tablet e Mobile. */ somenteDesktop?: boolean }

// Mapa de jornadas: cada jornada vira uma linha do fluxograma na casca; cada etapa diz o perfil que está na tela.
// A ordem do array é a numeração dos fluxos na casca (1, 2, 3…): a ordem em que acontecem no sistema.
// Conjunto mínimo do ProtoShell: um único fluxo de exemplo pela tela de exemplo (src/pages/produtos.tsx).
// Substitua por suas próprias jornadas ao iniciar um novo protótipo.
// Jornadas de exemplo da casca. As do projeto ficam em src/projetos/<id>/dados.ts e vêm primeiro na numeração.
const jornadasCasca: Journey[] = [
  {
    id: 'exemplo-generico',
    title: 'Exemplo de página genérica',
    description: 'Mostrar como uma tela de listagem com detalhes funciona na casca.',
    profile: 'Perfil Exemplo A',
    steps: [
      { title: 'Lista de itens', path: '/produtos', focus: 'text=Novo item', profile: 'Perfil Exemplo A', note: 'Página de exemplo (src/pages/produtos.tsx), registrada em src/screens.ts: cards selecionáveis à esquerda.', action: 'Clique em Novo item ou selecione um card.', result: 'A coluna da direita mostra os detalhes do item.', availability: 'implementado' },
      { title: 'Detalhes do item', path: '/produtos', profile: 'Perfil Exemplo A', note: 'Ao selecionar um card, a coluna de detalhes mostra o formulário de edição (CampoGrupo/Campo, Button size="lg").', action: 'Edite os campos e salve.', result: 'O item é atualizado com dados fictícios, guardados no navegador.', availability: 'simulado' },
    ],
  },
  {
    id: 'exemplo-mobile',
    title: 'Exemplo de tela mobile',
    profile: 'Perfil Exemplo A',
    dispositivo: 'mobile',
    steps: [
      { title: 'Início no celular', path: '/exemplo-mobile', profile: 'Perfil Exemplo A', note: 'Tela de celular dentro da moldura (TelaMobile, src/components/wf/tela-mobile.tsx), com barra superior e barra de navegação inferior.' },
      { title: 'Lista de itens no celular', path: '/exemplo-mobile', profile: 'Perfil Exemplo A', focus: 'text=Itens', note: 'Na aba Itens, cada cartão abre o detalhe do item, com o botão de voltar na barra superior.' },
    ],
  },
]
// As jornadas de exemplo da casca usam os perfis de exemplo: saem junto com eles quando o projeto tem perfis próprios.
export const journeys: Journey[] = [...(projetoAtivo.jornadas ?? []), ...(projetoAtivo.perfis?.length ? [] : jornadasCasca)]
