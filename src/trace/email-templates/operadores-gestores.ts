// Template "Central de Relacionamento - Operadores e Gestores" em HTML compatível com clientes de e-mail.
// Fonte: Figma 9h8pqyjte9qZGubp0t9VLc, nó 103806:90229 ("E-mail Operadores e Gestores - Desktop 608").
// Reaproveita as peças comuns (cabeçalho, rodapé, estilos, mídia) de ./comum e os mesmos padrões do e-mail do estudante.
// Imagens: /public/images/email/central-operador (GIFs, prints e capa) + logos/botões de /public/images/email/central-v4.

import { AZUL, AZUL_ESCURO, AZUL_TEXTO, CINZA_TEXTO, EMAIL_ASSETS_ROOT, FONT, LINK, PASTA_COMUM, TINTA, beneficio, gif, htmlDocumento, img, selo } from './comum'

export const OPERADORES_SUBJECT = 'A nova Central de Relacionamento chegou ao Espaço do Estudante'
const TITULO_CAPA = 'Conheça a nova Central de Relacionamento'
const SUBTITULO_CAPA = 'A Central de Relacionamento chegou ao Espaço do Estudante, atendimento e suporte reunidos em um só lugar.'

const pill = (texto: string) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${AZUL}" style="background-color:${AZUL};border-radius:100px;padding:5px 12px;font-family:${FONT};font-size:11px;line-height:15px;font-weight:700;color:#FFFFFF;">${texto}</td></tr></table>`

// Cartão de perfil: as duas células ficam na mesma linha da tabela, então têm sempre a mesma altura.
function cardPerfil(rotulo: string, titulo: string, itens: string[], bg: string) {
  return `<td class="card-cell stack-left" width="266" valign="top" bgcolor="${bg}" style="width:266px;background-color:${bg};border-radius:12px;padding:18px;font-family:${FONT};">${pill(rotulo)}<div style="margin-top:8px;font-size:16px;line-height:22px;font-weight:700;color:${TINTA};">${titulo}</div><div style="margin-top:8px;font-size:14px;line-height:20px;color:#3A3B4A;">${itens.map((i) => `• ${i}`).join('<br>')}</div></td>`
}

function funcionalidade(titulo: string, texto: string, arquivo: string, alt: string, midiaNaEsquerda: boolean, base: string, ultima = false) {
  const colMidia = (pad: string) => `<td class="stack" width="252" valign="middle" align="center" style="width:252px;${pad}">${gif(base, arquivo, alt, 252, 189)}</td>`
  const colTexto = (pad: string) => `<td class="stack stack-left" valign="middle" style="${pad}font-family:${FONT};"><div style="font-size:20px;line-height:27px;font-weight:700;color:${TINTA};">${titulo}</div><div style="margin-top:8px;font-size:15px;line-height:20px;color:${CINZA_TEXTO};">${texto}</div></td>`
  return `<tr><td style="padding:0 0 ${ultima ? 0 : 36}px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>${
    midiaNaEsquerda ? colMidia('padding:0 12px 0 0;') + colTexto('padding:0 0 0 12px;') : colTexto('padding:0 12px 0 0;') + colMidia('padding:0 0 0 12px;')
  }</tr></table></td></tr>`
}

function passo(n: string, titulo: string, texto: string, arquivo: string, base: string) {
  return `<td class="passo" width="262" valign="top" style="width:262px;font-family:${FONT};"><div style="font-size:20px;line-height:28px;color:#FFFFFF;">${n}</div><div style="margin-top:8px;font-size:15px;line-height:20px;font-weight:700;color:#FFFFFF;">${titulo}</div><div style="margin-top:8px;font-size:13px;line-height:18px;color:#C7D2FB;">${texto}</div><div style="margin-top:8px;">${img(`${base}/${arquivo}`, 262, 124, `Passo ${n}: ${titulo}`, 'max-width:100%;height:auto;')}</div></td>`
}

