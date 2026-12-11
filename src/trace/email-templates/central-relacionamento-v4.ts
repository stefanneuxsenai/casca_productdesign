// Template "Central de Relacionamento v4 (final)" em HTML compatível com clientes de e-mail.
// Fonte: Figma 9h8pqyjte9qZGubp0t9VLc, nó 103806:87893 (somente o e-mail, sem a moldura do Gmail).
// Regras: layout em <table>, estilos inline, 600px de largura máxima, fontes seguras e @media só como melhoria
// (Gmail web/app aceita <style> no <head>; ao colar no compositor o Gmail ignora e mantém o layout desktop).
// Imagens: PNG em /public/images/email/central-v4. Em produção, troque `assetsBase` por uma URL absoluta pública.

import { AZUL, AZUL_ESCURO, AZUL_TEXTO, CINZA_TEXTO, EMAIL_ASSETS_ROOT, FONT, LINK, TINTA, beneficio, gif, htmlDocumento, img, selo } from './comum'

export const CENTRAL_V4_SUBJECT = 'Conheça a nova Central de Relacionamento'

function funcionalidade(titulo: string, texto: string, arquivo: string, alt: string, midiaNaEsquerda: boolean, base: string) {
  const colMidia = (pad: string) => `<td class="stack" width="240" valign="middle" align="center" style="width:240px;${pad}">${gif(base, arquivo, alt)}</td>`
  const colTexto = (pad: string) => `<td class="stack" valign="middle" style="${pad}font-family:${FONT};"><div style="font-size:20px;line-height:27px;font-weight:700;color:${TINTA};">${titulo}</div><div style="margin-top:8px;font-size:15px;line-height:20px;color:${CINZA_TEXTO};">${texto}</div></td>`
  return `<tr><td style="padding:0 0 32px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>${
    midiaNaEsquerda ? colMidia('padding:0 16px 0 0;') + colTexto('padding:0 0 0 16px;') : colTexto('padding:0 16px 0 0;') + colMidia('padding:0 0 0 16px;')
  }</tr></table></td></tr>`
}

// Célula de cartão: as duas células ficam na mesma linha da tabela, então têm sempre a mesma altura.
function cardCell(titulo: string, texto: string) {
  return `<td class="card-cell stack-left" width="264" valign="top" bgcolor="#F2F4F6" style="width:264px;background-color:#F2F4F6;border-radius:12px;padding:20px;font-family:${FONT};"><div style="font-size:16px;line-height:22px;font-weight:700;color:${TINTA};">${titulo}</div><div style="margin-top:6px;font-size:14px;line-height:19px;color:${CINZA_TEXTO};">${texto}</div></td>`
}

