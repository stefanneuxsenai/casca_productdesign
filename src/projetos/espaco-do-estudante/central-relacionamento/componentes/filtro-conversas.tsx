import { useState } from 'react'
import { CampoFiltroSelecao } from '../../design-system/componentes/agenda-busca'
import { ModalDesktop } from '../../design-system/componentes/modais-extras'

// Filtro da lista de conversas (app real: modal_filtro_conversas_widget.dart; homolog): modal de 432px com Ordenar (Mais recentes, Mais antigas,
// Padrão), Setor (Financeiro, Pedagógico, Secretaria, Todos) e Entidade (SESI, SENAI, Todas); "Limpar filtro" só fica ativo com algum filtro
// diferente do padrão e "Aplicar" fecha o modal aplicando os campos.

export type FiltroConversas = { ordenar: 'padrao' | 'recentes' | 'antigas'; setor: string; entidade: string }
export const filtroPadrao: FiltroConversas = { ordenar: 'padrao', setor: 'todos', entidade: 'todas' }
export const filtroAtivo = (f: FiltroConversas) => f.ordenar !== 'padrao' || f.setor !== 'todos' || f.entidade !== 'todas'

const ordenar = [{ id: 'recentes', rotulo: 'Mais recentes' }, { id: 'antigas', rotulo: 'Mais antigas' }, { id: 'padrao', rotulo: 'Padrão' }]
const setores = [{ id: 'Financeiro', rotulo: 'Financeiro' }, { id: 'Pedagógico', rotulo: 'Pedagógico' }, { id: 'Secretaria', rotulo: 'Secretaria' }, { id: 'todos', rotulo: 'Todos' }]
const entidades = [{ id: 'SESI', rotulo: 'SESI' }, { id: 'SENAI', rotulo: 'SENAI' }, { id: 'todas', rotulo: 'Todas' }]

export function ModalFiltroConversas({ aberto, valor, onFechar, onAplicar }: { aberto: boolean; valor: FiltroConversas; onFechar: () => void; onAplicar: (f: FiltroConversas) => void }) {
  // O rascunho recomeça do filtro aplicado a cada abertura (a chave remonta o conteúdo)
  return <ModalDesktop aberto={aberto} onFechar={onFechar} titulo="Filtrar" tamanho="medio" menusParaFora className="flex flex-col gap-4">
    {aberto && <Conteudo key={JSON.stringify(valor)} valor={valor} onAplicar={onAplicar} />}
  </ModalDesktop>
}

function Conteudo({ valor, onAplicar }: { valor: FiltroConversas; onAplicar: (f: FiltroConversas) => void }) {
  const [f, setF] = useState(valor)
  return <>
    <CampoFiltroSelecao rotulo="Ordenar" valor={f.ordenar} opcoes={ordenar} onChange={(v) => setF({ ...f, ordenar: v as FiltroConversas['ordenar'] })} />
    <CampoFiltroSelecao rotulo="Setor" valor={f.setor} opcoes={setores} onChange={(v) => setF({ ...f, setor: v })} />
    <CampoFiltroSelecao rotulo="Entidade" valor={f.entidade} opcoes={entidades} onChange={(v) => setF({ ...f, entidade: v })} />
    <div className="mt-16 flex gap-2">
      <button type="button" disabled={!filtroAtivo(f)} onClick={() => setF(filtroPadrao)} className="h-10 flex-1 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] disabled:text-[#8B8B97] disabled:hover:bg-white">Limpar filtro</button>
      <button type="button" onClick={() => onAplicar(f)} className="h-10 flex-1 rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2">Aplicar</button>
    </div>
  </>
}
