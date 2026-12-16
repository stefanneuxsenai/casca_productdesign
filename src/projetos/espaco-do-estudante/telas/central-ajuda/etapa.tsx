import type { ReactNode } from 'react'
import { EtapaGaveta } from '../etapa-gaveta'
import HomeInicio from '../home-inicio'
import { rotasEstudante } from '../rotas-estudante'
import { origemAjuda, telaDaOrigem } from '../origem-ajuda'
// Telas da Central de ajuda (FAQ, tópico, Entrar em contato, Atendimento e Suporte, conversa e detalhes): TelaMobile no mobile;
// no Desktop, gaveta de 570 que fecha clicando fora, como o "Fale conosco" do app na web (nav_menu_ontap_mixin → endDrawer com
// Navigator). Aberta pela rota, a Home fica ao fundo; pela barra do topo, o FAQ abre sobre a página atual (BarraTopoDesktop) e as
// telas seguintes continuam nesta gaveta. Sem o X do canto: o topo das telas já tem Voltar e um item à direita. Ver ../etapa-gaveta.tsx.
export function EtapaAjuda(props: { conteudoClassName?: string; rodape?: ReactNode; children: ReactNode }) {
  // Aberta pelo topo de outra página, essa página continua ao fundo (e é para onde o fechar volta); senão, a Home
  const origem = origemAjuda()
  const Fundo = origem && origem !== rotasEstudante.inicio ? telaDaOrigem(origem) : undefined
  return <EtapaGaveta fundo={Fundo ? <Fundo /> : <HomeInicio fundo />} voltarPara={origem ?? rotasEstudante.inicio} jaAberta={!!origem} titulo="Central de ajuda" largura={570} fecharFora semFechar {...props} />
}