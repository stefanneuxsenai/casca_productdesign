// E-mails da compra de material didático (Comprar Material), do Figma "Compra de Material" (node 99100:10855).
// Quatro modelos: {estudante, responsável} × {disponível para compra, compra confirmada}.
// Usa as mesmas peças de comum.ts (cabeçalho SESI SENAI, rodapé com os apps).
import { AZUL, EMAIL_ASSETS_ROOT, FONT, LINK, PASTA_COMUM, TINTA, htmlDocumento, img } from './comum'

const PASTA = 'compra-material'
const TEXTO = `font-family:${FONT};font-size:16px;line-height:24px;letter-spacing:0.5px;color:${TINTA};`
const NOME_ALUNO = '{nome do aluno}'
const NOME_MATERIAL = '{Nome do material}'

type Perfil = 'estudante' | 'responsavel'
type Momento = 'disponivel' | 'confirmada'

const b = (t: string) => `<strong>${t}</strong>`

interface Conteudo { assunto: string; titulo: string; intro: string; destaque: string; despedida: string }

const CONTEUDO: Record<Perfil, Record<Momento, Conteudo>> = {
  estudante: {
    disponivel: {
      assunto: 'Seu material didático já está disponível para compra!',
      titulo: 'Olá, {nome do aluno}!',
      intro: 'Boas notícias: o seu material didático já está liberado para compra!',
      destaque: `📚 ${NOME_MATERIAL}: Disponível para compra! Acesse o Espaço do Estudante para conferir os detalhes no menu “Comprar Material” e realizar o pedido.`,
      despedida: 'Bons estudos!',
    },
    confirmada: {
      assunto: 'Compra confirmada: seu material didático está garantido!',
      titulo: 'Olá, {nome do aluno}!',
      intro: 'A compra do seu material didático foi confirmada com sucesso!',
      destaque: `📦 ${NOME_MATERIAL}: Compra confirmada! A retirada deve ser feita diretamente na sua unidade escolar`,
      despedida: 'Bons estudos!',
    },
  },
  responsavel: {
    disponivel: {
      assunto: `Material didático de ${NOME_ALUNO} disponível para compra`,
      titulo: 'Olá, {Nome do Responsável}, responsável por {Nome do Dependente}!',
      intro: `O material didático de ${b(NOME_ALUNO)} já está disponível para compra no Espaço do Estudante.`,
      destaque: `📚 ${NOME_MATERIAL}: Liberado para pedido! Acesse a plataforma para conferir as informações no menu “Comprar Material” e concluir a compra com praticidade.`,
      despedida: 'Bons estudos!',
    },
    confirmada: {
      assunto: `Compra confirmada: material didático de ${NOME_ALUNO}`,
      titulo: 'Olá, {Nome do Responsável}, responsável por {Nome do Dependente}!',
      intro: `A compra do material didático de ${b(NOME_ALUNO)} foi confirmada com sucesso!`,
      destaque: `📦 ${NOME_MATERIAL}: Compra confirmada! A retirada deve ser realizada diretamente na unidade escolar do dependente.`,
      despedida: 'Atenciosamente!',
    },
  },
}

export const COMPRA_MATERIAL_SUBJECT = {
  'estudante-disponivel': CONTEUDO.estudante.disponivel.assunto,
  'estudante-confirmada': CONTEUDO.estudante.confirmada.assunto,
  'responsavel-disponivel': CONTEUDO.responsavel.disponivel.assunto,
  'responsavel-confirmada': CONTEUDO.responsavel.confirmada.assunto,
}

function build(perfil: Perfil, momento: Momento, assetsRoot: string) {
  const root = assetsRoot.replace(/\/$/, '')
  const sh = `${root}/${PASTA_COMUM}`
  const ph = `${root}/${PASTA}`
  const c = CONTEUDO[perfil][momento]

  const corpo = `
      <!-- Faixa azul com a marca -->
      <tr><td style="font-size:0;line-height:0;border-radius:12px 12px 0 0;">${img(`${ph}/faixa-azul.png`, 608, 77, 'Espaço do estudante', 'width:100%;max-width:608px;height:auto;border-radius:12px 12px 0 0;')}</td></tr>
      <tr><td class="px" align="center" style="padding:24px 32px 0 32px;font-family:${FONT};font-size:22px;line-height:28px;font-weight:700;color:${TINTA};text-align:center;">${c.titulo}</td></tr>
      <tr><td class="px" style="padding:24px 32px 0 32px;${TEXTO}">${c.intro}</td></tr>
      <!-- Destaque -->
      <tr><td class="px" style="padding:24px 32px 0 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
          <td bgcolor="#F8FAFC" align="center" style="background-color:#F8FAFC;border-radius:8px;padding:16px;font-family:${FONT};font-size:16px;line-height:24px;letter-spacing:0.5px;font-weight:700;color:${TINTA};text-align:center;">${c.destaque}</td>
        </tr></table>
      </td></tr>
      <!-- Botão -->
      <tr><td class="px" align="center" style="padding:24px 32px 0 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr>
          <td bgcolor="${AZUL}" style="background-color:${AZUL};border-radius:100px;">
            <a href="${LINK.acesso}" target="_blank" style="display:inline-block;padding:10px 16px;font-family:${FONT};font-size:14px;line-height:20px;font-weight:500;color:#FFFFFF;text-decoration:none;">${img(`${ph}/icon-click.png`, 18, 18, '', 'display:inline-block;vertical-align:middle;margin-right:4px;')}<span style="vertical-align:middle;">Acessar Espaço do Estudante</span></a>
          </td>
        </tr></table>
      </td></tr>
      <tr><td class="px" style="padding:24px 32px 0 32px;${TEXTO}">${c.despedida}<br>Equipe Espaço do Estudante</td></tr>
      <tr><td class="px" align="center" style="padding:24px 32px 32px 32px;font-family:${FONT};font-size:16px;line-height:24px;letter-spacing:0.5px;color:#757687;text-align:center;">Para mais informações, procure a secretaria do SESI SENAI ou ligue 0800-048-1212</td></tr>`

  return htmlDocumento({ titulo: c.assunto, preheader: c.intro.replace(/<[^>]+>/g, ''), sh, corpo })
}

export const buildCompraEstudanteDisponivelHtml = (r: string = EMAIL_ASSETS_ROOT) => build('estudante', 'disponivel', r)
export const buildCompraEstudanteConfirmadaHtml = (r: string = EMAIL_ASSETS_ROOT) => build('estudante', 'confirmada', r)
export const buildCompraResponsavelDisponivelHtml = (r: string = EMAIL_ASSETS_ROOT) => build('responsavel', 'disponivel', r)
export const buildCompraResponsavelConfirmadaHtml = (r: string = EMAIL_ASSETS_ROOT) => build('responsavel', 'confirmada', r)
