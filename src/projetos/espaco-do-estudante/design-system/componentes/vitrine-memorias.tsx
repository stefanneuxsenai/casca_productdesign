import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import IconBusca from '~icons/material-symbols/search-rounded'
import avisoImportante from '../ilustracoes/img/agenda/aviso-importante.png'
import cardapioImagem from '../ilustracoes/img/agenda/cardapio-imagem.png'
import fotoSono from '../ilustracoes/img/agenda/sono.png'
import { BotaoTituloAgenda, CartaoMemoria, FiltroMesMemorias, IconMemorias, SecaoMemorias, TelaPreMemorias } from './memorias'
// Seção da vitrine: Memórias da Agenda digital, mobile e desktop (registrada em src/projetos/vitrines.ts).
const fotos = [{ chave: 'm1', imagem: fotoSono, titulo: '14/10/2025', nova: true }, { chave: 'm2', imagem: avisoImportante, titulo: '11/10/2025', nova: false }, { chave: 'm3', imagem: cardapioImagem, titulo: '03/10/2025', nova: false },
  { chave: 'm4', imagem: avisoImportante, titulo: '01/10/2025', nova: false }]
export function VitrineMemorias() {
  const [mes, setMes] = useState('todos')
  const [intro, setIntro] = useState(false)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CartaoMemoria" nota="Foto com cantos 12; a pílula branca Nova fica no canto superior direito até a memória ser aberta">
      <div className="flex gap-3 rounded-xl bg-[#F2F4F6] p-4"><CartaoMemoria imagem={fotoSono} titulo="14/10/2025" nova className="h-[160px] w-[240px]" /><CartaoMemoria imagem={cardapioImagem} titulo="03/10/2025" className="h-[160px] w-[240px]" /></div>
    </Bloco>
    <Bloco titulo="SecaoMemorias e FiltroMesMemorias" nota="Mobile: 2 colunas com alturas alternadas (180, 220, 160, 200, 240, 170); desktop: grade de 3 colunas, proporção 16:10, na coluna de 692">
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-white p-4">
          <div className="flex justify-end"><FiltroMesMemorias valor={mes} opcoes={[{ id: 'todos', rotulo: 'Todos' }, { id: 'out', rotulo: 'Outubro' }, { id: 'set', rotulo: 'Setembro' }]} onChange={setMes} /></div>
          <SecaoMemorias mes="Outubro" itens={fotos} />
        </div>
        <div className="flex w-[692px] max-w-full flex-col gap-4 rounded-xl bg-[#F2F4F6] p-4"><SecaoMemorias desktop mes="Outubro" itens={fotos} /></div>
      </div>
    </Bloco>
    <Bloco titulo="BotaoTituloAgenda" nota="Botões em contorno no título da Agenda digital desktop: Memórias (com o selo quando há memória nova) e Buscar publicações">
      <div className="flex items-center gap-3 rounded-xl bg-[#F2F4F6] p-4"><BotaoTituloAgenda rotulo="Memórias" icone={IconMemorias} selo /><BotaoTituloAgenda rotulo="Buscar publicações" icone={IconBusca} /></div>
    </Bloco>
    <Bloco titulo="TelaPreMemorias" nota="Abertura animada da primeira vez: gradiente, Apresentamos, Memórias, grade de fotos e Acessar (300px no desktop); o X fecha">
      <Button variant="outline" onClick={() => setIntro(true)}>Abrir a abertura</Button>
      {intro && <TelaPreMemorias imagens={[fotoSono, avisoImportante, cardapioImagem]} onAcessar={() => setIntro(false)} onFechar={() => setIntro(false)} />}
    </Bloco>
  </div>
}
