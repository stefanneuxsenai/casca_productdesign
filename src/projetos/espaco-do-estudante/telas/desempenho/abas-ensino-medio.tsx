import { useState } from 'react'
import { EmptyState } from '@/components/wf'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { CartaoAcompanhamento, CartaoAtividade, ItemDisciplina, type AtividadeRegime } from '../../design-system/componentes/desempenho-regime'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { SeletorPeriodo } from '../../design-system/componentes/desempenho'
import { ItemInfo, ListaInfo, VisualizadorBoletim } from '../../design-system/componentes/desempenho-conteudo'
import imagemParecer from '../../design-system/ilustracoes/img/desempenho/boletim.png'
import { CartaoRa, type HabilidadeRa, type MensagemRa } from '../../design-system/componentes/desempenho-ra'
import { DocumentoAnexado } from '../../design-system/componentes/campos'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
// Ensino médio: programas RA (Recomposição de Aprendizagem, antigo PPE — Figma RA 10497, vazio 10749) e PEI (Plano
// Educacional Individualizado — PEI 1 10506, PEI 2 10527). A habilidade abre em /desempenho/habilidade.
export const habilidadesRa: HabilidadeRa[] = [{ id: 'h1', titulo: 'Habilidade H1', criadoEm: '10/09/2024', situacao: 'Em andamento', esquema: 'aviso', periodo: '1º período' }]
export const enunciadoRa = 'O(A) aluno(a) deve produzir um trabalho escrito a mão e a caneta preta ou azul, onde deve apresentar a definição de fração e porcentagem, bem como sua aplicabilidade e importância no dia a dia , e dar exemplos, com a finalidade de destacar a existência de variadas situações em que as utilizamos. Esse relatório deve conter no mínimo 2 páginas (frente e verso) e deve apresentar também a resolução de 5 questões variadas dos temas. Precisa estar com letra legível, limpo e bem apresentado. Capricho e criatividade serão levados em conta, bem como a abordagem clara e de fácil entendimento. Faça o relatório no caderno de Matemática (Professora Myrelle) e encaminhe a foto das páginas com o máximo de qualidade possível no Portfólio (Aba PPE) . Bons estudos e até mais :)'
export const mensagensRa: MensagemRa[] = [
  { id: 'm1', data: 'Quarta-feira', autor: 'José dos Santos', papel: 'Docente', texto: 'Olá Allan, envie o arquivo para que eu possa avaliar', hora: '15:00', lado: 'esquerda' },
  { id: 'm2', texto: 'Ok, ja estou enviando novamente', hora: '12:00', lado: 'direita' },
  { id: 'm3', data: 'Hoje', autor: 'José dos Santos', papel: 'Docente', texto: 'Ok, fico no aguardo', hora: '15:00', lado: 'esquerda' },
]

/** Aba RA: habilidades da UC (Matemática e suas Tecnologias I); estado "ra-vazio" mostra "Nenhum RA disponível". */
export function AbaRa() {
  const navegar = useNavegarComTransicao()
  if (useScreenStatus() === 'ra-vazio') return <div className="flex flex-col items-center justify-center gap-4 p-4">
    <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-dados" tamanho={106} />} title="" description={<span className="text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Nenhum RA disponível</span>} />
  </div>
  return <CartaoRa titulo="Matemática e suas Tecnologias I" habilidades={habilidadesRa} onAbrir={(h) => navegar(`${rotasEstudante.desempenhoHabilidade}?ra=${h}`, 'entrar')} />
}

// Regime Domiciliar (10793 sem período, 10838 com período; folha Detalhamento 10863). "Visualizar" abre a atividade
// em /desempenho/regime. As respostas salvas ficam guardadas enquanto o protótipo está aberto.
export const disciplinasRegime: { id: string; nome: string; atividades: AtividadeRegime[] }[] = [
  { id: 'matematica', nome: 'Matemática e suas Tecnologias I', atividades: [
    { id: 'prova-extra', titulo: 'Prova Extra - Álgebra simples', responsavel: 'Sandro Costa da Rosa', situacao: 'Em andamento', esquema: 'info', entrega: '13/08/2025', solicitacao: '01/08/2025', arquivo: { nome: 'Prova Extra', tamanho: '100 MB' } },
    { id: 'video', titulo: 'Atividade de video', responsavel: 'Sandro Costa da Rosa', situacao: 'Finalizado', esquema: 'positivo', entrega: '01/08/2025', solicitacao: '20/07/2025', arquivo: { nome: 'Atividade de video', tamanho: '100 MB' } },
  ] },
  { id: 'portugues', nome: 'Português', atividades: [
    { id: 'redacao', titulo: 'Redação - Texto dissertativo', responsavel: 'Helena Martins Vieira', situacao: 'Em andamento', esquema: 'info', entrega: '20/08/2025', solicitacao: '05/08/2025', arquivo: { nome: 'Proposta de redação', tamanho: '100 MB' } },
  ] },
]
export const respostasRegime = new Map<string, string>([['matematica/video', '']])

