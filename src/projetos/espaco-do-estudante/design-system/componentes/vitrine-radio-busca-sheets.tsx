import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { BotaoContorno } from './desempenho-conteudo'
import { GrupoRadio, Radio, BotaoSelect } from './radio-select'
import { BarraBusca, BuscaVidro, VisaoBusca } from './busca-educaui'
import { BottomSheet, BottomSheetModal, SideSheet, SideSheetModal } from './sheets'
import { CampoFiltro, CampoFiltroMultiplo, CampoFiltroSelecao, CampoFiltroTexto, CartaoFiltros, PilulaBuscando } from './agenda-busca'
import { FolhaComentarios, FolhaCompartilhar, FolhaEstudantesDiario, FolhaOpcoesComentario, FolhaPrivacidade, FolhaReportar, FolhaTipoArquivo, FolhaTipoRequerimento, type Comentario, type NivelPrivacidade } from './folhas-produto'
import { MenuSuspenso } from './menu-suspenso'
const resultados = [1, 2, 3].map((i) => ({ id: String(i), titulo: 'List item', apoio: 'Supporting line text lorem ipsum dolor sit amet' }))
const estudantes = ['Dulce Aminoff', 'Dulce Septimus', 'Lydia Herwitz', 'Lindsey Herwitz', 'Ahmad Lubin'].map((n) => ({ id: n, nome: n }))
const tipos = [
  { id: '1', titulo: 'Atestado de Frequência', categoria: 'Documento', forma: 'Digital e Impresso' }, { id: '2', titulo: 'Certidão de Conclusão de Curso', categoria: 'Documento', forma: 'Impresso' },
  { id: '3', titulo: 'Comprovante de Matrícula', categoria: 'Documento', forma: 'Digital e Impresso' }, { id: '4', titulo: 'Alteração cadastral', categoria: 'Serviço' }, { id: '5', titulo: 'Aproveitamento de Estudos', categoria: 'Serviço' },
]
const comentariosIniciais: Comentario[] = [{ id: 'c1', autor: 'João F.', tempo: '14 min', texto: 'O Pedro adorou a atividade, parabéns, muito legal 😀', respostas: [{ id: 'r1', autor: 'Você', tempo: '14 min', texto: 'Ja to loca pra ver o resultado <3', meu: true }] }]
export function VitrineRadioBuscaSheets() {
  const [marc, setMarc] = useState<string[]>([])
  const [r, setR] = useState('b')
  const [solto, setSolto] = useState(true)
  const [aberto, setAberto] = useState(false)
  const [q, setQ] = useState('Input text')
  const [q2, setQ2] = useState('')
  const [m, setM] = useState<null | 'side' | 'bottom' | 'gaveta'>(null)
  const [priv, setPriv] = useState<NivelPrivacidade>('privada')
  const [sel, setSel] = useState<string[]>(['Lydia Herwitz'])
  const [coments, setComents] = useState<Comentario[]>(comentariosIniciais)
  return <div className="space-y-6">
    <Bloco titulo="Radio e GrupoRadio" nota="48x48 com camada de estado de 40px (hover, foco e clique); use Tab e as setas no grupo">
      <div className="flex flex-wrap items-center gap-8 rounded-xl bg-white p-4">
        <div className="flex gap-2"><Radio rotulo="Marcado" marcado /><Radio rotulo="Desmarcado" marcado={false} /><Radio rotulo="Marcado desabilitado" marcado disabled /><Radio rotulo="Desmarcado desabilitado" marcado={false} disabled /><Radio rotulo="Controlado" marcado={solto} onChange={() => setSolto(!solto)} /></div>
        <GrupoRadio rotulo="Exemplo" valor={r} onChange={setR} opcoes={[{ id: 'a', rotulo: 'Opção A' }, { id: 'b', rotulo: 'Opção B' }, { id: 'c', rotulo: 'Opção C', desabilitado: true }]} />
      </div>
    </Bloco>
    <Bloco titulo="BotaoSelect (Select)" nota="brand, light (sobre fundo escuro), neutral e contorno × lg, md e sm; o botão abre um MenuSuspenso">
      <div className="grid max-w-[560px] grid-cols-4 items-center gap-4 rounded-xl bg-white p-4">
        {(['lg', 'md', 'sm'] as const).flatMap((t) => (['brand', 'light', 'neutral', 'contorno'] as const).map((h) => <span key={t + h} className={h === 'light' ? 'rounded bg-[var(--edu-p-600)] px-2 py-1' : ''}><BotaoSelect rotulo="{label}" hierarquia={h} tamanho={t} /></span>))}
      </div>
      <div className="mt-3 rounded-xl bg-white p-4 pb-48"><div className="relative w-fit"><BotaoSelect rotulo="Todas turmas" tamanho="lg" aberto={aberto} onClick={() => setAberto(!aberto)} />
        {aberto && <MenuSuspenso className="absolute top-full left-0 z-10" opcoes={[{ id: 'a', rotulo: 'Todas turmas', selecionado: true }, { id: 'b', rotulo: 'Turma 1' }, { id: 'c', rotulo: 'Turma 2' }]} onEscolher={() => setAberto(false)} />}</div></div>
    </Bloco>
    <Bloco titulo="Busca" nota="BarraBusca (38 e 56px, com avatar), BuscaVidro e VisaoBusca (modal e tela cheia)">
      <div className="space-y-3 rounded-xl bg-[#B7BCC2] p-4"><div className="grid gap-3 md:grid-cols-2">
        <BarraBusca valor={q} onChange={setQ} /><BarraBusca valor={q} onChange={setQ} tom="branco" /><BarraBusca valor={q} onChange={setQ} avatar={{ letra: 'A' }} />
        <BarraBusca valor={q} onChange={setQ} grande /><BarraBusca valor={q} onChange={setQ} grande avatar={{ letra: 'A', tom: 'azul' }} /><BarraBusca valor={q2} onChange={setQ2} contorno />
      </div>
        <div className="flex flex-wrap gap-4"><div className="rounded-xl bg-[var(--edu-p-600)] p-4"><BuscaVidro /></div>
          <VisaoBusca valor={q} onChange={setQ} placeholder="Hinted search text" resultados={resultados} /><VisaoBusca variante="tela-cheia" valor="" onChange={() => {}} resultados={resultados} /></div></div>
    </Bloco>
    <Bloco titulo="Sheets" nota="SideSheet (standard e modal, com voltar e ações), BottomSheet (com e sem alça), as versões modais e a gaveta do Desktop (SideSheetModal com largura 432/500/570/600/692, colada à direita; fecharFora={false} só fecha no X ou Esc)">
      <div className="flex flex-wrap gap-3 rounded-xl bg-white p-4"><BotaoContorno onClick={() => setM('side')}>Side sheet modal</BotaoContorno><BotaoContorno onClick={() => setM('bottom')}>Bottom sheet modal</BotaoContorno><BotaoContorno onClick={() => setM('gaveta')}>Gaveta desktop 500</BotaoContorno></div>
      <SideSheetModal aberto={m === 'gaveta'} onFechar={() => setM(null)} titulo="Cancelar requerimento" largura={500} fecharFora={false}><p className="text-sm text-[#444655]">Gaveta do app no Desktop: altura toda, fundo branco, não fecha ao clicar fora.</p></SideSheetModal>
      <SideSheetModal aberto={m === 'side'} onFechar={() => setM(null)} titulo="Título" onVoltar={() => setM(null)} acoes={{ onSalvar: () => setM(null) }}><p className="text-sm text-[#444655]">Conteúdo de apoio à tarefa.</p></SideSheetModal>
      <BottomSheetModal aberto={m === 'bottom'} onFechar={() => setM(null)} titulo="Bottom sheet"><div className="h-48 px-6 text-sm text-[#444655]">Conteúdo ancorado na base.</div></BottomSheetModal>
      <div className="mt-3 flex flex-wrap items-start gap-4 rounded-xl bg-white p-4">
        <SideSheet titulo="Title" onFechar={() => {}} acoes={{}} className="h-[420px]" /><SideSheet titulo="Title" onFechar={() => {}} onVoltar={() => {}} acoes={{}} className="h-[420px]" />
        <SideSheet tipo="modal" titulo="Title" onFechar={() => {}} acoes={{}} className="h-[420px]" /><SideSheet tipo="modal" titulo="Title" onFechar={() => {}} onVoltar={() => {}} acoes={{}} className="h-[420px]" />
        <div className="space-y-4 rounded-xl bg-[#B0B0B0] p-4"><BottomSheet sombra className="h-32" /><BottomSheet alca={false} className="h-24" /></div>
      </div>
    </Bloco>
    <Bloco titulo="Folhas do produto" nota="ModalSheet: tipo de arquivo, privacidade, estudantes do diário, tipo do requerimento, comentários (responder, editar e vazio), opções do comentário, reportar publicação e compartilhar; a cor do Voltar, do Responder, do Radio e dos atalhos é opcional (verde no Responsável)">
      <div className="flex flex-wrap items-start gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <FolhaTipoArquivo onFechar={() => {}} />
        <FolhaPrivacidade valor={priv} onChange={setPriv} onFechar={() => {}} />
        <FolhaEstudantesDiario turma="CRECHE II - TARDE I - 123" estudantes={estudantes} selecionados={sel} onChange={setSel} onFechar={() => {}} />
        <FolhaTipoRequerimento tipos={tipos} filtros={['Documento', 'Serviço']} onFechar={() => {}} />
        <FolhaComentarios comentarios={coments} onFechar={() => {}} onEnviar={(t, a) => setComents((c) => a ? c.map((x) => x.id === a ? { ...x, respostas: [...(x.respostas ?? []), { id: String(Date.now()), autor: 'Você', tempo: 'agora', texto: t, meu: true }] } : x) : [...c, { id: String(Date.now()), autor: 'Você', tempo: 'agora', texto: t, meu: true }])} />
        <FolhaComentarios comentarios={[]} onEnviar={() => {}} onFechar={() => {}} />
        <FolhaOpcoesComentario cor="var(--edu-pal-aqua-800)" onFechar={() => {}} />
        <FolhaReportar cor="var(--edu-pal-aqua-800)" onChange={() => {}} onFechar={() => {}} />
        <FolhaCompartilhar cor="var(--edu-pal-aqua-800)" onFechar={() => {}} previa={<p className="p-3 text-sm leading-5">Prezados Pais/Responsáveis, gostaríamos de lembrar a nossa Reunião de Pais e Mestres.</p>} />
      </div>
    </Bloco>
    <Bloco titulo="Filtros da busca de publicações (CartaoFiltros)" nota="campos Fill com o rótulo dentro: seleção única, seleção múltipla com caixas (Marcados), data e texto; Limpar fica cinza sem filtro; PilulaBuscando é o carregamento">
      <div className="flex flex-wrap items-start gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <div className="w-[360px] bg-white p-4"><CartaoFiltros limparDesativado>
          <div className="grid grid-cols-2 gap-2"><CampoFiltroSelecao rotulo="Categoria" valor="todas" opcoes={[{ id: 'todas', rotulo: 'Todas' }, { id: 'avisos', rotulo: 'Avisos' }]} onChange={() => {}} /><CampoFiltro rotulo="De" valor="00/00/00" /></div>
          <CampoFiltroMultiplo rotulo="Marcados" valor={marc} opcoes={[{ id: 'a', rotulo: 'Larissa Manoela' }, { id: 'b', rotulo: 'Luis Felipe Andersson' }]} onChange={setMarc} />
          <CampoFiltroTexto valor="" onChange={() => {}} />
        </CartaoFiltros></div>
        <div className="w-[360px] bg-white p-4"><PilulaBuscando /></div>
      </div>
    </Bloco>
  </div>
}
