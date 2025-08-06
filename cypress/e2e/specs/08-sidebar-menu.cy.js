
import InventoryPage from '../../pages/InventoryPage';

describe('Cenário 8: Uso do menu lateral para navegação', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
  });

  it('Deve navegar para o site oficial da Sauce Labs através do menu lateral', () => {
    // Clicar no ícone de menu
    InventoryPage.openMenu();
    
    // Verificar se o menu lateral está visível
    cy.get('.bm-menu').should('be.visible');
    
    // Clicar na opção "About"
    InventoryPage.clickMenuOption('About');
    
    // Verificar se o usuário é redirecionado para o site oficial da Sauce Labs
    cy.url().should('include', 'saucelabs.com');
  });

  it('Deve navegar para a página de inventário através do menu lateral', () => {
    // Abrir o carrinho
    InventoryPage.openCart();
    
    // Verificar se o usuário está na página do carrinho
    cy.url().should('include', '/cart.html');
    
    // Clicar no ícone de menu
    cy.openMenu();
    
    // Clicar na opção "All Items"
    cy.get('.bm-menu-list').contains('All Items').click();
    
    // Verificar se o usuário é redirecionado para a página de inventário
    cy.url().should('include', '/inventory.html');
  });

  it('Deve fechar o menu lateral após selecionar uma opção', () => {
    // Clicar no ícone de menu
    InventoryPage.openMenu();
    
    // Verificar se o menu lateral está visível
    cy.get('.bm-menu').should('be.visible');
    
    // Clicar na opção "All Items"
    InventoryPage.clickMenuOption('All Items');
    
    // Verificar se o menu lateral foi fechado
    cy.get('.bm-menu').should('not.be.visible');
  });
});
