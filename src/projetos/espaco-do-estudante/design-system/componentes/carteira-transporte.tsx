import IconEmpresa from '~icons/material-symbols/apartment-rounded'
import IconHistorico from '~icons/material-symbols/history-rounded'
import IconPdf from '~icons/material-symbols/picture-as-pdf-rounded'
import { IconeDestaque } from '../icones/icone-educa'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { DialogoCentral } from './assinaturas'
import { BotaoCheio, BotaoContorno } from './desempenho-conteudo'
import { FolhaModal } from './folha-modal'

// Componentes da Carteira de transporte público (Figma ↳ Estudante › Carteira de transporte púbico, nó 96862:13378):
//   CartaoEmpresaTransporte = Card_Transport_Sharing: branco, borda #E1E7F8, raio 12, padding 12 16; Icon_Highlight
//                             secundário md (prédio rosa); empresa 16/24 Bold e situação 14/20 (gap 4); ações a 8px:
//                             "Compartilhar" (cheio, 32px) ou "Não compartilhar" (contorno, texto #D41F1F) + termo
//                             (picture_as_pdf) + histórico (history), botões de 32px na cor principal.
//   FolhaHistoricoAceite    = Modal historico: Header_ModalSheet "Histórico de aceite" e linhas 16/24 com data • hora à
//                             esquerda e a ação à direita, 16px entre elas (padding 16, rola na vertical).

export type EmpresaTransporte = { nome: string; compartilhado: boolean }

const botao = 'inline-flex h-8 items-center justify-center rounded-full text-sm leading-5 font-medium tracking-[0.1px]'
const contorno = `${botao} border border-[#E1E7F8] bg-white active:bg-[#F2F4F6]`

/** Cartão da empresa. `desktop`: como o app na web (public_transport_card_widget com !isSm), texto e ações na mesma linha. */
export function CartaoEmpresaTransporte({ empresa, onCompartilhar, onRemover, onTermo, onHistorico, desktop }: {
  empresa: EmpresaTransporte; onCompartilhar?: () => void; onRemover?: () => void; onTermo?: () => void; onHistorico?: () => void; desktop?: boolean
}) {
  return <article className="flex gap-3 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
    <IconeDestaque icone={IconEmpresa} hierarquia="secundaria" className={desktop ? 'self-center' : 'self-start'} />
    <div className={desktop ? 'flex min-w-0 flex-1 items-center justify-between gap-4' : 'flex min-w-0 flex-1 flex-col gap-2'}>
      <div className="flex flex-col gap-1 text-[#15161F]">
        <h3 className="text-base leading-6 !font-bold tracking-[0.15px] !text-[#15161F]">{empresa.nome}</h3>
        <p className="text-sm leading-5 tracking-[0.25px]">{empresa.compartilhado ? 'Seus dados foram compartilhados com a empresa' : 'Compartilhe seus dados com a empresa'}</p>
      </div>
      {empresa.compartilhado
        ? <div className="flex gap-2">
            <button type="button" onClick={onRemover} className={`${contorno} px-4 text-[#D41F1F]`}>Não compartilhar</button>
            <button type="button" onClick={onTermo} aria-label="Ver termo de aceite" title="Termo de aceite" className={`${contorno} w-[34px] text-[var(--edu-p-800)] [&_svg]:size-[18px]`}><IconPdf aria-hidden /></button>
            <button type="button" onClick={onHistorico} aria-label="Histórico de aceite" title="Histórico de aceite" className={`${contorno} w-[34px] text-[var(--edu-p-800)] [&_svg]:size-[18px]`}><IconHistorico aria-hidden /></button>
          </div>
        : <button type="button" onClick={onCompartilhar} className={`${botao} w-fit bg-[var(--edu-p-600)] px-4 text-white active:opacity-90`}>Compartilhar</button>}
    </div>
  </article>
}

/** Modal - confirmar assinatura (13430): pergunta, os dados compartilhados com a empresa (Bold) e os botões
 *  "Assinar eletronicamente" (cheio) e "Cancelar" (contorno). */
export function DialogoCompartilhar({ aberto, onFechar, onAssinar, empresa, dados }: { aberto: boolean; onFechar: () => void; onAssinar: () => void; empresa: string; dados: { nome: string; curso: string; turno: string } }) {
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo="Assinar documento">
    <DialogPrimitive.Description render={<div />} className="flex flex-col gap-5 text-sm leading-5 tracking-[0.25px] text-[#15161F]">
      <p>Você confirma a assinatura do documento eletronicamente?</p>
      <p>Os dados abaixo serão compartilhados com a empresa <strong className="font-bold">{empresa}:</strong></p>
      <p>Nome: {dados.nome}<br />Curso: {dados.curso}<br />Turno: {dados.turno}</p>
    </DialogPrimitive.Description>
    <div className="flex flex-col gap-2">
      <BotaoCheio className="w-full" onClick={onAssinar}>Assinar eletronicamente</BotaoCheio>
      <BotaoContorno className="w-full" onClick={onFechar}>Cancelar</BotaoContorno>
    </div>
  </DialogoCentral>
}

/** Modal - cancelar assinatura (13446): "Remover compartilhamento", ação vermelha "Não compartilhar" e "Cancelar". */
export function DialogoRemoverCompartilhamento({ aberto, onFechar, onRemover, empresa }: { aberto: boolean; onFechar: () => void; onRemover: () => void; empresa: string }) {
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo="Remover compartilhamento">
    <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Você tem certeza que deseja não compartilhar mais os seus dados com a empresa <strong className="font-bold">{empresa}?</strong></DialogPrimitive.Description>
    <div className="flex flex-col gap-2">
      <BotaoCheio className="w-full !bg-[#D41F1F]" onClick={onRemover}>Não compartilhar</BotaoCheio>
      <BotaoContorno className="w-full" onClick={onFechar}>Cancelar</BotaoContorno>
    </div>
  </DialogoCentral>
}

export type RegistroAceite = { quando: string; acao: 'Aceito' | 'Aceite removido' }
export function FolhaHistoricoAceite({ aberto, onFechar, registros }: { aberto: boolean; onFechar: () => void; registros: RegistroAceite[] }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Histórico de aceite" divisoria className="rounded-t-2xl">
    <ul className="flex max-h-[60vh] flex-col gap-4 overflow-y-auto p-4 pb-6">
      {registros.map((r, i) => <li key={i} className="flex justify-between gap-4 text-base leading-6 tracking-[0.5px] text-[#15161F]"><span>{r.quando}</span><span>{r.acao}</span></li>)}
    </ul>
  </FolhaModal>
}
