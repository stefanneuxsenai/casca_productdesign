import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import IconDesempenho from '~icons/material-symbols/bar-chart-rounded'
import IconFinanceiro from '~icons/material-symbols/credit-card-rounded'
import IconPessoa from '~icons/material-symbols/account-circle-outline'
import IconRemedio from '~icons/material-symbols/medication-rounded'
import IconSaida from '~icons/material-symbols/calendar-month-rounded'
import IconAlergia from '~icons/material-symbols/allergy-rounded'
import dependente1 from '../ilustracoes/img/responsavel/dependente-1.png'
import dependente2 from '../ilustracoes/img/responsavel/dependente-2.png'
import fotoLindalva from '../ilustracoes/img/responsavel/resp-lindalva.png'
import imagemSaida from '../ilustracoes/img/responsavel/saida-antecipada.png'
import imagemMedicamento from '../ilustracoes/img/responsavel/medicamento.png'
import { ModoDesktop } from './modo-desktop'
import { BotaoAdicionarNovo, CampoAnexo, CampoSelecionarLista, CartaoAtalho, CartaoDadosDependente, CartaoRegistro, DialogoExcluir, EstadoVazioRegistro, GradeOpcoes, SeletorDependentes, type AnexoRegistro } from './dependentes'
import { AvatarEditavel, CampoFlutuante, CampoSelecionarDetalhado, CartaoAgendaDigital, CartaoResponsavel, QuadroDetalhes } from './responsaveis'
// Seção da vitrine: componentes de Meus dependentes, mobile e desktop (registrada em src/projetos/vitrines.ts).
const fundo = 'flex flex-col gap-3 rounded-xl bg-[#F2F4F6] p-4'
const opcoes = [
  { id: 'dados', titulo: 'Dados pessoais', apoio: 'Nome, CPF e nascimento', icone: IconPessoa },
  { id: 'medicamentos', titulo: 'Medicamentos', apoio: 'Horários e histórico', icone: IconRemedio },
  { id: 'alergias', titulo: 'Alergias', apoio: 'Cadastro e detalhes', icone: IconAlergia },
  { id: 'saida', titulo: 'Saída antecipada', apoio: 'Dias e horários', icone: IconSaida },
]
const autorizacoes = [{ id: 'continua', titulo: 'Contínua', descricao: 'Sem data para terminar' }, { id: 'temporaria', titulo: 'Temporária', descricao: 'Com data inicial e final' }]
export function VitrineDependentes() {
  const [ativo, setAtivo] = useState('luiza')
  const [excluir, setExcluir] = useState<'mobile' | 'desktop'>()
  const [lista, setLista] = useState('Amendoim')
  const [anexos, setAnexos] = useState<AnexoRegistro[]>([{ nome: 'receita.pdf', tamanho: '120 KB' }])
  const [cpf, setCpf] = useState('')
  const [autorizacao, setAutorizacao] = useState<string>()
  const [agenda, setAgenda] = useState(true)
  const dialogo = (aberto: boolean) => <DialogoExcluir aberto={aberto} titulo="Deletar saída antecipada" texto={<>Você tem certeza que deseja deletar a <strong className="font-bold">saída antecipada</strong>?</>} onFechar={() => setExcluir(undefined)} onExcluir={() => setExcluir(undefined)} />
  return <div className="flex flex-col gap-6">
    <Bloco titulo="Hub e perfil" nota="SeletorDependentes, CartaoAtalho, CartaoDadosDependente e GradeOpcoes (Mais opções do desktop, grade de 3 colunas)">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[360px]`}>
          <div className="rounded-2xl bg-[var(--edu-p-600)] pt-2"><SeletorDependentes itens={[{ id: 'luiza', curto: 'Luiza M.', foto: dependente1 }, { id: 'pedro', curto: 'Pedro M.', foto: dependente2 }]} ativo={ativo} onChange={setAtivo} /></div>
          <div className="grid grid-cols-2 gap-2">
            <CartaoAtalho titulo="Desempenho" apoio="Boletim, notas e frequência" icone={IconDesempenho} cor="#27862C" />
            <CartaoAtalho titulo="Financeiro" apoio="Boletos e IRFF" icone={IconFinanceiro} cor="#D41F1F" />
          </div>
          <CartaoDadosDependente apoio="Nome, CPF e nascimento" icone={IconPessoa} />
        </div>
        <div className={`${fundo} w-[692px] max-w-full`}><GradeOpcoes opcoes={opcoes} /></div>
      </div>
    </Bloco>
    <Bloco titulo="Registros" nota="CartaoRegistro, EstadoVazioRegistro, BotaoAdicionarNovo, CampoSelecionarLista e CampoAnexo (saída antecipada, medicamentos, alergias e restrições)">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[360px]`}>
          <CartaoRegistro imagem={imagemSaida} titulo="Dias: Seg • Ter • Qua" apoio="Horário: 11:00" descricao="Compromisso familiar" onClick={() => {}} />
          <BotaoAdicionarNovo onClick={() => {}} />
          <div className="rounded-xl bg-white p-4"><EstadoVazioRegistro imagem={imagemMedicamento} texto="Nenhum medicamento cadastrado" rotuloBotao="Adicionar medicamento" onAdicionar={() => {}} /></div>
        </div>
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <CampoSelecionarLista valor={lista} opcoes={['Amendoim', 'Lactose', 'Glúten']} onChange={setLista} />
          <CampoAnexo anexos={anexos} onChange={setAnexos} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Responsáveis autorizados" nota="CartaoResponsavel (ativo e expirado), AvatarEditavel (com o lápis no mobile; sem ele no desktop, com Carregar foto e Deletar foto atual na tela), CampoFlutuante, CampoSelecionarDetalhado, CartaoAgendaDigital e QuadroDetalhes">
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <div className="grid grid-cols-3 gap-2"><CartaoResponsavel nome="Lindalva" foto={fotoLindalva} onClick={() => {}} /><CartaoResponsavel nome="Carlos" expirado onClick={() => {}} /></div>
          <div className="flex items-center justify-center gap-6"><AvatarEditavel foto={fotoLindalva} onEditar={() => {}} /><AvatarEditavel /></div>
          <CampoFlutuante rotulo="CPF" valor={cpf} inputMode="numeric" onChange={setCpf} />
        </div>
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <CampoSelecionarDetalhado valor={autorizacao} opcoes={autorizacoes} onChange={setAutorizacao} />
          <CartaoAgendaDigital ligado={agenda} onChange={setAgenda} />
          <QuadroDetalhes linhas={[{ rotulo: 'CPF', valor: '123.456.789-00' }, { rotulo: 'Autorização', valor: 'Contínua' }, { rotulo: 'Acesso a agenda digital', valor: 'Sim' }]} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="DialogoExcluir" nota="mobile: 328px, ação em cima e Cancelar embaixo; desktop (dentro do ModoDesktop): 400px, Cancelar e a ação lado a lado">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setExcluir('mobile')}>Deletar (mobile)</Button>
        <Button variant="outline" onClick={() => setExcluir('desktop')}>Deletar (desktop)</Button>
      </div>
      {dialogo(excluir === 'mobile')}
      <ModoDesktop.Provider value>{dialogo(excluir === 'desktop')}</ModoDesktop.Provider>
    </Bloco>
  </div>
}
