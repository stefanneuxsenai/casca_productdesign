import { useState } from 'react'
import { Bell, CalendarDays, FileText, Moon, Search, Star, Wallet } from '@/components/icons'
import { Bloco } from '@/pages/vitrine-ui'
import { BotaoIcone, BotaoLinkPerfil, BotaoPolegar, FabFechar } from './acoes'
import { ChipAssistivo, ChipFiltro, MarcadorBadge } from './chips'
import { CampoTextoLongo, DocumentoAnexado, EnvioArquivo } from './campos'
import { Etiqueta } from './desempenho-conteudo'
import { AvatarEdu, GrupoAvatares } from './avatar'
import { CartaoNotificacao, SeloNotificacao } from './notificacao'
import { CartaoEmpilhado, CartaoHorizontal, CartaoNoticiaData, CartaoPastaColapsavel, EstadoAtualizado, PerfilResponsavelStatus } from './cards-gerais'
import { CartaoCursoTurma, CartaoHistorico, CartaoRegistroSelecionavel, CartaoResponsavelPorcentagem, CartaoSolicitacao, CartaoUcColapsavel } from './desempenho-cards'
import { AlertaIcone, CartaoLinkDestaque, CartaoLinkInterativo, CartaoNoticiaImagem, CartaoNotasWidget, GrupoAvisosHome } from './home'
import { CartaoEstudanteCotista, CartaoFichaCotista, CartaoResumoCotista, LinhaEstudanteCotista } from './cotistas'
import { AvisoPublicacoesAgendadas, BuscaPublicacoes, CartaoMetadadosCompacto, CartaoResumoPublicacoes, CartaoWidgetPublicacao, LinhaAutorPublicacao, MetadadosPublicacao } from './publicacao-resumo'
import { BarraNovaPublicacao, CabecalhoNovaPublicacao, CampoPublicacao, CartaoNovaPublicacao, LinhaNovaAcao } from './publicacao-criar'
import { iconesDetalheAgenda, PublicacaoAgenda, SeparadorData } from './agenda-feed'
import { AvisoTarefaFeita, CabecalhoPublicacao, CartaoAprovacaoPublicacao, CartaoPublicacao, LinhaDetalhePost } from './publicacao-card'
import { BotaoGerarTexto, BotaoInfoPost, BotaoReacaoPost, BotaoTituloPost, GrupoInteracaoPost, SeloFixado } from './publicacao'
import { BotaoHorario, CartaoAlunoAcoes, CartaoHorarioTrabalho, CartaoMensagemAutomatica, CartaoRemedio, CartaoSelecionavel, CartaoTurma, GrupoOpcoesEmoji, LinhaAlunoExpansivel, PeriodoHorario } from './diario'

// Seções da vitrine: botões, chips e selos, campos de texto longo e envio de arquivo. Registradas em src/projetos/vitrines.ts.
const caixa = 'w-[360px] space-y-3 rounded-xl bg-white p-4'

