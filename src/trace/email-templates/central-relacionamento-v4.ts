// Template "Central de Relacionamento v4 (final)" em HTML compatível com clientes de e-mail.
// Fonte: Figma 9h8pqyjte9qZGubp0t9VLc, nó 103806:87893 (somente o e-mail, sem a moldura do Gmail).
// Regras: layout em <table>, estilos inline, 600px de largura máxima, fontes seguras e @media só como melhoria
// (Gmail web/app aceita <style> no <head>; ao colar no compositor o Gmail ignora e mantém o layout desktop).
// Imagens: PNG em /public/images/email/central-v4. Em produção, troque `assetsBase` por uma URL absoluta pública.

export const CENTRAL_V4_ASSETS_PATH = '/images/email/central-v4'
export const CENTRAL_V4_SUBJECT = 'Conheça a nova Central de Relacionamento'

const FONT = "Roboto,Arial,Helvetica,sans-serif"
const AZUL = '#1932D4'
const AZUL_ESCURO = '#0B1166'
const AZUL_TEXTO = '#2F3C8C'
const TINTA = '#15161F'
const CINZA_TEXTO = '#4A4B5C'
const CINZA_RODAPE = '#ABAAB4'

// Variáveis do template (substituídas pelo sistema de envio).
const LINK = {
  acesso: '{{link_espaco_do_estudante}}',
  apple: '{{link_apple_store}}',
  google: '{{link_google_play}}',
  termos: '{{link_termos}}',
  privacidade: '{{link_privacidade}}',
  cancelar: '{{link_cancelar_inscricao}}',
  blog: '{{link_blog}}',
  redes: ['{{link_rede_1}}', '{{link_rede_2}}', '{{link_rede_3}}', '{{link_rede_4}}'],
}

function img(src: string, w: number, h: number | 'auto', alt: string, extra = '') {
  return `<img src="${src}" width="${w}" ${h === 'auto' ? '' : `height="${h}"`} alt="${alt}" style="display:block;border:0;outline:none;text-decoration:none;${h === 'auto' ? 'height:auto;' : ''}${extra}">`
}

function selo(texto: string, bg: string, cor: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td bgcolor="${bg}" style="background-color:${bg};border-radius:20px;padding:6px 16px;font-family:${FONT};font-size:11px;line-height:15px;font-weight:700;letter-spacing:0.5px;color:${cor};text-align:center;">${texto}</td></tr></table>`
}

// GIF pronto (205 x 427: aparelho recortado rente à borda, alinhado ao padding da faixa; altura = 427 do Figma) com o mockup do celular embutido e fundo da faixa Hero (#E8ECFB). Clientes sem animação mostram o primeiro quadro.
function gif(base: string, arquivo: string, alt: string) {
  return `<table role="presentation" class="gif-wrap" cellpadding="0" cellspacing="0" border="0" width="205" style="width:205px;max-width:100%;margin:0 0 0 auto;"><tr><td style="font-size:0;line-height:0;">${img(`${base}/${arquivo}`, 205, 427, alt, 'max-width:100%;height:auto;')}</td></tr></table>`
}

// Espaço reservado para GIFs (Figma: "INSERIR GIF"). Troque o conteúdo da célula por <img src="...gif" width="240">.
function midia(rotulo: string, bg: string, corTitulo: string, corNota: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="240" align="center" style="width:240px;max-width:100%;margin:0 auto;"><tr><td class="midia" bgcolor="${bg}" height="427" align="center" valign="middle" style="background-color:${bg};border-radius:16px;height:427px;padding:0 16px;font-family:${FONT};text-align:center;"><div style="font-size:13px;line-height:18px;font-weight:700;color:${corTitulo};">[INSERIR GIF: ${rotulo}]</div><div style="margin-top:6px;font-size:11px;line-height:15px;color:${corNota};">Mobile 9:16 · 240 × 427 px</div></td></tr></table>`
}

function beneficio(base: string, texto: string) {
  return `<tr><td width="26" valign="top" style="padding:0 0 12px 0;">${img(`${base}/icon-check.png`, 18, 18, '', 'margin-top:1px;')}</td><td valign="top" style="padding:0 0 12px 0;font-family:${FONT};font-size:14px;line-height:19px;color:#FFFFFF;">${texto}</td></tr>`
}

