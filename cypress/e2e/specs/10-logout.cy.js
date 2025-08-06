
import InventoryPage from '../../pages/InventoryPage';
import LoginPage from '../../pages/LoginPage';

describe('Cenário 10: Logout e tentativa de acesso direto a páginas protegidas', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
  });

  it('Deve fazer logout corretamente', () => {
    // Clicar no ícone de menu
    InventoryPage.openMenu();
    
    // Clicar na opção "Logout"
    InventoryPage.clickMenuOption('Logout');
    
    // Verificar se o usuário é redirecionado para a página de login
    cy.url().should('include', '/');
    LoginPage.getUsernameInput().should('be.visible');
    LoginPage.getPasswordInput().should('be.visible');
    LoginPage.getLoginButton().should('be.visible');
  });

  it('Deve impedir o acesso direto a páginas protegidas após o logout', () => {
    // Fazer logout
    InventoryPage.openMenu();
    InventoryPage.clickMenuOption('Logout');
    
    // Verificar se o usuário está na página de login
    cy.url().should('include', '/');
    
    // Tentar acessar diretamente a página de inventário
    cy.visit('/inventory.html', { failOnStatusCode: false });
    
    // Verificar se o usuário foi redirecionado para a página de login
    cy.url().should('include', '/');
    
    // Verificar se uma mensagem de erro é exibida
    cy.get('[data-test="error"]').should('be.visible');
  });

  it('Deve impedir o acesso direto a outras páginas protegidas após o logout', () => {
    // Fazer logout
    InventoryPage.openMenu();
    InventoryPage.clickMenuOption('Logout');
    
    // Tentar acessar diretamente a página do carrinho
    cy.visit('/cart.html', { failOnStatusCode: false });
    
    // Verificar se o usuário foi redirecionado para a página de login
    cy.url().should('include', '/');
    
    // Tentar acessar diretamente a página de checkout
    cy.visit('/checkout-step-one.html', { failOnStatusCode: false });
    
    // Verificar se o usuário foi redirecionado para a página de login
    cy.url().should('include', '/');
  });
});
