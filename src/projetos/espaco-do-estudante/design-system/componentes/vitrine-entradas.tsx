import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { BotaoContorno } from './desempenho-conteudo'
import { SeletorDataDocado, SeletorDataHora, SeletorDataModal, formatarData, type IntervaloData } from './seletor-data-modal'
import { CampoLogin } from './campo-login'
import { BarraMensagem, type TipoBarraMensagem } from './barra-mensagem'
import { BadgeReacaoEmoji, BotaoMaisPontos, BotaoVisualizarEntrega, MenuReacoesEmoji } from './reacoes'
import IconUsuario from '~icons/material-symbols/person-rounded'
import IconTrava from '~icons/material-symbols/lock-rounded'
import IconOlho from '~icons/material-symbols/visibility-rounded'
export function VitrineSeletoresData() {
  const [modal, setModal] = useState<null | 'dia' | 'intervalo' | 'tela-cheia'>(null)
  const [dia, setDia] = useState('2024-08-17')
  const [intervalo, setIntervalo] = useState<IntervaloData>({ inicio: '2024-08-17', fim: '2024-08-23' })
  const [docado, setDocado] = useState<string | undefined>()
  const [dataHora, setDataHora] = useState<{ data?: string; hora?: string }>({})
  return <div className="space-y-6">
    <Bloco titulo="SeletorDataModal (Modal_Date_Picker)" nota="dia, intervalo e tela cheia; o menu do mês abre a grade de anos; faixa do intervalo em #E6136E">
      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4">
        <BotaoContorno onClick={() => setModal('dia')}>Dia</BotaoContorno>
        <BotaoContorno onClick={() => setModal('intervalo')}>Intervalo</BotaoContorno>
        <BotaoContorno onClick={() => setModal('tela-cheia')}>Tela cheia (intervalo)</BotaoContorno>
        <span className="text-sm text-[#444655]">Dia: {formatarData(dia)} · Período: {formatarData(intervalo.inicio)} – {formatarData(intervalo.fim) || '...'}</span>
      </div>
      <SeletorDataModal aberto={modal === 'dia'} onFechar={() => setModal(null)} valor={dia} onConfirmar={(v) => v.inicio && setDia(v.inicio)} />
      <SeletorDataModal aberto={modal === 'intervalo'} onFechar={() => setModal(null)} modo="intervalo" valor={intervalo.inicio ?? undefined} fim={intervalo.fim ?? undefined} comLimpar onConfirmar={setIntervalo} />
      <SeletorDataModal aberto={modal === 'tela-cheia'} onFechar={() => setModal(null)} modo="intervalo" variante="tela-cheia" valor={intervalo.inicio ?? undefined} fim={intervalo.fim ?? undefined} onConfirmar={setIntervalo} />
    </Bloco>
    <Bloco titulo="SeletorDataDocado (Docked_Input_Date_Picker)" nota="campo com o calendário colado embaixo, com Limpar">
      <div className="min-h-[600px] rounded-xl bg-white p-6"><SeletorDataDocado valor={docado} onChange={setDocado} /></div>
    </Bloco>
    <Bloco titulo='SeletorDataHora (Input_Date_Picker "Data e hora")' nota="os campos Data e Horário abrem o calendário e o SeletorHorario">
      <div className="flex flex-wrap items-start gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <SeletorDataHora data={dataHora.data} hora={dataHora.hora} onConfirmar={setDataHora} />
        <span className="text-sm text-[#444655]">Agendado: {formatarData(dataHora.data) || '—'} {dataHora.hora ?? ''}</span>
      </div>
    </Bloco>
  </div>
}
const tiposBarra: { tipo: TipoBarraMensagem; nome: string }[] = [
  { tipo: 'padrao', nome: 'Default' }, { tipo: 'edicao', nome: 'Edição' }, { tipo: 'foco', nome: 'Foco' }, { tipo: 'sem-audio', nome: 'Sem áudio' }, { tipo: 'so-escrita', nome: 'Só escrita' },
  { tipo: 'completo', nome: 'Completo' }, { tipo: 'gravando', nome: 'Gravando' }, { tipo: 'gravando-play', nome: 'Gravando Play' }, { tipo: 'gravando-fim', nome: 'Gravando fim' },
  { tipo: 'audio-pronto', nome: 'Áudio pronto' }, { tipo: 'audio-play', nome: 'Áudio pronto play' }, { tipo: 'apagando', nome: 'Apagando' },
]
export function VitrineEntradasChat() {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('123')
  const [texto, setTexto] = useState('')
  return <div className="space-y-6">
    <Bloco titulo="CampoLogin (Input_Login)" nota="com e sem valor, com ícones nas pontas, ajuda e erro">
      <div className="flex flex-wrap items-start gap-6 rounded-xl bg-white p-4">
        <CampoLogin rotulo="Usuário" valor={login} onChange={setLogin} placeholder="Digite seu usuário" iconeInicio={<IconUsuario />} ajuda="Use o e-mail institucional" />
        <CampoLogin rotulo="Senha" descricao="Mínimo de 8 caracteres" valor={senha} onChange={setSenha} tipo="password" iconeInicio={<IconTrava />} iconeFim={<IconOlho />} erro="Senha muito curta" />
      </div>
    </Bloco>
    <Bloco titulo="BarraMensagem (Input_Message_Types)" nota="12 tipos; mobile e desktop nos três primeiros; texto livre em Default, Sem áudio e Só escrita">
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 rounded-xl bg-white p-6 sm:grid-cols-2">
        {tiposBarra.map(({ tipo, nome }) => <div key={tipo} className="flex flex-col gap-2">
          <span className="text-xs text-[#8B8B97]">{nome}</span>
          <BarraMensagem tipo={tipo} valor={tipo === 'padrao' || tipo === 'sem-audio' || tipo === 'so-escrita' ? texto : undefined} onChange={tipo === 'padrao' || tipo === 'sem-audio' || tipo === 'so-escrita' ? setTexto : undefined} />
          {(tipo === 'padrao' || tipo === 'edicao' || tipo === 'foco') && <BarraMensagem tipo={tipo} dispositivo="desktop" />}
        </div>)}
      </div>
    </Bloco>
    <Bloco titulo="Reações e entrega" nota="BadgeReacaoEmoji, BotaoMaisPontos, BotaoVisualizarEntrega e MenuReacoesEmoji">
      <div className="flex flex-wrap items-center gap-6 rounded-xl bg-white p-4">
        <BadgeReacaoEmoji /><BadgeReacaoEmoji tipo="primaria" />
        <span className="rounded-lg bg-[#F2F4F6] p-2"><BotaoMaisPontos /></span><span className="rounded-lg bg-[#F2F4F6] p-2"><BotaoMaisPontos destaque /></span>
        <BotaoVisualizarEntrega /><BotaoVisualizarEntrega ativo />
      </div>
      <div className="mt-3 rounded-xl bg-[#F2F4F6] p-6"><MenuReacoesEmoji /></div>
    </Bloco>
  </div>
}
