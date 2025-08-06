
import InventoryPage from '../../pages/InventoryPage';

describe('Cenário 2: Ordenação de produtos por preço (menor para maior)', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
  });

  it('Deve ordenar os produtos por preço (do menor para o maior)', () => {
    // Clicar no seletor de ordenação
    InventoryPage.getProductSortContainer().should('be.visible');

    // Selecionar a opção "Price (low to high)"
    InventoryPage.sortProductsBy('lohi');

    // Verificar se a opção selecionada permanece visível no seletor
    InventoryPage.getProductSortContainer().should('have.value', 'lohi');

    // Verificar se os produtos estão ordenados por preço (do menor para o maior)
    InventoryPage.verifyProductsAreSortedByPriceLowToHigh();

    // Verificar se o primeiro produto tem o menor preço
    cy.getProductPrices().then(prices => {
      const lowestPrice = Math.min(...prices);
      cy.get('.inventory_item_price').first().should('contain', `$${lowestPrice}`);
    });
  });

  it('Deve manter a ordenação ao navegar entre páginas', () => {
    // Ordenar por preço (do menor para o maior)
    InventoryPage.sortProductsBy('lohi');

    // Abrir o carrinho
    InventoryPage.openCart();

    // Voltar para a página de inventário
    cy.get('[data-test="continue-shopping"]').click();

    // Verificar se a ordenação foi mantida
    InventoryPage.getProductSortContainer().should('have.value', 'lohi');
    InventoryPage.verifyProductsAreSortedByPriceLowToHigh();
  });
});
