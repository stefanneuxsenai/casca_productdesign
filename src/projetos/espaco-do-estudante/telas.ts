// Telas do Espaço do Estudante (rota + menu). As páginas ficam em ./telas/.
import { Bell, ChartColumn, Home, Smartphone, User, Wallet } from '@/components/icons'
import type { Screen } from '../tipos'
import HomeEstudanteMobile from './telas/home-inicio'
import Inicio from './telas/inicio'
import Notificacoes from './telas/notificacoes'
import ConfigNotificacoes, { ConfigNotificacoesEmail, ConfigNotificacoesWhatsapp } from './telas/config-notificacoes'
import DescubraSeuFuturo from './telas/descubra-seu-futuro'
import DesempenhoLista from './telas/desempenho/lista'
import DesempenhoCurso from './telas/desempenho/curso'
import DesempenhoDetalhe from './telas/desempenho/detalhe'
import DesempenhoHabilidade, { DesempenhoRaEnviado } from './telas/desempenho/habilidade'
import { DesempenhoAcompanhamento, DesempenhoRegimeAtividade } from './telas/desempenho/programas'
import DesempenhoNiveis, { DesempenhoInstrumento } from './telas/desempenho/competencia'
import Financeiro from './telas/financeiro/financeiro'
import FinanceiroContrato from './telas/financeiro/contrato'
import Perfil from './telas/perfil/perfil'
import PendenciaDocumentacao, { PendenciaCurso } from './telas/pendencias/pendencias'
import PendenciaDocumento from './telas/pendencias/documento'
import Documentos, { DocumentosPasta } from './telas/documentos/documentos'
import Certificados from './telas/certificados/certificados'
import AssinaturaDocumentos, { AssinaturaDocumento } from './telas/assinaturas/assinaturas'
import CarteiraTransporte, { CarteiraTermo } from './telas/carteira-transporte/carteira-transporte'
import PesquisasFeedback from './telas/pesquisas/pesquisas'
import IdentificacaoEstudantil from './telas/identificacao/identificacao'
import ResponderPesquisa, { PesquisaConcluida } from './telas/pesquisas/responder'
import RespostasFeedback from './telas/pesquisas/respostas'
import CentralAjuda, { CentralAjudaTopico } from './telas/central-ajuda/central-ajuda'
import ContatoAjuda, { ContatoConcluido } from './telas/central-ajuda/contato'
import QuadroHorarios from './telas/quadro-horarios/quadro-horarios'
import EditaisRematricula from './telas/rematricula/editais'
import EditalRematricula from './telas/rematricula/edital'
import UcsRematricula from './telas/rematricula/ucs'
import ListaUcsRematricula from './telas/rematricula/lista-ucs'
import ListaRequerimentos from './telas/requerimentos/lista'
import DetalheRequerimento from './telas/requerimentos/detalhe'
import NovoRequerimento from './telas/requerimentos/informacoes-gerais'
import TermosRequerimento from './telas/requerimentos/termos'
import InformacoesRequerimento from './telas/requerimentos/informacoes'
import UcsRequerimento from './telas/requerimentos/ucs'
import DadosCadastraisRequerimento from './telas/requerimentos/dados-cadastrais'
import ExtrasRequerimento from './telas/requerimentos/extras'
import ConclusaoRequerimento from './telas/requerimentos/concluido'
import RegimeRematricula from './telas/rematricula/regime'
import ResponsavelRematricula from './telas/rematricula/responsavel'
import RematriculaConcluida from './telas/rematricula/concluida'
import ContratoRematricula from './telas/rematricula/contrato'
import MetodoRematricula from './telas/rematricula/metodo'
import ParcelasRematricula from './telas/rematricula/parcelas'
import AssinaturaRematricula from './telas/rematricula/assinatura'
import AtendimentoAjuda from './telas/central-ajuda/atendimento'
import ConversaAjuda, { DetalhesConversa } from './telas/central-ajuda/conversa'
import { PerfilContato, PerfilDados, PerfilEndereco, PerfilPolo, PerfilResponsaveis, PerfilSenha } from './telas/perfil/cadastro'
import { Alergias, RestricoesAlimentares } from './telas/dependentes/area-saude'
import { comRedirecionamento } from './telas/faixa-contexto'
import MedicamentosDependente from './telas/dependentes/medicamentos'
import { registrarResolverTelas } from './telas/origem-ajuda'
import AgendaDigital from './telas/agenda-digital/agenda-digital'
import KitMaterial from './telas/kit-material/kit-material'
import CompraKit from './telas/kit-material/compra'
import PagamentoKit from './telas/kit-material/pagamento'
import PixKit from './telas/kit-material/pix'
import ConcluidaKit from './telas/kit-material/concluida'
import DetalheKit from './telas/kit-material/detalhe'
import MemoriasAgenda from './telas/agenda-digital/memorias'
import Mensagens from './telas/mensagens/mensagens'
import Login from './telas/acesso/login'
import RecuperarConta from './telas/acesso/recuperar'
import VerificacaoIdentidade from './telas/acesso/identidade'
import AlterarSenhaAcesso from './telas/acesso/redefinir'
import QrCodePagamento from './telas/acesso/qrcode'
import Splash from './telas/acesso/splash'
import { AcompanhamentoAluno, AcompanhamentoAlunos, AcompanhamentoCursos } from './telas/monitor/acompanhamento'
import FichaAvaliativa from './telas/monitor/ficha-avaliativa'
import { OcorrenciaDetalhe, OcorrenciaFormulario } from './telas/monitor/ocorrencia'
import Onboarding from './telas/acesso/onboarding'
import { TelaErro404, TelaErroGeral, TelaManutencao } from './telas/erros/erros'
import ResponsaveisDependente from './telas/dependentes/responsaveis'
import SaidaAntecipadaDependente from './telas/dependentes/saida-antecipada'
import { ContatoDependente, DadosDependente, EnderecoDependente, MeusDependentes, PerfilDependente } from './telas/dependentes/dependentes'
import { criarTelaEmConstrucao } from './telas/em-construcao'
import { rotasEstudante, telasEmConstrucao } from './telas/rotas-estudante'
import { telasCentralRelacionamento } from './central-relacionamento/telas'

