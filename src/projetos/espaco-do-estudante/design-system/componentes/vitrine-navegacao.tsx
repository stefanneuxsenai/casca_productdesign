import { useState, type ReactNode } from 'react'
import { Bell, FileText, User } from '@/components/icons'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Bloco } from '@/pages/vitrine-ui'
import { AbasPilula } from './abas'
import { ItemDaLista, Lista } from './lista'
import { BarraEtapas, LinhaDoTempo, MarcadoresEtapas } from './etapas'

// Seções da vitrine: abas em pílula (Tab_Nav), listas M3 e etapas. Registradas em src/projetos/vitrines.ts.
const Tela = ({ rotulo, children }: { rotulo: string; children: ReactNode }) => <figure className="space-y-1.5">
  <div className="w-[360px] overflow-hidden rounded-xl bg-white p-4">{children}</div>
  <figcaption className="font-mono text-[10px] text-[#aab6bb]">{rotulo}</figcaption>
</figure>

const abas = [{ id: 'pendencias', rotulo: 'Pendências', aviso: true }, { id: 'avisos', rotulo: 'Avisos' }, { id: 'noticias', rotulo: 'Notícias' }, { id: 'arquivados', rotulo: 'Arquivados' }]

export function VitrineAbas() {
  const [a, setA] = useState('pendencias')
  const [b, setB] = useState('avisos')
  return <div className="flex flex-wrap gap-4">
    <Tela rotulo='tipo="basico" tamanho="md" (aviso = ponto vermelho)'><AbasPilula abas={abas} valor={a} onChange={setA} rotulo="Notificações" /></Tela>
    <Tela rotulo='tipo="destaque" tamanho="sm"'><AbasPilula abas={abas} valor={b} onChange={setB} tipo="destaque" tamanho="sm" rotulo="Notificações" /></Tela>
  </div>
}

export function VitrineListas() {
  const [ligado, setLigado] = useState(true)
  return <div className="space-y-6">
    <Bloco titulo="ItemLista · 1, 2 e 3 linhas" nota="56 / 72 / 88 px (densidade 0); título 16/24, apoio 14/20, linha superior 12/16 Medium">
      <div className="flex flex-wrap gap-4">
        <div className="w-[360px] overflow-hidden rounded-xl"><Lista rotulo="Exemplo de lista">
          <ItemDaLista titulo="Dados pessoais" seta divisoria onClick={() => {}} />
          <ItemDaLista titulo="Contato" apoio="E-mail e telefone" inicio={<User />} seta divisoria onClick={() => {}} />
          <ItemDaLista linhaSuperior="Secretaria" titulo="Declaração de matrícula" apoio="Solicitado em 18/09/2024. Prazo de 3 dias úteis para emissão." inicio={<Avatar className="size-10"><AvatarFallback>SE</AvatarFallback></Avatar>} textoFinal="2 dias" />
        </Lista></div>
        <div className="w-[360px] overflow-hidden rounded-xl"><Lista rotulo="Com controles">
          <ItemDaLista titulo="Notificações por e-mail" apoio="Avisos e pendências" inicio={<Bell />} fim={<Switch checked={ligado} onCheckedChange={setLigado} aria-label="Notificações por e-mail" />} divisoria />
          <ItemDaLista titulo="Histórico escolar" inicio={<Checkbox defaultChecked aria-label="Histórico escolar" />} fim={<FileText />} divisoria />
          <ItemDaLista titulo="Selecionado" apoio="selecionado" selecionado onClick={() => {}} />
        </Lista></div>
      </div>
    </Bloco>
    <Bloco titulo="Densidade" nota="densidade={-2} tira 8px; densidade={-4} tira 16px">
      <div className="w-[360px] overflow-hidden rounded-xl"><Lista>
        <ItemDaLista titulo="Densidade 0" divisoria /><ItemDaLista titulo="Densidade -2" densidade={-2} divisoria /><ItemDaLista titulo="Densidade -4" densidade={-4} />
      </Lista></div>
    </Bloco>
  </div>
}

export function VitrineEtapas() {
  return <div className="flex flex-wrap gap-4">
    <Tela rotulo="BarraEtapas atual={2} total={5} (Step_Line)"><BarraEtapas atual={2} total={5} /></Tela>
    <Tela rotulo="MarcadoresEtapas total={4} atual={2}"><MarcadoresEtapas total={4} atual={2} /></Tela>
    <Tela rotulo="LinhaDoTempo"><LinhaDoTempo itens={[{ titulo: 'Aguardando Retorno', data: '18/09/2024 às 18:30', situacao: 'atual' }, { titulo: 'Em Análise', data: '17/09/2024 às 10:12', situacao: 'concluida' }, { titulo: 'Requerimento criado', data: '16/09/2024 às 09:00', situacao: 'concluida' }]} /></Tela>
    <Tela rotulo="LinhaDoTempo recolhivel (Line_Status_Step_Item)"><LinhaDoTempo recolhivel itens={[{ titulo: 'Aguardando Retorno', data: '18/09/2024 às 18:30', situacao: 'atual' }, { titulo: 'Requerimento criado', data: '16/09/2024 às 09:00', situacao: 'concluida' }]} /></Tela>
  </div>
}
