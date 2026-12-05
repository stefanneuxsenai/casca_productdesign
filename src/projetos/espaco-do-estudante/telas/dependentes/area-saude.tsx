import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraAcoes } from '../../design-system/componentes/desempenho-conteudo'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { CampoTextoLongo, DocumentoAnexado } from '../../design-system/componentes/campos'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { BotaoAdicionarNovo, CampoAnexo, CampoSelecionarLista, CartaoRegistro, DialogoExcluir, EstadoVazioRegistro, ImagemRegistro, type AnexoRegistro } from '../../design-system/componentes/dependentes'
import imagemAlergia from '../../design-system/ilustracoes/img/responsavel/alergia.png'
import imagemRestricao from '../../design-system/ilustracoes/img/responsavel/restricao-alimentar.png'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { rotasEstudante } from '../rotas-estudante'
import { guardarRegistros, registrosDe, useDependenteAtual, type AreaSaude, type RegistroSaude } from './dados'
// Alergias (Figma 96910:73514) e Restrições alimentares (96910:72070) do dependente. As duas áreas têm a mesma estrutura
// e mudam só os textos, a imagem e as opções da lista:
//   lista        = cartões (faixa menta com a imagem, título e descrição) e "Adicionar novo"; sem registros, o estado vazio
//                  com "Adicionar alergia" / "Adicionar restrição";
//   formulário   = imagem, campo Selecionar (lista com "Outros" de texto livre), descrição de até 200 caracteres e Anexo;
//                  "Salvar" fica ativo depois de escolher o tipo e confirma "Alergia cadastrada!" / "Restrição cadastrada!";
//   detalhes     = folha "Detalhes" com Deletar e Editar; Deletar pede confirmação.
// Os registros ficam guardados por dependente enquanto o protótipo está aberto.
type Config = {
  area: AreaSaude
  titulo: string
  imagem: string
  opcoes: string[]
  rotuloDescricao: string
  dicaDescricao: string
  vazio: (nome: string) => string
  adicionar: string
  cadastrado: string
  atualizado: string
  excluir: { titulo: string; texto: string }
}
const configs: Record<AreaSaude, Config> = {
  alergias: {
    area: 'alergias', titulo: 'Alergias', imagem: imagemAlergia,
    opcoes: ['Ácaros da poeira', 'Cigarro ou fumaça de tabaco', 'Látex', 'Mofo', 'Medicamentos (como antibióticos, analgésicos)', 'Pólen (alergia sazonal)', 'Pelo de animais (cães, gatos, etc.)', 'Picadas de insetos (abelhas, vespas, etc.)', 'Produtos de limpeza ou fragrâncias', 'Produtos cosméticos (cremes, shampoos, etc.)'],
    rotuloDescricao: 'Descrição', dicaDescricao: 'Adicione informações complementares sobre a alergia selecionada',
    vazio: (nome) => `Nenhuma alergia foi cadastrada para o ${nome} ainda`, adicionar: 'Adicionar alergia',
    cadastrado: 'Alergia cadastrada!', atualizado: 'Alergia atualizada!', excluir: { titulo: 'Deletar alergia', texto: 'Você tem certeza que deseja deletar a alergia' },
  },
  restricoes: {
    area: 'restricoes', titulo: 'Restrições alimentares', imagem: imagemRestricao,
    opcoes: ['Alergia ao Glúten (não celíaca)', 'Doença Celíaca', 'Dieta Vegetariana', 'Dieta Vegana', 'Dietas Halal (islâmicas)', 'Dietas Kosher (judaicas)', 'Intolerância à Lactose', 'Restrição de Açúcares Refinados', 'Restrição de Sal'],
    rotuloDescricao: 'Restrição alimentar', dicaDescricao: 'Informe restrições alimentares, como intolerâncias ou alergias',
    vazio: (nome) => `Nenhuma restrição alimentar foi cadastrada para o ${nome} ainda`, adicionar: 'Adicionar restrição',
    cadastrado: 'Restrição cadastrada!', atualizado: 'Restrição atualizada!', excluir: { titulo: 'Deletar restrição', texto: 'Você tem certeza que deseja deletar a restrição alimentar' },
  },
}
type Tela = { tipo: 'lista' } | { tipo: 'form'; editando?: RegistroSaude }
function TelaSaude({ config }: { config: Config }) {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [d] = useDependenteAtual()
  const [lista, setLista] = useState(() => registrosDe(config.area, d.id))
  const [tela, setTela] = useState<Tela>({ tipo: 'lista' })
  const [detalhe, setDetalhe] = useState<RegistroSaude | undefined>()
  const [excluir, setExcluir] = useState<RegistroSaude | undefined>()
  const [aviso, setAviso] = useState<string | undefined>()
  const [tipo, setTipo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [anexos, setAnexos] = useState<AnexoRegistro[]>([])
  const nome = d.curto.split(' ')[0]
  const gravar = (nova: RegistroSaude[]) => { setLista(nova); guardarRegistros(config.area, d.id, nova) }
  const abrirForm = (r?: RegistroSaude) => {
    setTipo(r?.tipo ?? ''); setDescricao(r?.descricao ?? ''); setAnexos(r?.anexos ?? [])
    setDetalhe(undefined)
    comTransicao('entrar', () => setTela({ tipo: 'form', editando: r }))
  }
  const voltar = () => {
    if (tela.tipo === 'form') { comTransicao('sair', () => setTela({ tipo: 'lista' })); return }
    if (history.length > 1) comTransicao('sair', () => navigate(-1)); else navegar(rotasEstudante.dependentesPerfil, 'sair')
  }
  const salvar = () => {
    if (tela.tipo !== 'form' || !tipo.trim()) return
    const editando = tela.editando
    const registro: RegistroSaude = { id: editando?.id ?? crypto.randomUUID(), tipo: tipo.trim(), descricao, anexos }
    gravar(editando ? lista.map((r) => (r.id === editando.id ? registro : r)) : [...lista, registro])
    setAviso(editando ? config.atualizado : config.cadastrado)
  }
  const form = tela.tipo === 'form'
  return <>
    {!modoMobile && <PageHeader title={config.titulo} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName={form ? 'bg-white' : 'bg-[#F2F4F6]'}
      rodape={form ? <BarraAcoes><Button disabled={!tipo.trim()} onClick={salvar} semTooltip>Salvar</Button></BarraAcoes> : undefined}>
      <BarraTopoApp titulo={config.titulo} cor={form ? 'branca' : 'clara'} onVoltar={voltar} />
      {form ? <div className="flex flex-col items-center gap-6 p-4">
        <ImagemRegistro src={config.imagem} />
        <div className="flex w-full flex-col gap-4">
          <CampoSelecionarLista valor={tipo} opcoes={config.opcoes} onChange={setTipo} />
          <CampoTextoLongo rotulo={config.rotuloDescricao} placeholder={config.dicaDescricao} valor={descricao} onChange={setDescricao} limite={200} linhas={6} rotuloFixo />
          <div className="flex flex-col gap-4"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Anexo</h2><CampoAnexo anexos={anexos} onChange={setAnexos} /></div>
        </div>
      </div>
        : lista.length === 0
          ? <div className="flex min-h-[560px] flex-col"><EstadoVazioRegistro imagem={config.imagem} texto={config.vazio(nome)} rotuloBotao={config.adicionar} onAdicionar={() => abrirForm()} /></div>
          : <div className="flex flex-col gap-2 p-4">
            {lista.map((r) => <CartaoRegistro key={r.id} imagem={config.imagem} titulo={r.tipo} descricao={r.descricao} onClick={() => setDetalhe(r)} />)}
            <BotaoAdicionarNovo onClick={() => abrirForm()} />
          </div>}
    </TelaMobile>
    <FolhaModal aberto={!!detalhe} onFechar={() => setDetalhe(undefined)} titulo="Detalhes"
      rodape={detalhe && <div className="flex gap-4 px-4 pt-2 pb-4">
        <button type="button" onClick={() => { setExcluir(detalhe); setDetalhe(undefined) }} className="h-10 flex-1 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[#D41F1F] active:bg-[#F9FAFB]">Deletar</button>
        <button type="button" onClick={() => abrirForm(detalhe)} className="h-10 flex-1 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Editar</button>
      </div>}>
      {detalhe && <div className="flex flex-col gap-4 px-4 pt-2 pb-2">
        <div className="flex items-center gap-4"><ImagemRegistro src={config.imagem} /><p className="min-w-0 flex-1 text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{detalhe.tipo}</p></div>
        <div className="rounded-xl border border-[#E1E7F8] px-3 py-2"><p className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{config.rotuloDescricao}</p><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{detalhe.descricao || '—'}</p></div>
        {detalhe.anexos.map((a, i) => <DocumentoAnexado key={i} nome={a.nome} tamanho={a.tamanho} />)}
      </div>}
    </FolhaModal>
    <DialogoExcluir aberto={!!excluir} titulo={config.excluir.titulo} texto={<>{config.excluir.texto} <strong className="font-bold">{excluir?.tipo}</strong>?</>} onFechar={() => setExcluir(undefined)}
      onExcluir={() => { if (excluir) gravar(lista.filter((r) => r.id !== excluir.id)); setExcluir(undefined) }} />
    <DialogoConfirmacao aberto={!!aviso} titulo={aviso ?? ''} onFechar={() => { setAviso(undefined); comTransicao('sair', () => setTela({ tipo: 'lista' })) }} />
  </>
}
export const Alergias = () => <TelaSaude config={configs.alergias} />
export const RestricoesAlimentares = () => <TelaSaude config={configs.restricoes} />
