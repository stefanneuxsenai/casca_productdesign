import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { AbasPrimarias, BarraTopoApp, CabecalhoDesempenho, CartaoCurso, DialogoPeriodo, FolhaPeriodo, SeletorPeriodo, usePeriodo } from './desempenho'
import { CartaoAac, CartaoArquivoAac, CartaoResultado } from './desempenho-aac'
import { CartaoEmpresa, CartaoFicha } from './desempenho-aprendiz'
import { BlocoCapacidades, CartaoHabilidade, CartaoIndiceGeral, PainelIndices } from './desempenho-indice'
import { CaixaCiencia, CartaoAcompanhamento, CartaoAtividade, DialogoConfirmacao, ItemDisciplina, linhasRegistro, TopoRegistro } from './desempenho-regime'
import { AlertaAcao, CartaoDisciplina, CartaoFrequencia, CartaoNota, Etiqueta, ItemInfo, ListaInfo, Paginacao, PercentualFaltas, ResumoFrequencia } from './desempenho-conteudo'
// Seção da vitrine: componentes de Desempenho (registrada em src/projetos/vitrines.ts).
const abas = [{ id: 'boletim', rotulo: 'Boletim' }, { id: 'notas', rotulo: 'Notas' }, { id: 'frequencia', rotulo: 'Frequência' }, { id: 'plano', rotulo: 'Plano de Ensino' }]
export function VitrineDesempenho() {
  const [aba, setAba] = useState('boletim')
  const periodo = usePeriodo()
  const [dialogo, setDialogo] = useState(false)
  const [ciente, setCiente] = useState(false)
  const [confirmacao, setConfirmacao] = useState<'positivo' | 'negativo' | undefined>()
  return <div className="space-y-6">
    <Bloco titulo="BarraTopoApp (Top_App_Bar + Header_Types Tipo=11)" nota="clara (#F2F4F6) e inversa (cor principal); fica fixa no topo">
      <div className="w-[360px] space-y-2 overflow-hidden rounded-xl"><BarraTopoApp titulo="Desempenho" onVoltar={() => undefined} /><BarraTopoApp titulo="Desempenho" cor="inversa" onVoltar={() => undefined} /></div>
    </Bloco>
    <Bloco titulo="CartaoCurso (Card_Course_Type_Status)" nota="situação, curso, modalidade e matrícula; `desktop` põe o selo à direita do nome (app na web)">
      <div className="w-[360px] rounded-xl bg-[#F2F4F6] p-4"><CartaoCurso curso={{ situacao: 'Matriculado', curso: 'Técnico em Desenvolvimento de Sistemas', modalidade: 'Ensino médio integrado', matricula: '123123' }} /></div>
      <div className="mt-3 w-[692px] max-w-full rounded-xl bg-[#F2F4F6] p-4"><CartaoCurso desktop curso={{ situacao: 'Matriculado', curso: 'Técnico em Desenvolvimento de Sistemas', modalidade: 'Ensino médio integrado', matricula: '123123' }} /></div>
    </Bloco>
    <Bloco titulo="CabecalhoDesempenho e AbasPrimarias (Header_Course_Performance, Primary tabs Inverse)" nota="dados do curso com Icon_Circle e abas que deslizam; inativas a 60%">
      <div className="w-[360px] overflow-hidden rounded-xl"><CabecalhoDesempenho curso={{ situacao: 'Matriculado', curso: 'Técnico em Desenvolvimento de Sistemas', turma: 'Turma - T TDES 2024/1 M1', tipo: 'Ensino Técnico Integrado', matricula: 'Matrícula 1809590' }} abas={abas} aba={aba} onAba={setAba} /></div>
    </Bloco>
    <Bloco titulo="SeletorPeriodo, FolhaPeriodo e DialogoPeriodo" nota="Modal sheet - Período (raio 16, radio) e Modal - Período (diálogo de 328px)">
      <div className="flex w-[360px] items-center justify-between rounded-xl bg-[#F2F4F6] p-4">
        <SeletorPeriodo rotulo={periodo.periodo ?? 'Período'} onClick={periodo.abrir} />
        <Button type="button" variant="outline" size="sm" onClick={() => setDialogo(true)}>Selecione o período</Button>
      </div>
      <FolhaPeriodo aberto={periodo.aberta} onFechar={periodo.fechar} periodos={['1º Trimestre', '2º Trimestre']} valor={periodo.periodo} onEscolher={periodo.escolher} />
      <DialogoPeriodo aberto={dialogo} onFechar={() => setDialogo(false)} periodos={['1º Trimestre', '2º Trimestre']} onEscolher={() => setDialogo(false)} />
    </Bloco>
    <Bloco titulo="Etiqueta (Tag_Basic Secondary)" nota="sm em pílula e md com raio 8; info, positivo, perigo, aviso, neutro e marca">
      <div className="flex flex-wrap gap-2 rounded-xl bg-white p-4">{(['info', 'positivo', 'perigo', 'aviso', 'neutro', 'marca'] as const).map((e) => <Etiqueta key={e} esquema={e}>{e}</Etiqueta>)}{(['info', 'positivo', 'perigo', 'aviso', 'neutro', 'marca'] as const).map((e) => <Etiqueta key={`md-${e}`} esquema={e} tamanho="md">5,00</Etiqueta>)}</div>
    </Bloco>
    <Bloco titulo="CartaoDisciplina, ListaInfo/ItemInfo e CartaoNota" nota="boletim, listas com seta ou valor (linha desativada sem registros) e avaliação com observação">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoDisciplina situacao="Cursando" titulo="Mundo do Trabalho" onClick={() => undefined} />
        <ListaInfo><ItemInfo titulo="Mundo do Trabalho" onClick={() => undefined} /><ItemInfo titulo="Fundamentos de Sistemas" apoio="Nenhum registro encontrado" desativado /><ItemInfo titulo="Média final" fim={<Etiqueta tamanho="md" esquema="marca">6,44</Etiqueta>} /></ListaInfo>
        <CartaoNota titulo="RP - Avaliação dissertativa" professor="Tatiani Mara Martello" data="03/09/2024" nota="A" esquema="positivo" observacao="Bom desempenho na argumentação." />
      </div>
    </Bloco>
    <Bloco titulo="Frequência: ResumoFrequencia, CartaoFrequencia, PercentualFaltas, AlertaAcao e Paginacao" nota="Card_Attendance_DateTime_Status (Falta, Presença, Ocorrência de prova)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <ResumoFrequencia titulo="Resumo 1º Trimestre" presencas={33} faltas={10} justificadas={5} />
        <div className="overflow-hidden rounded-xl bg-white"><CartaoFrequencia dia="1" semana="Qua" titulo="Mundo do Trabalho" apoio="09h30 - 10h30" tipo="Falta" prova /></div>
        <PercentualFaltas presenca={80} limite={75} />
        <AlertaAcao texto="Para enviar sua justificativa de falta, acesse o menu de Requerimentos." acao="Ir para Requerimentos" />
        <Paginacao total={3} atual={1} onChange={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="AAC/TCC/Estágio: CartaoAac, CartaoResultado e CartaoArquivoAac" nota="Card_Info_Details_Typesetting (Info AAC, Grades) e Card_Info_File_Typesetting (AAC File)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoAac titulo="AAC - Atividades Acadêmicas Complementares" situacao="Em andamento" faltante="12:00" linhas={[{ rotulo: 'CH Necessária', valor: '60:00' }, { rotulo: 'CH Realizada', valor: '48:00' }]} />
        <CartaoResultado titulo="TCC" criterios={[{ rotulo: 'Nota Final', valor: '9,00', esquema: 'marca' }, { rotulo: 'Parecer Final', valor: 'Aprovado', esquema: 'positivo' }]} />
        <CartaoArquivoAac atividade={{ titulo: 'Aula Inaugural', codigo: '1402013', modalidade: 'Ensino', deferido: true, data: '19/09/2024', responsavel: 'Luciana Schmitz', chEquivalente: '04:00', chRealizada: '04:00' }} />
      </div>
    </Bloco>
    <Bloco titulo="Jovem Aprendiz: CartaoEmpresa, ItemInfo com aviso e contador, CartaoFicha" nota="Card_Top_Info_Details (Registered information), List_Info_Details Type=Badge e Card_Info_File_Typesetting (Evaluation sheet)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoEmpresa empresa="IBRAP INDUSTRIA BRASILEIRA DE ALUMINIO E PLASTICOS SA" monitor="Richard Figueiredo Preto" linhas={[{ rotulo: 'Inicio', valor: '12/06/2024' }, { rotulo: 'Término', valor: '04/08/2025' }]} />
        <ListaInfo><ItemInfo titulo="Fichas Avaliativas" aviso contador={2} onClick={() => undefined} /><ItemInfo titulo="Ocorrências" contador={2} onClick={() => undefined} /></ListaInfo>
        <CartaoFicha titulo="Ficha de Acompanhamento na Empresa - A14.0" situacao="Não Respondido" esquema="perigo" linhas={[{ rotulo: 'Código', valor: '220962' }]} onVerArquivo={() => undefined} />
      </div>
      <div className="w-[692px] max-w-full space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoEmpresa desktop empresa="IBRAP INDUSTRIA BRASILEIRA DE ALUMINIO E PLASTICOS SA" monitor="Richard Figueiredo Preto" linhas={[{ rotulo: 'Responsável', valor: 'Rafaela Mendes Apolinario Pereira' }, { rotulo: 'Inicio', valor: '12/06/2024' }, { rotulo: 'Término', valor: '04/08/2025' }]} />
        <CartaoFicha desktop titulo="Ficha de Acompanhamento na Empresa - A14.0" situacao="Não Respondido" esquema="perigo" linhas={[{ rotulo: 'Código', valor: '220962' }, { rotulo: 'Período', valor: '01/10/2024 à 31/10/2024' }, { rotulo: 'Código do Responsável', valor: '5099' }]} onVerArquivo={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="Regime Domiciliar e Acompanhamento: ItemDisciplina, CartaoAtividade, CartaoAcompanhamento, TopoRegistro, CaixaCiencia e DialogoConfirmacao" nota="List_Info_Details com contorno, Card_Info_Details_Typesetting (Atividade - Regime domiciliar), Card_Course_Type_Status, Checkboxes e Modal - confirmação (Feedback_Positive/Negative)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <ItemDisciplina titulo="Matemática e suas Tecnologias I" onClick={() => undefined} />
        <CartaoAtividade atividade={{ id: 'a', titulo: 'Prova Extra - Álgebra simples', responsavel: 'Sandro Costa da Rosa', situacao: 'Em andamento', esquema: 'info', entrega: '13/08/2025', solicitacao: '01/08/2025', arquivo: { nome: 'Prova Extra', tamanho: '100 MB' } }} onVisualizar={() => undefined} />
        <CartaoAcompanhamento disciplina="Ciências da Natureza" data="15/10/2024" situacao="Pendente" esquema="aviso" criadoPor="Mariana Alves Pereira" onClick={() => undefined} />
        <TopoRegistro titulo="Ciências da Natureza" situacao="Visualizado" esquema="positivo" linhas={linhasRegistro('Mariana Alves Pereira', '15/10/2024')} />
        <CaixaCiencia marcado={ciente} onChange={setCiente}>Declaro estar ciente e ter conhecimento do registro pedagógico e de sua descrição.</CaixaCiencia>
        <div className="flex gap-2"><Button variant="outline" onClick={() => setConfirmacao('positivo')}>Confirmação positiva</Button><Button variant="outline" onClick={() => setConfirmacao('negativo')}>Confirmação negativa</Button></div>
      </div>
      <DialogoConfirmacao aberto={!!confirmacao} onFechar={() => setConfirmacao(undefined)} tipo={confirmacao ?? 'positivo'} titulo={confirmacao === 'negativo' ? 'Para continuar, é necessário confirmar a visualização do registro pedagógico!' : 'Resposta enviada'} />
    </Bloco>
    <Bloco titulo="Aluno conceito e Índice Acadêmico: CartaoNota com seta, CartaoHabilidade, BlocoCapacidades, CartaoIndiceGeral e PainelIndices" nota="folha 11200, Avaliação e habilidades 10901, Índice Acadêmico 11217 e Índice - 1º semestre 10929">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoNota titulo="RP - Desafio de raciocínio Lógico Blockly" professor="Carlos Roberto da Silva Filho" data="14/09/2024" onAbrir={() => undefined} />
        <CartaoHabilidade conceito="A*" texto="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque at pulvinar justo." />
        <BlocoCapacidades capacidades={[{ titulo: 'Atitude', situacao: 'Evidenciado', esquema: 'info', texto: 'Lorem ipsum dolor sit amet.' }, { titulo: 'Atitude', situacao: 'Em processo', esquema: 'aviso', texto: 'Lorem ipsum dolor sit amet.' }]} />
        <CartaoIndiceGeral titulo="Índice de Aproveitamento Acumulado Geral" rotulo="IAA Geral" valor="8,15" onInfo={() => undefined} />
        <PainelIndices titulo="Índice Acadêmico" linhas={[{ titulo: 'Aproveitamento Semestral', apoio: 'IA (Índice de Aproveitamento Semestral)', valor: '7,47' }, { titulo: 'Aproveitamento Acumulado', apoio: 'IAA (Índice de Aproveitamento Acumulado)', valor: '7,47' }]} />
      </div>
    </Bloco>
    <Bloco titulo="Avaliação por competência: níveis de desempenho (Etiqueta md) e abas compactas" nota="Tag Efetivo, Em consolidação, Em desenvolvimento, Insuficiente e Não realizado; AbasPrimarias compacta (8px de cada lado)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <div className="flex flex-wrap gap-2"><Etiqueta tamanho="md" esquema="positivo">Efetivo</Etiqueta><Etiqueta tamanho="md" esquema="info">Em consolidação</Etiqueta><Etiqueta tamanho="md" esquema="aviso">Em desenvolvimento</Etiqueta><Etiqueta tamanho="md" esquema="perigo">Insuficiente</Etiqueta><Etiqueta tamanho="md" esquema="neutro">Não realizado</Etiqueta></div>
        <div className="rounded-xl bg-white px-4"><AbasPrimarias cor="clara" compacta abas={[{ id: 'a', rotulo: 'Instrumento Avaliativo (3)' }, { id: 'b', rotulo: 'Complementar (1)' }]} valor="a" onChange={() => undefined} /></div>
      </div>
    </Bloco>
  </div>
}
