import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { GrupoPaginacao } from '@/components/wf/grupo-paginacao'
import { SeletorHorario } from './horario'
import { SeletorRelogio } from './relogio'
import { TooltipEdu } from './tooltips'
import { DocumentoAnexado } from './campos'
import { ArquivoCarregando, BarraCarregamento, CartaoEnvio } from './carregamento-arquivo'
export function VitrineTabelaHoraDicaEnvio() {
  const [p1, setP1] = useState(3)
  const [p2, setP2] = useState(2)
  const [p3, setP3] = useState(1)
  const [hora, setHora] = useState('07:00')
  return <div className="space-y-6">
    <Bloco titulo="GrupoPaginacao (Pagination Group base/Button)" nota="só ícone, com rótulo e grupo ligado (Leading, Middle, Trailing)">
      <div className="flex flex-col items-start gap-4 rounded-xl bg-white p-4">
        <GrupoPaginacao pagina={p1} total={9} ir={setP1} />
        <GrupoPaginacao pagina={p2} total={5} ir={setP2} rotulos={{ anterior: 'Anterior', proximo: 'Próximo' }} />
        <GrupoPaginacao pagina={p3} total={5} ir={setP3} ligado />
      </div>
    </Bloco>
    <Bloco titulo="SeletorRelogio (Dial picker)" nota={`12h e 24h, vertical e horizontal; escolha a hora e depois o minuto, ou use o ícone de teclado. Valor: ${hora}`}>
      <div className="flex flex-wrap items-start gap-6 rounded-xl bg-[#F5F5F5] p-4">
        <SeletorRelogio formato="12h" valor="07:00" onConfirmar={setHora} onCancelar={() => {}} />
        <SeletorRelogio formato="12h" orientacao="horizontal" valor="07:00" onConfirmar={setHora} onCancelar={() => {}} />
        <SeletorRelogio formato="24h" valor="20:00" onConfirmar={setHora} onCancelar={() => {}} />
        <SeletorRelogio formato="24h" orientacao="horizontal" valor="20:00" onConfirmar={setHora} onCancelar={() => {}} />
      </div>
    </Bloco>
    <Bloco titulo="SeletorHorario (Keyboard picker)" nota="24h e 12h com AM/PM">
      <div className="flex flex-wrap items-start gap-6 rounded-xl bg-[#F5F5F5] p-4">
        <SeletorHorario formato="24h" onConfirmar={() => {}} onCancelar={() => {}} />
        <SeletorHorario formato="12h" valor="19:30" onConfirmar={() => {}} onCancelar={() => {}} />
      </div>
    </Bloco>
    <Bloco titulo="TooltipEdu (Tooltip do produto)" nota="sem seta e com a seta nas quatro bordas; para abrir ao toque use DicaRica">
      <div className="grid gap-6 rounded-xl bg-[#F2F4F6] p-6 md:grid-cols-2">
        <TooltipEdu titulo="Título" descricao="Descrição" className="w-[328px]" />
        {(['cima', 'baixo'] as const).map((b) => (['esquerda', 'centro', 'direita'] as const).map((s) => <TooltipEdu key={`${b}${s}`} titulo="Título" descricao={`Seta em ${b}, ${s}`} borda={b} seta={s} />))}
        <TooltipEdu titulo="Título" descricao="Seta à esquerda" borda="esquerda" className="ml-2" />
        <TooltipEdu titulo="Título" descricao="Seta à direita" borda="direita" className="mr-2" />
      </div>
    </Bloco>
    <Bloco titulo="Upload_Document (DocumentoAnexado)" nota="imagem, vídeo e arquivo; progresso, baixar e concluído; fundo cinza, branco e escuro">
      <div className="grid gap-4 rounded-xl bg-white p-4 md:grid-cols-3">
        {(['cinza', 'branco', 'escuro'] as const).map((f) => <div key={f} className={f === 'escuro' ? 'space-y-3 rounded-lg bg-[#15161F] p-3' : 'space-y-3'}>
          {(['imagem', 'video', 'arquivo'] as const).map((t) => <div key={t} className="space-y-3">
            <DocumentoAnexado nome="{name}" tamanho="{size}" tipo={t} fundo={f} progresso={40} onRemover={() => {}} />
            <DocumentoAnexado nome="{name}" tamanho="{size}" tipo={t} fundo={f} onBaixar={() => {}} />
            <DocumentoAnexado nome="{name}" tamanho="{size}" tipo={t} fundo={f} onRemover={() => {}} />
          </div>)}
        </div>)}
      </div>
    </Bloco>
    <Bloco titulo="BarraCarregamento (Loader) e ArquivoCarregando (PDF_Loader)" nota="Loader verde 20, 45, 75 e 100%; PDF_Loader azul com a mensagem de sucesso e o item concluído">
      <div className="grid gap-8 rounded-xl bg-white p-4 md:grid-cols-2">
        <div className="space-y-4">{[20, 45, 75, 100].map((v) => <BarraCarregamento key={v} valor={v} cor="verde" />)}</div>
        <div className="space-y-4">{[20, 45, 75, 95].map((v) => <ArquivoCarregando key={v} valor={v} />)}<ArquivoCarregando valor={100} /><ArquivoCarregando valor={100} concluido /></div>
      </div>
    </Bloco>
    <Bloco titulo="CartaoEnvio (Upload_File)" nota="padrão, com upload em andamento e só o arquivo">
      <div className="grid max-w-[360px] gap-6 rounded-xl bg-white p-4"><CartaoEnvio /><CartaoEnvio tipo="upload" valor={20} /><CartaoEnvio tipo="arquivo" /></div>
    </Bloco>
  </div>
}
