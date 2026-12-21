import { useId } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, LabelList, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { FiltroDashboard } from '../dados/dashboard'
import {
  assuntosAtendidosPorOperador, coresOperador, coresSetor, encerradosPorOperador, evolucaoTickets, nomesOperadores, resolucaoEducaia,
  seriesEvolucao, seriesTempo, setoresVisiveis, tempoMedioResolucao, ticketsPorSetor, topAssuntos,
} from '../dados/dashboard-graficos'
import { CartaoGrafico } from './dashboard-geral'
// Gráficos do Dashboard do Gestor (Figma Dashboard - Geral 100795:176186), em Recharts. Texto dos eixos 12 #4A4B57, grade tracejada #E3E5EA.
// Cada gráfico recebe o filtro e deriva os dados mockados dele (dados/dashboard-graficos.ts).
const textoEixo = { fontSize: 12, fill: '#4A4B57' }
const grade = <CartesianGrid stroke="#E3E5EA" strokeDasharray="3 3" />

/** Legenda em linha: bolinha ou quadrado + rótulo. */
function Legenda({ itens, forma = 'quadrado' }: { itens: { rotulo: string; cor: string }[]; forma?: 'quadrado' | 'bolinha' }) {
  return <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs leading-4 text-[#4A4B57]">
    {itens.map((i) => <li key={i.rotulo} className="inline-flex items-center gap-1.5"><span aria-hidden className={forma === 'bolinha' ? 'size-2.5 rounded-full' : 'size-2.5'} style={{ background: i.cor }} />{i.rotulo}</li>)}
  </ul>
}

/** 1. Evolução dos Tickets: área suave com 3 séries. */
export function GraficoEvolucao({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const id = useId()
  const dados = evolucaoTickets(filtro)
  return <CartaoGrafico titulo="Evolução dos Tickets" className={className}>
    <div role="img" aria-label="Evolução dos tickets de segunda a domingo: abertos, fechados e resolvidos pela IA" className="h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
          <defs>{seriesEvolucao.map((s) => <linearGradient key={s.chave} id={`${id}-${s.chave}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={s.cor} stopOpacity={0.22} /><stop offset="100%" stopColor={s.cor} stopOpacity={0.04} /></linearGradient>)}</defs>
          {grade}
          <XAxis dataKey="dia" tick={textoEixo} axisLine={false} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, (max: number) => Math.max(20, Math.ceil(max / 20) * 20)]} />
          <Tooltip />
          {seriesEvolucao.map((s) => <Area key={s.chave} type="monotone" name={s.rotulo} dataKey={s.chave} stroke={s.cor} strokeWidth={1.5} fill={`url(#${id}-${s.chave})`} dot={{ r: 3, fill: '#fff', stroke: s.cor }} />)}
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={seriesEvolucao.map((s) => ({ rotulo: s.rotulo, cor: s.cor }))} forma="bolinha" />
  </CartaoGrafico>
}

type ItemDonut = { nome: string; valor: number; percentual: number; cor: string }
/** Rótulo externo do donut: nome, valor e percentual na cor da fatia (como no Figma). */
function RotuloDonut({ cx, cy, midAngle, outerRadius, index, itens, mostrarValor }: { cx: number; cy: number; midAngle: number; outerRadius: number; index: number; itens: ItemDonut[]; mostrarValor: boolean }) {
  const i = itens[index]
  const rad = Math.PI / 180
  const x = cx + (outerRadius + 28) * Math.cos(-midAngle * rad)
  const y = cy + (outerRadius + 20) * Math.sin(-midAngle * rad)
  const direita = x >= cx
  const texto = mostrarValor ? `${i.valor}  ${i.percentual.toFixed(2)}%` : `${i.percentual.toFixed(2)}%`
  return <g>
    {mostrarValor && <text x={x} y={y - 4} textAnchor={direita ? 'start' : 'end'} fontSize={12} fill="#4A4B57">{i.nome}</text>}
    <text x={x} y={mostrarValor ? y + 11 : y + 4} textAnchor={direita ? 'start' : 'end'} fontSize={12} fontWeight={500} fill={i.cor}>{texto}</text>
  </g>
}
function Donut({ total, itens, mostrarValor, raioExterno, raioInterno, altura, rotulo }: { total: number; itens: ItemDonut[]; mostrarValor: boolean; raioExterno: number; raioInterno: number; altura: number; rotulo: string }) {
  return <div role="img" aria-label={rotulo} className="relative" style={{ height: altura }}>
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={itens} dataKey="valor" nameKey="nome" innerRadius={raioInterno} outerRadius={raioExterno} startAngle={90} endAngle={-270} stroke="#fff" strokeWidth={2} isAnimationActive={false}
          labelLine={{ stroke: '#C5C7D0' }} label={(p) => <RotuloDonut {...(p as unknown as Parameters<typeof RotuloDonut>[0])} itens={itens} mostrarValor={mostrarValor} />}>
          {itens.map((i) => <Cell key={i.nome} fill={i.cor} />)}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
    <span className="pointer-events-none absolute inset-0 grid place-items-center text-[28px] leading-8 font-medium text-[#4A4B57] tabular-nums">{total}</span>
  </div>
}

/** 2. Tickets por Setor: donut com total, rótulos externos e legenda. */
export function GraficoTicketsPorSetor({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const { total, itens } = ticketsPorSetor(filtro)
  return <CartaoGrafico titulo="Tickets por Setor" className={className}>
    <Donut total={total} itens={itens} mostrarValor raioExterno={98} raioInterno={68} altura={290} rotulo={`Tickets por setor, total ${total}`} />
    <Legenda itens={itens.map((i) => ({ rotulo: i.nome, cor: i.cor }))} forma="bolinha" />
  </CartaoGrafico>
}

/** 3. Resolução: EducaIA vs Operador: donut com total e dois percentuais. */
export function GraficoResolucao({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const { total, itens } = resolucaoEducaia(filtro)
  return <CartaoGrafico titulo="Resolução: EducaIA vs Operador" className={className}>
    <Donut total={total} itens={itens} mostrarValor={false} raioExterno={88} raioInterno={58} altura={230} rotulo={`Resolução EducaIA vs Operador, total ${total}`} />
    <Legenda itens={itens.map((i) => ({ rotulo: i.nome, cor: i.cor }))} forma="bolinha" />
  </CartaoGrafico>
}

/** 4. Tempo Médio de Resolução (min): barras por setor, 1ª resposta e total. */
export function GraficoTempoMedio({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const dados = tempoMedioResolucao(filtro)
  return <CartaoGrafico titulo="Tempo Médio de Resolução (min)" className={className}>
    <div role="img" aria-label="Tempo médio de resolução em minutos por setor: primeira resposta do operador e resolução total" className="h-[230px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }} barGap={0} barCategoryGap="22%">
          {grade}
          <XAxis dataKey="setor" tick={textoEixo} axisLine={{ stroke: '#C5C7D0' }} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, 40]} ticks={[0, 8, 16, 24, 32, 40]} />
          <Tooltip cursor={{ fill: '#F4F5F8' }} />
          {seriesTempo.map((s) => <Bar key={s.chave} name={s.rotulo} dataKey={s.chave} fill={s.cor} isAnimationActive={false} background={s.chave === 'primeira' ? { fill: '#F4F5F8' } : undefined} />)}
        </BarChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={seriesTempo.map((s) => ({ rotulo: s.rotulo, cor: s.cor }))} />
  </CartaoGrafico>
}

/** 5. Top Assuntos: ranking de 1 a 6 com barra de percentual. */
export function GraficoTopAssuntos({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  return <CartaoGrafico titulo="Top Assuntos" className={className}>
    <ol className="flex flex-col gap-3">
      {topAssuntos(filtro).map((a) => <li key={a.posicao} className="flex items-center gap-3">
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E1E7F8] text-sm font-medium text-[var(--edu-p-600)]">{a.posicao}</span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-baseline justify-between gap-2 text-sm leading-5 text-[#15161F]"><span className="truncate">{a.assunto}</span><span className="tabular-nums">{a.percentual}%</span></div>
          <div role="progressbar" aria-label={a.assunto} aria-valuenow={a.percentual} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-[#E9ECF2]"><div className="h-full rounded-full bg-[#1932D4]" style={{ width: `${a.percentual}%` }} /></div>
        </div>
      </li>)}
    </ol>
  </CartaoGrafico>
}

/** 7. Atendimentos Encerrados em Setor por Operadores: barras empilhadas por setor. */
export function GraficoEncerrados({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const dados = encerradosPorOperador(filtro)
  const setores = setoresVisiveis(filtro)
  return <CartaoGrafico titulo="Atendimentos Encerrados em Setor por Operadores" className={className}>
    <div role="img" aria-label="Atendimentos encerrados por operador, empilhados por setor" className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }} barCategoryGap="30%">
          {grade}
          <XAxis dataKey="operador" tick={textoEixo} axisLine={{ stroke: '#C5C7D0' }} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, (max: number) => Math.max(40, Math.ceil(max / 40) * 40)]} />
          <Tooltip cursor={{ fill: '#F4F5F8' }} />
          {setores.map((s) => <Bar key={s} dataKey={s} stackId="setor" fill={coresSetor[s]} fillOpacity={0.85} isAnimationActive={false}><LabelList dataKey={s} fill="#fff" fontSize={10} /></Bar>)}
        </BarChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={setores.map((s) => ({ rotulo: s, cor: coresSetor[s] }))} />
  </CartaoGrafico>
}

/** 8. Assuntos Mais Atendidos por Operadores: barras agrupadas, uma por operador. */
export function GraficoAtendidos({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const dados = assuntosAtendidosPorOperador(filtro)
  return <CartaoGrafico titulo="Assuntos Mais Atendidos por Operadores" className={className}>
    <div role="img" aria-label="Assuntos mais atendidos, uma barra por operador" className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }} barGap={2} barCategoryGap="18%">
          {grade}
          <XAxis dataKey="assunto" tick={textoEixo} axisLine={{ stroke: '#C5C7D0' }} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, (max: number) => Math.max(20, Math.ceil(max / 20) * 20)]} />
          <Tooltip cursor={{ fill: '#F4F5F8' }} />
          {nomesOperadores.map((o, i) => <Bar key={o} dataKey={o} fill={coresOperador[i]} isAnimationActive={false} />)}
        </BarChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={nomesOperadores.map((o, i) => ({ rotulo: o, cor: coresOperador[i] }))} />
  </CartaoGrafico>
}