export function VitrineBotoes() {
  const [noturno, setNoturno] = useState(false)
  const [polegar, setPolegar] = useState<'gostei' | 'nao-gostei' | null>('gostei')
  return <div className="space-y-6">
    <Bloco titulo="BotaoLinkPerfil (Button_Link_Profile)" nota="estados normal, selecionado, notificação (selo) e switch">
      <div className={caixa}>
        <BotaoLinkPerfil rotulo="Financeiro" icone={<Wallet />} onClick={() => {}} />
        <BotaoLinkPerfil rotulo="Documentos" icone={<FileText />} selecionado onClick={() => {}} />
        <BotaoLinkPerfil rotulo="Notificações" icone={<Bell />} selo={<MarcadorBadge valor={3} hierarquia="alerta" />} onClick={() => {}} />
        <BotaoLinkPerfil rotulo="Modo escuro" icone={<Moon />} interruptor={{ ligado: noturno, onChange: setNoturno }} />
      </div>
    </Bloco>
    <Bloco titulo="BotaoIcone (Button_Icon)" nota="estilos preenchido, contorno, tonal e padrão; cores primária, neutra e clara; tamanhos grande 40, médio 36 e pequeno 30; desabilitado a 38%">
      <div className="space-y-3 rounded-xl bg-[#444655] p-4">
        {(['preenchido', 'contorno', 'tonal', 'padrao'] as const).map((e) => <div key={e} className="flex flex-wrap items-center gap-3">
          <span className="w-20 text-xs text-white">{e}</span>
          {(['primaria', 'neutra', 'clara'] as const).map((c) => <BotaoIcone key={c} estilo={e} cor={c} rotulo={`${e} ${c}`} icone={<Star />} />)}
          <BotaoIcone estilo={e} tamanho="medio" rotulo={`${e} médio`} icone={<Star />} />
          <BotaoIcone estilo={e} tamanho="pequeno" rotulo={`${e} pequeno`} icone={<Star />} />
          <BotaoIcone estilo={e} desativado rotulo={`${e} desabilitado`} icone={<Star />} />
        </div>)}
      </div>
    </Bloco>
    <Bloco titulo="BotaoPolegar (Thumbs_Button) e FabFechar (Small FAB_Button_Close)">
      <div className="flex items-center gap-3 rounded-xl bg-white p-4">
        <BotaoPolegar tipo="gostei" ativo={polegar === 'gostei'} onClick={() => setPolegar(polegar === 'gostei' ? null : 'gostei')} />
        <BotaoPolegar tipo="nao-gostei" ativo={polegar === 'nao-gostei'} onClick={() => setPolegar(polegar === 'nao-gostei' ? null : 'nao-gostei')} />
        <FabFechar />
      </div>
    </Bloco>
  </div>
}