function funcionalidade(titulo: string, texto: string, rotulo: string, midiaNaEsquerda: boolean, base: string) {
  void base
  const colMidia = (pad: string) => `<td class="stack" width="240" valign="middle" align="center" style="width:240px;${pad}">${midia(rotulo, '#EEF1FC', AZUL, '#5B6389')}</td>`
  const colTexto = (pad: string) => `<td class="stack" valign="middle" style="${pad}font-family:${FONT};"><div style="font-size:20px;line-height:27px;font-weight:700;color:${TINTA};">${titulo}</div><div style="margin-top:8px;font-size:15px;line-height:20px;color:${CINZA_TEXTO};">${texto}</div></td>`
  return `<tr><td style="padding:0 0 32px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>${
    midiaNaEsquerda ? colMidia('padding:0 16px 0 0;') + colTexto('padding:0 0 0 16px;') : colTexto('padding:0 16px 0 0;') + colMidia('padding:0 0 0 16px;')
  }</tr></table></td></tr>`
}

function card(titulo: string, texto: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td bgcolor="#F2F4F6" style="background-color:#F2F4F6;border-radius:12px;padding:20px;font-family:${FONT};"><div style="font-size:16px;line-height:22px;font-weight:700;color:${TINTA};">${titulo}</div><div style="margin-top:6px;font-size:14px;line-height:19px;color:${CINZA_TEXTO};">${texto}</div></td></tr></table>`
}

export function buildCentralV4Html(assetsBase: string = CENTRAL_V4_ASSETS_PATH): string {
  const b = assetsBase.replace(/\/$/, '')
  return `<!doctype html>
<html lang="pt-BR" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<title>${CENTRAL_V4_SUBJECT}</title>
<style>
  body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
  table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;}
  img{-ms-interpolation-mode:bicubic;}
  @media only screen and (max-width:620px){
    .container{width:100% !important;}
    .px{padding-left:20px !important;padding-right:20px !important;}
    .stack{display:block !important;box-sizing:border-box !important;width:100% !important;max-width:100% !important;padding:0 0 20px 0 !important;text-align:center !important;}
    .stack-left{text-align:left !important;}
    .gif-wrap{margin:0 auto !important;}
    .capa-desktop{display:none !important;}
    .capa-mobile{display:block !important;max-height:none !important;overflow:visible !important;}
    .midia-wrap{display:block !important;width:100% !important;padding:0 0 20px 0 !important;}
    .h1{font-size:22px !important;line-height:27px !important;}
    .h2{font-size:22px !important;line-height:30px !important;}
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#F2F4F6;">
<!-- Pré-cabeçalho (texto de prévia na caixa de entrada) -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F2F4F6;font-size:1px;line-height:1px;">Atendimento e suporte reunidos em um só lugar, junto da Central de Ajuda.</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#F2F4F6" style="background-color:#F2F4F6;">
<tr><td align="center" style="padding:0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="608" class="container" style="width:608px;max-width:608px;">

  <!-- Cabeçalho -->
  <tr><td align="center" style="padding:28px 0;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="padding-right:8px;">${img(`${b}/logo-sesi.png`, 68, 25, 'SESI')}</td>
      <td>${img(`${b}/logo-senai.png`, 96, 25, 'SENAI')}</td>
    </tr></table>
  </td></tr>

  <!-- Corpo -->
  <tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:12px 12px 0 0;overflow:hidden;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">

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
          <td class="midia-wrap" width="50%" align="center" style="padding:0 8px 0 0;">${midia('Conversa com a EducaIA', '#1B2580', '#FFFFFF', '#B9C3F5')}</td>
          <td class="midia-wrap" width="50%" align="center" style="padding:0 0 0 8px;">${midia('Conversa com o operador', '#1B2580', '#FFFFFF', '#B9C3F5')}</td>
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
          ${funcionalidade('Abra uma conversa', 'Escolha o setor e o assunto e conte o que precisa.', 'Abertura de conversa', true, b)}
          ${funcionalidade('Converse com a EducaIA', 'Receba orientações imediatas. Se não resolver, o atendimento segue com um operador.', 'Conversa com a EducaIA e operador', false, b)}
          ${funcionalidade('Acompanhe até resolver', 'Veja status, respostas e o histórico dos atendimentos, inclusive os já resolvidos.', 'Acompanhamento e conversa resolvida', true, b)}
        </table>
      </td></tr>

      <!-- Mais detalhes (faixa branca) -->
      <tr><td class="px" bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:16px 32px 48px 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
          <td class="stack stack-left" width="50%" valign="top" style="padding:0 8px 0 0;">${card('Cada assunto no setor certo', 'Financeiro, Pedagógico, Secretaria e outros: sua conversa chega a quem pode ajudar.')}</td>
          <td class="stack stack-left" width="50%" valign="top" style="padding:0 0 0 8px;">${card('Avisos no app', 'Ative as notificações e saiba assim que a equipe responder.')}</td>
        </tr></table>
      </td></tr>

      <!-- CTA (faixa azul) -->
      <tr><td class="px" align="center" bgcolor="${AZUL}" style="background-color:${AZUL};border-radius:40px 40px 0 0;padding:48px 32px;font-family:${FONT};text-align:center;">
        <div class="h2" style="font-size:28px;line-height:38px;font-weight:700;color:#FFFFFF;">Pronto para experimentar?</div>
        <div style="margin-top:16px;font-size:16px;line-height:22px;color:#DCE3FF;">Acesse o Espaço do Estudante e converse com a EducaIA ou com a nossa equipe.</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:16px auto 0 auto;"><tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:12px;"><a href="${LINK.acesso}" target="_blank" style="display:inline-block;padding:14px 32px;font-family:${FONT};font-size:15px;line-height:20px;font-weight:700;color:${AZUL_ESCURO};text-decoration:none;">Acessar Espaço do Estudante</a></td></tr></table>
        <div style="margin-top:16px;font-size:13px;line-height:18px;color:#DCE3FF;">Para mais informações, procure a secretaria do SESI SENAI ou ligue 0800-048-1212</div>
      </td></tr>

    </table>
  </td></tr>

  <!-- Rodapé -->
  <tr><td align="center" style="padding:16px 24px 32px 24px;font-family:${FONT};text-align:center;">
    <div style="font-size:14px;line-height:20px;font-weight:700;color:${CINZA_RODAPE};">Baixe nosso app</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:8px auto 0 auto;"><tr>
      <td style="padding:0 6px;"><a href="${LINK.apple}" target="_blank">${img(`${b}/btn-apple-store.png`, 145, 51, 'Baixar na Apple Store')}</a></td>
      <td style="padding:0 6px;"><a href="${LINK.google}" target="_blank">${img(`${b}/btn-google-play.png`, 144, 51, 'Baixar no Google Play')}</a></td>
    </tr></table>
    <div style="margin-top:16px;font-size:11px;line-height:16px;font-weight:500;letter-spacing:0.5px;color:${CINZA_RODAPE};"><a href="${LINK.termos}" style="color:${CINZA_RODAPE};text-decoration:none;">Termos e Condições</a> | <a href="${LINK.privacidade}" style="color:${CINZA_RODAPE};text-decoration:none;">Política de Privacidade</a> | <a href="${LINK.cancelar}" style="color:${CINZA_RODAPE};text-decoration:none;">Cancelar inscrição</a></div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:16px auto 0 auto;"><tr>
      <td style="padding:0 10px;font-size:11px;line-height:16px;font-weight:700;color:${CINZA_RODAPE};"><a href="${LINK.blog}" style="color:${CINZA_RODAPE};text-decoration:none;">Blog</a></td>
      <td style="padding:0 10px;"><a href="${LINK.redes[0]}">${img(`${b}/social-1.png`, 14, 14, 'Instagram')}</a></td>
      <td style="padding:0 10px;"><a href="${LINK.redes[1]}">${img(`${b}/social-2.png`, 8, 18, 'Facebook')}</a></td>
      <td style="padding:0 10px;"><a href="${LINK.redes[2]}">${img(`${b}/social-3.png`, 17, 16, 'X')}</a></td>
      <td style="padding:0 10px;"><a href="${LINK.redes[3]}">${img(`${b}/social-4.png`, 18, 16, 'YouTube')}</a></td>
    </tr></table>
    <div style="margin:16px auto 0 auto;max-width:400px;font-size:12px;line-height:16px;color:${CINZA_RODAPE};">Você recebeu este e-mail por ser aluno(a) do SESI SENAI/SC. Para deixar de receber comunicados, cancele sua inscrição.</div>
    <div style="margin-top:16px;font-size:12px;line-height:16px;color:${CINZA_RODAPE};">© 2025 Espaço do Estudante. Todos os direitos reservados.</div>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`
}
