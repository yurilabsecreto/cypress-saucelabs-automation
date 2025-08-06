
import InventoryPage from '../../pages/InventoryPage';

describe('Cenário 9: Verificação da funcionalidade "Reset App State"', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
    
    // Garantir que o carrinho esteja vazio
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
    
    // Adicionar produtos ao carrinho
    InventoryPage.addProductToCart();
    
    // Verificar se o produto foi adicionado ao carrinho
    InventoryPage.verifyCartBadgeCount(1);
  });

  it('Deve verificar o comportamento da funcionalidade "Reset App State"', () => {
    // Verificar que o contador no ícone do carrinho mostra "1"
    InventoryPage.verifyCartBadgeCount(1);
    
    // Verificar que o botão "Remove" está visível
    InventoryPage.getRemoveButton().first().should('be.visible');
    
    // Clicar no ícone de menu
    InventoryPage.openMenu();
    
    // Clicar na opção "Reset App State"
    InventoryPage.clickMenuOption('Reset App State');
    
    // Verificar o comportamento atual (baseado na exploração manual)
    // Nota: Este teste pode falhar se o comportamento for corrigido no futuro
    
    // Verificar se o contador no ícone do carrinho ainda mostra "1" (comportamento atual)
    InventoryPage.verifyCartBadgeCount(1);
    
    // Verificar se os botões dos produtos ainda mostram "Remove" (comportamento atual)
    InventoryPage.getRemoveButton().first().should('be.visible');
    
    // Documentar o comportamento esperado vs. atual
    cy.log('Comportamento esperado: O contador no ícone do carrinho deveria mostrar "0"');
    cy.log('Comportamento esperado: Os botões dos produtos deveriam mudar de "Remove" para "Add to cart"');
    cy.log('Comportamento atual: O carrinho continua mostrando os itens adicionados');
    cy.log('Comportamento atual: Os botões permanecem como "Remove"');
  });

  it('Deve verificar se o carrinho ainda contém os itens após o reset', () => {
    // Adicionar um produto ao carrinho
    InventoryPage.addProductToCart();
    
    // Verificar que o contador no ícone do carrinho mostra "1"
    InventoryPage.verifyCartBadgeCount(1);
    
    // Clicar no ícone de menu
    InventoryPage.openMenu();
    
    // Clicar na opção "Reset App State"
    InventoryPage.clickMenuOption('Reset App State');
    
    // Abrir o carrinho
    InventoryPage.openCart();
    
    // Verificar se os produtos ainda estão no carrinho (comportamento atual)
    CartPage.getCartItems().should('have.length.at.least', 1);
  });
});
