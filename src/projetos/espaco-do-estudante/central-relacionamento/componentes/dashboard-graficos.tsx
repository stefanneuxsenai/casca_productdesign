import { useId } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, LabelList, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { FiltroDashboard } from '../dados/dashboard'
import {
  assuntosAtendidosPorOperador, comparando, coresOperador, coresSetor, encerradosPorOperador, evolucaoTickets, nomesOperadores, resolucaoEducaia,
  seriesEvolucao, seriesTempo, setoresVisiveis, tempoMedioResolucao, ticketsPorSetor, topAssuntos, type ItemDonut,
} from '../dados/dashboard-graficos'
import { CartaoGrafico } from './dashboard-geral'
import { fundoHachurado, Hachuras, LegendaEntidade, urlHachura } from './dashboard-hachura'
// Gráficos do Dashboard do Gestor (Figma Dashboard - Geral 100795:176186 e "com SENAI e SESI" 103450:14960), em Recharts. Texto dos eixos 12 #4A4B57,
// grade tracejada #E3E5EA. Cada gráfico recebe o filtro e deriva os dados mockados dele (dados/dashboard-graficos.ts).
// Com Entidade = Todas (comparando) entra o SENAI × SESI: SENAI sólido (linha cheia) e SESI hachurado (tracejada) na mesma cor.
const textoEixo = { fontSize: 12, fill: '#4A4B57' }
const grade = <CartesianGrid stroke="#E3E5EA" strokeDasharray="3 3" />

