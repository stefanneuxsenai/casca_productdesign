import { useState } from 'react'
import { CampoFiltroMultiplo, CampoFiltroSelecao } from '../../design-system/componentes/agenda-busca'
import { BotaoContorno, Etiqueta, IconFiltro } from '../../design-system/componentes/desempenho-conteudo'
import { ModalDesktop } from '../../design-system/componentes/modais-extras'
import { SeletorDataModal } from '../../design-system/componentes/seletor-data-modal'
import { chipsDoFiltro, filtroDashboardPadrao, periodos, rotuloPeriodo, setoresDashboard, unidades, type FiltroDashboard, type PeriodoId } from '../dados/dashboard'
import { BotaoRodape } from './gavetas'

// Filtro do Dashboard do Gestor (Figma "Modal - Filtro" 103344:18594 e os menus 103344:18886/18613/18614): modal de 432px com Unidade (Todos
// e as unidades), Período (Hoje … Últimos 180 dias, Semana passada e Customizado, que abre o seletor de datas do DS em intervalo), Setor (vários,
// "Todos" desmarca) e Entidade (Todas, SENAI, SESI); "Limpar filtro" volta ao padrão (Últimos 7 dias) e "Aplicar" fecha com o filtro.
// FiltrosAtivos = o botão "Filtrar" ou "Filtrar (n)" e os chips removíveis dos filtros diferentes do padrão (Figma "Últimos 14 dias ×" …).

export function FiltrosAtivos({ filtro, onChange, onAbrir }: { filtro: FiltroDashboard; onChange: (f: FiltroDashboard) => void; onAbrir: () => void }) {
  const chips = chipsDoFiltro(filtro)
  return <div className="flex flex-wrap items-center justify-end gap-2">
    {chips.map((c) => <Etiqueta key={c.id} esquema="marca" tamanho="md" className="!font-normal" onRemover={() => onChange({ ...filtro, ...c.limpar })}>{c.rotulo}</Etiqueta>)}
    <BotaoContorno icone={<IconFiltro aria-hidden />} onClick={onAbrir} className={chips.length ? 'min-w-[148px] bg-white' : 'min-w-[196px] bg-white'}>{chips.length ? `Filtrar (${chips.length})` : 'Filtrar'}</BotaoContorno>
  </div>
}

export function ModalFiltroDashboard({ aberto, valor, onFechar, onAplicar }: { aberto: boolean; valor: FiltroDashboard; onFechar: () => void; onAplicar: (f: FiltroDashboard) => void }) {
  return <ModalDesktop aberto={aberto} onFechar={onFechar} titulo="Filtrar" tamanho="medio" menusParaFora className="flex flex-col gap-3">
    {aberto && <Conteudo key={JSON.stringify(valor)} valor={valor} onAplicar={onAplicar} />}
  </ModalDesktop>
}

function Conteudo({ valor, onAplicar }: { valor: FiltroDashboard; onAplicar: (f: FiltroDashboard) => void }) {
  const [f, setF] = useState(valor)
  const [datas, setDatas] = useState(false)
  const mudou = JSON.stringify(f) !== JSON.stringify(filtroDashboardPadrao)
  const escolherPeriodo = (id: string) => {
    const periodo = id as PeriodoId
    if (periodo === 'customizado') { setF({ ...f, periodo }); setDatas(true) } else setF({ ...f, periodo, de: undefined, ate: undefined })
  }
  return <>
    <CampoFiltroSelecao rotulo="Unidade" valor={f.unidade} opcoes={[{ id: 'todos', rotulo: 'Todos' }, ...unidades.map((u) => ({ id: u, rotulo: u }))]} onChange={(v) => setF({ ...f, unidade: v })} />
    <CampoFiltroSelecao rotulo="Período" valor={f.periodo} opcoes={periodos.map((p) => ({ id: p.id, rotulo: p.id === 'customizado' && f.periodo === 'customizado' && f.de ? rotuloPeriodo(f) : p.rotulo }))} onChange={escolherPeriodo} />
    <CampoFiltroMultiplo rotulo="Setor" valor={f.setores} opcoes={setoresDashboard.map((s) => ({ id: s, rotulo: s }))} onChange={(ids) => setF({ ...f, setores: setoresDashboard.filter((s) => ids.includes(s)) })} rotuloTodos="Todos" />
    <CampoFiltroSelecao rotulo="Entidade" valor={f.entidade} opcoes={[{ id: 'todas', rotulo: 'Todas' }, { id: 'SENAI', rotulo: 'SENAI' }, { id: 'SESI', rotulo: 'SESI' }]} onChange={(v) => setF({ ...f, entidade: v as FiltroDashboard['entidade'] })} />
    <div className="mt-4 flex gap-2"><BotaoRodape desativado={!mudou} onClick={() => setF(filtroDashboardPadrao)}>Limpar filtro</BotaoRodape><BotaoRodape cheio onClick={() => onAplicar(f)}>Aplicar</BotaoRodape></div>
    <SeletorDataModal aberto={datas} onFechar={() => { setDatas(false); setF((atual) => atual.periodo === 'customizado' && !atual.de ? { ...atual, periodo: valor.periodo, de: valor.de, ate: valor.ate } : atual) }} modo="intervalo" valor={f.de} fim={f.ate}
      onConfirmar={(r) => { setDatas(false); if (r.inicio && r.fim) setF((atual) => ({ ...atual, periodo: 'customizado', de: r.inicio ?? undefined, ate: r.fim ?? undefined })) }} />
  </>
}
