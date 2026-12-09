// Dados fictícios do Perfil (Figma ↳ Estudante › Perfil). Valores copiados do Figma; o nome segue a estudante do
// cabeçalho do Perfil (Talya Fernandes) no lugar de "Jaqueline de Silva Nunes".
export const dadosPessoais = [
  { rotulo: 'Nome', valor: 'Talya Fernandes' },
  { rotulo: 'CPF', valor: '794.560.099-98' },
  { rotulo: 'RG', valor: '14.362.150-6' },
  { rotulo: 'Nascimento', valor: '18/02/2011' },
]
// Endereço (7029) e endereço do Polo EaD (7052, sem o País)
export const endereco = [
  { rotulo: 'CEP', valor: '01234-567' },
  { rotulo: 'País', valor: 'Brasil' },
  { rotulo: 'Estado', valor: 'Santa Catarina' },
  { rotulo: 'Cidade', valor: 'SESI/SC - Capivari de baixo' },
  { rotulo: 'Bairro', valor: 'Florianópolis' },
  { rotulo: 'Logradouro', valor: 'Avenida das Palmeiras' },
  { rotulo: 'Número', valor: '456' },
]
// App (polo_ead_data_form_screen): Cep, Estado, Cidade, Bairro, Rua, Número (sem País; Logradouro vira Rua)
export const polo = { nome: 'Centro de Educação e Tecnologias Arivaldo Silveira Fontes', endereco: endereco.filter((c) => c.rotulo !== 'País').map((c) => ({ ...c, rotulo: c.rotulo === 'CEP' ? 'Cep' : c.rotulo === 'Logradouro' ? 'Rua' : c.rotulo })) }
// Contato (7005 / 7015): e-mails (o 1º é o preferencial) e telefones com o tipo
export const contato = {
  emails: ['exemplo.conta@gmail.com', 'conta.exemplo@hotmail.com', 'exemplo.exemplo@oul.com'],
  telefones: [{ numero: '(48) 99799-8888', tipo: 'Celular' as const }, { numero: '(48) 77777-6666', tipo: 'Trabalho' as const }, { numero: '(48) 55555-4444', tipo: 'Residencial' as const }],
}
// Responsáveis (Especificações › Responsáveis 1–3: 7182, 7206, 7238). Nomes, e-mail e tipos de telefone do Figma; as
// datas de nascimento e os números variam (no Figma todos repetem os do estudante).
export const responsaveis = [
  { id: 'larissa', aba: 'Larissa de Macedo M.', nome: 'Larissa de Macedo Machado', cpf: '794.560.099-98', rg: '14.362.150-6', nascimento: '12/05/1985', email: 'exemplo.conta@gmail.com', telefones: [{ numero: '(48) 99799-8888', tipo: 'Celular' as const }] },
  { id: 'luiz', aba: 'Luiz Henrique M.', nome: 'Luiz Henrique Machado', cpf: '512.330.871-04', rg: '11.208.774-3', nascimento: '03/09/1982', email: 'luiz.machado@gmail.com', telefones: [{ numero: '(48) 99652-1430', tipo: 'Celular' as const }, { numero: '(48) 3244-1180', tipo: 'Residencial' as const }, { numero: '(48) 3021-7700', tipo: 'Trabalho' as const }] },
  { id: 'thaisa', aba: 'Thaisa Sousa', nome: 'Thaisa Sousa', cpf: '630.418.225-71', rg: '9.874.512-0', nascimento: '21/11/1990', email: 'thaisa.sousa@gmail.com', telefones: [{ numero: '(48) 98823-4417', tipo: 'Celular' as const }] },
]
