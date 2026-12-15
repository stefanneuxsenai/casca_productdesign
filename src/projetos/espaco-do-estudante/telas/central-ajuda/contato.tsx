import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { EtapaAjuda } from './etapa'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useProfile } from '@/journey/profile'
import { AnexoContato, BarraEnviarAjuda, CampoSelecaoAjuda, FolhaSelecaoMatricula, ItemMenuAjuda, LinhaOutrosAjuda, MenuSelecaoAjuda, type ArquivoContato, type MatriculaAjuda } from '../../design-system/componentes/central-ajuda-contato'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CampoTextoPesquisa, ConclusaoPesquisa } from '../../design-system/componentes/pesquisas'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { criarConversa, inscricoesAjuda, matriculasAjuda, perfisAtendimento, setoresAjuda, type SetorAjuda } from './dados'

// Entrar em contato (Figma ↳ Estudante › Central de Ajuda - Novo: 49379 / Financeiro 49393 / Pedagógico 49407 /
// Secretaria 49421 / preenchido 49897, Responsável e Inscrição em Especificações 49836) e a conclusão (49494).
// Matrícula abre a folha "Seleção de matrícula", Setor e Assunto abrem menus (o Assunto depende do setor; "Outros" aceita
// texto livre). O Enviar só libera com tudo preenchido (decisão do plano), cria uma conversa nova no Atendimento e abre
// a conclusão. Perfil Responsável: primeiro campo "Perfil para atendimento". Estado de preview "inscricao": candidato
// sem matrícula (campo "Inscrição").
export default function ContatoAjuda() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const responsavel = useProfile() === 'Responsável'
  const inscricao = useScreenStatus() === 'inscricao'
  const [perfilId, setPerfilId] = useState<string>()
  const [matricula, setMatricula] = useState<MatriculaAjuda>()
  const [folha, setFolha] = useState(false)
  const [setor, setSetor] = useState<SetorAjuda>()
  const [assunto, setAssunto] = useState<string>()
  const [mensagem, setMensagem] = useState('')
  const [anexos, setAnexos] = useState<ArquivoContato[]>([])
  const perfil = perfisAtendimento.find((p) => p.id === perfilId)
  const comPerfil = responsavel && !inscricao
  const matriculas: MatriculaAjuda[] = inscricao ? inscricoesAjuda : comPerfil ? (perfil?.matriculas ?? []) : matriculasAjuda
  const semMatricula = comPerfil && perfil?.id === 'eu'
  const rotuloMatricula = inscricao ? 'Inscrição' : 'Matrícula'
  const assuntos = setoresAjuda.find((s) => s.id === setor)?.assuntos ?? []
  const completo = (!comPerfil || !!perfil) && (semMatricula || !!matricula) && !!setor && !!assunto && mensagem.trim().length > 0
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.ajuda, 'sair'))
  const enviar = () => {
    if (!completo || !setor || !assunto) return
    criarConversa({ assunto, setor, mensagem: mensagem.trim(), matricula: matricula ? `${matricula.curso} (${matricula.numero})` : (perfil?.nome ?? ''), anexos: anexos.map((a) => a.nome) })
    navegar(rotasEstudante.ajudaContatoConcluido, 'entrar', { replace: true, state: { setor } })
  }
  return <>
    <EtapaAjuda conteudoClassName="bg-white" rodape={<BarraEnviarAjuda onEnviar={enviar} desativado={!completo} />}>
      <BarraTopoApp titulo="Entrar em contato" cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-4 p-4">
        {comPerfil && <MenuSelecaoAjuda rotulo="Perfil para atendimento" valor={perfil?.nome}>
          {(fechar) => perfisAtendimento.map((p) => <ItemMenuAjuda key={p.id} rotulo={p.nome} selecionado={p.id === perfilId} onClick={() => { setPerfilId(p.id); setMatricula(undefined); fechar() }} />)}
        </MenuSelecaoAjuda>}
        {!semMatricula && <CampoSelecaoAjuda rotulo={rotuloMatricula} valor={matricula?.curso} desativado={comPerfil && !perfil} onClick={() => setFolha(true)} />}
        <MenuSelecaoAjuda rotulo="Setor" valor={setor}>
          {(fechar) => setoresAjuda.map((s) => <ItemMenuAjuda key={s.id} rotulo={s.id} apoio={s.apoio} selecionado={s.id === setor} onClick={() => { if (s.id !== setor) setAssunto(undefined); setSetor(s.id); fechar() }} />)}
        </MenuSelecaoAjuda>
        <MenuSelecaoAjuda rotulo="Assunto" valor={assunto} desativado={!setor}>
          {(fechar) => <>
            {assuntos.map((a) => <ItemMenuAjuda key={a} rotulo={a} selecionado={a === assunto} onClick={() => { setAssunto(a); fechar() }} />)}
            <LinhaOutrosAjuda onConfirmar={(t) => { setAssunto(t); fechar() }} />
          </>}
        </MenuSelecaoAjuda>
        <CampoTextoPesquisa rotulo="Mensagem" placeholder="Mensagem" valor={mensagem} onChange={setMensagem} />
        <AnexoContato arquivos={anexos} onChange={setAnexos} />
      </div>
    <FolhaSelecaoMatricula aberto={folha} onFechar={() => setFolha(false)} matriculas={matriculas} rotulo={inscricao ? 'Seleção de inscrição' : 'Seleção de matrícula'} onEscolher={(m) => { setMatricula(m); setFolha(false) }} />
    </EtapaAjuda>
  </>
}

/** Conclusão (49494): "Mensagem enviada com sucesso!", data, hora e o setor escolhido; Sair leva ao Atendimento. */
export function ContatoConcluido() {
  const navegar = useNavegarComTransicao()
  const setor = (useLocation().state as { setor?: string } | null)?.setor ?? 'Secretaria'
  const [agora] = useState(() => new Date())
  const z = (n: number) => String(n).padStart(2, '0')
  return <>
    <EtapaAjuda conteudoClassName="bg-white">
      <div className="px-4 pt-1 pb-2 text-center text-base leading-6 font-bold text-[#15161F]">Entrar em contato</div>
      <ConclusaoPesquisa ilustracao="email" tamanhoIlustracao={214} titulo="Mensagem enviada com sucesso!" texto="Para acompanhar, acesse a Central de Ajuda, na aba Atendimento e Suporte." resumo="Entrar em contato"
        linhas={[['Data', `${z(agora.getDate())}/${z(agora.getMonth() + 1)}/${agora.getFullYear()}`], ['Hora', `${z(agora.getHours())}:${z(agora.getMinutes())} horas`], ['Setor selecionado', setor]]}
        onSair={() => navegar(rotasEstudante.atendimento, 'entrar', { replace: true })} />
    </EtapaAjuda>
  </>
}