export const telasEspacoDoEstudante: Screen[] = [
  // '/' substitui o "Bem-vindo ao ProtoShell" da casca enquanto este projeto está ativo
  { path: '/', title: 'Início', group: 'Sistema', icon: Home, component: Inicio },
  { path: '/home-estudante-mobile', title: 'Home do Estudante', group: 'Telas', icon: Smartphone, component: HomeEstudanteMobile, profiles: ['Estudante', 'Responsável', 'Administrador', 'Monitor'], telaCheiaMobile: true },
  { path: '/notificacoes', title: 'Notificações', group: 'Telas', icon: Bell, component: Notificacoes, profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true },
  { path: rotasEstudante.configNotificacoes, title: 'Notificações: configurações', group: 'Telas', icon: Bell, component: ConfigNotificacoes, profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.configNotificacoesEmail, title: 'Notificações via e-mail', group: 'Telas', icon: Bell, component: ConfigNotificacoesEmail, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.configNotificacoesWhatsapp, title: 'Notificações via WhatsApp', group: 'Telas', icon: Bell, component: ConfigNotificacoesWhatsapp, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenho, title: 'Desempenho', group: 'Telas', icon: ChartColumn, component: comRedirecionamento(DesempenhoLista, rotasEstudante.desempenho), profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true },
  { path: rotasEstudante.desempenhoCurso, title: 'Desempenho do curso', group: 'Telas', icon: ChartColumn, component: DesempenhoCurso, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenhoDetalhe, title: 'Desempenho: detalhe', group: 'Telas', icon: ChartColumn, component: DesempenhoDetalhe, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenhoHabilidade, title: 'Desempenho: habilidade do RA', group: 'Telas', icon: ChartColumn, component: DesempenhoHabilidade, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenhoRaEnviado, title: 'Desempenho: atividade enviada', group: 'Telas', icon: ChartColumn, component: DesempenhoRaEnviado, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenhoRegime, title: 'Desempenho: atividade do regime domiciliar', group: 'Telas', icon: ChartColumn, component: DesempenhoRegimeAtividade, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenhoAcompanhamento, title: 'Desempenho: acompanhamento pedagógico', group: 'Telas', icon: ChartColumn, component: DesempenhoAcompanhamento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenhoNiveis, title: 'Desempenho: níveis de desempenho da UC', group: 'Telas', icon: ChartColumn, component: DesempenhoNiveis, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.desempenhoInstrumento, title: 'Desempenho: níveis de desempenho do instrumento', group: 'Telas', icon: ChartColumn, component: DesempenhoInstrumento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.financeiro, title: 'Financeiro', group: 'Telas', icon: Wallet, component: Financeiro, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true },
  { path: rotasEstudante.financeiroContrato, title: 'Financeiro: detalhes do contrato', group: 'Telas', icon: Wallet, component: FinanceiroContrato, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.perfil, title: 'Perfil', group: 'Telas', icon: User, component: Perfil, profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true },
  { path: rotasEstudante.perfilDados, title: 'Perfil: dados pessoais', group: 'Telas', icon: User, component: PerfilDados, profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.perfilEndereco, title: 'Perfil: endereço', group: 'Telas', icon: User, component: PerfilEndereco, profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.perfilContato, title: 'Perfil: contato', group: 'Telas', icon: User, component: PerfilContato, profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.perfilSenha, title: 'Perfil: alterar senha', group: 'Telas', icon: User, component: PerfilSenha, profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.perfilResponsaveis, title: 'Perfil: responsáveis', group: 'Telas', icon: User, component: PerfilResponsaveis, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.perfilPolo, title: 'Perfil: polo EaD', group: 'Telas', icon: User, component: PerfilPolo, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pendencias, title: 'Pendência de Documentação', group: 'Telas', icon: Smartphone, component: PendenciaDocumentacao, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pendenciasCurso, title: 'Pendência de Documentação: curso', group: 'Telas', icon: Smartphone, component: PendenciaCurso, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pendenciasDocumento, title: 'Pendência de Documentação: documento', group: 'Telas', icon: Smartphone, component: PendenciaDocumento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.documentos, title: 'Documentos', group: 'Telas', icon: Smartphone, component: Documentos, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.documentosPasta, title: 'Documentos: pasta', group: 'Telas', icon: Smartphone, component: DocumentosPasta, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.certificados, title: 'Certificados', group: 'Telas', icon: Smartphone, component: comRedirecionamento(Certificados, rotasEstudante.certificados), profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.assinaturas, title: 'Assinatura de documentos', group: 'Telas', icon: Smartphone, component: comRedirecionamento(AssinaturaDocumentos, rotasEstudante.assinaturas), profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.assinaturasDocumento, title: 'Assinatura de documentos: documento', group: 'Telas', icon: Smartphone, component: AssinaturaDocumento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.carteira, title: 'Carteira de transporte público', group: 'Telas', icon: Smartphone, component: CarteiraTransporte, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.carteiraTermo, title: 'Carteira de transporte: termo de aceite', group: 'Telas', icon: Smartphone, component: CarteiraTermo, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.identificacao, title: 'Identificação Estudantil', group: 'Telas', icon: Smartphone, component: IdentificacaoEstudantil, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pesquisas, title: 'Pesquisas e Feedback', group: 'Telas', icon: Smartphone, component: comRedirecionamento(PesquisasFeedback, rotasEstudante.pesquisas), profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pesquisasResponder, title: 'Pesquisas e Feedback: responder', group: 'Telas', icon: Smartphone, component: ResponderPesquisa, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.ajuda, title: 'Central de ajuda', group: 'Telas', icon: Smartphone, component: CentralAjuda, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.ajudaTopico, title: 'Central de ajuda: tópico', group: 'Telas', icon: Smartphone, component: CentralAjudaTopico, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.ajudaContato, title: 'Central de ajuda: entrar em contato', group: 'Telas', icon: Smartphone, component: ContatoAjuda, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.ajudaContatoConcluido, title: 'Central de ajuda: mensagem enviada', group: 'Telas', icon: Smartphone, component: ContatoConcluido, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematricula, title: 'Rematrícula', group: 'Telas', icon: Smartphone, component: comRedirecionamento(EditaisRematricula, rotasEstudante.rematricula), profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaEdital, title: 'Rematrícula: detalhe do edital', group: 'Telas', icon: Smartphone, component: EditalRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaUcs, title: 'Rematrícula: unidades curriculares', group: 'Telas', icon: Smartphone, component: UcsRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentos, title: 'Requerimentos', group: 'Telas', icon: Smartphone, component: ListaRequerimentos, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoDetalhe, title: 'Requerimentos: detalhes', group: 'Telas', icon: Smartphone, component: DetalheRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoNovo, title: 'Novo requerimento', group: 'Telas', icon: Smartphone, component: NovoRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoInformacoes, title: 'Novo requerimento: informações', group: 'Telas', icon: Smartphone, component: InformacoesRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoDados, title: 'Novo requerimento: dados cadastrais', group: 'Telas', icon: Smartphone, component: DadosCadastraisRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoExtras, title: 'Novo requerimento: informações extras', group: 'Telas', icon: Smartphone, component: ExtrasRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoUcs, title: 'Novo requerimento: unidades curriculares', group: 'Telas', icon: Smartphone, component: UcsRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoTermos, title: 'Novo requerimento: termos', group: 'Telas', icon: Smartphone, component: TermosRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.requerimentoConcluido, title: 'Novo requerimento: conclusão', group: 'Telas', icon: Smartphone, component: ConclusaoRequerimento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaRegime, title: 'Rematrícula: regime de permanência', group: 'Telas', icon: Smartphone, component: RegimeRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaUcsLista, title: 'Rematrícula: lista de unidades curriculares', group: 'Telas', icon: Smartphone, component: ListaUcsRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaResponsavel, title: 'Rematrícula: responsável financeiro', group: 'Telas', icon: Smartphone, component: ResponsavelRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaConcluida, title: 'Rematrícula: conclusão', group: 'Telas', icon: Smartphone, component: RematriculaConcluida, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaContrato, title: 'Rematrícula: informações de contrato', group: 'Telas', icon: Smartphone, component: ContratoRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaMetodo, title: 'Rematrícula: método de pagamento', group: 'Telas', icon: Smartphone, component: MetodoRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaParcelas, title: 'Rematrícula: visualizar parcelas', group: 'Telas', icon: Smartphone, component: ParcelasRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.rematriculaAssinatura, title: 'Rematrícula: assinatura do contrato', group: 'Telas', icon: Smartphone, component: AssinaturaRematricula, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.quadro, title: 'Quadro de horários', group: 'Telas', icon: Smartphone, component: comRedirecionamento(QuadroHorarios, rotasEstudante.quadro), profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.atendimento, title: 'Central de ajuda: atendimento', group: 'Telas', icon: Smartphone, component: AtendimentoAjuda, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.atendimentoConversa, title: 'Central de ajuda: conversa', group: 'Telas', icon: Smartphone, component: ConversaAjuda, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.atendimentoDetalhes, title: 'Central de ajuda: detalhes do atendimento', group: 'Telas', icon: Smartphone, component: DetalhesConversa, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pesquisasConcluida, title: 'Pesquisas e Feedback: concluída', group: 'Telas', icon: Smartphone, component: PesquisaConcluida, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pesquisasRespostas, title: 'Pesquisas e Feedback: respostas', group: 'Telas', icon: Smartphone, component: RespostasFeedback, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.descubra, title: 'Descubra seu futuro', group: 'Telas', icon: Smartphone, component: DescubraSeuFuturo, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.agendaDigital, title: 'Agenda digital', group: 'Telas', icon: Smartphone, component: AgendaDigital, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.agendaMemorias, title: 'Agenda digital: Memórias', group: 'Telas', icon: Smartphone, component: MemoriasAgenda, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  // Acesso (desktop, Figma Recuperar conta): telas antes do login, fora do menu e sem barra do Estudante
  { path: rotasEstudante.entrar, title: 'Entrar', group: 'Telas', icon: Smartphone, component: Login, profiles: ['Estudante', 'Responsável', 'SCTEC'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.entrarRecuperar, title: 'Recuperar conta', group: 'Telas', icon: Smartphone, component: RecuperarConta, profiles: ['Estudante', 'Responsável', 'SCTEC'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.entrarIdentidade, title: 'Verificação de identidade', group: 'Telas', icon: Smartphone, component: VerificacaoIdentidade, profiles: ['Estudante', 'Responsável', 'SCTEC'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.entrarRedefinir, title: 'Alterar senha (acesso)', group: 'Telas', icon: Smartphone, component: AlterarSenhaAcesso, profiles: ['Estudante', 'Responsável', 'SCTEC'], telaCheiaMobile: true, hidden: true },
  // Acompanhamento de cotista (Monitor): cursos, alunos e detalhe do aluno
  { path: rotasEstudante.acompanhamento, title: 'Acompanhamento de cotista', group: 'Telas', icon: Smartphone, component: AcompanhamentoCursos, profiles: ['Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.acompanhamentoAlunos, title: 'Acompanhamento: alunos', group: 'Telas', icon: Smartphone, component: AcompanhamentoAlunos, profiles: ['Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.acompanhamentoAluno, title: 'Acompanhamento: aluno', group: 'Telas', icon: Smartphone, component: AcompanhamentoAluno, profiles: ['Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.novaOcorrencia, title: 'Nova ocorrência', group: 'Telas', icon: Smartphone, component: OcorrenciaFormulario, profiles: ['Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.ocorrencia, title: 'Ocorrência', group: 'Telas', icon: Smartphone, component: OcorrenciaDetalhe, profiles: ['Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.fichaAvaliativa, title: 'Ficha avaliativa', group: 'Telas', icon: Smartphone, component: FichaAvaliativa, profiles: ['Monitor'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.entrarSplash, title: 'Splash', group: 'Telas', icon: Smartphone, component: Splash, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.entrarOnboarding, title: 'Onboarding', group: 'Telas', icon: Smartphone, component: Onboarding, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.erro404, title: 'Erro 404', group: 'Telas', icon: Smartphone, component: TelaErro404, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.erroGeral, title: 'Erro geral', group: 'Telas', icon: Smartphone, component: TelaErroGeral, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.manutencao, title: 'Sistema em manutenção', group: 'Telas', icon: Smartphone, component: TelaManutencao, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.pagamentoQrcode, title: 'Pagamento por QR Code', group: 'Telas', icon: Smartphone, component: QrCodePagamento, profiles: ['Estudante', 'Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.mensagens, title: 'Mensagens', group: 'Telas', icon: Smartphone, component: Mensagens, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.kitMaterial, title: 'Comprar Material', group: 'Telas', icon: Smartphone, component: KitMaterial, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.kitMaterialCompra, title: 'Comprar Material: selecione o material', group: 'Telas', icon: Smartphone, component: CompraKit, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.kitMaterialPagamento, title: 'Comprar Material: forma de pagamento', group: 'Telas', icon: Smartphone, component: PagamentoKit, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.kitMaterialPix, title: 'Comprar Material: pagamento com Pix', group: 'Telas', icon: Smartphone, component: PixKit, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.kitMaterialConcluida, title: 'Comprar Material: pedido concluído', group: 'Telas', icon: Smartphone, component: ConcluidaKit, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.kitMaterialDetalhe, title: 'Comprar Material: visualizar compra', group: 'Telas', icon: Smartphone, component: DetalheKit, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentes, title: 'Meus dependentes', group: 'Telas', icon: Smartphone, component: MeusDependentes, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesPerfil, title: 'Meus dependentes: perfil do dependente', group: 'Telas', icon: Smartphone, component: PerfilDependente, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesDados, title: 'Meus dependentes: dados pessoais', group: 'Telas', icon: Smartphone, component: DadosDependente, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesContato, title: 'Meus dependentes: contato', group: 'Telas', icon: Smartphone, component: ContatoDependente, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesEndereco, title: 'Meus dependentes: endereço', group: 'Telas', icon: Smartphone, component: EnderecoDependente, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesAlergias, title: 'Meus dependentes: alergias', group: 'Telas', icon: Smartphone, component: Alergias, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesRestricoes, title: 'Meus dependentes: restrições alimentares', group: 'Telas', icon: Smartphone, component: RestricoesAlimentares, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesMedicamentos, title: 'Meus dependentes: medicamentos', group: 'Telas', icon: Smartphone, component: MedicamentosDependente, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesResponsaveis, title: 'Meus dependentes: responsáveis', group: 'Telas', icon: Smartphone, component: ResponsaveisDependente, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  { path: rotasEstudante.dependentesSaida, title: 'Meus dependentes: saída antecipada', group: 'Telas', icon: Smartphone, component: SaidaAntecipadaDependente, profiles: ['Responsável'], telaCheiaMobile: true, hidden: true },
  // Central de Relacionamento (Operador e Gestor, só Desktop): módulo isolado em ./central-relacionamento
  ...telasCentralRelacionamento,
  // Destinos das interações do Figma ainda não prototipados (fora do menu; abertos pela navegação do app)
  ...telasEmConstrucao.map((t) => ({ path: rotasEstudante[t.id], title: t.titulo, group: 'Telas' as const, icon: Smartphone, component: criarTelaEmConstrucao(t), profiles: ['Estudante', 'Responsável', 'Monitor'], telaCheiaMobile: true, hidden: true })),
]
// A gaveta da Central de ajuda mantém ao fundo a página de onde foi aberta (telas/origem-ajuda.ts)
registrarResolverTelas((caminho) => telasEspacoDoEstudante.find((t) => t.path === caminho)?.component)
