import { useState } from 'react'
import { EtapaRequerimento } from './etapa'
import { AvisoTipo, BotaoInfoFormato, CampoSuspenso, CaixaMarcar, DialogoLimiteMensal, DialogoProximosPassos, DialogoResponsavelLegal, FolhaMatriculas, FolhaTiposRequerimento, LinhaSelecaoRequerimento, NovoEmail, OpcaoSuspensa, TituloInformacoesGerais } from '../../design-system/componentes/requerimentos-novo'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import { modoMobile } from '@/hooks/use-mobile'
import { useProfile } from '@/journey/profile'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { adicionarEmail, atualizarRascunho, escolherTipo, limiteMensal, limiteMensalAtual, matriculaDo, matriculas, rascunhoCompleto, reiniciarRascunho, situacoesMatricula, subtituloTipo, tipoDo, tiposRequerimento, useEmailsSalvos, useRascunhoRequerimento } from './novo'
// Novo requerimento, passo 1 "Informações Gerais" (Figma ↳ Requerimento - NOVO: vazio 51231, matrícula escolhida 51270, com tipo 51311, 51358,
// 51607, 51840 e 51909). Os campos liberam em sequência: Matrícula (folha 51697) → Tipo do Requerimento (folha 51695) → E-mail de Contato
// (lista 51769, "Adicionar novo e-mail" e "Salvar e-mail para as próximas solicitações") → Formato (Digital/Impresso, 51787; com um formato
// só ele já vem marcado). Documentos seguem para os Termos; serviços seguem para as informações do tipo (fases 3 e 4). Cancelar volta à lista.
let orientacaoVista = false
export default function NovoRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const emails = useEmailsSalvos()
  const [folha, setFolha] = useState<'matricula' | 'tipo'>()
  const [infoFormato, setInfoFormato] = useState(false)
  const [limite, setLimite] = useState(false)
  const [soResponsavel, setSoResponsavel] = useState(false)
  const perfil = useProfile()
  const [orientacao, setOrientacao] = useState(!orientacaoVista)
  const fecharOrientacao = () => { orientacaoVista = true; setOrientacao(false) }
  const m = matriculaDo(r)
  const t = tipoDo(r)
  const cancelar = () => { reiniciarRascunho(); navegar(rotasEstudante.requerimentos, 'sair') }
  const seguir = () => navegar(t?.servico ? `${rotasEstudante.requerimentoInformacoes}?p=1` : rotasEstudante.requerimentoTermos, 'entrar')
  const formatoUnico = t?.formatos.length === 1
  const limiteAtingido = limiteMensal(r)
  return <>
    <EtapaRequerimento conteudoClassName="bg-white"
      rodape={<BarraRematricula rotuloEsquerda="Cancelar" onEsquerda={cancelar} onProximo={seguir} progresso={0} desativado={!rascunhoCompleto(r) || limiteAtingido} plana={!modoMobile} />}>
      <div data-barra-topo className={modoMobile ? "sticky top-0 z-20 bg-white py-3 text-center shadow-[0_1px_0_#FFFFFF]" : "sticky top-0 z-20 flex h-[55px] items-center border-b border-[#E1E7F8] bg-white px-4"}><h1 className="text-base leading-6 !font-bold !text-[#15161F]">Novo requerimento</h1></div>
      <div className="flex flex-col px-4 pb-6">
        <div className={modoMobile ? "py-2" : "pt-[17px] pb-[11px]"}><TituloInformacoesGerais /></div>
        <LinhaSelecaoRequerimento rotulo="Matrícula" etiqueta={m?.situacao} valor={m?.curso} apoio={m && `Matrícula - ${m.numero}`} pergunta="Para qual matrícula você deseja abrir uma solicitação de requerimento?" onClick={() => setFolha('matricula')} />
        <LinhaSelecaoRequerimento rotulo="Tipo do Requerimento" etiqueta={t ? (t.categoria === 'Documento' ? 'Documentos' : 'Serviços') : undefined} valor={t?.nome} pergunta="Selecione o tipo de requerimento você deseja solicitar?" desabilitado={!m} onClick={() => setFolha('tipo')} ultimo={false} />
        {t?.aviso && <div className="pb-3"><AvisoTipo>{t.aviso}</AvisoTipo></div>}
        {t?.categoria === 'Serviço' && !t.servico && <div className="pb-3"><AvisoTipo>Este tipo de requerimento ainda não está disponível no protótipo.</AvisoTipo></div>}
        <div className={`flex flex-col gap-3 border-b border-[#E1E7F8] py-3 ${!t ? 'text-[#8B8B97]' : ''}`}>
          <div className="flex flex-col gap-1"><span className={`text-base leading-6 !font-bold tracking-[0.15px] ${t ? 'text-[#15161F]' : 'text-[#8B8B97]'}`}>E-mail de Contato</span><span className="text-base leading-6 tracking-[0.5px]">Em qual e-mail você deseja receber as informações?</span></div>
          <CampoSuspenso rotulo="E-mail de Contato" valor={r.email} placeholder="Selecione um e-mail" desabilitado={!t}>
            {(fechar) => <>{emails.map((e) => <OpcaoSuspensa key={e} rotulo={e} selecionada={r.email === e} onClick={() => { atualizarRascunho({ email: e }); fechar() }} />)}
              <NovoEmail onAdicionar={(e) => { atualizarRascunho({ email: e }); fechar() }} /></>}
          </CampoSuspenso>
          <CaixaMarcar rotulo="Salvar e-mail para as próximas solicitações" marcada={r.salvarEmail} desabilitada={!t || !r.email} onChange={(v) => { atualizarRascunho({ salvarEmail: v }); if (v && r.email) adicionarEmail(r.email) }} />
        </div>
        {(modoMobile ? (!t || t.formatos.length > 0) : (t && t.formatos.length > 0)) && <div className="flex flex-col gap-3 py-3">
          <div className="flex items-center justify-between"><span className={`text-base leading-6 !font-bold tracking-[0.15px] ${t ? 'text-[#15161F]' : 'text-[#8B8B97]'}`}>Formato</span>{t && <BotaoInfoFormato aberto={infoFormato} onClick={() => setInfoFormato((v) => !v)} />}</div>
          {infoFormato && <p role="note" className="rounded-lg bg-[#D6EDFF] p-3 text-xs leading-4 tracking-[0.4px] text-[#003C6B]">Digital: emissão eletrônica que pode ser gerado automaticamente ou enviado pela equipe conforme o fluxo. Impresso: emissão física com retirada presencial na secretaria.</p>}
          <span className={`text-base leading-6 tracking-[0.5px] ${t ? 'text-[#15161F]' : 'text-[#8B8B97]'}`}>Selecione como receber o documento</span>
          <CampoSuspenso rotulo="Formato" valor={r.formato} placeholder="Selecione" desabilitado={!t || formatoUnico}>
            {(fechar) => <>{(t?.formatos ?? []).map((f) => <OpcaoSuspensa key={f} rotulo={f} selecionada={r.formato === f} onClick={() => { atualizarRascunho({ formato: f }); fechar() }} />)}</>}
          </CampoSuspenso>
        </div>}
      </div>
    <FolhaMatriculas aberto={folha === 'matricula'} onFechar={() => setFolha(undefined)} matriculas={matriculas} situacoes={situacoesMatricula} selecionada={r.matriculaId}
      onEscolher={(id) => { if (id !== r.matriculaId) atualizarRascunho({ matriculaId: id, tipoId: undefined, formato: undefined }); setFolha(undefined) }} />
    <FolhaTiposRequerimento aberto={folha === 'tipo'} onFechar={() => setFolha(undefined)} tipos={tiposRequerimento.map((x) => ({ id: x.id, nome: x.nome, categoria: x.categoria, subtitulo: subtituloTipo(x) }))} selecionado={r.tipoId}
      onEscolher={(id) => { const x = tiposRequerimento.find((y) => y.id === id); if (x?.soResponsavel && perfil !== 'Responsável') { setSoResponsavel(true); return } if (x) { escolherTipo(x); if (limiteMensalAtual()) setLimite(true) } setFolha(undefined) }} />
    <DialogoLimiteMensal aberto={limite} onFechar={() => setLimite(false)} />
    <DialogoResponsavelLegal aberto={soResponsavel} onFechar={() => setSoResponsavel(false)} />
    <DialogoProximosPassos aberto={orientacao} onFechar={fecharOrientacao} />
    </EtapaRequerimento>
  </>
}