export function buildCentralV4Html(assetsRoot: string = EMAIL_ASSETS_ROOT): string {
  const b = `${assetsRoot.replace(/\/$/, '')}/central-v4`
  const corpo = `
      <!-- Capa (banner 608x320 do Figma: fundo e celular em PNG, textos ao vivo; no celular entra a imagem completa) -->
      <tr><td class="capa-desktop" bgcolor="#E4EBFB" background="${b}/capa-bg.png" width="608" height="320" valign="top" style="width:608px;height:320px;background-color:#E4EBFB;background-image:url('${b}/capa-bg.png');background-size:608px 320px;background-repeat:no-repeat;background-position:right top;border-radius:12px 12px 0 0;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="608" height="320" style="width:608px;height:320px;">
          <tr><td valign="top" style="padding:26px 0 0 32px;font-size:0;line-height:0;">${img(`${b}/logo-espaco-do-estudante.png`, 187, 25, 'Espaço do Estudante')}</td></tr>
          <tr><td valign="middle" style="padding:0 0 0 32px;font-family:${FONT};">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="300" style="width:300px;">
              <tr><td style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${AZUL}" style="background-color:${AZUL};border-radius:100px;padding:5px 12px;font-family:${FONT};font-size:9px;line-height:12px;font-weight:700;color:#FFFFFF;">CHEGOU NOVIDADE!</td></tr></table></td></tr>
              <tr><td style="padding:12px 0 0 0;font-family:${FONT};font-size:24px;line-height:29px;font-weight:700;color:${AZUL_ESCURO};">${CENTRAL_V4_SUBJECT}</td></tr>
              <tr><td style="padding:12px 38px 0 0;font-family:${FONT};font-size:14px;line-height:18px;color:${AZUL_TEXTO};">Atendimento e suporte reunidos em um só lugar, junto da Central de Ajuda.</td></tr>
            </table>
          </td></tr>
          <tr><td height="51" style="height:51px;font-size:0;line-height:0;">&nbsp;</td></tr>
        </table>
      </td></tr>
      <tr><td class="capa-mobile" style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:0;line-height:0;">${img(`${b}/capa-completa.png`, 608, 'auto', `${CENTRAL_V4_SUBJECT}. Atendimento e suporte reunidos em um só lugar, junto da Central de Ajuda.`, 'width:100%;max-width:608px;height:auto;border-radius:12px 12px 0 0;')}</td></tr>

      <!-- Hero (faixa clara) -->
      <tr><td class="px" bgcolor="#E8ECFB" style="background-color:#E8ECFB;padding:40px 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
          <td class="stack stack-left" valign="middle" style="padding:0 16px 0 0;font-family:${FONT};">
            <div class="h1" style="font-size:24px;line-height:30px;font-weight:700;color:${AZUL_ESCURO};">Encontre a Central direto na Home</div>
            <div style="margin-top:12px;font-size:16px;line-height:22px;color:${AZUL_TEXTO};">Abra o Espaço do Estudante no celular, toque em Ajuda e escolha Atendimento e Suporte. Você será atendido(a) primeiro pela EducaIA e, se precisar, por um operador da nossa equipe.</div>
          </td>
          <td class="stack" width="240" valign="middle" align="center" style="width:240px;">${gif(b, 'gif-acesso-home.gif', 'Como acessar a Central: na Home do app, toque em Ajuda e escolha Atendimento e Suporte')}</td>
        </tr></table>
      </td></tr>

      <!-- Destaques (faixa escura) -->
      <tr><td class="px" bgcolor="${AZUL_ESCURO}" style="background-color:${AZUL_ESCURO};padding:48px 32px;">
        ${selo('COMO É O ATENDIMENTO', '#4D86FF', '#FFFFFF')}
        <div class="h2" style="margin-top:22px;font-family:${FONT};font-size:26px;line-height:35px;color:#FFFFFF;text-align:center;">Primeiro a EducaIA, depois a nossa equipe</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:22px;"><tr>
          <td class="midia-wrap" width="50%" align="center" style="padding:0 8px 0 0;">${gif(b, 'gif-conversa-educaia.gif', 'Conversa com a EducaIA no Espaço do Estudante')}</td>
          <td class="midia-wrap" width="50%" align="center" style="padding:0 0 0 8px;">${gif(b, 'gif-conversa-operador.gif', 'Conversa com o operador do setor no Espaço do Estudante')}</td>
        </tr></table>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:22px;"><tr><td bgcolor="#232C7C" style="background-color:#232C7C;border-radius:12px;padding:20px 20px 8px 20px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
            <td class="stack stack-left" width="50%" valign="top" style="padding:0 10px 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
              ${beneficio(b, 'A EducaIA responde na hora às dúvidas mais comuns')}
              ${beneficio(b, 'Se precisar, a conversa passa para um operador do setor')}
            </table></td>
            <td class="stack stack-left" width="50%" valign="top" style="padding:0 0 0 10px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
              ${beneficio(b, 'Você recebe uma notificação quando houver resposta')}
              ${beneficio(b, 'Todo o histórico fica salvo para consulta')}
            </table></td>
          </tr></table>
        </td></tr></table>
      </td></tr>

      <!-- Na prática (faixa branca) -->
      <tr><td class="px" bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:42px 32px 10px 32px;">
        ${selo('NA PRÁTICA', '#E8ECFB', AZUL)}
        <div class="h2" style="margin:22px 0 32px 0;font-family:${FONT};font-size:26px;line-height:35px;font-weight:700;color:${TINTA};text-align:center;">Veja como funciona</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
          ${funcionalidade('Abra uma conversa', 'Escolha o setor e o assunto e conte o que precisa.', 'gif-abertura-conversa.gif', 'Abertura de uma conversa: escolha o setor e o assunto', true, b)}
          ${funcionalidade('Converse com a EducaIA', 'Receba orientações imediatas. Se não resolver, o atendimento segue com um operador.', 'gif-educaia-e-operador.gif', 'Conversa com a EducaIA que segue com um operador quando necessário', false, b)}
          ${funcionalidade('Acompanhe até resolver', 'Veja status, respostas e o histórico dos atendimentos, inclusive os já resolvidos.', 'gif-acompanhamento-resolvida.gif', 'Acompanhamento do atendimento até a conversa resolvida', true, b)}
        </table>
      </td></tr>

      <!-- Mais detalhes (faixa branca) -->
      <tr><td class="px" bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:16px 32px 48px 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
          ${cardCell('Cada assunto no setor certo', 'Financeiro, Pedagógico, Secretaria e outros: sua conversa chega a quem pode ajudar.')}<td class="card-gap" width="16" style="width:16px;font-size:0;line-height:0;">&nbsp;</td>${cardCell('Avisos no app', 'Ative as notificações e saiba assim que a equipe responder.')}
        </tr></table>
      </td></tr>

      <!-- CTA (faixa azul) -->
      <tr><td class="px" align="center" bgcolor="${AZUL}" style="background-color:${AZUL};border-radius:40px 40px 0 0;padding:48px 32px;font-family:${FONT};text-align:center;">
        <div class="h2" style="font-size:28px;line-height:38px;font-weight:700;color:#FFFFFF;">Pronto para experimentar?</div>
        <div style="margin-top:16px;font-size:16px;line-height:22px;color:#DCE3FF;">Acesse o Espaço do Estudante e converse com a EducaIA ou com a nossa equipe.</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:16px auto 0 auto;"><tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:12px;"><a href="${LINK.acesso}" target="_blank" style="display:inline-block;padding:14px 32px;font-family:${FONT};font-size:15px;line-height:20px;font-weight:700;color:${AZUL_ESCURO};text-decoration:none;">Acessar Espaço do Estudante</a></td></tr></table>
        <div style="margin-top:16px;font-size:13px;line-height:18px;color:#DCE3FF;">Para mais informações, procure a secretaria do SESI SENAI ou ligue 0800-048-1212</div>
      </td></tr>`
  return htmlDocumento({ titulo: CENTRAL_V4_SUBJECT, preheader: 'Atendimento e suporte reunidos em um só lugar, junto da Central de Ajuda.', sh: b, corpo })
}
