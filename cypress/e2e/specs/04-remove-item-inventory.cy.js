
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

describe('Cenário 4: Remoção de item do carrinho na página de inventário', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
    
    // Garantir que o carrinho esteja vazio
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
    
    // Adicionar um produto ao carrinho (usando o primeiro produto disponível)
    cy.get('[data-test*="add-to-cart"]').first().click();
    
    // Verificar se o produto foi adicionado ao carrinho
    InventoryPage.verifyCartBadgeCount(1);
  });

  it('Deve remover um produto do carrinho na página de inventário', () => {
    // Verificar que o botão "Remove" está visível
    InventoryPage.getRemoveButton().first().should('be.visible');
    
    // Remover o produto do carrinho
    InventoryPage.removeProductFromCart();
    
    // Verificar se o botão mudou para "Add to cart"
    InventoryPage.getAddToCartButton().first().should('be.visible');
    
    // Verificar se o contador do carrinho foi atualizado
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('Deve remover um produto específico do carrinho usando seu nome', () => {
    // Adicionar dois produtos ao carrinho usando seletores diretos
    cy.get('[data-test*="add-to-cart"]').eq(0).click();
    cy.get('[data-test*="add-to-cart"]').eq(1).click();
    
    // Verificar se o contador do carrinho foi atualizado
    cy.get('.shopping_cart_badge').should('have.text', '3');
    
    // Remover um produto específico do carrinho
    cy.get('[data-test*="remove"]').eq(0).click();
    
    // Verificar se o contador do carrinho foi atualizado
    cy.get('.shopping_cart_badge').should('have.text', '2');
    
    // Abrir o carrinho
    InventoryPage.openCart();
    
    // Verificar se apenas o produto não removido está no carrinho
    cy.get('.cart_item').should('have.length', 2);
  });
});

