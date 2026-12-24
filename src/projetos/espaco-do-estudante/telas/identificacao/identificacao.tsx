import { useEffect, useState } from 'react'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useProfile } from '@/journey/profile'
import { useDadosAcessados } from '../administrador/dados'
import { profileOf } from '@/journey/profiles'
import { cn } from '@/lib/utils'
import { CarteirinhaEstudante, FundoIdentificacao, TopoIdentificacao, type DadosCarteirinha } from '../../design-system/componentes/identificacao'
import { instituicaoDoTema, type Instituicao } from '../../design-system/componentes/instituicao'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { temaEscuroLigado } from '../perfil/perfil'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'

// Identificação Estudantil (Figma ↳ Estudante › Identificação estudantil, nó 96862:8264): a carteirinha da instituição
// do perfil (SESI 8371, SENAI 8392, UNI SENAI 8466) sobre o grafismo; claro (#F2F4F6) ou escuro (#242429, quadros 8591,
// 8607, 8703), conforme o interruptor "Tema escuro" do Perfil. Voltar sai pela direita para a Home. Estudante do app
// (Talya Fernandes, matrícula 123321, foto da Home). Estado de preview "vazio" (8379).
const dados: Record<Instituicao, DadosCarteirinha> = {
  sesi: { curso: 'Ensino médio', nome: 'Talya Fernandes', matricula: '123321', cpf: '123.456.789-70', validade: '11/02/2030' },
  senai: { curso: 'Técnico em Desenvolvimento de Sistemas', nome: 'Talya Fernandes', matricula: '123321', cpf: '123.456.789-70', validade: '06/06/2026' },
  unisenai: { curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', nome: 'Talya Fernandes', matricula: '123321', cpf: '123.456.789-70', validade: '15/12/2027' },
}

export default function IdentificacaoEstudantil() {
  const navegar = useNavegarComTransicao()
  const vazio = useScreenStatus() === 'vazio'
  const escuro = temaEscuroLigado()
  return <>
    {!modoMobile && <PageHeader title="Identificação Estudantil" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName={escuro && !vazio ? 'bg-[#242429]' : 'bg-[#F2F4F6]'}>
      <ConteudoIdentificacao onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
    </TelaMobile>
  </>
}
/** Conteúdo da Identificação (topo, grafismo e carteirinha). `gaveta`: dentro da gaveta de 432px do Desktop (o app abre
 *  a Identificação assim pela barra do topo), ocupando a altura dela, com o fundo próprio. */
export function ConteudoIdentificacao({ onVoltar, gaveta }: { onVoltar: () => void; gaveta?: boolean }) {
  const vazio = useScreenStatus() === 'vazio'
  const instituicao = instituicaoDoTema(profileOf(useProfile()).tema)
  // Administrador acessando outro usuário: nome, matrícula e curso dele na carteirinha
  const acessado = useDadosAcessados()
  const dadosCarteira = acessado ? { ...dados[instituicao], nome: acessado.nome, matricula: acessado.matriculas[0].id, curso: acessado.matriculas[0].curso } : dados[instituicao]
  const escuro = temaEscuroLigado()
  const voltar = onVoltar
  // Animação de abertura (toda vez que a tela abre): abertura (vidro pequeno) → Variante 1 (vidro do tamanho da
  // carteirinha) → 2 (conteúdo entra) → 3 (anel), 0,74 s cada, como o Smart animate "Quick" do protótipo. Com
  // "reduzir movimento" no sistema, mostra direto a carteirinha completa.
  const semMovimento = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [etapa, setEtapa] = useState<0 | 1 | 2 | 3>(semMovimento ? 3 : 0)
  useEffect(() => {
    if (semMovimento) return
    const ids = [setTimeout(() => setEtapa(1), 150), setTimeout(() => setEtapa(2), 150 + 740), setTimeout(() => setEtapa(3), 150 + 740 * 2)]
    return () => ids.forEach(clearTimeout)
  }, [instituicao, semMovimento])
  return <div className={cn(gaveta && 'flex min-h-full flex-1 flex-col pt-3', gaveta && (escuro && !vazio ? 'bg-[#242429]' : 'bg-[#F2F4F6]'))}>
      {vazio
        ? <>
            <div className="pt-1"><TopoIdentificacao onVoltar={voltar} /></div>
            <div className="flex flex-col items-center gap-4 p-4"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhuma identificação estudantil disponível</p></div>
          </>
        : <div className={cn('relative flex flex-col overflow-hidden pt-1', gaveta ? 'flex-1' : 'min-h-[calc(100vh-var(--safe-top,0px)-var(--safe-bottom,0px))]')}>
            <FundoIdentificacao instituicao={instituicao} escuro={escuro} />
            <TopoIdentificacao escuro={escuro} onVoltar={voltar} />
            {/* 546px de altura com o cartão centrado: a abertura (220×356) fica no meio, como no quadro 8265 */}
            {gaveta && !modoMobile
              ? <div className="relative mt-6 flex flex-1 justify-center px-9 pb-2"><CarteirinhaEstudante ampla instituicao={instituicao} dados={dadosCarteira} escuro={escuro} /></div>
              : <div className="relative mt-[47px] flex h-[546px] items-center justify-center">
              <CarteirinhaEstudante instituicao={instituicao} dados={dadosCarteira} escuro={escuro} etapa={etapa} />
            </div>}
            <p className={cn('relative mt-auto px-6 pt-4 pb-4 text-center text-xs leading-4 tracking-[0.4px]', escuro ? 'text-[#F8FAFC]' : 'text-[#15161F]')}>Essa carteirinha é digital e não precisa ser impressa</p>
          </div>}
  </div>
}