export function VitrineChips() {
  const [filtros, setFiltros] = useState<Record<string, boolean>>({ Pendentes: true })
  const [opcao, setOpcao] = useState<'a' | 'b'>('a')
  const [alunoAberto, setAlunoAberto] = useState(true)
  const [novaAberta, setNovaAberta] = useState(true)
  const [textoPost, setTextoPost] = useState('')
  const [avisoHome, setAvisoHome] = useState(0)
  const [ucAberta, setUcAberta] = useState(false)
  const [pastaAberta, setPastaAberta] = useState(false)
  const [registroSel, setRegistroSel] = useState(true)
  return <div className="space-y-6">
    <Bloco titulo="ChipAssistivo (Assistive_Chip)" nota="contorno (padrão) ou elevado">
      <div className="flex flex-wrap gap-2 rounded-xl bg-white p-4">
        <ChipAssistivo rotulo="Adicionar à agenda" icone={<CalendarDays />} />
        <ChipAssistivo rotulo="Favoritar" icone={<Star />} elevado />
        <ChipAssistivo rotulo="Sem ícone" />
      </div>
    </Bloco>
    <Bloco titulo="ChipFiltro (Filter_Chip)" nota="selecionado na cor principal com check; menu mostra a seta">
      <div className="flex flex-wrap gap-2 rounded-xl bg-white p-4">
        {['Pendentes', 'Concluídos', 'Cancelados'].map((f) => <ChipFiltro key={f} rotulo={f} selecionado={!!filtros[f]} onChange={(v) => setFiltros({ ...filtros, [f]: v })} />)}
        <ChipFiltro rotulo="Período" icone={<Search />} menu selecionado={false} onChange={() => {}} />
      </div>
    </Bloco>
    <Bloco titulo="Diário escolar: CartaoTurma, CartaoSelecionavel, CartaoMensagemAutomatica, CartaoRemedio e LinhaAlunoExpansivel" nota="Card_Class_ADM_Diaries, Card_Check_Box, Card_Automatic_Message, Card_Metadata_Student_Details (Remédio) e Card_Details_EarlyDepartureResponsible">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoTurma nome="Turma do Sol" destaque="4 diários" />
        <CartaoSelecionavel titulo="Saída antecipada" descricao="Aviso à escola" selecionado={opcao === 'a'} onChange={() => setOpcao('a')} />
        <CartaoSelecionavel titulo="Autorizados para retirada" descricao="Gerenciar pessoas" selecionado={opcao === 'b'} onChange={() => setOpcao('b')} />
        <CartaoMensagemAutomatica de="01/03" ate="31/03" horario="08:00 às 17:00" etiqueta="Período" mensagem="Em breve retornaremos o contato." />
        <CartaoRemedio nome="Dipirona" dosagem="10 gotas" frequencia="Todos os dias" horarios={['08:00', '14:00']} />
        <CartaoAlunoAcoes nome="Ana Souza"><PeriodoHorario de="13:00" ate="15:00" /><BotaoHorario /></CartaoAlunoAcoes>
        <CartaoAlunoAcoes nome="Pedro Lima" medio><GrupoOpcoesEmoji opcoes={['😴', '😊']} marcada={0} /><BotaoHorario horario="14:30" /></CartaoAlunoAcoes>
        <CartaoHorarioTrabalho dia="Segunda-feira" manha={{ de: '08:00', ate: '12:00' }} tarde={{ de: '13:00', ate: '17:00' }} />
        <LinhaAlunoExpansivel nome="Ana Souza" aberto={alunoAberto} onAlternar={() => setAlunoAberto(!alunoAberto)}><p className="text-sm leading-5 text-[#444655]">Saída antecipada às 15h, com a mãe.</p></LinhaAlunoExpansivel>
      </div>
    </Bloco>
    <Bloco titulo="Publicações: reações, chips e rótulos" nota="Button_Publi_React_Post, Group_Buttons_Interaction_Publi, Button_Info_Day_Time_Text, Button_Alternate_Title_Post, Button_Special_AI e Badge_fixed">
      <div className="w-[360px] space-y-3 rounded-xl bg-white p-4">
        <GrupoInteracaoPost><BotaoReacaoPost tipo="curtida" contagem={12} ativo /><BotaoReacaoPost tipo="comentario" contagem={3} /><BotaoReacaoPost tipo="detalhes" contagem={48} /><BotaoReacaoPost tipo="compartilhar" /></GrupoInteracaoPost>
        <div className="flex flex-wrap items-center gap-2"><BotaoInfoPost>hoje</BotaoInfoPost><BotaoInfoPost>15:30</BotaoInfoPost><BotaoTituloPost rotulo="Agendar" ativo /><BotaoTituloPost rotulo="Privacidade" /></div>
        <div className="flex items-center gap-4"><BotaoGerarTexto /><SeloFixado /></div>
      </div>
    </Bloco>
    <Bloco titulo="Publicações: CartaoPublicacao, CartaoAprovacaoPublicacao e cabeçalhos" nota="Card_Publi_User_Creator, Card_Publi_User_CompletView, Card_Publi_Approve, Publi_Header_Types, Card_Edit_Publi_Scheduled, Publi_Line_Details_Metadata e Card_Alert_Task_Feedback_Positive">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoPublicacao categoria="geral" privacidade="Toda a escola" autor="Marina" cargo="Professora" agendamento={{ texto: '13, Qua • 13:30pm' }} texto="Reunião de pais na sexta-feira, às 18h." interacoes={<GrupoInteracaoPost><BotaoReacaoPost tipo="curtida" contagem={4} /><BotaoReacaoPost tipo="comentario" contagem={1} /></GrupoInteracaoPost>} />
        <CartaoPublicacao categoria="tarefas" contorno autor="Marina" cargo="Professora" texto="Atividade de ciências para casa." detalhes={<LinhaDetalhePost identificador="Turma" texto="Turma do Sol" />} acao={{ rotulo: 'Marcar como feita' }} feedback={<AvisoTarefaFeita />} />
        <CartaoPublicacao categoria="sono" inativa autor="Marina" cargo="Professora" texto="Dormiu 1h30 após o almoço." />
        <CartaoAprovacaoPublicacao><CartaoPublicacao categoria="medicamentos" autor="Marina" cargo="Professora" texto="Dipirona às 14h." /></CartaoAprovacaoPublicacao>
        <div className="flex flex-wrap gap-2">{(['alimentacao', 'banheiro', 'acesso', 'cardapio', 'ocorrencia'] as const).map((c) => <CabecalhoPublicacao key={c} categoria={c} />)}</div>
      </div>
    </Bloco>
    <Bloco titulo="Criar publicação: CampoPublicacao, LinhaNovaAcao, CartaoNovaPublicacao e BarraNovaPublicacao" nota="Publi_Input_Post, Group_Buttons_Attachment, List_Publi_NewAction, Header_Publi_New_Type, Card_Publi_EditPost e Publi_Botton_Bar_Post">
      <div className="w-[375px] space-y-3 rounded-xl bg-[#F2F4F6] py-4">
        <CartaoNovaPublicacao categoria="geral" titulo="Recado" aberto={novaAberta} onAlternar={() => setNovaAberta(!novaAberta)}>
          <div className="space-y-2">
            <CampoPublicacao valor={textoPost} onChange={setTextoPost} />
            <LinhaNovaAcao rotulo="Marcar estudantes" contagem={2} />
            <LinhaNovaAcao rotulo="Tipo de atividade" inativa />
          </div>
        </CartaoNovaPublicacao>
        <CartaoNovaPublicacao categoria="sono" titulo="Sono" />
        <CabecalhoNovaPublicacao categoria="medicamentos" titulo="Medicamento" />
        <BarraNovaPublicacao />
      </div>
    </Bloco>
    <Bloco titulo="Publicações: resumo, busca e metadados" nota="Card_Publi_Group_Resume, Card_Publi_Search, Card_Widget_Publi_Types, Publi_Metadata, Card_Publi_Compacted_Metadata, Card_Publi_Line_Scheduled, Publi_Line_Tittle_Post e Icon_Publi_Number">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <BuscaPublicacoes texto="Você já fez 1300 publicações" />
        <AvisoPublicacoesAgendadas quantidade={2} />
        <CartaoResumoPublicacoes categoria="banheiro" contagem={15} autor="Marina" cargo="Professora" />
        <CartaoResumoPublicacoes categoria="alimentacao" autor="Marina" cargo="Professora"><MetadadosPublicacao linhas={[{ identificador: 'Estudante', texto: 'Larissa Manoela' }, { identificador: 'Tipo', texto: 'Café da manhã' }]} /></CartaoResumoPublicacoes>
        <CartaoWidgetPublicacao categoria="geral" hora="13:30" texto="Prezados Pais/Responsáveis, gostaríamos de lembrar que a nossa reunião acontecerá na sexta-feira." />
        <CartaoMetadadosCompacto linhas={[{ identificador: 'Estudante', texto: 'Larissa Manoela' }]} interacoes={<GrupoInteracaoPost><BotaoReacaoPost tipo="curtida" contagem={2} /></GrupoInteracaoPost>} />
        <LinhaAutorPublicacao autor="Rosângela K." situacao="Em rascunho" />
      </div>
    </Bloco>
    <Bloco titulo="Cards gerais e de notificações" nota="Card_Notification_News, Card_Alert_Feedback_Updated, Card_File_Folder_Collapsible, Card_Perfil_Responsible_Status, Stacked card e Horizontal card (contorno, elevado e preenchido)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoNoticiaData mes="Out" dia="14" titulo="Vem aí o 8º Encontro do Clube de Leitura online" data="Há 3 horas" />
        <EstadoAtualizado />
        <CartaoPastaColapsavel pasta={<span className="text-base leading-6 font-bold text-[#15161F]">Documentos pessoais</span>} aberto={pastaAberta} onAlternar={() => setPastaAberta(!pastaAberta)}><span className="text-sm leading-5 text-[#444655]">RG.pdf</span></CartaoPastaColapsavel>
        <PerfilResponsavelStatus nome="André Pereira" situacao="Pendente" />
        {(['contorno', 'elevado', 'preenchido'] as const).map((e) => <CartaoHorizontal key={e} estilo={e} titulo={`Horizontal ${e}`} apoio="Texto de apoio do cartão" />)}
        <CartaoEmpilhado titulo="Cartão empilhado" apoio="Texto de apoio com a descrição do conteúdo do cartão." acoes={<span className="text-sm leading-5 font-medium text-primary">Ação</span>} />
      </div>
    </Bloco>
    <Bloco titulo="Desempenho, cursos e solicitações" nota="Card_Collapsible_UC_Action_Status_Title-Desktop, Card_Status_Course_Class_Number, Card_Responsáve_Sliders (visualização), Card_History, Card_Request_Number_Status e Card_Register Info_Selectable">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoUcColapsavel titulo="Mundo do Trabalho" situacao="Em curso" aberto={ucAberta} onAlternar={() => setUcAberta(!ucAberta)}><p className="text-sm leading-5 text-[#444655]">Conteúdo da unidade curricular.</p></CartaoUcColapsavel>
        <CartaoCursoTurma edital="2025/1" etiqueta="Matriculado" curso="Técnico em Desenvolvimento de Sistemas" turma="Turma A • Noturno" />
        <CartaoResponsavelPorcentagem nome="André Luiz Pereira" cpf="990.061.199-38" porcentagem={50} etiqueta="Responsável principal" />
        <CartaoHistorico titulo="Dipirona" linhas={['Manhã e tarde', '10 gotas', 'Dias: seg a sex']} />
        <CartaoSolicitacao situacao="Em análise" numero="#12345" servico="Segunda via de boleto" linhas={[{ rotulo: 'Contato', valor: 'aluno@email.com' }, { rotulo: 'Solicitado em', valor: '18/09/2024' }]} />
        <CartaoRegistroSelecionavel titulo="Telefone celular" selecionado={registroSel} onChange={() => setRegistroSel(!registroSel)}><p className="text-sm leading-5 text-[#15161F]">(47) 99999-0000</p></CartaoRegistroSelecionavel>
      </div>
    </Bloco>
    <Bloco titulo="Home: notas, atalhos, notícia e avisos" nota="Card_Widget_Grades_Chart, Card_Links_Interactive (Details, Label e Highlighted), Card_Body_Blog_Image, Card_Body_Alert_Icon e Group_Slider_Alert">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoNotasWidget curso="Técnico em Desenvolvimento de Sistemas" modalidade="Ensino médio integrado" disciplinas={[{ disciplina: 'Mundo do Trabalho', cor: '#5C3FC7', media: '5,00', faltas: 3 }, { disciplina: 'Matemática e suas Tecnologias I', cor: '#58A04A', media: '7,50', faltas: 0 }]} />
        <CartaoNotasWidget vazio />
        <div className="grid grid-cols-2 gap-2"><CartaoLinkInterativo titulo="Mensagens" descricao="2 novas" /><CartaoLinkInterativo titulo="Biblioteca" horizontal /></div>
        <CartaoLinkDestaque titulo="Ambiente Virtual de Aprendizagem (AVA)" descricao="Atividades, trabalhos, avaliações e mais" />
        <CartaoNoticiaImagem data="Há 3 horas" titulo="Vem aí o 8º Encontro do nosso Clube de Leitura online" />
        <AlertaIcone tipo="primario">Seu termo de rematrícula está disponível para assinatura.</AlertaIcone>
        <GrupoAvisosHome avisos={['Seu termo de rematrícula está disponível.', 'Confira o novo quadro de horários.']} atual={avisoHome} onSelect={setAvisoHome} />
      </div>
    </Bloco>
    <Bloco titulo="Cotistas: linha, ficha, estudante e resumo" nota="Body_Title_Tag_Cotista, Card_Interative_Types_Cotista (2) e Card_StatusNumber_Interative_Types_Cotista">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <LinhaEstudanteCotista nome="Anahi Taina de Morais Lima" situacao="Ficha Avaliativa Disponível" />
        <CartaoFichaCotista etiqueta="Ficha pendente" titulo="Ficha avaliativa do 1º trimestre" periodo="01/03 - 31/03" acao="Ver ficha" />
        <CartaoEstudanteCotista nome="Anahi Taina de Morais Lima" matricula="2016590" contagem={2} />
        <CartaoResumoCotista nome="Anahi Taina de Morais Lima" matricula="2016590" contadores={[{ rotulo: 'Ficha Avaliativa', valor: 1 }, { rotulo: 'Ocorrências', valor: 3 }]} />
      </div>
    </Bloco>
    <Bloco titulo="CartaoNotificacao (Card_Notification_Content) e SeloNotificacao (Icons_Notification)" nota="selos comentário, resposta, menção, atividade, reporte, medicamento, publicação e geral; citação, anexo e linhas de apoio; não lida, selecionada e destaque">
      <div className="w-[360px] overflow-hidden rounded-xl bg-white">
        <CartaoNotificacao tipo="comentario" titulo="Ana Souza comentou" data="14:20" descricao="Gostei muito do trabalho da turma." citacao="Podemos repetir a atividade na semana que vem?" anexo="Atividade de ciências" naoLida />
        <CartaoNotificacao tipo="medicamento" titulo="Administrar Dipirona" data="15h" linhas={['#123 • EE EF 2', 'Administrado', 'Receita']} />
        <CartaoNotificacao tipo="publicacao" titulo="Nova publicação" data="Ontem" descricao="Solicitou a aprovação de uma publicação." linhas={['Turma do Sol']} selecionada />
        <CartaoNotificacao tipo="geral" titulo="Aviso geral" data="Seg" descricao="Reunião de pais na sexta-feira." destaque />
        <div className="flex gap-2 p-4">{(['comentario', 'resposta', 'mencao', 'atividade', 'reporte', 'medicamento', 'publicacao', 'geral'] as const).map((t) => <SeloNotificacao key={t} tipo={t} />)}</div>
      </div>
    </Bloco>
    <Bloco titulo="AvatarEdu (Generic_Avatar)" nota="tamanhos xs 24 a xlg 132; tipos letra, usuário e selecionado; estilos redondo e quadrado; borda branca; GrupoAvatares sobrepõe em -12px">
      <div className="space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        {(['redondo', 'quadrado'] as const).map((estilo) => <div key={estilo} className="flex flex-wrap items-end gap-3">
          {(['xs', 'sm', 'md', 'bg', 'lg', 'xlg'] as const).map((t) => <AvatarEdu key={t} tamanho={t} estilo={estilo} letra="Ana" />)}
        </div>)}
        <div className="flex flex-wrap items-center gap-3">
          <AvatarEdu tipo="usuario" /><AvatarEdu tipo="selecionado" /><AvatarEdu letra="B" borda />
          <GrupoAvatares><AvatarEdu letra="A" borda /><AvatarEdu tipo="usuario" borda /><AvatarEdu tipo="selecionado" borda /></GrupoAvatares>
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Etiqueta (Tag_Basic)" nota="esquemas info, positivo, perigo, aviso, neutro, marca e secundária; variantes primário, secundário, terciário e quaternário; sm 20, md 24 e lg 28; removível">
      <div className="space-y-3 rounded-xl bg-white p-4">
        {(['primario', 'secundario', 'quaternario', 'terciario'] as const).map((v) => <div key={v} className="flex flex-wrap items-center gap-2">
          <span className="w-24 text-xs text-[#444655]">{v}</span>
          {(['info', 'positivo', 'perigo', 'aviso', 'neutro', 'marca', 'secundaria'] as const).map((e) => <Etiqueta key={e} esquema={e} variante={v} tamanho="md">{e}</Etiqueta>)}
        </div>)}
        <div className="flex flex-wrap items-center gap-2"><span className="w-24 text-xs text-[#444655]">tamanhos</span>
          <Etiqueta esquema="marca" tamanho="sm">sm</Etiqueta><Etiqueta esquema="marca" tamanho="md">md</Etiqueta><Etiqueta esquema="marca" tamanho="lg">lg</Etiqueta><Etiqueta esquema="marca" tamanho="md" onRemover={() => {}}>removível</Etiqueta>
        </div>
      </div>
    </Bloco>
    <Bloco titulo="MarcadorBadge (Badge_Marker)" nota="neutra, marca, alerta, sucesso e clara; sm, md e lg">
      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4">
        {(['neutra', 'marca', 'alerta', 'sucesso'] as const).map((h) => <MarcadorBadge key={h} valor={12} hierarquia={h} />)}
        <MarcadorBadge valor={5} tamanho="sm" hierarquia="alerta" /><MarcadorBadge valor={128} tamanho="lg" hierarquia="marca" /><MarcadorBadge icone={<Bell />} hierarquia="marca" />
        <span className="rounded-lg bg-primary p-2"><MarcadorBadge valor={4} hierarquia="clara" /></span>
      </div>
    </Bloco>
  </div>
}

