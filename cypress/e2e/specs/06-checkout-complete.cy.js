
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

describe('Cenário 6: Processo de checkout completo', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
    
    // Garantir que o carrinho esteja vazio
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
    
    // Adicionar um produto ao carrinho
    InventoryPage.addProductToCart();
    
    // Verificar se o produto foi adicionado ao carrinho
    InventoryPage.verifyCartBadgeCount(1);
  });

  it('Deve completar o processo de checkout com sucesso', () => {
    cy.fixture('user-data').then((userData) => {
      // Clicar no ícone do carrinho
      InventoryPage.openCart();
      
      // Verificar se os produtos adicionados estão listados corretamente
      CartPage.getCartItems().should('have.length', 1);
      
      // Clicar no botão "Checkout"
      CartPage.checkout();
      
      // Preencher os campos obrigatórios
      CheckoutPage.fillInformation(
        userData.checkoutInfo.firstName,
        userData.checkoutInfo.lastName,
        userData.checkoutInfo.postalCode
      );
      
      // Clicar no botão "Continue"
      CheckoutPage.continue();
      
      // Verificar o resumo do pedido
      CheckoutPage.getCheckoutItems().should('have.length', 1);
      CheckoutPage.getSubtotalLabel().should('be.visible');
      CheckoutPage.getTaxLabel().should('be.visible');
      CheckoutPage.getTotalLabel().should('be.visible');
      
      // Clicar no botão "Finish"
      CheckoutPage.finish();
      
      // Verificar se a página de confirmação é exibida
      CheckoutPage.verifyCheckoutComplete();
      
      // Verificar se o contador do carrinho foi zerado
      cy.get('.shopping_cart_badge').should('not.exist');
    });
  });

  it('Deve completar o checkout usando comandos personalizados', () => {
    cy.fixture('user-data').then((userData) => {
      // Abrir o carrinho
      cy.openCart();
      
      // Iniciar o checkout
      cy.get('[data-test="checkout"]').click();
      
      // Preencher as informações de checkout
      cy.fillCheckoutInfo(
        userData.checkoutInfo.firstName,
        userData.checkoutInfo.lastName,
        userData.checkoutInfo.postalCode
      );
      
      // Completar o checkout
      cy.completeCheckout();
      
      // Verificar se o contador do carrinho foi zerado
      cy.get('.shopping_cart_badge').should('not.exist');
    });
  });
});
