import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { Ilustracao } from '../ilustracoes/ilustracao'
import type { NomeIlustracao } from '../ilustracoes/catalogo'
import { BotaoVoltarInicio, ModalErroDesktop } from './erros-desktop'
// Seção da vitrine: telas de erro do desktop (Figma ↳ Estudante › Desktop, 96800:303510; registrada em src/projetos/vitrines.ts). As telas inteiras ficam nas
// rotas /404, /erro e /manutencao (e no seletor de estados); aqui aparecem as peças em tamanho reduzido.
const telas: { ilustracao: NomeIlustracao; titulo: string; texto: string; botao?: boolean }[] = [
  { ilustracao: 'erro-404', titulo: 'Ops, algo saiu do lugar! Pagina não encontrada!', texto: 'Tente voltar para o início para recomeçar', botao: true },
  { ilustracao: 'erro-busca', titulo: 'Opa! Não encontramos essa página!', texto: 'Tente voltar para o início para recomeçar', botao: true },
  { ilustracao: 'erro-geral', titulo: 'Algo deu errado... e não foi sua culpa!', texto: 'Parece que alguma coisa saiu do controle. Que tal voltar para o início?', botao: true },
  { ilustracao: 'erro-manutencao', titulo: 'Opa! Estamos trabalhando para melhorar sua experiência!', texto: 'O sistema está temporariamente indisponível enquanto realizamos atualizações importantes.' },
  { ilustracao: 'erro-fora-do-ar', titulo: 'Ops, parece que estamos fora do ar', texto: 'Tente novamente em alguns minutos, logo voltamos à ativa!' },
]
export function VitrineErros() {
  const [modal, setModal] = useState(false)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="Telas de erro (Desktop)" nota="Ilustração, título 36/44 Bold, texto 22/28 #8B8B97 e, quando há saída, o botão Voltar ao início; manutenção e fora do ar não têm botão nem barra do topo">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">{telas.map((t) => <div key={t.ilustracao} className="flex flex-col items-center gap-4 rounded-2xl bg-[#F2F4F6] p-6 text-center">
        <Ilustracao nome={t.ilustracao} tamanho={160} />
        <h3 className="text-xl leading-7 !font-bold !text-[#15161F]">{t.titulo}</h3><p className="text-base leading-6 text-[#8B8B97]">{t.texto}</p>
        {t.botao && <BotaoVoltarInicio onClick={() => undefined} />}
      </div>)}</div>
    </Bloco>
    <Bloco titulo="ModalErroDesktop" nota="Modal - Error: 570px, Feedback_Negative de 92px, Ooops Algo deu errado... e os botões Voltar ao início e Tente novamente">
      <Button variant="outline" onClick={() => setModal(true)}>Abrir modal de erro</Button>
      <ModalErroDesktop aberto={modal} onFechar={() => setModal(false)} onVoltarInicio={() => setModal(false)} onTentar={() => setModal(false)} />
    </Bloco>
  </div>
}
