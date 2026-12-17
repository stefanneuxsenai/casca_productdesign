import { useState } from 'react'
import { EtapaRequerimento, TopoNovoRequerimentoVoltar } from './etapa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { AvisoLaranja, CampoArquivosMultiplos, CampoData, CampoTextoLivre, CartaoDadoCadastral, CartaoMarcavel } from '../../design-system/componentes/requerimentos-servico'
import { CaixaMarcar, CampoSuspenso, OpcaoSuspensa } from '../../design-system/componentes/requerimentos-novo'
import { modoMobile } from '@/hooks/use-mobile'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { atualizarRascunho, dadosCadastrais, definirCampo, tiposDocumento, useRascunhoRequerimento, type ArquivoRequerimento } from './novo'
// Dados cadastrais da Alteração Cadastral (Figma ↳ Requerimento - NOVO: seleção 54286 e folha "Tipos de Documento" 54346): "Dados Cadastrais Selecionados" com o
// contador N/9, uma caixa por dado e Salvar (cinza até marcar algum). Marcar "Documento" abre a folha com os tipos (todos marcados; Salvar exige ao menos um).
// Desktop (homolog + Figma 96862:54116): topo com seta circular, título 22 e contador; marcar um dado abre o cartão com os campos dele (vários abertos).
// Fases feitas: 1 (Data de Nascimento, Nome e identificação) e 2 (Endereço, Telefone, E-mail); os demais seguem como caixa simples até as próximas fases.
// Voltar descarta o que não foi salvo. Endereço: /requerimentos/novo/dados
const avisoDocumentacao = 'É obrigatório anexar a documentação comprobatória para que a solicitação de alteração seja analisada.'
const comCartao = ['Data de Nascimento', 'Nome e identificação', 'Endereço', 'Telefone', 'E-mail']
// Opções fictícias das listas (o Figma só mostra os campos)
const identidadesGenero = ['Mulher cisgênero', 'Homem cisgênero', 'Mulher transgênero', 'Homem transgênero', 'Não binário', 'Prefiro não informar']
const orientacoesSexuais = ['Heterossexual', 'Homossexual', 'Bissexual', 'Assexual', 'Outra', 'Prefiro não informar']
const tiposEndereco = ['Residencial', 'Comercial', 'Correspondência']
const tiposLogradouro = ['Rua', 'Avenida', 'Travessa', 'Alameda', 'Rodovia']
const cidadesPorEstado: Record<string, string[]> = { 'Santa Catarina': ['Florianópolis', 'Tubarão', 'Capivari de Baixo', 'Joinville'], Paraná: ['Curitiba', 'Londrina'], 'Rio Grande do Sul': ['Porto Alegre', 'Caxias do Sul'] }
const tiposTelefone = ['Residencial', 'Celular', 'WhatsApp', 'Recado', 'Trabalho', 'Comercial']
const tiposEmail = ['Pessoal', 'Institucional', 'Comercial']
const obrigatorio = 'Campo obrigatório'
export default function DadosCadastraisRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const [sel, setSel] = useState<string[]>(r.dados)
  const [docs, setDocs] = useState<string[]>(r.documentos.length ? r.documentos : tiposDocumento)
  const [folha, setFolha] = useState(false)
  // Valores dos campos do desktop: ficam aqui até o Salvar (Voltar descarta); depois vão para o rascunho (campos "dc.<campo>")
  const [vals, setVals] = useState<Record<string, string>>(() => Object.fromEntries(Object.entries(r.campos).filter(([k]) => k.startsWith('dc.')).map(([k, v]) => [k.slice(3), v])))
  const [anexos, setAnexos] = useState<Record<string, ArquivoRequerimento[]>>({})
  const valor = (k: string) => vals[k] ?? ''
  const definir = (k: string, v: string) => setVals((s) => ({ ...s, [k]: v }))
  const voltar = () => navegar(`${rotasEstudante.requerimentoInformacoes}?p=1`, 'sair')
  const alternar = (d: string, v: boolean) => {
    if (d === 'Documento') { if (v) setFolha(true); else setSel((s) => s.filter((x) => x !== d)); return }
    setSel((s) => (v ? [...s, d] : s.filter((x) => x !== d)))
  }
  const salvar = () => {
    atualizarRascunho({ dados: dadosCadastrais.filter((d) => sel.includes(d)), documentos: sel.includes('Documento') ? docs : [] })
    if (!modoMobile) Object.entries(vals).forEach(([k, v]) => definirCampo(`dc.${k}`, v))
    voltar()
  }
  const anexo = (d: string) => <CampoArquivosMultiplos rotulo="Escolher arquivo" arquivos={anexos[d] ?? []} onChange={(a) => setAnexos((s) => ({ ...s, [d]: a }))} max={3} limiteMb={10} />
  // Campos reutilizados pelos cartões: texto livre (com "Campo obrigatório" quando vazio) e lista suspensa
  const texto = (k: string, rotulo: string, exigido = true, semMensagem = false) => <CampoTextoLivre rotulo={rotulo} valor={valor(k)} onChange={(v) => definir(k, v)} erro={exigido && !valor(k) ? obrigatorio : undefined} semMensagem={semMensagem} />
  const lista = (k: string, rotulo: string, opcoes: string[], aoEscolher?: (o: string) => void, desabilitado?: boolean) =>
    <CampoSuspenso rotulo={rotulo} valor={valor(k) || undefined} placeholder={rotulo} rotuloFlutuante desabilitado={desabilitado}>
      {(fechar) => opcoes.map((o) => <OpcaoSuspensa key={o} rotulo={o} selecionada={valor(k) === o} onClick={() => { if (aoEscolher) aoEscolher(o); else definir(k, o); fechar() }} />)}
    </CampoSuspenso>
  const corpo: Record<string, React.ReactNode> = {
    // Figma 96862:54116: Data de Nascimento só tem o campo; Nome e identificação revela os campos ao marcar as caixas
    'Data de Nascimento': <CampoData rotulo="dd/mm/aaaa" valor={valor('nascimento')} onChange={(v) => definir('nascimento', v)} erro={valor('nascimento') ? undefined : obrigatorio} />,
    'Nome e identificação': <>
      {texto('nome', 'Seu nome')}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1"><CaixaMarcar rotulo="Informar nome social" marcada={valor('nomeSocial') === '1'} onChange={(v) => definir('nomeSocial', v ? '1' : '')} />
          <p className="pl-8 text-xs leading-4 tracking-[0.4px] text-[#444655]">É o nome pelo qual você se identifica e deseja ser reconhecido(a) em sua vida social e acadêmica.</p></div>
        {valor('nomeSocial') === '1' && <CampoTextoLivre rotulo="Seu nome social" valor={valor('nomeSocialTexto')} onChange={(v) => definir('nomeSocialTexto', v)} />}
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1"><CaixaMarcar rotulo="Informar identidade e orientação" marcada={valor('identidade') === '1'} onChange={(v) => definir('identidade', v ? '1' : '')} />
          <p className="pl-8 text-xs leading-4 tracking-[0.4px] text-[#444655]">Essas informações são opcionais e servem apenas para fins de inclusão e estatísticas institucionais.</p></div>
        {valor('identidade') === '1' && <>{lista('generoTexto', 'Identidade de gênero', identidadesGenero)}{lista('orientacaoTexto', 'Orientação Sexual', orientacoesSexuais)}</>}
      </div>
      <AvisoLaranja>{avisoDocumentacao}</AvisoLaranja>
      {anexo('Nome e identificação')}
    </>,
    // Figma: os 8 campos do Endereço, sem anexo; Cidade só libera depois do Estado (homolog)
    'Endereço': <>
      {lista('tipoEndereco', 'Tipo de endereço', tiposEndereco)}
      {lista('tipoLogradouro', 'Tipo de logradouro', tiposLogradouro)}
      {texto('endereco', 'Endereço')}
      <div className="flex gap-3"><div className="min-w-0 flex-1">{texto('cep', 'CEP')}</div><div className="w-[72px] shrink-0">{texto('numero', 'Nº', true, true)}</div></div>
      {texto('bairro', 'Bairro')}
      {texto('complemento', 'Complemento', false)}
      {lista('estado', 'Estado', Object.keys(cidadesPorEstado), (o) => setVals((s) => ({ ...s, estado: o, cidade: '' })))}
      {lista('cidade', 'Cidade', cidadesPorEstado[valor('estado')] ?? [], undefined, !valor('estado'))}
    </>,
    'Telefone': <>
      {lista('tipoTelefone', 'Tipo de Telefone', tiposTelefone)}
      {texto('telefone', 'Número')}
      {texto('ramal', 'Ramal', false)}
      {texto('recado', 'Pessoa para recado', false)}
    </>,
    'E-mail': <>
      {lista('tipoEmail', 'Tipo de E-mail', tiposEmail)}
      {texto('email', 'Endereço de e-mail')}
    </>,
  }
  const contador = <span className={`rounded-full px-2 py-0.5 text-xs leading-4 font-medium ${sel.length ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#E1E7F8] text-[#444655]'}`}>{sel.length}/{dadosCadastrais.length}</span>
  return <>
    <EtapaRequerimento conteudoClassName="bg-white"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" disabled={sel.length === 0} onClick={salvar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Salvar</button></div>}>
      {modoMobile
        ? <>
          <BarraTopoApp titulo="Dados Cadastrais" cor="branca" onVoltar={voltar} />
          <div className="flex items-center justify-between gap-2 border-b border-[#E1E7F8] px-4 py-3 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>Dados Cadastrais Selecionados</span>{contador}</div>
          <div className="flex flex-col gap-2 p-4">{dadosCadastrais.map((d) => <CartaoMarcavel key={d} rotulo={d} marcado={sel.includes(d)} onChange={(v) => alternar(d, v)} />)}</div>
        </>
        : <>
          <div data-barra-topo className="sticky top-0 z-20 bg-white">
            <TopoNovoRequerimentoVoltar onVoltar={voltar} />
            <div className="flex flex-col gap-3 border-b border-[#E1E7F8] px-4 pt-5 pb-3">
              <h2 className="text-[22px] leading-7 !font-normal !text-[#15161F]">Dados Cadastrais</h2>
              <div className="flex items-center justify-between gap-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>Dados Cadastrais selecionados</span>{contador}</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 p-4">{dadosCadastrais.map((d) => comCartao.includes(d)
            ? <CartaoDadoCadastral key={d} rotulo={d} marcado={sel.includes(d)} onChange={(v) => alternar(d, v)}>{corpo[d]}</CartaoDadoCadastral>
            : <CartaoMarcavel key={d} rotulo={d} marcado={sel.includes(d)} onChange={(v) => alternar(d, v)} />)}</div>
        </>}
    <FolhaModal aberto={folha} onFechar={() => setFolha(false)} titulo="Tipos de Documento" rotulo="Tipos de Documento" divisoria className="rounded-t-2xl"
      rodape={<div className="bg-white px-2.5 py-2"><button type="button" disabled={docs.length === 0} onClick={() => { setSel((s) => (s.includes('Documento') ? s : [...s, 'Documento'])); setFolha(false) }} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Salvar</button></div>}>
      <div className="flex flex-col gap-1 px-4 py-3">{tiposDocumento.map((t) => <label key={t} className="flex cursor-pointer items-center justify-between py-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">{t}
        <input type="checkbox" checked={docs.includes(t)} onChange={(e) => setDocs((s) => (e.target.checked ? [...s, t] : s.filter((x) => x !== t)))} aria-label={t} className="size-5 accent-[var(--edu-p-600)]" /></label>)}</div>
    </FolhaModal>
    </EtapaRequerimento>
  </>
}
