import type { ReactNode } from 'react'
import { Bell, EllipsisVertical, Search, Settings } from '@/components/icons'
import { Bloco } from '@/pages/vitrine-ui'
import { BotaoCabecalho, CabecalhoApp, CabecalhoDesktop, CabecalhoFolha, IconeCabecalho } from './cabecalhos'

// Seção da vitrine com os cabeçalhos do EducaUI (Top_App_Bar, Header_Types e Header_ModalSheet), registrada em src/projetos/vitrines.ts.
const nada = () => {}
function Tela({ rotulo, children, escuro }: { rotulo: string; children: ReactNode; escuro?: boolean }) {
  return <figure className="space-y-1.5">
    <div className={escuro ? 'w-[360px] overflow-hidden rounded-xl bg-gradient-to-br from-[var(--edu-p-500)] to-[var(--edu-p-900)]' : 'w-[360px] overflow-hidden rounded-xl bg-white'}>{children}</div>
    <figcaption className="font-mono text-[10px] text-[#aab6bb]">{rotulo}</figcaption>
  </figure>
}

export function VitrineCabecalhos() {
  return <div className="space-y-8">
    <Bloco titulo="CabecalhoApp · linha do cabeçalho (Header_Types)" nota="inicio voltar/cancelar, título 16/24 Bold centralizado ou à esquerda, ações de texto ou ícone">
      <div className="flex flex-wrap gap-4">
        <Tela rotulo={'inicio="voltar" acoes={<BotaoCabecalho rotulo="Publicar" destaque />}'}><CabecalhoApp titulo="Nova publicação" inicio="voltar" onInicio={nada} acoes={<BotaoCabecalho rotulo="Publicar" destaque onClick={nada} />} /></Tela>
        <Tela rotulo={'inicio="cancelar" acoes={<BotaoCabecalho rotulo="Salvar" />}'}><CabecalhoApp titulo="Editar perfil" inicio="cancelar" onInicio={nada} acoes={<BotaoCabecalho rotulo="Salvar" onClick={nada} />} /></Tela>
        <Tela rotulo='inicio="voltar" subtitulo'><CabecalhoApp titulo="Requerimento" subtitulo="Nº 2026.000123" inicio="voltar" onInicio={nada} /></Tela>
        <Tela rotulo='alinhamento="esquerda" + 3 ícones'><CabecalhoApp titulo="Mensagens" acoes={<><IconeCabecalho rotulo="Buscar"><Search /></IconeCabecalho><IconeCabecalho rotulo="Notificações"><Bell /></IconeCabecalho><IconeCabecalho rotulo="Mais opções"><EllipsisVertical /></IconeCabecalho></>} /></Tela>
      </div>
    </Bloco>
    <Bloco titulo="CabecalhoApp · título grande (Top_App_Bar Container)" nota='tamanho pequeno (Tertiary 22/28), medio (Primary 28/36), grande (Secundary 32/40)'>
      <div className="flex flex-wrap gap-4">
        <Tela rotulo='tamanho="pequeno"'><CabecalhoApp inicio="voltar" onInicio={nada} tituloGrande="Financeiro" tamanho="pequeno" acoes={<IconeCabecalho rotulo="Configurações"><Settings /></IconeCabecalho>} /></Tela>
        <Tela rotulo='tamanho="medio"'><CabecalhoApp inicio="voltar" onInicio={nada} tituloGrande="Desempenho" tamanho="medio" /></Tela>
        <Tela rotulo='tamanho="grande"'><CabecalhoApp inicio="voltar" onInicio={nada} tituloGrande="Documentos" tamanho="grande" /></Tela>
      </div>
    </Bloco>
    <Bloco titulo="CabecalhoApp · elevação e cor" nota='elevacao="rolagem" (on-scroll: fundo branco e sombra) e "gradiente" (sobre imagem, cor inversa)'>
      <div className="flex flex-wrap gap-4">
        <Tela rotulo='elevacao="rolagem"'><CabecalhoApp titulo="Notificações" inicio="voltar" onInicio={nada} elevacao="rolagem" /></Tela>
        <Tela rotulo='elevacao="gradiente"' escuro><div className="h-28"><CabecalhoApp titulo="Memórias" inicio="cancelar" onInicio={nada} acoes={<BotaoCabecalho rotulo="Salvar" onClick={nada} inversa />} elevacao="gradiente" /></div></Tela>
      </div>
    </Bloco>
    <Bloco titulo="CabecalhoDesktop (Header_Types Desktop)" nota="botão circular de voltar e título 22/28 Bold">
      <div className="w-[560px] rounded-xl bg-white p-4"><CabecalhoDesktop titulo="Desempenho" onVoltar={nada} /></div>
    </Bloco>
    <Bloco titulo="CabecalhoFolha (Header_ModalSheet)" nota='tipo fechar (Close), voltar (Back) e duplo (Double); no modo Mobile a alça é da casca'>
      <div className="flex flex-wrap gap-4">
        <Tela rotulo='tipo="duplo"'><CabecalhoFolha titulo="Tipo de requerimento" tipo="duplo" onVoltar={nada} onFechar={nada} /></Tela>
        <Tela rotulo='tipo="fechar"'><CabecalhoFolha titulo="Filtros" onFechar={nada} /></Tela>
        <Tela rotulo='tipo="voltar"'><CabecalhoFolha titulo="Detalhes" tipo="voltar" onVoltar={nada} /></Tela>
      </div>
    </Bloco>
  </div>
}