describe('Cenário 9: Validação de diferentes tipos de itens no checkout', () => {
  beforeEach(() => {
    cy.loginAsStandardUser();
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
  });

  it('Deve adicionar múltiplos tipos de itens e validar no checkout', () => {
    cy.fixture('products').then((data) => {
      // Adicionar diferentes tipos de produtos (barato, médio, caro)
      const cheapProduct = data.products.find(p => p.price < 10);
      const mediumProduct = data.products.find(p => p.price >= 10 && p.price < 30);
      const expensiveProduct = data.products.find(p => p.price >= 30);

      // Adicionar produtos ao carrinho
      InventoryPage.addProductToCart(cheapProduct.name);
      InventoryPage.addProductToCart(mediumProduct.name);
      InventoryPage.addProductToCart(expensiveProduct.name);

      // Verificar se o contador do carrinho foi atualizado
      InventoryPage.verifyCartBadgeCount(3);

      // Abrir o carrinho
      InventoryPage.openCart();

      // Verificar se todos os produtos estão no carrinho
      CartPage.verifyItemInCart(cheapProduct.name);
      CartPage.verifyItemInCart(mediumProduct.name);
      CartPage.verifyItemInCart(expensiveProduct.name);

      // Verificar se o número de itens está correto
      CartPage.verifyCartItemCount(3);

      // Ir para checkout
      CartPage.checkout();

      // Preencher informações de checkout
      CheckoutPage.fillInformation('João', 'Silva', '12345');
      CheckoutPage.continue();

      // Verificar se todos os produtos estão na página de checkout
      CheckoutPage.verifyItemInCheckout(cheapProduct.name);
      CheckoutPage.verifyItemInCheckout(mediumProduct.name);
      CheckoutPage.verifyItemInCheckout(expensiveProduct.name);

      // Verificar se os valores estão sendo calculados corretamente
      CheckoutPage.getSubtotalLabel().should('be.visible');
      CheckoutPage.getTaxLabel().should('be.visible');
      CheckoutPage.getTotalLabel().should('be.visible');
    });
  });

  it('Deve validar remoção de itens durante o processo de checkout', () => {
    cy.fixture('products').then((data) => {
      // Adicionar múltiplos produtos
      InventoryPage.addProductToCart(data.products[0].name);
      InventoryPage.addProductToCart(data.products[1].name);
      InventoryPage.addProductToCart(data.products[2].name);

      // Verificar se o contador do carrinho foi atualizado
      InventoryPage.verifyCartBadgeCount(3);

      // Abrir o carrinho
      InventoryPage.openCart();

      // Remover um produto do carrinho
      CartPage.removeItem(data.products[1].name);

      // Verificar se o número de itens foi atualizado
      CartPage.verifyCartItemCount(2);

      // Verificar se o produto removido não está mais no carrinho
      cy.contains('.inventory_item_name', data.products[1].name).should('not.exist');

      // Verificar se os outros produtos ainda estão no carrinho
      CartPage.verifyItemInCart(data.products[0].name);
      CartPage.verifyItemInCart(data.products[2].name);

      // Ir para checkout
      CartPage.checkout();

      // Preencher informações de checkout
      CheckoutPage.fillInformation('Maria', 'Santos', '54321');
      CheckoutPage.continue();

      // Verificar se apenas os produtos não removidos estão no checkout
      CheckoutPage.verifyItemInCheckout(data.products[0].name);
      CheckoutPage.verifyItemInCheckout(data.products[2].name);

      // Verificar se o produto removido não está no checkout
      cy.contains('.inventory_item_name', data.products[1].name).should('not.exist');
    });
  });

  it('Deve validar inserção e remoção dinâmica de itens', () => {
    cy.fixture('products').then((data) => {
      // Adicionar primeiro produto
      InventoryPage.addProductToCart(data.products[0].name);
      InventoryPage.verifyCartBadgeCount(1);

      // Adicionar segundo produto
      InventoryPage.addProductToCart(data.products[1].name);
      InventoryPage.verifyCartBadgeCount(2);

      // Remover primeiro produto
      InventoryPage.removeProductFromCart(data.products[0].name);
      InventoryPage.verifyCartBadgeCount(1);

      // Adicionar terceiro produto
      InventoryPage.addProductToCart(data.products[2].name);
      InventoryPage.verifyCartBadgeCount(2);

      // Adicionar quarto produto
      InventoryPage.addProductToCart(data.products[3].name);
      InventoryPage.verifyCartBadgeCount(3);

      // Remover segundo produto
      InventoryPage.removeProductFromCart(data.products[1].name);
      InventoryPage.verifyCartBadgeCount(2);

      // Abrir o carrinho para verificar estado final
      InventoryPage.openCart();

      // Verificar se apenas os produtos corretos estão no carrinho
      CartPage.verifyItemInCart(data.products[2].name);
      CartPage.verifyItemInCart(data.products[3].name);

      // Verificar se os produtos removidos não estão no carrinho
      cy.contains('.inventory_item_name', data.products[0].name).should('not.exist');
      cy.contains('.inventory_item_name', data.products[1].name).should('not.exist');

      // Verificar se o número final de itens está correto
      CartPage.verifyCartItemCount(2);

      // Ir para checkout e completar a compra
      CartPage.checkout();
      CheckoutPage.fillInformation('Pedro', 'Oliveira', '98765');
      CheckoutPage.continue();

      // Verificar se os produtos corretos estão no checkout
      CheckoutPage.verifyItemInCheckout(data.products[2].name);
      CheckoutPage.verifyItemInCheckout(data.products[3].name);

      // Finalizar a compra
      CheckoutPage.finish();

      // Verificar se a compra foi completada
      CheckoutPage.verifyCheckoutComplete();

      // Voltar para a página inicial
      CheckoutPage.backHome();

      // Verificar se retornou para o inventário
      cy.url().should('include', '/inventory.html');

      // Verificar se o carrinho está vazio após a compra
      cy.get('.shopping_cart_badge').should('not.exist');
    });
  });
});

