import { useMemo, useState } from 'react'
import { FiltrosAtivos, ModalFiltroDashboard } from '../componentes/dashboard-filtro'
import { DetalhamentoPorSetor } from '../componentes/dashboard-detalhamento'
import { CartaoMetrica, SecaoDashboard } from '../componentes/dashboard-geral'
import { GraficoAtendidos, GraficoEncerrados, GraficoEvolucao, GraficoResolucao, GraficoTempoMedio, GraficoTicketsPorSetor, GraficoTopAssuntos } from '../componentes/dashboard-graficos'
import { TelaCentral } from '../componentes/tela-central'
import { filtroDashboardPadrao, type FiltroDashboard } from '../dados/dashboard'
import { indicadores } from '../dados/dashboard-graficos'

// Dashboard do Gestor (Figma "Central de Relacionamento" > Dashboard, nó 104002:31606; app real: coordenador/dashboard/coordenador_dashboard_screen.dart).
// Coluna de 1164px: título "Dashboard", os 4 cartões (Tickets Resolvidos, Tempo Médio, Atendimentos Em fila e Satisfação Média) e a seção
// "Dados Gerais de Tickets" com o Filtrar (modal com Unidade, Período, Setor e Entidade; chips dos filtros ativos). Os indicadores e os
// gráficos mudam com o filtro (dados mockados). Os gráficos entram na fase 6.2 e a variação SENAI × SESI na 6.3.
// Não está liberado no homolog: segue o Figma e o código do app.

export default function DashboardGestor() {
  const [filtro, setFiltro] = useState<FiltroDashboard>(filtroDashboardPadrao)
  const [modal, setModal] = useState(false)
  const cartoes = useMemo(() => indicadores(filtro), [filtro])
  return <TelaCentral ativo="dashboard" subperfil="gestor" className="overflow-y-auto [scrollbar-width:none]">
    <div className="mx-auto flex w-full max-w-[1164px] flex-col gap-10 px-8 pt-10 pb-16">
      <h1 className="text-[28px] leading-9 !font-medium !text-[#15161F]">Dashboard</h1>
      <div className="grid grid-cols-4 gap-6 [&>*]:min-w-0">{cartoes.map((c) => <CartaoMetrica key={c.id} indicador={c} />)}</div>
      <SecaoDashboard titulo="Dados Gerais de Atendimentos" acoes={<FiltrosAtivos filtro={filtro} onChange={setFiltro} onAbrir={() => setModal(true)} />}>
        <div className="grid grid-cols-3 gap-6 [&>*]:min-w-0">
          <GraficoEvolucao filtro={filtro} className="col-span-2" />
          <GraficoTicketsPorSetor filtro={filtro} />
          <GraficoResolucao filtro={filtro} />
          <GraficoTempoMedio filtro={filtro} className="col-span-2" />
        </div>
      </SecaoDashboard>
      <SecaoDashboard titulo="Assuntos Mais Frequentes">
        <div className="grid grid-cols-5 gap-6 [&>*]:min-w-0">
          <GraficoTopAssuntos filtro={filtro} className="col-span-2" />
          <DetalhamentoPorSetor filtro={filtro} className="col-span-3" />
        </div>
      </SecaoDashboard>
      <SecaoDashboard titulo="Operadores">
        <div className="grid grid-cols-2 gap-6 [&>*]:min-w-0">
          <GraficoEncerrados filtro={filtro} />
          <GraficoAtendidos filtro={filtro} />
        </div>
      </SecaoDashboard>
    </div>
    <ModalFiltroDashboard aberto={modal} valor={filtro} onFechar={() => setModal(false)} onAplicar={(f) => { setFiltro(f); setModal(false) }} />
  </TelaCentral>
}
