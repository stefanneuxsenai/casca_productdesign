import { useMemo, useState } from 'react'
import IconSelecionado from '~icons/material-symbols/check-circle-rounded'
import IconRemover from '~icons/material-symbols/close-rounded'
import { cn } from '@/lib/utils'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { CaixaSelecao } from '../../design-system/componentes/caixa-selecao'
import { CampoTextoLongo, EnvioArquivo } from '../../design-system/componentes/campos'
import { BarraEtapas } from '../../design-system/componentes/etapas'
import { TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import { CampoSuspenso, OpcaoSuspensa } from '../../design-system/componentes/requerimentos-novo'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import type { SetorAtendimento } from '../dados/conversas'
import { assuntosPorSetor, buscarDestinatarios, fotoDoEstudante, limiteDestinatarios, mascaraCpf, rotuloVinculo, setoresAtendimento, type Destinatario } from '../dados/destinatarios'
import { BotaoRodape, CampoRotulado, GavetaCentral } from './gavetas'
import { formatosAnexoCentral } from './transferir-conversa'

// Iniciar conversa (app real: operador/iniciar_conversa: drawer, step1_destinatarios, step2_detalhes e step_footer; homolog): gaveta de 570 em
// duas etapas, com o rodapé Cancelar/Voltar, a barra de progresso (rosa) e Próximo/Enviar.
//   Etapa 1 = cartão "Buscar por estudantes ou responsáveis" (CPF, ou RNM com Estrangeiro, e Matrícula), RESULTADOS (nome, vínculo e o check
//             de selecionado; até 10 destinatários) e DESTINATÁRIOS SELECIONADOS, cada um com "Selecione a matrícula" e remover.
//             Próximo fica ativo com ao menos um destinatário e todas as matrículas escolhidas.
//   Etapa 2 = resumo dos destinatários (contagem 01, 02…), Setor, Assunto (do setor), Mensagem (até 300) e "Inserir Anexo (opcional)".
//             Enviar fica ativo com setor, assunto e mensagem.

export type EnvioConversa = { destinatarios: { destinatario: Destinatario; matricula: string }[]; setor: SetorAtendimento; assunto: string; mensagem: string }
type Selecionado = { destinatario: Destinatario; matricula?: string }

export function GavetaIniciarConversa({ aberto, onFechar, onEnviar }: { aberto: boolean; onFechar: () => void; onEnviar: (e: EnvioConversa) => void }) {
  // Cada abertura começa do zero (o app recria o bloc da gaveta)
  const [rodada, setRodada] = useState(0)
  const fechar = () => { onFechar(); setRodada((r) => r + 1) }
  return <Fluxo key={rodada} aberto={aberto} onFechar={fechar} onEnviar={(e) => { onEnviar(e); setRodada((r) => r + 1) }} />
}

function Fluxo({ aberto, onFechar, onEnviar }: { aberto: boolean; onFechar: () => void; onEnviar: (e: EnvioConversa) => void }) {
  const [etapa, setEtapa] = useState<1 | 2>(1)
  const [selecionados, setSelecionados] = useState<Selecionado[]>([])
  const [setor, setSetor] = useState<SetorAtendimento>()
  const [assunto, setAssunto] = useState<string>()
  const [mensagem, setMensagem] = useState('')
  const proximo = selecionados.length > 0 && selecionados.every((s) => s.matricula)
  const enviar = !!setor && !!assunto && mensagem.trim() !== ''
  const rodape = <div className="flex items-center gap-4">
    <BotaoRodape onClick={etapa === 1 ? onFechar : () => setEtapa(1)}>{etapa === 1 ? 'Cancelar' : 'Voltar'}</BotaoRodape>
    <BarraEtapas atual={etapa} total={2} rotulo="Etapas do Iniciar conversa" className="flex-1" />
    <BotaoRodape cheio desativado={etapa === 1 ? !proximo : !enviar} onClick={() => {
      if (etapa === 1) return setEtapa(2)
      if (setor && assunto) onEnviar({ destinatarios: selecionados.map((s) => ({ destinatario: s.destinatario, matricula: s.matricula ?? '' })), setor, assunto, mensagem: mensagem.trim() })
    }}>{etapa === 1 ? 'Próximo' : 'Enviar'}</BotaoRodape>
  </div>
  return <GavetaCentral aberto={aberto} onFechar={onFechar} titulo="Iniciar conversa" rodape={rodape}>
    {etapa === 1
      ? <Destinatarios selecionados={selecionados} onChange={setSelecionados} />
      : <div className="flex flex-col gap-6">
        <ResumoDestinatarios selecionados={selecionados} />
        <div className="flex flex-col gap-4">
          <CampoSuspenso rotulo="Setor" valor={setor} placeholder="Setor" rotuloFlutuante>
            {(fechar) => setoresAtendimento.map((s) => <OpcaoSuspensa key={s} rotulo={s} selecionada={s === setor} onClick={() => { if (s !== setor) setAssunto(undefined); setSetor(s); fechar() }} />)}
          </CampoSuspenso>
          <CampoSuspenso rotulo="Assunto" valor={assunto} placeholder="Assunto" rotuloFlutuante desabilitado={!setor}>
            {(fechar) => (setor ? assuntosPorSetor[setor] : []).map((a) => <OpcaoSuspensa key={a} rotulo={a} selecionada={a === assunto} onClick={() => { setAssunto(a); fechar() }} />)}
          </CampoSuspenso>
          <CampoTextoLongo rotulo="Mensagem" valor={mensagem} onChange={setMensagem} placeholder="Digite aqui..." limite={300} rotuloFixo />
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-base leading-6 !font-medium !text-[#15161F]">Inserir Anexo (opcional)</h3>
          <EnvioArquivo rotuloBotao="Escolher arquivo" formatos={formatosAnexoCentral} multiplos={false} />
        </div>
      </div>}
  </GavetaCentral>
}

/** Avatar do destinatário (Generic_Avatar md 40px): a foto ou o avatar padrão. */
function AvatarDestinatario({ d }: { d: Destinatario }) {
  return <AvatarEdu tamanho="md" tipo={d.foto ? 'imagem' : 'usuario'} src={d.foto} className="shrink-0" />
}
/** Chip do estudante vinculado (Tag_Types Neutral avatar sm): foto de 18px e o nome 14 #444655 sobre #F2F4F6. */
function ChipEstudante({ nome }: { nome: string }) {
  const foto = fotoDoEstudante(nome)
  return <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F4F6] py-0.5 pr-1 pl-0.5 text-sm leading-5 text-[#444655]">
    {foto ? <img src={foto} alt="" className="size-[18px] rounded-full object-cover" /> : <AvatarEdu tamanho="xs" tipo="usuario" className="!size-[18px]" />}{nome}
  </span>
}

/** "Estudante" ou "Responsável Legal por:" com os estudantes vinculados. */
function Vinculo({ d }: { d: Destinatario }) {
  // Figma: o rótulo numa linha e os chips na linha de baixo
  return <span className="flex flex-col gap-1"><span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{rotuloVinculo[d.tipo]}</span>{d.estudantes && <span className="flex flex-wrap gap-1">{d.estudantes.map((e) => <ChipEstudante key={e} nome={e} />)}</span>}</span>
}

function Destinatarios({ selecionados, onChange }: { selecionados: Selecionado[]; onChange: (s: Selecionado[]) => void }) {
  const [documento, setDocumento] = useState('')
  const [estrangeiro, setEstrangeiro] = useState(false)
  const [matricula, setMatricula] = useState('')
  const resultados = useMemo(() => buscarDestinatarios({ documento, estrangeiro, matricula }), [documento, estrangeiro, matricula])
  const cheio = selecionados.length >= limiteDestinatarios
  const selecionar = (d: Destinatario) => onChange([...selecionados, { destinatario: d, matricula: d.matriculas.length === 1 ? d.matriculas[0].id : undefined }])
  return <div className="flex flex-col gap-6">
    <section aria-label="Buscar destinatários" className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] p-4">
      <div><p className="text-base leading-6 text-[#444655]">Buscar por estudantes ou responsáveis</p><p className="text-xs leading-4 text-[#8B8B97]">Selecione até {limiteDestinatarios} destinatários</p></div>
      <CampoRotulado rotulo={estrangeiro ? 'RNM' : 'CPF'} valor={documento} onChange={(v) => setDocumento(estrangeiro ? v : mascaraCpf(v))} placeholder={estrangeiro ? 'Informe o RNM' : '000.000.000-00'} inputMode={estrangeiro ? 'text' : 'numeric'} />
      <label className="flex w-fit cursor-pointer items-center gap-1 text-base leading-6 text-[#8B8B97]"><CaixaSelecao marcado={estrangeiro} onChange={(v) => { setEstrangeiro(v); setDocumento('') }} rotulo="Estrangeiro" />Estrangeiro</label>
      <CampoRotulado rotulo="Matrícula" valor={matricula} onChange={(v) => setMatricula(v.replace(/\D/g, ''))} placeholder="000000" inputMode="numeric" />
    </section>
    {resultados && <section aria-label="Resultados">
      <TituloListaConversas titulo="Resultados" numero={resultados.length} semRecuo />
      {resultados.length === 0
        ? <p className="py-3 text-sm leading-5 text-[#444655]">Nenhum vínculo foi encontrado para os filtros informados.</p>
        : resultados.map((d, i) => {
          const sel = selecionados.some((s) => s.destinatario.id === d.id)
          const habilitado = !cheio || sel
          return <button key={d.id} type="button" disabled={sel || !habilitado} onClick={() => selecionar(d)}
            className={cn('flex w-full items-start gap-4 px-4 py-2 text-left outline-none focus-visible:bg-[#F8FAFC]', i > 0 && 'border-t border-[#E1E7F8]', !habilitado && 'opacity-40', !sel && habilitado && 'hover:bg-[#F8FAFC]')}>
            <AvatarDestinatario d={d} />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-base leading-6 font-bold text-[#15161F]">{d.nome}</span><Vinculo d={d} /></span>
            {sel && <IconSelecionado className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-label="Selecionado" />}
          </button>
        })}
    </section>}
    <section aria-label="Destinatários selecionados">
      <TituloListaConversas titulo="Destinatários selecionados" numero={selecionados.length} semRecuo />
      {selecionados.length === 0
        ? <div className="flex flex-col items-center gap-4 py-6"><Ilustracao nome="vazio-pessoa" tamanho={140} /><p className="text-base leading-6 text-[#444655]">Nenhum destinatário selecionado</p></div>
        : <div className="flex flex-col gap-2 pt-2">{selecionados.map((s) => <div key={s.destinatario.id} className="flex items-start gap-3 rounded-xl border border-[#E1E7F8] p-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="text-base leading-6 text-[#15161F]">{s.destinatario.nome}</span>
            <Vinculo d={s.destinatario} />
            <CampoSuspenso rotulo={`Matrícula de ${s.destinatario.nome}`} valor={s.matricula && `${s.matricula} - ${s.destinatario.matriculas.find((m) => m.id === s.matricula)?.curso}`} placeholder="Selecione a matrícula">
              {(fechar) => s.destinatario.matriculas.map((m) => <OpcaoSuspensa key={m.id} rotulo={`${m.id} - ${m.curso}`} selecionada={m.id === s.matricula} onClick={() => { onChange(selecionados.map((x) => x === s ? { ...x, matricula: m.id } : x)); fechar() }} />)}
            </CampoSuspenso>
          </div>
          <button type="button" aria-label={`Remover ${s.destinatario.nome}`} onClick={() => onChange(selecionados.filter((x) => x !== s))} className="grid size-8 shrink-0 place-items-center rounded-full text-[#444655] outline-none hover:bg-[#F2F4F6] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><IconRemover className="size-5" aria-hidden /></button>
        </div>)}</div>}
    </section>
  </div>
}

function ResumoDestinatarios({ selecionados }: { selecionados: Selecionado[] }) {
  return <section aria-label="Destinatários selecionados" className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] p-4">
    <p className="flex items-center gap-2 text-base leading-6 font-medium text-[#15161F]">Destinatários selecionados<span className="grid h-5 min-w-5 place-items-center rounded-full bg-[var(--edu-p-600)] px-1.5 text-xs leading-4 text-white">{String(selecionados.length).padStart(2, '0')}</span></p>
    {selecionados.map((s) => {
      const m = s.destinatario.matriculas.find((x) => x.id === s.matricula)
      return <div key={s.destinatario.id} className="flex flex-col gap-1 border-t border-[#E1E7F8] pt-3">
        <span className="text-base leading-6 text-[#15161F]">{s.destinatario.nome}</span>
        <Vinculo d={s.destinatario} />
        {m && <span className="text-xs leading-4 text-[#444655]">{m.id} - {m.curso}</span>}
      </div>
    })}
  </section>
}
