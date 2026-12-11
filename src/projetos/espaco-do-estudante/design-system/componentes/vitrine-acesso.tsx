import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import IconEmail from '~icons/material-symbols/mail-rounded'
import { BotaoAcesso, CampoCodigo, CartaoAcesso, FeedbackAcesso, IconeVerificacao, MetodoRecuperacao, OpcaoTelefone, PassosVerificacao } from './acesso-desktop'
import { CampoLogin } from './campo-login'
import { IconeWhatsapp } from './perfil'
// Seção da vitrine: telas de acesso do desktop (Figma ↳ Recuperar conta, 96799:3627; registrada em src/projetos/vitrines.ts). O quadro completo
// (painel azul + coluna) é `TelaAcessoDesktop`, que ocupa a tela inteira e por isso aparece só nas rotas /entrar, /entrar/recuperar, /entrar/identidade,
// /entrar/redefinir e /pagamento/qrcode.
export function VitrineAcesso() {
  const [codigo, setCodigo] = useState('123')
  const [tel, setTel] = useState('48*****3382')
  const [cpf, setCpf] = useState('')
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CartaoAcesso + CampoLogin + BotaoAcesso" nota="Cartão branco de raio 16 com o link Voltar para Login, título 22/28 Bold e botão pílula azul (cheio) ou com contorno">
      <div className="w-[436px]"><CartaoAcesso titulo="Recuperar conta" onVoltar={() => undefined}>
        <p className="text-base leading-6">Digite seu e-mail ou CPF usado para login para enviarmos um link de recuperação de conta.</p>
        <CampoLogin className="!w-full" valor={cpf} onChange={setCpf} placeholder="Digite seu e-mail ou CPF" />
        <div className="flex gap-2"><BotaoAcesso variante="contorno">Voltar</BotaoAcesso><BotaoAcesso>Enviar</BotaoAcesso><BotaoAcesso desativado>Reenviar código</BotaoAcesso></div>
      </CartaoAcesso></div>
    </Bloco>
    <Bloco titulo="CampoCodigo, MetodoRecuperacao e OpcaoTelefone" nota="Código de 6 caixas (colar preenche todas), E-mail e Whatsapp como botões redondos e escolha do telefone mascarado">
      <div className="flex w-[436px] flex-col gap-4 rounded-2xl bg-white p-6">
        <CampoCodigo valor={codigo} onChange={setCodigo} />
        <CampoCodigo valor="000000" onChange={() => undefined} erro="Código inválido" />
        <div className="flex gap-6"><MetodoRecuperacao rotulo="E-mail" cor="#1932D4" icone={<IconEmail aria-hidden />} onClick={() => undefined} /><MetodoRecuperacao rotulo="Whatsapp" cor="#27862C" icone={<IconeWhatsapp className="size-6" />} onClick={() => undefined} /></div>
        {['48*****3382', '48*****2356'].map((n) => <OpcaoTelefone key={n} numero={n} selecionado={tel === n} onSelecionar={() => setTel(n)} />)}
      </div>
    </Bloco>
    <Bloco titulo="PassosVerificacao e FeedbackAcesso" nota="Verificação de identidade em 5 passos e os estados finais: e-mail enviado, impossível confirmar a identidade e senha atualizada">
      <div className="flex w-[436px] flex-col gap-4">
        <CartaoAcesso titulo="Verificação de identidade" icone={<IconeVerificacao aria-hidden />}><PassosVerificacao atual={3} /></CartaoAcesso>
        <FeedbackAcesso tipo="enviado" acao={<BotaoAcesso>Voltar para o login</BotaoAcesso>}>Um e-mail de redefinição de senha foi enviado para o e-mail “exemplo@gmail.com”.</FeedbackAcesso>
        <FeedbackAcesso tipo="erro" titulo="Impossível confirmar sua identidade" acao={<BotaoAcesso>Voltar para o login</BotaoAcesso>}>Não foi possível confirmar sua identidade! Entre em contato com uma unidade do SESI SENAI.</FeedbackAcesso>
        <FeedbackAcesso tipo="sucesso" titulo="Senha atualizada com sucesso" acao={<BotaoAcesso>Ir para o login</BotaoAcesso>} />
      </div>
    </Bloco>
  </div>
}
