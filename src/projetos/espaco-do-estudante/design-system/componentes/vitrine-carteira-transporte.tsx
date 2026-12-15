import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { DialogoSucesso } from './assinaturas'
import { CartaoEmpresaTransporte, DialogoCompartilhar, DialogoRemoverCompartilhamento, FolhaHistoricoAceite } from './carteira-transporte'
// Seção da vitrine: componentes da Carteira de transporte público (registrada em src/projetos/vitrines.ts).
export function VitrineCarteiraTransporte() {
  const [aberto, setAberto] = useState<'compartilhar' | 'sucesso' | 'remover' | 'historico'>()
  const fechar = () => setAberto(undefined)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CartaoEmpresaTransporte" nota="Card_Transport_Sharing: não compartilhado e compartilhado (13379 / 13388)">
      <div className="flex w-[360px] flex-col gap-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoEmpresaTransporte empresa={{ nome: 'Auto Viação Chapecó', compartilhado: false }} onCompartilhar={() => setAberto('compartilhar')} />
        <CartaoEmpresaTransporte empresa={{ nome: 'Auto Viação Chapecó', compartilhado: true }} onRemover={() => setAberto('remover')} onHistorico={() => setAberto('historico')} />
        <div className="w-[692px] max-w-full"><CartaoEmpresaTransporte desktop empresa={{ nome: 'Auto Viação Chapecó', compartilhado: true }} onRemover={() => setAberto('remover')} onHistorico={() => setAberto('historico')} /></div>
      </div>
    </Bloco>
    <Bloco titulo="Diálogos e histórico" nota="Confirmar assinatura com os dados (13430), Termo assinado com sucesso! com OK (13437), Remover compartilhamento (13446) e Histórico de aceite (13409)">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setAberto('compartilhar')}>Assinar documento</Button>
        <Button variant="outline" onClick={() => setAberto('sucesso')}>Termo assinado</Button>
        <Button variant="outline" onClick={() => setAberto('remover')}>Remover compartilhamento</Button>
        <Button variant="outline" onClick={() => setAberto('historico')}>Histórico de aceite</Button>
      </div>
      <DialogoCompartilhar aberto={aberto === 'compartilhar'} onFechar={fechar} onAssinar={() => setAberto('sucesso')} empresa="Auto Viação Chapecó" dados={{ nome: 'Talya Fernandes', curso: 'Técnico em segurança do trabalho', turno: 'Noturno' }} />
      <DialogoSucesso aberto={aberto === 'sucesso'} onFechar={fechar} botaoOk titulo="Termo assinado com sucesso!" />
      <DialogoRemoverCompartilhamento aberto={aberto === 'remover'} onFechar={fechar} onRemover={fechar} empresa="Auto Viação Chapecó" />
      <FolhaHistoricoAceite aberto={aberto === 'historico'} onFechar={fechar} registros={[{ quando: '10/03/2024 • 10:20', acao: 'Aceito' }, { quando: '10/04/2024 • 11:20', acao: 'Aceite removido' }]} />
    </Bloco>
  </div>
}