export function VitrineCampos() {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('Texto muito curto')
  return <div className="space-y-6">
    <Bloco titulo="CampoTextoLongo (Textarea)" nota="Fill (#F2F4F6) ou Outline; rótulo dentro; legenda com contador; erro">
      <div className="flex flex-wrap gap-4">
        <div className={caixa}><CampoTextoLongo rotulo="Descreva sua solicitação" valor={texto} onChange={setTexto} placeholder="Conte o que aconteceu" apoio="Seja breve e objetivo" limite={240} /></div>
        <div className={caixa}><CampoTextoLongo rotulo="Justificativa" tipo="outline" valor={erro} onChange={setErro} erro={erro.length < 20 ? 'Escreva pelo menos 20 caracteres' : undefined} limite={120} /></div>
      </div>
    </Bloco>
    <Bloco titulo="EnvioArquivo e DocumentoAnexado (Upload_File, Upload_Document)" nota="o envio é simulado no navegador; o progresso usa o rosa Secondary">
      <div className="flex flex-wrap gap-4">
        <div className="w-[360px] rounded-xl bg-white p-4"><EnvioArquivo /></div>
        <div className={caixa}><DocumentoAnexado nome="historico-escolar.pdf" tamanho="320 KB" onBaixar={() => {}} /><DocumentoAnexado nome="foto-3x4.jpg" tamanho="1,2 MB" tipo="imagem" progresso={60} onRemover={() => {}} /></div>
      </div>
    </Bloco>
    <Bloco titulo="PublicacaoAgenda e SeparadorData (feed da Agenda digital)" nota="Card_Publi_User_CompletView com Publi_Header_Types_Responsible e Divider_Data; recuado para sessões com linhas de detalhe, sem recuo no Recado; Ler mais corta o texto longo">
      <div className="w-[360px] rounded-xl bg-white">
        <PublicacaoAgenda autor="Rosangela K." cargo="Professor" privacidade="Privada" hora="10:30" texto="Luiza fez o lanche da manhã." comentarios={1} detalhes={[{ identificador: 'Tipo', texto: 'Café da manhã', icone: iconesDetalheAgenda.tipo }, { identificador: 'Como comeu', texto: 'Comeu bem', icone: iconesDetalheAgenda.humor }]} />
        <SeparadorData rotulo="Ontem" />
        <PublicacaoAgenda autor="Rosangela K." cargo="Professor" privacidade="Todos da turma" hora="10:30" recuado={false} fixada curtidas={10} texto="Prezados Pais/Responsáveis, gostaríamos de lembrar que a nossa Reunião de Pais e Mestres ocorrerá na próxima sexta-feira, às 18h." onCompartilhar={() => {}} />
      </div>
    </Bloco>
  </div>
}
