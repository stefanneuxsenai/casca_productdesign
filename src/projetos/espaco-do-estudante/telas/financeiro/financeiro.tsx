import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EmptyState, PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconFiltro from '~icons/material-symbols/filter-list-rounded'
import { AbasPilula } from '../../design-system/componentes/abas'
import { ChipFiltro } from '../../design-system/componentes/chips'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraAcoes, BotaoCheio, CampoSelecao, VisualizadorBoletim } from '../../design-system/componentes/desempenho-conteudo'
import { AvisoInfo, CaixaSelecao, CartaoCobranca, CartaoContrato, DialogoExcluirCartao, DialogoQrCode, FolhaCartaoVinculado, FolhaNovoCartao, GrupoCartoes, ResumoCobrancas, type AcaoCobranca, type CartaoSalvo } from '../../design-system/componentes/financeiro'
import { Marca } from '../../design-system/marca/marca'
import { salvarCartoes, useCartoes } from './cartoes'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import imagemBoleto from '../../design-system/ilustracoes/img/financeiro/boleto.png'
import imagemQr from '../../design-system/ilustracoes/img/financeiro/qr-code.png'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { RodapeEstudante } from '../navegacao-estudante'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { cartaoPadrao, cobrancas, contratos, codigoBoleto, filtrarCobrancas, filtroPadrao, opcoesAno, opcoesCursos, opcoesExibir, opcoesMetodo, qtdFiltros, resumo, type CobrancaFin, type FiltroFinanceiro } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { cobrancasDoDependente, useDependenteAtual, useViaDependente } from '../dependentes/dados'
// Financeiro (Figma ↳ Estudante › Financeiro - NOVO: Financeiro 44807, Filtro aplicado 44839, folhas Filtrar 45047 /
// 45076, menu de cursos 45030, dica 45105). Topo branco com Voltar (sai pela direita para a Home), abas em pílula
// Cobranças · Meus cartões · Contratos vigentes (trocam na hora), IRPF e Filtrar, seleção das cobranças, Resumo, aviso e
// as cobranças. O filtro filtra de verdade; "Filtrar (n)" mostra quantos critérios estão ativos.
// Endereço: /financeiro?aba=cobrancas|cartoes|contratos · estado de preview "vazio": sem cobranças.
const abas = [{ id: 'cobrancas', rotulo: 'Cobranças' }, { id: 'cartoes', rotulo: 'Meus cartões' }, { id: 'contratos', rotulo: 'Contratos vigentes' }]
export default function Financeiro() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const [aba, setAba] = useState(abas.some((a) => a.id === params.get('aba')) ? params.get('aba')! : 'cobrancas')
  return <>
    {!modoMobile && <PageHeader title="Financeiro" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="financeiro" />}>
      <BarraTopoApp titulo="Financeiro" cor="branca" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <div className="bg-white px-4 py-2"><AbasPilula abas={abas} valor={aba} onChange={setAba} rotulo="Seções do financeiro" className="-mx-4 px-4" /></div>
      {aba === 'cobrancas' ? <Cobrancas />
        : aba === 'cartoes' ? <MeusCartoes />
        : <Contratos />}
    </TelaMobile>
  </>
}