export function AbaRegime({ periodo, onPeriodo }: { periodo?: string; onPeriodo: () => void }) {
  const navegar = useNavegarComTransicao()
  const [aberta, setAberta] = useState<(typeof disciplinasRegime)[number] | undefined>()
  const [ultima, setUltima] = useState(disciplinasRegime[0])
  const abrir = (d: (typeof disciplinasRegime)[number]) => { setUltima(d); setAberta(d) }
  return <div className="flex flex-col gap-4">
    <div className="flex h-5 items-center"><SeletorPeriodo rotulo={periodo ?? 'Período'} onClick={onPeriodo} /></div>
    <section className="flex flex-col gap-4 rounded-xl bg-white px-4 py-3">
      <h2 className="text-sm leading-5 font-bold tracking-[0.3px] !text-[#15161F]">Regime domiciliar disponível</h2>
      {periodo
        ? <div className="-mt-1 flex flex-col gap-2">{disciplinasRegime.map((d) => <ItemDisciplina key={d.id} titulo={d.nome} onClick={() => abrir(d)} />)}</div>
        : <p className="-mt-3 px-0 py-3 text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Selecione um período</p>}
    </section>
    {/* Modal sheet - Detalhamento (10863): atividades da disciplina; "Visualizar" entra na atividade pela direita */}
    <FolhaModal aberto={!!aberta} onFechar={() => setAberta(undefined)} titulo={ultima.nome} divisoria className="rounded-t-2xl">
      <div className="flex flex-col gap-2 p-4">
        {ultima.atividades.map((a) => <CartaoAtividade key={a.id} atividade={a} onVisualizar={() => { setAberta(undefined); navegar(`${rotasEstudante.desempenhoRegime}?disciplina=${ultima.id}&atividade=${a.id}`, 'entrar') }} />)}
      </div>
    </FolhaModal>
  </div>
}

// Parecer Descritivo (app: descriptive_opinion_component): lista "Parecer Descritivo - {período}" que abre o arquivo; vazio "Nenhum parecer descritivo disponível".
const pareceres = ['1º Trimestre', '2º Trimestre']
export function AbaParecer() {
  const [aberto, setAberto] = useState<string | null>(null)
  if (useScreenStatus() === 'parecer-vazio') return <div className="flex flex-col items-center justify-center gap-4 p-4">
    <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-dados" tamanho={106} />} title="" description={<span className="text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Nenhum parecer descritivo disponível</span>} />
  </div>
  return <div className="flex flex-col gap-4">
    <ListaInfo>{pareceres.map((p) => <ItemInfo key={p} titulo={`Parecer Descritivo - ${p}`} apoio="Arquivo" onClick={() => setAberto(p)} />)}</ListaInfo>
    <VisualizadorBoletim aberto={!!aberto} onFechar={() => setAberto(null)} titulo={aberto ? `Parecer Descritivo - ${aberto}` : ''} imagem={imagemParecer} documento="parecer" />
  </div>
}
// Acompanhamento pedagógico (10817): registro "Ciências da Natureza" pendente; abre /desempenho/acompanhamento.
// Depois de confirmar a visualização, o registro fica "Visualizado" enquanto o protótipo está aberto.
export const registroAcompanhamento = { disciplina: 'Ciências da Natureza', data: '15/10/2024', criadoPor: 'Mariana Alves Pereira', responsavel: 'Mariana Alves Pereira', motivo: 'Dificuldade de aprendizagem', visualizado: false }
export function AbaAcompanhamento({ periodo, onPeriodo }: { periodo?: string; onPeriodo: () => void }) {
  const navegar = useNavegarComTransicao()
  const r = registroAcompanhamento
  return <div className="flex flex-col gap-4">
    <div className="flex h-5 items-center"><SeletorPeriodo rotulo={periodo ?? 'Período'} onClick={onPeriodo} /></div>
    <CartaoAcompanhamento disciplina={r.disciplina} data={r.data} situacao={r.visualizado ? 'Visualizado' : 'Pendente'} esquema={r.visualizado ? 'positivo' : 'aviso'} criadoPor={r.criadoPor} onClick={() => navegar(rotasEstudante.desempenhoAcompanhamento, 'entrar')} />
  </div>
}

/** Aba PEI: escolha o período (folha Período) para ver o PEI disponível da turma com o arquivo. */
export function AbaPei({ periodo, onPeriodo }: { periodo?: string; onPeriodo: () => void }) {
  return <div className="flex flex-col gap-4">
    <div className="flex h-5 items-center"><SeletorPeriodo rotulo={periodo ?? 'Período'} onClick={onPeriodo} /></div>
    <section className="flex flex-col gap-4 rounded-xl bg-white px-4 py-3">
      <h2 className="text-sm leading-5 font-bold tracking-[0.3px] !text-[#15161F]">PEI disponível</h2>
      {useScreenStatus() === 'pei-vazio'
        ? <p className="-mt-3 px-0 py-3 text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Nenhum PEI disponível</p>
        : periodo
        ? <div className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] p-3"><p className="text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">Turma - EM EMDS 2024/1 M2</p><DocumentoAnexado nome={`PEI - ${periodo}.pdf`} tamanho="320 KB" /></div>
        : <p className="-mt-3 px-0 py-3 text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Selecione um período</p>}
    </section>
  </div>
}
