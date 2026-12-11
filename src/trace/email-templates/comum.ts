// Peças compartilhadas pelos e-mails da Central de Relacionamento (estudante e operadores/gestores).
// Regras: layout em <table>, estilos inline, 608px de largura, fontes seguras e @media só como melhoria
// (Gmail web/app aceita <style> no <head>; ao colar no compositor o Gmail ignora e mantém o layout desktop).
// Imagens: PNG/GIF em /public/images/email/<pasta>. Em produção, `assetsRoot` deve ser uma URL absoluta pública.

export const EMAIL_ASSETS_ROOT = '/images/email'
// Logos, botões das lojas e ícones comuns ficam na pasta do e-mail do estudante.
export const PASTA_COMUM = 'central-v4'

export const FONT = "Roboto,Arial,Helvetica,sans-serif"
export const AZUL = '#1932D4'
export const AZUL_ESCURO = '#0B1166'
export const AZUL_TEXTO = '#2F3C8C'
export const TINTA = '#15161F'
export const CINZA_TEXTO = '#4A4B5C'
export const CINZA_RODAPE = '#ABAAB4'

export const LINK = {
  acesso: 'https://estudante.sesisenai.org.br/',
  apple: 'https://apps.apple.com/br/app/espa%C3%A7o-do-estudante-sesi-senai/id1474992119',
  google: 'https://play.google.com/store/apps/details?id=br.senai.sc.appespacoestudante&amp;hl=pt_BR',
}

export function img(src: string, w: number, h: number | 'auto', alt: string, extra = '') {
  return `<img src="${src}" width="${w}" ${h === 'auto' ? '' : `height="${h}"`} alt="${alt}" style="display:block;border:0;outline:none;text-decoration:none;${h === 'auto' ? 'height:auto;' : ''}${extra}">`
}

export function selo(texto: string, bg: string, cor: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td bgcolor="${bg}" style="background-color:${bg};border-radius:20px;padding:6px 16px;font-family:${FONT};font-size:11px;line-height:15px;font-weight:700;letter-spacing:0.5px;color:${cor};text-align:center;">${texto}</td></tr></table>`
}

// Mídia animada com fundo transparente. Clientes sem animação (Outlook desktop) mostram o primeiro quadro.
export function gif(base: string, arquivo: string, alt: string, w = 240, h = 427) {
  return `<table role="presentation" class="gif-wrap" cellpadding="0" cellspacing="0" border="0" width="${w}" style="width:${w}px;max-width:100%;margin:0 auto;"><tr><td style="font-size:0;line-height:0;">${img(`${base}/${arquivo}`, w, h, alt, 'max-width:100%;height:auto;')}</td></tr></table>`
}

export function beneficio(sh: string, texto: string) {
  return `<tr><td width="26" valign="top" style="padding:0 0 12px 0;">${img(`${sh}/icon-check.png`, 18, 18, '', 'margin-top:1px;')}</td><td valign="top" style="padding:0 0 12px 0;font-family:${FONT};font-size:14px;line-height:19px;color:#FFFFFF;">${texto}</td></tr>`
}

const CSS = `
  body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
  table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;}
  img{-ms-interpolation-mode:bicubic;}
  @media only screen and (max-width:620px){
    .container{width:100% !important;}
    .px{padding-left:20px !important;padding-right:20px !important;}
    .stack{display:block !important;box-sizing:border-box !important;width:100% !important;max-width:100% !important;padding:0 0 20px 0 !important;text-align:center !important;}
    .stack-left{text-align:left !important;}
    .gif-wrap{margin:0 auto !important;}
    .card-cell{display:block !important;width:100% !important;box-sizing:border-box !important;}
    .card-gap{display:block !important;width:100% !important;height:12px !important;}
    .capa-desktop{display:none !important;}
    .capa-mobile{display:block !important;max-height:none !important;overflow:visible !important;}
    .midia-wrap{display:block !important;width:100% !important;padding:0 0 20px 0 !important;}
    .h1{font-size:22px !important;line-height:27px !important;}
    .h2{font-size:22px !important;line-height:30px !important;}
    .passo{display:block !important;width:100% !important;box-sizing:border-box !important;padding:0 0 24px 0 !important;}
  }`

// Documento completo: cabeçalho SESI SENAI, corpo (linhas <tr> da tabela principal) e rodapé com os apps.
export function htmlDocumento(o: { titulo: string; preheader: string; sh: string; corpo: string }) {
  const { sh } = o
  return `<!doctype html>
<html lang="pt-BR" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<title>${o.titulo}</title>
<style>${CSS}
</style>
</head>
<body style="margin:0;padding:0;background-color:#F2F4F6;">
<!-- Pré-cabeçalho (texto de prévia na caixa de entrada) -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F2F4F6;font-size:1px;line-height:1px;">${o.preheader}</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#F2F4F6" style="background-color:#F2F4F6;">
<tr><td align="center" style="padding:0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="608" class="container" style="width:608px;max-width:608px;">

  <!-- Cabeçalho -->
  <tr><td align="center" style="padding:28px 0;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="padding-right:8px;">${img(`${sh}/logo-sesi.png`, 68, 25, 'SESI')}</td>
      <td>${img(`${sh}/logo-senai.png`, 96, 25, 'SENAI')}</td>
    </tr></table>
  </td></tr>

  <!-- Corpo -->
  <tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:12px 12px 0 0;overflow:hidden;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
${o.corpo}
    </table>
  </td></tr>

  <!-- Rodapé -->
  <tr><td align="center" style="padding:16px 24px 32px 24px;font-family:${FONT};text-align:center;">
    <div style="font-size:14px;line-height:20px;font-weight:700;color:${CINZA_RODAPE};">Baixe nosso app</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:8px auto 0 auto;"><tr>
      <td style="padding:0 6px;"><a href="${LINK.apple}" target="_blank">${img(`${sh}/btn-apple-store.png`, 145, 51, 'Baixar na Apple Store')}</a></td>
      <td style="padding:0 6px;"><a href="${LINK.google}" target="_blank">${img(`${sh}/btn-google-play.png`, 144, 51, 'Baixar no Google Play')}</a></td>
    </tr></table>
    <div style="margin-top:16px;font-size:12px;line-height:16px;color:${CINZA_RODAPE};">© 2025 Espaço do Estudante. Todos os direitos reservados.</div>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`
}