const linhaPassos = (a: string, b: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:32px;"><tr>${a}<td class="card-gap" width="20" style="width:20px;font-size:0;line-height:0;">&nbsp;</td>${b}</tr></table>`

export function buildOperadoresGestoresHtml(assetsRoot: string = EMAIL_ASSETS_ROOT): string {
  const root = assetsRoot.replace(/\/$/, '')
  const sh = `${root}/${PASTA_COMUM}`
  const b = `${root}/central-operador`
  const corpo = `
      <!-- Capa (banner 608x320 do Figma: fundo e mockups em PNG, textos ao vivo; no celular entra a imagem completa) -->
      <tr><td class="capa-desktop" bgcolor="#E4EBFB" background="${b}/capa-bg.png" width="608" height="320" valign="top" style="width:608px;height:320px;background-color:#E4EBFB;background-image:url('${b}/capa-bg.png');background-size:608px 320px;background-repeat:no-repeat;background-position:right top;border-radius:12px 12px 0 0;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="608" height="320" style="width:608px;height:320px;">
          <tr><td valign="top" style="padding:26px 0 0 32px;font-size:0;line-height:0;">${img(`${sh}/logo-espaco-do-estudante.png`, 187, 25, 'Espaço do Estudante')}</td></tr>
          <tr><td valign="middle" style="padding:0 0 0 32px;font-family:${FONT};">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="300" style="width:300px;">
              <tr><td style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${AZUL}" style="background-color:${AZUL};border-radius:100px;padding:5px 12px;font-family:${FONT};font-size:9px;line-height:12px;font-weight:700;color:#FFFFFF;">NOVO MÓDULO • OPERAÇÃO E GESTÃO</td></tr></table></td></tr>
              <tr><td style="padding:12px 0 0 0;font-family:${FONT};font-size:24px;line-height:29px;font-weight:700;color:${AZUL_ESCURO};">${TITULO_CAPA}</td></tr>
              <tr><td style="padding:12px 38px 0 0;font-family:${FONT};font-size:14px;line-height:18px;color:${AZUL_TEXTO};">${SUBTITULO_CAPA}</td></tr>
            </table>
          </td></tr>
          <tr><td height="51" style="height:51px;font-size:0;line-height:0;">&nbsp;</td></tr>
        </table>
      </td></tr>
      <tr><td class="capa-mobile" style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:0;line-height:0;">${img(`${b}/capa-completa.png`, 608, 'auto', `${TITULO_CAPA}. ${SUBTITULO_CAPA}`, 'width:100%;max-width:608px;height:auto;border-radius:12px 12px 0 0;')}</td></tr>

      <!-- Hero (faixa clara) -->
      <tr><td class="px" bgcolor="#E8ECFB" style="background-color:#E8ECFB;padding:32px 32px 40px 32px;">
        <div style="font-family:${FONT};font-size:16px;line-height:22px;color:${AZUL_TEXTO};text-align:center;">O atendimento agora acontece no novo módulo dentro do Espaço do Estudante, liberado de acordo com o seu perfil: operador ou gestor.</div>
        <div style="margin-top:16px;">${gif(b, 'gif-acesso-modulo.gif', 'Como acessar o módulo de atendimento pelo perfil de operador ou de gestor', 544, 306)}</div>
      </td></tr>

      <!-- Introdução e perfis (faixa branca) -->
      <tr><td class="px" bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:48px 32px;">
        <div style="font-family:${FONT};font-size:16px;line-height:22px;color:${TINTA};text-align:center;">Operadores e gestores passam a contar com um único lugar para organizar a rotina de atendimento. Veja o que cada perfil encontra no módulo:</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:24px;"><tr>
          ${cardPerfil('OPERADOR', 'Atendimentos e Notificações', ['Conversas em atendimento, em fila e resolvidas', 'Responder, finalizar e transferir conversas', 'Lista de transmissão'], '#F2F4F6')}<td class="card-gap" width="12" style="width:12px;font-size:0;line-height:0;">&nbsp;</td>${cardPerfil('GESTOR', 'Acompanhamento, Dashboard e Notificações', ['Tickets de todos os setores em um só lugar', 'Operadores online e carga de atendimento', 'Métricas e gestão de setores'], '#E8ECFB')}
        </tr></table>
      </td></tr>

      <!-- Fluxo do operador (faixa escura) -->
      <tr><td class="px" bgcolor="${AZUL_ESCURO}" style="background-color:${AZUL_ESCURO};padding:48px 32px;">
        ${selo('PARA OPERADORES', '#4D86FF', '#FFFFFF')}
        <div class="h2" style="margin-top:22px;font-family:${FONT};font-size:24px;line-height:36px;color:#FFFFFF;text-align:center;">Do primeiro contato à resolução, em um só fluxo</div>
        <div style="margin-top:22px;">${gif(b, 'gif-fluxo-operador.gif', 'Fluxo de atendimento do operador: assumir, responder, finalizar ou transferir', 544, 306)}</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:22px;"><tr><td bgcolor="#232C7C" style="background-color:#232C7C;border-radius:16px;padding:20px 20px 8px 20px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
            <td class="stack stack-left" width="50%" valign="top" style="padding:0 10px 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
              ${beneficio(sh, 'Assuma conversas da fila e acompanhe as que estão em atendimento')}
              ${beneficio(sh, 'Responda pelo chat com envio de imagens e PDF')}
            </table></td>
            <td class="stack stack-left" width="50%" valign="top" style="padding:0 0 0 10px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
              ${beneficio(sh, 'Finalize ou transfira para outro setor ou operador')}
              ${beneficio(sh, 'Consulte o histórico e as conversas resolvidas')}
            </table></td>
          </tr></table>
        </td></tr></table>
      </td></tr>

      <!-- Para gestores (faixa branca) -->
      <tr><td class="px" bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:56px 32px;">
        ${selo('PARA GESTORES', '#E8ECFB', AZUL)}
        <div class="h2" style="margin:22px 0 36px 0;font-family:${FONT};font-size:26px;line-height:36px;font-weight:700;color:${TINTA};text-align:center;">Visão completa da operação</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
          ${funcionalidade('Acompanhe todos os tickets', 'Veja tickets por setor (Financeiro, Pedagógico, Secretaria), status, tempo e operador responsável, com busca e filtros.', 'gif-gestao-atendimentos.gif', 'Tela de acompanhamento com os tickets de todos os setores, busca e filtros', true, b)}
          ${funcionalidade('Gerencie sua equipe', 'Consulte operadores online ou offline, tickets ativos e resolvidos, e habilite setores e operadores.', 'gif-gestao-operadores.gif', 'Gestão de operadores: habilitar setores e entidades de cada operador', false, b)}
          ${funcionalidade('Acompanhe as métricas', 'O Dashboard reúne indicadores de tickets, assuntos mais frequentes e desempenho dos operadores.', 'gif-dashboard-metricas.gif', 'Dashboard com indicadores de tickets e desempenho dos operadores', true, b, true)}
        </table>
      </td></tr>

      <!-- Como acessar (faixa escura) -->
      <tr><td class="px" bgcolor="${AZUL_ESCURO}" style="background-color:${AZUL_ESCURO};padding:56px 32px;">
        <div class="h2" style="font-family:${FONT};font-size:30px;line-height:42px;color:#FFFFFF;">Como acessar o módulo</div>
        ${linhaPassos(passo('01', 'Entre no Espaço do Estudante', 'Acesse com o seu login institucional.', 'passo-1.png', b), passo('02', 'Confira seu perfil', 'No canto superior direito aparece Perfil', 'passo-2.png', b))}
        ${linhaPassos(passo('03', 'Abra o módulo no menu', 'Atendimentos (operador) ou Acompanhamento (gestor).', 'passo-3.png', b), passo('04', 'Comece a usar', 'Assuma conversas ou acompanhe os tickets.', 'passo-4.png', b))}
      </td></tr>

      <!-- Atenção: permissões (faixa branca) -->
      <tr><td class="px" bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:40px 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td bgcolor="#FFF6DB" style="background-color:#FFF6DB;border:1px solid #F2C94C;border-radius:12px;padding:18px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
            <td width="34" valign="top" style="width:34px;">${img(`${b}/icone-atencao.png`, 22, 22, '')}</td>
            <td valign="top" style="font-family:${FONT};color:#5C3D00;"><div style="font-size:15px;line-height:20px;font-weight:700;">Não está vendo o módulo?</div><div style="margin-top:4px;font-size:14px;line-height:20px;">A liberação depende do seu perfil de acesso. Se o módulo não aparecer no menu, solicite a habilitação ao gestor da sua unidade ou ao suporte interno.</div></td>
          </tr></table>
        </td></tr></table>
      </td></tr>

      <!-- CTA (faixa azul) -->
      <tr><td class="px" align="center" bgcolor="${AZUL}" style="background-color:${AZUL};border-radius:40px 40px 0 0;padding:48px 32px;font-family:${FONT};text-align:center;">
        <div class="h2" style="font-size:28px;line-height:39px;font-weight:700;color:#FFFFFF;">Pronto para começar?</div>
        <div style="margin-top:16px;font-size:16px;line-height:22px;color:#E6EAFB;">Acesse o Espaço do Estudante e encontre a Central de Relacionamento no seu menu.</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:16px auto 0 auto;"><tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:100px;"><a href="${LINK.acesso}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:15px;line-height:21px;font-weight:700;color:${AZUL_ESCURO};text-decoration:none;">Acessar o Espaço do Estudante</a></td></tr></table>
        <div style="margin-top:16px;font-size:13px;line-height:18px;color:#D2DAF8;">Dúvidas? Fale com o suporte interno da sua unidade.</div>
      </td></tr>`
  return htmlDocumento({ titulo: OPERADORES_SUBJECT, preheader: SUBTITULO_CAPA, sh, corpo })
}
