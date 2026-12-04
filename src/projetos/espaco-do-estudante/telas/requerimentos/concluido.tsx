import { Button } from '@/components/ui/button'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { previsaoEntrega, reiniciarRascunho, tiposRequerimento, useRascunhoRequerimento } from './novo'
// Novo requerimento, conclusão (Figma ↳ Requerimento - NOVO: conclusão 52003 e "conclusão + direção" 52025, do Certificado Final): ilustração,
// título, texto, cartão cinza com Tipo, Solicitado em e Previsão de Entrega, e Sair (volta à lista, com o requerimento novo no topo).
// Aberta direto, mostra um exemplo (Certidão de Conclusão de Curso).
const hoje = () => new Date().toLocaleDateString('pt-BR')
export default function ConclusaoRequerimento() {
  const navegar = useNavegarComTransicao()
  const r = useRascunhoRequerimento()
  const tipo = r.criadoTipo ?? tiposRequerimento.find((t) => t.id === 'Certidão de Conclusão de Curso')
  const nome = r.criado?.titulo ?? tipo?.nome ?? ''
  const emitidoEmCertificados = tipo?.emissao === 'certificados'
  const sair = () => { reiniciarRascunho(); navegar(rotasEstudante.requerimentos, 'sair') }
  return <>
    {!modoMobile && <PageHeader title="Novo requerimento · Conclusão" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white">
      <div data-barra-topo className="sticky top-0 z-20 bg-white py-3 text-center shadow-[0_1px_0_#FFFFFF]"><h1 className="text-base leading-6 !font-bold !text-[#15161F]">Novo requerimento</h1></div>
      <div className="flex min-h-[640px] flex-col justify-center gap-6 p-4">
        <Ilustracao nome="confirmacao" tamanho={256} className="mx-auto" />
        <div className="flex flex-col gap-3 text-center text-[#15161F]">
          <h2 className="text-[22px] leading-7 !font-normal !text-[#15161F]">{r.imediato ? 'Tudo certo por aqui!' : emitidoEmCertificados ? 'Recebemos sua solicitação!' : 'Agora é a nossa vez!'}</h2>
          <p className="text-base leading-6 tracking-[0.5px]">{r.imediato ? 'Requerimento emitido, disponível no e-mail e nos requerimentos.' : emitidoEmCertificados ? 'Requerimento em análise. Após a emissão, disponível no e-mail e em Certificados.' : 'Solicitação em análise, acompanhe via e-mail e nos Requerimentos!'}</p>
        </div>
        <dl className="flex flex-col gap-2 rounded-lg bg-[#F2F4F6] px-4 py-3 text-sm leading-5 tracking-[0.25px]">
          <div className="flex justify-between gap-4"><dt className="text-[#8B8B97]">Tipo</dt><dd className="text-right font-medium text-[#15161F]">{nome}</dd></div>
          <div className="flex justify-between"><dt className="text-[#8B8B97]">Solicitado em</dt><dd className="font-medium text-[#15161F]">{r.criado?.solicitadoEm ?? hoje()}</dd></div>
          {!r.imediato && <div className="flex justify-between"><dt className="text-[#8B8B97]">Previsão de Entrega</dt><dd className="font-medium text-[#15161F]">{previsaoEntrega(r.formatoCriado)}</dd></div>}
        </dl>
        <Button variant="outline" onClick={sair}>Sair</Button>
      </div>
    </TelaMobile>
  </>
}