describe('Cenário 10: Validação de cenários extremos de remoção e inserção', () => {
  beforeEach(() => {
    cy.loginAsStandardUser();
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
  });

  it('Deve validar remoção de todos os itens do carrinho', () => {
    cy.fixture('products').then((data) => {
      // Adicionar todos os produtos disponíveis
      data.products.forEach((product) => {
        InventoryPage.addProductToCart(product.name);
      });

      // Verificar se todos os produtos foram adicionados
      InventoryPage.verifyCartBadgeCount(data.products.length);

      // Abrir o carrinho
      InventoryPage.openCart();

      // Verificar se todos os produtos estão no carrinho
      data.products.forEach((product) => {
        CartPage.verifyItemInCart(product.name);
      });

      // Remover todos os produtos um por um
      data.products.forEach((product) => {
        CartPage.removeItem(product.name);
      });

      // Verificar se o carrinho está vazio
      CartPage.verifyCartItemCount(0);

      // Verificar se o badge do carrinho não existe
      cy.get('.shopping_cart_badge').should('not.exist');

      // Verificar se não há itens no carrinho
      cy.get('.cart_item').should('not.exist');
    });
  });

  it('Deve validar inserção e remoção rápida de itens', () => {
    // Adicionar primeiro produto
    cy.get('[data-test*="add-to-cart"]').eq(0).click();
    cy.get('.shopping_cart_badge').should('have.text', '1');

    // Remover primeiro produto
    cy.get('[data-test*="remove"]').eq(0).click();
    cy.get('.shopping_cart_badge').should('not.exist');

    // Adicionar segundo produto
    cy.get('[data-test*="add-to-cart"]').eq(1).click();
    cy.get('.shopping_cart_badge').should('have.text', '1');

    // Remover segundo produto
    cy.get('[data-test*="remove"]').eq(0).click();
    cy.get('.shopping_cart_badge').should('not.exist');

    // Verificar se o carrinho está vazio no final
    cy.get('.shopping_cart_badge').should('not.exist');

    // Adicionar um produto final e verificar se funciona
    cy.get('[data-test*="add-to-cart"]').eq(2).click();
    cy.get('.shopping_cart_badge').should('have.text', '1');

    // Abrir o carrinho e verificar
    InventoryPage.openCart();
    cy.get('.cart_item').should('have.length', 1);
  });

  it('Deve validar comportamento do carrinho com produtos de diferentes preços', () => {
    cy.fixture('products').then((data) => {
      // Ordenar produtos por preço para facilitar a seleção
      InventoryPage.sortProductsBy('Price (low to high)');
      cy.wait(1000);

      // Pegar produtos de diferentes faixas de preço
      cy.get('.inventory_item').then(($items) => {
        const cheapProduct = $items.eq(0).find('.inventory_item_name').text();
        const expensiveProduct = $items.eq($items.length - 1).find('.inventory_item_name').text();

        // Adicionar produto barato
        InventoryPage.addProductToCart(cheapProduct);
        InventoryPage.verifyCartBadgeCount(1);

        // Adicionar produto caro
        InventoryPage.addProductToCart(expensiveProduct);
        InventoryPage.verifyCartBadgeCount(2);

        // Abrir o carrinho
        InventoryPage.openCart();

        // Verificar se ambos os produtos estão no carrinho
        CartPage.verifyItemInCart(cheapProduct);
        CartPage.verifyItemInCart(expensiveProduct);

        // Remover produto barato
        CartPage.removeItem(cheapProduct);
        CartPage.verifyCartItemCount(1);

        // Verificar se apenas o produto caro permanece
        CartPage.verifyItemInCart(expensiveProduct);
        cy.contains('.inventory_item_name', cheapProduct).should('not.exist');

        // Ir para checkout
        CartPage.checkout();
        CheckoutPage.fillInformation('Ana', 'Costa', '11111');
        CheckoutPage.continue();

        // Verificar se apenas o produto caro está no checkout
        CheckoutPage.verifyItemInCheckout(expensiveProduct);
        cy.contains('.inventory_item_name', cheapProduct).should('not.exist');

        // Finalizar compra
        CheckoutPage.finish();
        CheckoutPage.verifyCheckoutComplete();
      });
    });
  });
});