/** Legenda em linha: bolinha ou quadrado + rótulo. */
function Legenda({ itens, forma = 'quadrado' }: { itens: { rotulo: string; cor: string }[]; forma?: 'quadrado' | 'bolinha' }) {
  return <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs leading-4 text-[#4A4B57]">
    {itens.map((i) => <li key={i.rotulo} className="inline-flex items-center gap-1.5"><span aria-hidden className={forma === 'bolinha' ? 'size-2.5 rounded-full' : 'size-2.5'} style={{ background: i.cor }} />{i.rotulo}</li>)}
  </ul>
}

/** 1. Evolução dos Tickets: área suave com 3 séries; comparando, cada série ganha a linha SESI tracejada. */
export function GraficoEvolucao({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const id = useId()
  const dados = evolucaoTickets(filtro)
  const cmp = comparando(filtro)
  return <CartaoGrafico titulo="Evolução dos Atendimentos" className={className}>
    <div role="img" aria-label="Evolução dos atendimentos de segunda a domingo: abertos, fechados e resolvidos pela IA" className="h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
          <defs>{seriesEvolucao.map((s) => <linearGradient key={s.chave} id={`${id}-${s.chave}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={s.cor} stopOpacity={0.22} /><stop offset="100%" stopColor={s.cor} stopOpacity={0.04} /></linearGradient>)}</defs>
          {grade}
          <XAxis dataKey="dia" tick={textoEixo} axisLine={false} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, (max: number) => Math.max(20, Math.ceil(max / 20) * 20)]} />
          <Tooltip />
          {seriesEvolucao.map((s) => <Area key={s.chave} type="monotone" name={cmp ? `${s.rotulo} (SENAI)` : s.rotulo} dataKey={s.chave} stroke={s.cor} strokeWidth={1.5} fill={`url(#${id}-${s.chave})`} dot={{ r: 3, fill: '#fff', stroke: s.cor }} isAnimationActive={false} />)}
          {cmp && seriesEvolucao.map((s) => <Area key={`${s.chave}Sesi`} type="monotone" name={`${s.rotulo} (SESI)`} dataKey={`${s.chave}Sesi`} stroke={s.cor} strokeWidth={1.5} strokeDasharray="6 4" fill="none" dot={false} activeDot={false} isAnimationActive={false} />)}
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={seriesEvolucao.map((s) => ({ rotulo: s.rotulo, cor: s.cor }))} forma="bolinha" />
    {cmp && <LegendaEntidade linha />}
  </CartaoGrafico>
}

type LinhaRotulo = { texto: string; cor?: string }
/** Rótulo externo do donut: linhas de texto (nome, valores e percentual) ao lado da fatia, na cor dela quando indicado. */
function RotuloDonut({ cx, cy, midAngle, outerRadius, linhas }: { cx: number; cy: number; midAngle: number; outerRadius: number; linhas: LinhaRotulo[] }) {
  const rad = Math.PI / 180
  const x = cx + (outerRadius + 16) * Math.cos(-midAngle * rad)
  const y = cy + (outerRadius + 20) * Math.sin(-midAngle * rad)
  const direita = x >= cx
  const topo = y - ((linhas.length - 1) * 13) / 2 + 4
  return <g>{linhas.map((l, n) => <text key={n} x={x} y={topo + n * 13} textAnchor={direita ? 'start' : 'end'} fontSize={11.5} fontWeight={l.cor ? 500 : 400} fill={l.cor ?? '#4A4B57'}>{l.texto}</text>)}</g>
}
type Anel = { itens: ItemDonut[]; interno: number; externo: number; hachurado?: boolean; /** Valor que define as fatias do anel (total, SENAI ou SESI). */ chave?: 'valor' | 'senai' | 'sesi' }
/** Donut com um ou dois anéis; os rótulos externos saem do último anel. */
function Donut({ total, aneis, rotulos, altura, rotulo }: { total: number; aneis: Anel[]; rotulos: (i: ItemDonut) => LinhaRotulo[]; altura: number; rotulo: string }) {
  const id = useId()
  const cores = [...new Set(aneis.flatMap((a) => a.itens.map((i) => i.cor)))]
  return <div role="img" aria-label={rotulo} className="relative" style={{ height: altura }}>
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Hachuras id={id} cores={cores} />
        {aneis.map((a, n) => {
          const chave = a.chave ?? 'valor'
          const dados = a.itens.filter((i) => (i[chave] ?? 0) > 0) // fatia vazia não ganha rótulo
          const ultimo = n === aneis.length - 1
          return <Pie key={n} data={dados} dataKey={chave} nameKey="nome" innerRadius={a.interno} outerRadius={a.externo} startAngle={90} endAngle={-270} stroke="#fff" strokeWidth={2} isAnimationActive={false}
            labelLine={ultimo ? { stroke: '#C5C7D0' } : false}
            label={ultimo ? (p) => <RotuloDonut cx={p.cx} cy={p.cy} midAngle={p.midAngle ?? 0} outerRadius={p.outerRadius} linhas={rotulos(dados[p.index])} /> : false}>
            {dados.map((i) => <Cell key={i.nome} fill={a.hachurado ? urlHachura(id, i.cor) : i.cor} />)}
          </Pie>
        })}
        {aneis.length === 1 && <Tooltip />}
      </PieChart>
    </ResponsiveContainer>
    <span className="pointer-events-none absolute inset-0 grid place-items-center text-[28px] leading-8 font-medium text-[#4A4B57] tabular-nums">{total}</span>
  </div>
}

/** 2. Tickets por Setor: donut com total, rótulos externos e legenda. Comparando: anel interno SENAI sólido e externo SESI hachurado. */
export function GraficoTicketsPorSetor({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const { total, itens } = ticketsPorSetor(filtro)
  const cmp = comparando(filtro)
  const aneis: Anel[] = cmp ? [{ itens, interno: 44, externo: 72, chave: 'senai' }, { itens, interno: 80, externo: 104, hachurado: true, chave: 'sesi' }] : [{ itens, interno: 68, externo: 98 }]
  const rotulos = (i: ItemDonut): LinhaRotulo[] => cmp
    ? [{ texto: i.nome }, { texto: `SENAI ${i.senai}` }, { texto: `SESI ${i.sesi}` }, { texto: `${i.percentual.toFixed(2)}%`, cor: i.cor }]
    : [{ texto: i.nome }, { texto: `${i.valor}  ${i.percentual.toFixed(2)}%`, cor: i.cor }]
  return <CartaoGrafico titulo="Atendimentos por Setor" className={className}>
    <Donut total={total} aneis={aneis} rotulos={rotulos} altura={cmp ? 310 : 290} rotulo={`Atendimentos por setor, total ${total}`} />
    <Legenda itens={itens.map((i) => ({ rotulo: i.nome, cor: i.cor }))} forma="bolinha" />
    {cmp && <LegendaEntidade />}
  </CartaoGrafico>
}

/** 3. Resolução: EducaIA vs Operador: donut com total e percentuais (comparando, dois anéis e as contagens de cada entidade). */
export function GraficoResolucao({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const { total, itens } = resolucaoEducaia(filtro)
  const cmp = comparando(filtro)
  const aneis: Anel[] = cmp ? [{ itens, interno: 28, externo: 50, chave: 'senai' }, { itens, interno: 56, externo: 78, hachurado: true, chave: 'sesi' }] : [{ itens, interno: 58, externo: 88 }]
  const rotulos = (i: ItemDonut): LinhaRotulo[] => cmp
    ? [{ texto: `${i.percentual.toFixed(2)}%`, cor: i.cor }, { texto: `SENAI ${i.senai}` }, { texto: `SESI ${i.sesi}` }]
    : [{ texto: `${i.percentual.toFixed(2)}%`, cor: i.cor }]
  return <CartaoGrafico titulo="Resolução: EducaIA vs Operador" className={className}>
    <Donut total={total} aneis={aneis} rotulos={rotulos} altura={230} rotulo={`Resolução EducaIA vs Operador, total ${total}`} />
    <Legenda itens={itens.map((i) => ({ rotulo: i.nome, cor: i.cor }))} forma="bolinha" />
    {cmp && <LegendaEntidade />}
  </CartaoGrafico>
}

/** 4. Tempo Médio de Resolução (min): barras por setor, 1ª resposta e total; comparando, cada uma com a barra SENAI e a SESI hachurada. */
export function GraficoTempoMedio({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const id = useId()
  const dados = tempoMedioResolucao(filtro)
  const cmp = comparando(filtro)
  return <CartaoGrafico titulo="Tempo Médio de Resolução (min)" className={className}>
    <div role="img" aria-label="Tempo médio de resolução em minutos por setor: primeira resposta do operador e resolução total" className="h-[230px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }} barGap={0} barCategoryGap="22%">
          <Hachuras id={id} cores={seriesTempo.map((s) => s.cor)} />
          {grade}
          <XAxis dataKey="setor" tick={textoEixo} axisLine={{ stroke: '#C5C7D0' }} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, (max: number) => Math.max(40, Math.ceil(max / 8) * 8)]} />
          <Tooltip cursor={{ fill: '#F4F5F8' }} />
          {seriesTempo.flatMap((s) => [
            <Bar key={s.chave} name={cmp ? `${s.rotulo} (SENAI)` : s.rotulo} dataKey={s.chave} fill={s.cor} isAnimationActive={false} background={s.chave === 'primeira' ? { fill: '#F4F5F8' } : undefined} />,
            ...(cmp ? [<Bar key={`${s.chave}Sesi`} name={`${s.rotulo} (SESI)`} dataKey={`${s.chave}Sesi`} fill={urlHachura(id, s.cor)} isAnimationActive={false} background={s.chave === 'primeira' ? { fill: '#F4F5F8' } : undefined} />] : []),
          ])}
        </BarChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={seriesTempo.map((s) => ({ rotulo: s.rotulo, cor: s.cor }))} />
    {cmp && <LegendaEntidade />}
  </CartaoGrafico>
}

/** 5. Top Assuntos: ranking de 1 a 6; comparando, duas barras por assunto (SENAI sólida e SESI hachurada), cada uma com seu percentual. */
function BarraAssunto({ rotulo, percentual, hachurada }: { rotulo: string; percentual: number; hachurada?: boolean }) {
  return <div className="flex items-center gap-2">
    <div role="progressbar" aria-label={rotulo} aria-valuenow={percentual} aria-valuemin={0} aria-valuemax={100} className="h-2 flex-1 overflow-hidden rounded-full bg-[#E9ECF2]">
      <div className="h-full rounded-full" style={{ width: `${percentual}%`, background: hachurada ? fundoHachurado('#1932D4') : '#1932D4' }} />
    </div>
    <span className="w-9 text-right text-sm leading-5 text-[#15161F] tabular-nums">{percentual}%</span>
  </div>
}
export function GraficoTopAssuntos({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const cmp = comparando(filtro)
  return <CartaoGrafico titulo="Top Assuntos" className={className} apoio={cmp ? <LegendaEntidade cor="#1932D4" /> : undefined}>
    <ol className="flex flex-col gap-3">
      {topAssuntos(filtro).map((a) => <li key={a.posicao} className="flex items-center gap-3">
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E1E7F8] text-sm font-medium text-[var(--edu-p-600)]">{a.posicao}</span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {cmp ? <>
            <span className="truncate text-sm leading-5 text-[#15161F]">{a.assunto}</span>
            <BarraAssunto rotulo={`${a.assunto} SENAI`} percentual={a.percentual} />
            <BarraAssunto rotulo={`${a.assunto} SESI`} percentual={a.percentualSesi} hachurada />
          </> : <>
            <span className="truncate text-sm leading-5 text-[#15161F]">{a.assunto}</span>
            <BarraAssunto rotulo={a.assunto} percentual={a.percentual} />
          </>}
        </div>
      </li>)}
    </ol>
  </CartaoGrafico>
}

/** 7. Atendimentos Encerrados em Setor por Operadores: pilhas por setor; comparando, uma pilha SENAI e outra SESI hachurada por operador (6 operadores). */
export function GraficoEncerrados({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const id = useId()
  const dados = encerradosPorOperador(filtro)
  const setores = setoresVisiveis(filtro)
  const cmp = comparando(filtro)
  const maiorPilha = Math.max(...dados.flatMap((d) => [setores.reduce((t, s) => t + Number(d[s]), 0), cmp ? setores.reduce((t, s) => t + Number(d[`${s}Sesi`]), 0) : 0]))
  return <CartaoGrafico titulo="Atendimentos Encerrados em Setor por Operadores" className={className}>
    <div role="img" aria-label="Atendimentos encerrados por operador, empilhados por setor" className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }} barCategoryGap={cmp ? '16%' : '30%'} barGap={cmp ? 3 : 4}>
          <Hachuras id={id} cores={setores.map((s) => coresSetor[s])} />
          {grade}
          <XAxis dataKey="operador" tick={textoEixo} axisLine={{ stroke: '#C5C7D0' }} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, Math.max(40, Math.ceil((maiorPilha + 1) / 40) * 40)]} />
          <Tooltip cursor={{ fill: '#F4F5F8' }} />
          {setores.map((s) => <Bar key={s} name={cmp ? `${s} (SENAI)` : s} dataKey={s} stackId="senai" fill={coresSetor[s]} fillOpacity={0.85} isAnimationActive={false}><LabelList dataKey={s} fill="#fff" fontSize={10} /></Bar>)}
          {cmp && setores.map((s) => <Bar key={`${s}Sesi`} name={`${s} (SESI)`} dataKey={`${s}Sesi`} stackId="sesi" fill={urlHachura(id, coresSetor[s])} fillOpacity={0.85} isAnimationActive={false} />)}
        </BarChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={setores.map((s) => ({ rotulo: s, cor: coresSetor[s] }))} />
    {cmp && <LegendaEntidade />}
  </CartaoGrafico>
}

/** 8. Assuntos Mais Atendidos por Operadores: barras agrupadas; comparando, cada operador tem a barra SENAI e a SESI hachurada. */
export function GraficoAtendidos({ filtro, className }: { filtro: FiltroDashboard; className?: string }) {
  const id = useId()
  const dados = assuntosAtendidosPorOperador(filtro)
  const cmp = comparando(filtro)
  return <CartaoGrafico titulo={cmp ? 'Assuntos Mais Atendidos por Operadores (Top 4)' : 'Assuntos Mais Atendidos por Operadores'} className={className}>
    <div role="img" aria-label="Assuntos mais atendidos, uma barra por operador" className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: -12 }} barGap={cmp ? 1 : 2} barCategoryGap={cmp ? '12%' : '18%'}>
          <Hachuras id={id} cores={coresOperador} />
          {grade}
          <XAxis dataKey="assunto" tick={textoEixo} axisLine={{ stroke: '#C5C7D0' }} tickLine={false} />
          <YAxis tick={textoEixo} axisLine={false} tickLine={false} domain={[0, (max: number) => Math.max(20, Math.ceil(max / 20) * 20)]} />
          <Tooltip cursor={{ fill: '#F4F5F8' }} />
          {nomesOperadores.flatMap((o, i) => [
            <Bar key={o} name={cmp ? `${o} (SENAI)` : o} dataKey={o} fill={coresOperador[i]} isAnimationActive={false} />,
            ...(cmp ? [<Bar key={`${o}Sesi`} name={`${o} (SESI)`} dataKey={`${o}Sesi`} fill={urlHachura(id, coresOperador[i])} isAnimationActive={false} />] : []),
          ])}
        </BarChart>
      </ResponsiveContainer>
    </div>
    <Legenda itens={nomesOperadores.map((o, i) => ({ rotulo: o, cor: coresOperador[i] }))} />
    {cmp && <LegendaEntidade />}
  </CartaoGrafico>
}
