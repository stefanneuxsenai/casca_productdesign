import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { EtapaDependente } from './etapa'
import IconCamera from '~icons/material-symbols/photo-camera-rounded'
import IconGaleria from '~icons/material-symbols/image-rounded'
import IconLixeira from '~icons/material-symbols/delete-rounded'
import IconEmail from '~icons/material-symbols/mail-outline-rounded'
import IconMais from '~icons/material-symbols/add'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraAcoes } from '../../design-system/componentes/desempenho-conteudo'
import { DialogoConfirmacao } from '../../design-system/componentes/desempenho-regime'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { SeletorDataModal } from '../../design-system/componentes/seletor-data-modal'
import { Slider } from '../../design-system/componentes/slider'
import { AvisoInfo } from '../../design-system/componentes/financeiro'
import { Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { DialogoExcluir } from '../../design-system/componentes/dependentes'
import { modoMobile } from '@/hooks/use-mobile'
import { AvatarEditavel, CampoFlutuante, CampoSelecionarDetalhado, CartaoAgendaDigital, CartaoResponsavel, QuadroDetalhes } from '../../design-system/componentes/responsaveis'
import imagemGrupo from '../../design-system/ilustracoes/img/responsavel/responsaveis-grupo.png'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { rotasEstudante } from '../rotas-estudante'
import { guardarResponsaveis, responsaveisDe, useDependenteAtual, type ResponsavelAutorizado } from './dados'
// Responsáveis do dependente (Figma 96910:73933): quem pode buscar o estudante ou acessar a Agenda Digital.
//   lista      = grupo de avatares, a frase de apoio e os responsáveis em grade de três colunas (autorização terminada = "Expirado");
//   Detalhes   = folha com os dados, "Reenviar credenciais" (ativo só com cadastro completo), Deletar e Editar;
//   formulário = foto (editar: tirar, buscar ou deletar), CPF, nome, nascimento, telefone, e-mail, tipo de autorização
//                (contínua ou temporária, com período) e "Liberar acesso a Agenda Digital";
//   foto       = Editar foto de perfil com Zoom, Rotacionar e arrasto para reposicionar.
// Fica parado por enquanto: o "Dark mode ativo" da seção.
const hoje = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }
const hojeIso = () => { const d = hoje(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const data = (v: string) => { if (!v) return ''; const [a, m, d] = v.split('-'); return `${d}/${m}/${a}` }
const expirado = (r: ResponsavelAutorizado) => r.autorizacao === 'temporaria' && !!r.fim && r.fim < hojeIso()
const maskCpf = (v: string) => { const n = v.replace(/\D/g, '').slice(0, 11); return n.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2') }
const maskTel = (v: string) => { const n = v.replace(/\D/g, '').slice(0, 11); return n.length > 7 ? `(${n.slice(0, 2)}) ${n.slice(2, 7)} ${n.slice(7)}` : n.length > 2 ? `(${n.slice(0, 2)}) ${n.slice(2)}` : n }
const opcoesAutorizacao = [
  { id: 'continua', titulo: 'Contínua', descricao: 'Acesso permanente, sem restrição de tempo, até nova alteração' },
  { id: 'temporaria', titulo: 'Temporária', descricao: 'Acesso válido apenas por um período ou situação determinada' },
]
type Form = { id?: string; nome: string; cpf: string; nascimento: string; telefone: string; email: string; foto?: string; autorizacao?: 'continua' | 'temporaria'; inicio: string; fim: string; agenda: boolean }
const formVazio = (): Form => ({ nome: '', cpf: '', nascimento: '', telefone: '', email: '', inicio: '', fim: '', agenda: false })
type Tela = 'lista' | 'form' | 'foto'
// Editor da foto: a foto cobre o círculo; Zoom de 1 a 3 vezes, Rotacionar de -180 a 180 graus e arrasto para reposicionar.
const DIAMETRO = 320
function EditorFoto({ src, onCancelar, onSalvar }: { src: string; onCancelar: () => void; onSalvar: (url: string) => void }) {
  const [zoom, setZoom] = useState(1)
  const [giro, setGiro] = useState(0)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const arrasto = useRef<{ x: number; y: number; px: number; py: number } | null>(null)
  const imagem = useRef<HTMLImageElement>(null)
  const [dim, setDim] = useState({ w: 1, h: 1 })
  const base = DIAMETRO / Math.min(dim.w, dim.h)
  const salvar = () => {
    const img = imagem.current
    const lado = 360, k = lado / DIAMETRO
    const canvas = document.createElement('canvas')
    canvas.width = lado; canvas.height = lado
    const ctx = canvas.getContext('2d')
    if (!ctx || !img) { onSalvar(src); return }
    ctx.beginPath(); ctx.arc(lado / 2, lado / 2, lado / 2, 0, Math.PI * 2); ctx.clip()
    ctx.translate(lado / 2 + pos.x * k, lado / 2 + pos.y * k); ctx.rotate((giro * Math.PI) / 180); ctx.scale(base * zoom * k, base * zoom * k)
    ctx.drawImage(img, -dim.w / 2, -dim.h / 2)
    try { onSalvar(canvas.toDataURL('image/jpeg', 0.9)) } catch { onSalvar(src) }
  }
  return <div className="flex min-h-[690px] flex-col bg-[#F2F4F6]">
    <div className="relative h-[447px] touch-none overflow-hidden bg-[#3A3000]" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); arrasto.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y } }}
      onPointerMove={(e) => { const a = arrasto.current; if (a) setPos({ x: a.px + e.clientX - a.x, y: a.py + e.clientY - a.y }) }} onPointerUp={() => { arrasto.current = null }}>
      <img ref={imagem} src={src} alt="" draggable={false} onLoad={(e) => setDim({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
        className="pointer-events-none absolute top-[200px] left-1/2 max-w-none select-none" style={{ width: dim.w, height: dim.h, transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) rotate(${giro}deg) scale(${base * zoom})` }} />
      <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle ${DIAMETRO / 2}px at 50% 200px, transparent ${DIAMETRO / 2 - 1}px, rgba(40,30,0,0.72) ${DIAMETRO / 2}px)` }} />
      <p className="pointer-events-none absolute right-0 bottom-6 left-0 text-center text-base leading-6 tracking-[0.5px] text-white">Arraste para reposicionar</p>
    </div>
    <div className="flex flex-col gap-4 px-4 pt-4 pb-4">
      <div><p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Zoom</p><Slider rotulo="Zoom" tipo="continuo" min={1} max={3} valor={zoom} onChange={(v) => setZoom(v as number)} /></div>
      <div><p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Rotacionar</p><Slider rotulo="Rotacionar" tipo="continuo" min={-180} max={180} valor={giro} onChange={(v) => setGiro(v as number)} /></div>
      <Button onClick={salvar} semTooltip>Salvar</Button>
      <button type="button" onClick={onCancelar} className="sr-only">Cancelar</button>
    </div>
  </div>
}
export default function Responsaveis() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [d] = useDependenteAtual()
  const [lista, setLista] = useState(() => responsaveisDe(d.id))
  const [tela, setTela] = useState<Tela>('lista')
  const [form, setForm] = useState<Form>(formVazio)
  const [detalhe, setDetalhe] = useState<ResponsavelAutorizado | undefined>()
  const [excluir, setExcluir] = useState<ResponsavelAutorizado | undefined>()
  const [reenviar, setReenviar] = useState<ResponsavelAutorizado | undefined>()
  const [fotoFolha, setFotoFolha] = useState(false)
  const [fotoEdicao, setFotoEdicao] = useState<string | undefined>()
  const [calendario, setCalendario] = useState<'nascimento' | 'inicio' | 'fim' | undefined>()
  const [aviso, setAviso] = useState<string | undefined>()
  const arquivo = useRef<HTMLInputElement>(null)
  const camera = useRef<HTMLInputElement>(null)
  const gravar = (nova: ResponsavelAutorizado[]) => { setLista(nova); guardarResponsaveis(d.id, nova) }
  const mudar = (parcial: Partial<Form>) => setForm((f) => ({ ...f, ...parcial }))
  const abrirForm = (r?: ResponsavelAutorizado) => {
    setForm(r ? { id: r.id, nome: r.nome, cpf: r.cpf, nascimento: r.nascimento, telefone: r.telefone, email: r.email, foto: r.foto, autorizacao: r.autorizacao, inicio: r.inicio, fim: r.fim, agenda: r.agenda } : formVazio())
    setDetalhe(undefined)
    comTransicao('entrar', () => setTela('form'))
  }
  const voltar = () => {
    if (tela === 'foto') { comTransicao('sair', () => setTela('form')); return }
    if (tela === 'form') { comTransicao('sair', () => setTela('lista')); return }
    if (history.length > 1) comTransicao('sair', () => navigate(-1)); else navegar(rotasEstudante.dependentesPerfil, 'sair')
  }
  const valido = !!form.cpf.trim() && !!form.nome.trim() && !!form.autorizacao && (form.autorizacao === 'continua' || (!!form.inicio && !!form.fim))
  const salvar = () => {
    if (!valido || !form.autorizacao) return
    const agora = new Date()
    const registro: ResponsavelAutorizado = { id: form.id ?? crypto.randomUUID(), nome: form.nome.trim(), cpf: form.cpf, nascimento: form.nascimento, telefone: form.telefone, email: form.email, foto: form.foto, autorizacao: form.autorizacao, inicio: form.autorizacao === 'temporaria' ? form.inicio : '', fim: form.autorizacao === 'temporaria' ? form.fim : '', agenda: form.agenda,
      ultimaEdicao: `${agora.toLocaleDateString('pt-BR')} às ${agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} por Thays Medeiros` }
    gravar(form.id ? lista.map((r) => (r.id === form.id ? registro : r)) : [...lista, registro])
    setAviso(form.id ? 'Responsável atualizado!' : 'Responsável cadastrado!')
  }
  const aoEscolherArquivo = (arq?: File) => { if (!arq) return; setFotoFolha(false); setFotoEdicao(URL.createObjectURL(arq)); comTransicao('entrar', () => setTela('foto')) }
  const editarFotoAtual = () => { if (form.foto) { setFotoFolha(false); setFotoEdicao(form.foto); comTransicao('entrar', () => setTela('foto')) } else { setFotoFolha(true) } }
  const incompleto = (r: ResponsavelAutorizado) => !r.email || !r.nascimento
  const titulo = tela === 'foto' ? 'Editar foto de perfil' : 'Responsáveis'
  const desktop = !modoMobile
  return <>
    <input ref={arquivo} type="file" accept="image/*" className="sr-only" tabIndex={-1} onChange={(e) => { aoEscolherArquivo(e.target.files?.[0]); e.target.value = '' }} />
    <input ref={camera} type="file" accept="image/*" capture="user" className="sr-only" tabIndex={-1} onChange={(e) => { aoEscolherArquivo(e.target.files?.[0]); e.target.value = '' }} />
    <EtapaDependente conteudoClassName={tela === 'lista' ? 'bg-white' : tela === 'foto' ? 'bg-white' : 'bg-white'}
      rodape={tela === 'form' ? <BarraAcoes><Button disabled={!valido} onClick={salvar} semTooltip>Salvar</Button></BarraAcoes> : tela === 'lista' ? <BarraAcoes><button type="button" onClick={() => abrirForm()} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90"><IconMais className="size-[18px]" aria-hidden />Adicionar responsável</button></BarraAcoes> : undefined}>
      {tela === 'foto'
        ? <BarraTopoApp titulo={titulo} cor="branca" onVoltar={voltar} />
        : <BarraTopoApp titulo={titulo} cor="branca" onVoltar={voltar} />}
      {tela === 'lista' && <div className="flex flex-col items-center gap-6 px-4 pt-4 pb-6">
        <div className="flex flex-col items-center gap-4">
          <img src={imagemGrupo} alt="" aria-hidden className="h-[51px] w-[112px] object-contain" />
          <p className="text-center text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{lista.length ? 'Adicionar responsáveis autorizados a buscar o estudante ou acessar a agenda digital' : 'Adicione responsáveis autorizados para buscar ou acesso a agenda digital'}</p>
        </div>
        <div className="grid w-full grid-cols-3 gap-x-2 gap-y-4">{lista.map((r) => <CartaoResponsavel key={r.id} nome={r.nome} foto={r.foto} expirado={expirado(r)} onClick={() => setDetalhe(r)} />)}</div>
      </div>}
      {tela === 'form' && <div className="flex flex-col gap-6 px-4 pt-3 pb-6">
        {desktop
          // Desktop (app na web, dependent_add_guardian_component com isWeb): foto sem o lápis e, abaixo, Carregar foto e Deletar foto atual.
          ? <div className="flex flex-col items-center gap-4">
            <AvatarEditavel foto={form.foto} />
            <div className="flex w-full gap-6">
              <button type="button" onClick={() => arquivo.current?.click()} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90"><IconGaleria className="size-[18px]" aria-hidden />Carregar foto</button>
              <button type="button" onClick={() => mudar({ foto: undefined })} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[#D41F1F] active:bg-[#F9FAFB]"><IconLixeira className="size-[18px]" aria-hidden />Deletar foto atual</button>
            </div>
          </div>
          : <div className="flex justify-center"><AvatarEditavel foto={form.foto} onEditar={editarFotoAtual} /></div>}
        <section className="flex flex-col gap-4">
          <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Dados pessoais</h2>
          <CampoFlutuante rotulo="CPF" valor={form.cpf} inputMode="numeric" onChange={(v) => mudar({ cpf: maskCpf(v) })} />
          <CampoFlutuante rotulo="Nome" valor={form.nome} onChange={(v) => mudar({ nome: v })} />
          <CampoFlutuante rotulo="Data de Nascimento" valor={data(form.nascimento)} onClick={() => setCalendario('nascimento')} />
          <CampoFlutuante rotulo="Telefone" valor={form.telefone} inputMode="tel" tipo="tel" onChange={(v) => mudar({ telefone: maskTel(v) })} />
          <CampoFlutuante rotulo="E-mail" valor={form.email} inputMode="email" tipo="email" onChange={(v) => mudar({ email: v })} />
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Tipo de autorização</h2>
          <CampoSelecionarDetalhado valor={form.autorizacao} opcoes={opcoesAutorizacao} onChange={(id) => mudar({ autorizacao: id as 'continua' | 'temporaria' })} />
          {form.autorizacao === 'temporaria' && <div className="flex items-center gap-3"><CampoFlutuante rotulo="Data inicial" valor={data(form.inicio)} onClick={() => setCalendario('inicio')} /><span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Até</span><CampoFlutuante rotulo="Data final" valor={data(form.fim)} onClick={() => setCalendario('fim')} /></div>}
          <CartaoAgendaDigital ligado={form.agenda} onChange={(v) => mudar({ agenda: v })} />
        </section>
      </div>}
      {tela === 'foto' && fotoEdicao && <EditorFoto src={fotoEdicao} onCancelar={voltar} onSalvar={(url) => { mudar({ foto: url }); comTransicao('sair', () => setTela('form')) }} />}
    <FolhaModal aberto={fotoFolha} onFechar={() => setFotoFolha(false)} titulo="" rotulo="Foto de perfil" divisoria>
      <div className="flex flex-col pb-4">
        {[{ r: 'Tirar foto', i: IconCamera, f: () => camera.current?.click() }, { r: 'Buscar no celular', i: IconGaleria, f: () => arquivo.current?.click() }, { r: 'Deletar foto atual', i: IconLixeira, f: () => { mudar({ foto: undefined }); setFotoFolha(false) } }].map(({ r, i: Icone, f }) =>
          <button key={r} type="button" onClick={f} className="flex h-12 items-center gap-4 px-7 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#F2F4F6]"><Icone className="size-6" aria-hidden />{r}</button>)}
      </div>
    </FolhaModal>
    <FolhaModal aberto={!!detalhe} onFechar={() => setDetalhe(undefined)} titulo="Detalhes" divisoria
      rodape={detalhe && <div className="flex gap-4 px-4 pt-2 pb-4">
        <button type="button" onClick={() => { setExcluir(detalhe); setDetalhe(undefined) }} className="h-10 flex-1 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[#D41F1F] active:bg-[#F9FAFB]">Deletar</button>
        <button type="button" onClick={() => abrirForm(detalhe)} className="h-10 flex-1 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Editar</button>
      </div>}>
      {detalhe && <div className="flex flex-col gap-4 px-4 pt-4 pb-2">
        <div className="flex items-center gap-4">
          {detalhe.foto ? <img src={detalhe.foto} alt="" aria-hidden className="size-[74px] rounded-full object-cover" /> : <span aria-hidden className="size-[74px] rounded-full bg-[#F2F4F6]" />}
          <div className="flex min-w-0 flex-col gap-1"><p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{detalhe.nome}</p>
            <p className="truncate text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{detalhe.email ? detalhe.email.replace('@', '.') : '—'}</p>
            {expirado(detalhe) ? <Etiqueta esquema="perigo">Expirado</Etiqueta> : <Etiqueta esquema="positivo">Ativo</Etiqueta>}</div>
        </div>
        {!expirado(detalhe) && (detalhe.loginExistente
          ? <AvisoInfo esquema="info" titulo="As credenciais não podem ser reenviadas!" texto={`${detalhe.email.replace('@', '.')} já possui acesso ativo. Oriente que utilize o login existente.`} />
          : incompleto(detalhe)
            ? <>
              <AvisoInfo esquema="info" titulo="Complete o cadastro para receber as credenciais por e-mail." texto="Acesse a opção Editar para preencher as informações." />
              <button type="button" disabled className="flex h-10 items-center justify-center gap-2 rounded-full border border-[#E1E7F8] text-sm leading-5 font-medium tracking-[0.1px] text-[#8B8B97]"><IconEmail className="size-[18px]" aria-hidden />Reenviar credenciais</button>
            </>
            : <>
              {detalhe.ultimaEdicao && <p className="rounded-lg bg-[#F2F4F6] px-3 py-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><strong className="font-bold">Última edição:</strong><br />{detalhe.ultimaEdicao}</p>}
              <button type="button" onClick={() => setReenviar(detalhe)} className="flex h-10 items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[#F9FAFB]"><IconEmail className="size-[18px]" aria-hidden />Reenviar credenciais</button>
            </>)}
        <QuadroDetalhes linhas={[
          { rotulo: 'CPF', valor: detalhe.cpf }, { rotulo: 'Data de nascimento', valor: data(detalhe.nascimento) || '-' }, { rotulo: 'Telefone', valor: detalhe.telefone || '-' }, { rotulo: 'E-mail', valor: detalhe.email || '-' },
          { rotulo: 'Dependente', valor: d.nome },
          { rotulo: 'Autorização', valor: detalhe.autorizacao === 'continua' ? 'Contínua' : `Temporária • ${data(detalhe.inicio)} até ${data(detalhe.fim)}` },
          { rotulo: 'Acesso a agenda digital', valor: detalhe.agenda ? 'Sim' : 'Não' },
        ]} />
      </div>}
    </FolhaModal>
    <SeletorDataModal aberto={!!calendario} onFechar={() => setCalendario(undefined)} valor={(calendario ? form[calendario] : '') || undefined} onConfirmar={(v) => { if (v.inicio && calendario) mudar({ [calendario]: v.inicio }); setCalendario(undefined) }} />
    <DialogoExcluir aberto={!!excluir} titulo="Deletar responsável" texto={<>Você tem certeza que deseja deletar o responsável <strong className="font-bold">{excluir?.nome}</strong>?</>} onFechar={() => setExcluir(undefined)}
      onExcluir={() => { if (excluir) gravar(lista.filter((r) => r.id !== excluir.id)); setExcluir(undefined) }} />
    <DialogoExcluir aberto={!!reenviar} titulo="Deseja reenviar credenciais" rotuloExcluir="Enviar credenciais" corPositiva texto={<>Você tem certeza que deseja reenviar as credenciais para <strong className="font-bold">{reenviar?.email}</strong>?</>} onFechar={() => setReenviar(undefined)}
      onExcluir={() => { setReenviar(undefined); setAviso('Credenciais enviadas!') }} />
    <DialogoConfirmacao aberto={!!aviso} titulo={aviso ?? ''} onFechar={() => { const volta = aviso?.startsWith('Responsável'); setAviso(undefined); if (volta) comTransicao('sair', () => setTela('lista')) }} />
    </EtapaDependente>
  </>
}