function Cobrancas() {
  const vazio = useScreenStatus() === 'vazio'
  const via = useViaDependente()
  const [dependente] = useDependenteAtual()
  const todas = vazio ? [] : via ? cobrancas.slice(0, cobrancasDoDependente[dependente.id] ?? cobrancas.length) : cobrancas
  const [filtro, setFiltro] = useState<FiltroFinanceiro>(filtroPadrao)
  const [folha, setFolha] = useState(false)
  const [selecionadas, setSelecionadas] = useState<Set<string>>(new Set())
  const lista = filtrarCobrancas(todas, filtro)
  const n = qtdFiltros(filtro)
  const todasMarcadas = lista.length > 0 && lista.every((c) => selecionadas.has(c.id))
  const algumaMarcada = lista.some((c) => selecionadas.has(c.id))
  const [acao, setAcao] = useState<{ tipo: AcaoCobranca; cobranca: CobrancaFin } | undefined>()
  const [ultima, setUltima] = useState<{ tipo: AcaoCobranca; cobranca: CobrancaFin }>({ tipo: 'boleto', cobranca: cobrancas[0] })
  const abrir = (tipo: AcaoCobranca, cobranca: CobrancaFin) => { setUltima({ tipo, cobranca }); setAcao({ tipo, cobranca }) }
  const [aviso, setAviso] = useState<number | undefined>()
  const qtdMarcadas = lista.filter((c) => selecionadas.has(c.id)).length
  const marcar = (id: string, v: boolean) => setSelecionadas((s) => { const r = new Set(s); if (v) r.add(id); else r.delete(id); return r })
  return <>
    {/* IRPF (sem destino no Figma) e Filtrar */}
    <div className="flex items-center justify-between gap-3 bg-white px-4 py-3">
      <Button variant="outline" size="sm" className="w-[158px] gap-1"><IconBaixar className="size-[18px]" aria-hidden />IRPF</Button>
      <Button size="sm" onClick={() => setFolha(true)} className="w-[158px] gap-1"><IconFiltro className="size-[18px]" aria-hidden />{n ? `Filtrar (${n})` : 'Filtrar'}</Button>
    </div>
    <div className="flex flex-col gap-6 p-4">
      <div className="flex h-8 items-center justify-between gap-6">
        <label className="flex cursor-pointer items-center gap-[11px] text-sm leading-5 font-medium tracking-[0.1px] text-[#444655]">
          <CaixaSelecao marcado={todasMarcadas} parcial={algumaMarcada} rotulo="Selecionar todos" onChange={(v) => setSelecionadas(v ? new Set(lista.map((c) => c.id)) : new Set())} />
          <span aria-hidden>Selecionar todos</span>
        </label>
        <Button variant="outline" size="sm" onClick={() => setAviso(qtdMarcadas)} className="min-w-[160px] shrink-0 whitespace-nowrap">Baixar selecionados</Button>
      </div>
      <ResumoCobrancas {...resumo(todas)} />
      <AvisoInfo titulo="Alterações na forma de pagamento apenas na versão web." texto="Acesse pelo navegador para continuar." />
      {lista.length
        ? <div className="flex flex-col gap-2">{lista.map((c) => <CartaoCobranca key={c.id} cobranca={c} selecionada={selecionadas.has(c.id)} onSelecionar={(v) => marcar(c.id, v)} onAcao={(a) => abrir(a, c)} onVerValor={() => abrir('boleto', c)} />)}</div>
        : <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-busca" tamanho={88} />} title={vazio ? 'Nenhuma cobrança encontrada' : 'Nenhuma cobrança para este filtro'} />}
    </div>
    {/* Ações da cobrança: boleto (44991), QR-code (45015) e cartão vinculado (45106) */}
    <VisualizadorBoletim aberto={acao?.tipo === 'boleto'} onFechar={() => setAcao(undefined)} titulo={codigoBoleto} imagem={imagemBoleto} documento="boleto" />
    <DialogoQrCode aberto={acao?.tipo === 'qrcode'} onFechar={() => setAcao(undefined)} imagem={imagemQr} codigo={ultima.cobranca.linha} />
    <FolhaCartaoVinculado aberto={acao?.tipo === 'cartao'} onFechar={() => setAcao(undefined)} vencimento={ultima.cobranca.vencimento} parcela={ultima.cobranca.valor} cartao={cartaoPadrao} />
    {/* Baixar selecionados (sem destino no Figma): aviso do download, ou pede para selecionar */}
    <DialogoConfirmacao aberto={aviso !== undefined} onFechar={() => setAviso(undefined)} tipo={aviso ? 'positivo' : 'negativo'} titulo={aviso ? `Download de ${aviso} ${aviso === 1 ? 'cobrança iniciado' : 'cobranças iniciado'}` : 'Selecione ao menos uma cobrança para baixar'} />
    <FolhaFiltro key={String(folha)} aberto={folha} valor={filtro} onFechar={() => setFolha(false)} onAplicar={(f) => { setFiltro(f); setSelecionadas(new Set()); setFolha(false) }} />
  </>
}

// Contratos vigentes (44893): um cartão por contrato, que entra pela direita no detalhe; estado de preview
// "sem-contratos" mostra o vazio do quadro Sem Rematrícula (44908).
function Contratos() {
  const navegar = useNavegarComTransicao()
  if (useScreenStatus() === 'sem-contratos') return <div className="flex flex-col items-center gap-4 p-8"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum contrato vigente disponível</p></div>
  return <div className="flex flex-col gap-2 p-4">{contratos.map((c) => <CartaoContrato key={c.id} instituicao={c.instituicao} turma={`${c.curso} - ${c.turma}`} matricula={c.matricula} onClick={() => navegar(`${rotasEstudante.financeiroContrato}?id=${c.id}`, 'entrar')} />)}</div>
}

// Meus cartões (Gestão de Cartões 44863 / 44878): grupos SENAI e SESI; "Excluir" confirma no diálogo 44995 e "Novo
// cartão" abre a folha 44992 (o cartão salvo entra no grupo de onde a folha foi aberta). Os cartões ficam guardados
// enquanto o protótipo está aberto.
function MeusCartoes() {
  const cartoes = useCartoes()
  const [novo, setNovo] = useState<'senai' | 'sesi' | undefined>()
  const [excluir, setExcluir] = useState<{ grupo: 'senai' | 'sesi'; cartao: CartaoSalvo } | undefined>()
  const [vez, setVez] = useState(0) // recria a folha (campos limpos) a cada abertura
  const abrirNovo = (g: 'senai' | 'sesi') => { setVez((v) => v + 1); setNovo(g) }
  const atualizar = salvarCartoes
  return <div className="flex flex-col gap-2 p-4">
    <GrupoCartoes instituicao="SENAI" logo={<Marca nome="senai" altura={22} />} cartoes={cartoes.senai} onExcluir={(cartao) => setExcluir({ grupo: 'senai', cartao })} onNovo={() => abrirNovo('senai')} />
    <GrupoCartoes instituicao="SESI" logo={<Marca nome="sesi" altura={24} />} cartoes={cartoes.sesi} onExcluir={(cartao) => setExcluir({ grupo: 'sesi', cartao })} onNovo={() => abrirNovo('sesi')} />
    <FolhaNovoCartao key={vez} aberto={!!novo} onFechar={() => setNovo(undefined)} onSalvar={(c) => { if (novo) atualizar({ ...cartoes, [novo]: [...cartoes[novo], { id: `n${Date.now()}`, ...c }] }); setNovo(undefined) }} />
    <DialogoExcluirCartao cartao={excluir?.cartao} onFechar={() => setExcluir(undefined)} onExcluir={() => { if (excluir) atualizar({ ...cartoes, [excluir.grupo]: cartoes[excluir.grupo].filter((c) => c.id !== excluir.cartao.id) }); setExcluir(undefined) }} />
  </div>
}

/** ModalSheet - Filter (45047 / 45076): grupos de chips de escolha única, Cursos e Ano; "Limpar filtro" e "Aplicar". */
function FolhaFiltro({ aberto, valor, onFechar, onAplicar }: { aberto: boolean; valor: FiltroFinanceiro; onFechar: () => void; onAplicar: (f: FiltroFinanceiro) => void }) {
  const [f, setF] = useState(valor)
  const grupo = (titulo: string, opcoes: readonly string[], chave: 'exibir' | 'metodo') => <div role="group" aria-label={titulo} className="flex flex-col gap-3">
    <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</p>
    <div className="flex flex-wrap gap-3">{opcoes.map((o) => <ChipFiltro key={o} rotulo={o} selecionado={f[chave] === o && o !== 'Todos'} onChange={() => setF({ ...f, [chave]: f[chave] === o ? 'Todos' : o })} />)}</div>
  </div>
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Filtrar" divisoria className="rounded-t-2xl"
    rodape={<BarraAcoes>
      <Button variant="outline" onClick={() => onAplicar(filtroPadrao)}>Limpar filtro</Button>
      <BotaoCheio onClick={() => onAplicar(f)}>Aplicar</BotaoCheio>
    </BarraAcoes>}>
    <div className="flex flex-col gap-4 p-4">
      {grupo('Exibir', opcoesExibir, 'exibir')}
      <CampoSelecao rotulo="Cursos" valor={f.curso} opcoes={opcoesCursos} onChange={(curso) => setF({ ...f, curso })} abrirPara="baixo" />
      <CampoSelecao rotulo="Ano" valor={f.ano} opcoes={opcoesAno} onChange={(ano) => setF({ ...f, ano })} abrirPara="baixo" />
      {grupo('Método de pagamento', opcoesMetodo, 'metodo')}
    </div>
  </FolhaModal>
}
