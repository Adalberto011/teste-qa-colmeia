

describe('Processo Seletivo Colmeia - Automação de Testes de QA', () => {
  beforeEach(() => {
    // Acessar a pagina inicial do dashboard
    cy.visit('https://teste-colmeia.qa.colmeia-corp.com/dashboard/campaha/banco-de-dados ');

    // Garante que a página carregou verificando a barra lateral
    cy.contains('Banco de Dados').should('be.visible');
  });

  it('CT01 - Deve criar um banco de dados com caracteres especiais com sucesso', () => {
    cy.contains('Criar').click();
    cy.contains('Adicionar novo item').should('be.visible');

    // Insere o nome com caracteres especiais testado manualmente
    cy.get('input[placeholder="Nome do item"]').type('Teste #123$');
    cy.contains('Salvar').click();

    // Validações pós-salvamento
    cy.contains('Adicionar novo item').should('not.exist');
    cy.contains('Teste #123$').should('be.visible');
  });

  it('CT02 - Deve filtrar os bancos de dados atraves da barra de pesquisa', () => {
    // Digita o termo criado no teste anterior na barra de pesquisa
    cy.get('input[placeholder="Pesquisar"]').type('Teste #123$');

    // Valida que apenas o item esperado permanece visível na listagem 
    cy.contains('Teste #123$').should('be.visible');
  });

  it('CT03 - Evidência de Bug: Deve permitir a criação com texto longo (Alerta de quebra de layout)', () => {
    const textoLongo = 'A gestão estratégica e a liderança eficaz são os pilares fundamentais para o crescimento sustentavel de qualquer organização no mercado moderno. O grande desafio atual reside em integrar novas tecnologias sem perder o foco na humanizacao dos processos corporativos cotidianos.';

    cy.contains('Criar').click();
    cy.get('input[placeholder="Nome do item"]').type(textoLongo);
    cy.contains('Salvar').click();

    // O teste valida o comportamento atual do sistema (mencionado no relatorio de bugs)
    cy.contains(textoLongo).should('be.visible');
  });

  it('CT04 - Deve acessar a aba Comeia Forms e validar o carregamento da página', () => {
    // Clicar no menu lateral Colmeia Forms
    cy.contains('Colmeia Forms').click();

    // Valida se a URL mudou corretamente para a nova seção
    cy.url().should('include', '/dashboard/campanha/colmeia-forms');

    // Valida que a estrutura global (menu lateral) continua visível, mesmo com o painel central vazio
    cy.contains('Banco de Dados').should('be.visible');
  });
});