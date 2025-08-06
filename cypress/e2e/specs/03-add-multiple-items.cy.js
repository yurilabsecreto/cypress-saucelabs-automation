
import InventoryPage from '../../pages/InventoryPage';

describe('Cenário 3: Adição de múltiplos itens ao carrinho', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
    
    // Garantir que o carrinho esteja vazio
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
  });

  it('Deve adicionar múltiplos produtos ao carrinho e atualizar o contador', () => {
    // Verificar que o carrinho está vazio inicialmente
    cy.get('.shopping_cart_badge').should('not.exist');

    // Adicionar o primeiro produto ao carrinho
    InventoryPage.addProductToCart();
    
    // Verificar se o botão mudou para "Remove"
    InventoryPage.getRemoveButton().first().should('be.visible');
    
    // Verificar se o contador do carrinho foi atualizado
    InventoryPage.verifyCartBadgeCount(1);

    // Adicionar o segundo produto ao carrinho
    InventoryPage.getAddToCartButton().first().click();
    
    // Verificar se o contador do carrinho foi atualizado
    InventoryPage.verifyCartBadgeCount(2);

    // Adicionar o terceiro produto ao carrinho
    InventoryPage.getAddToCartButton().first().click();
    
    // Verificar se o contador do carrinho foi atualizado
    InventoryPage.verifyCartBadgeCount(3);

    // Verificar se os botões dos produtos selecionados mudaram para "Remove"
    cy.get('[data-test*="remove"]').should('have.length', 3);
  });

  it('Deve adicionar produtos específicos ao carrinho usando seus nomes', () => {
    cy.fixture('products').then((data) => {
      // Adicionar três produtos específicos ao carrinho
      InventoryPage.addProductToCart(data.products[0].name);
      InventoryPage.addProductToCart(data.products[1].name);
      InventoryPage.addProductToCart(data.products[2].name);
      
      // Verificar se o contador do carrinho foi atualizado
      InventoryPage.verifyCartBadgeCount(3);
      
      // Abrir o carrinho
      InventoryPage.openCart();
      
      // Verificar se os produtos adicionados estão no carrinho
      cy.contains('.inventory_item_name', data.products[0].name).should('be.visible');
      cy.contains('.inventory_item_name', data.products[1].name).should('be.visible');
      cy.contains('.inventory_item_name', data.products[2].name).should('be.visible');
    });
  });
});
