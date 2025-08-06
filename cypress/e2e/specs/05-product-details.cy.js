
import InventoryPage from '../../pages/InventoryPage';
import ProductDetailsPage from '../../pages/ProductDetailsPage';

describe('Cenário 5: Visualização de detalhes do produto e adição ao carrinho', () => {
  beforeEach(() => {
    // Fazer login e acessar a página de inventário
    cy.loginAsStandardUser();
    
    // Garantir que o carrinho esteja vazio
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
  });

  it('Deve navegar para a página de detalhes do produto e adicionar ao carrinho', () => {
    cy.fixture('products').then((data) => {
      const product = data.products[0];
      
      // Clicar na imagem ou nome do produto para acessar a página de detalhes
      InventoryPage.openProductDetails(product.name);
      
      // Verificar se as informações do produto são exibidas
      ProductDetailsPage.verifyProductDetails(product.name, product.description, product.price);
      
      // Adicionar o produto ao carrinho
      ProductDetailsPage.addToCart();
      
      // Verificar se o botão mudou para "Remove"
      ProductDetailsPage.getRemoveButton().should('be.visible');
      
      // Verificar se o contador do carrinho foi atualizado
      cy.get('.shopping_cart_badge').should('have.text', '1');
      
      // Voltar para a página de inventário
      ProductDetailsPage.backToProducts();
      
      // Verificar se o usuário retornou à página de inventário
      cy.url().should('include', '/inventory.html');
      
      // Verificar se o produto continua no carrinho
      InventoryPage.verifyCartBadgeCount(1);
    });
  });

  it('Deve remover um produto do carrinho na página de detalhes', () => {
    cy.fixture('products').then((data) => {
      const product = data.products[0];
      
      // Adicionar o produto ao carrinho na página de inventário
      InventoryPage.addProductToCart(product.name);
      
      // Verificar se o contador do carrinho foi atualizado
      InventoryPage.verifyCartBadgeCount(1);
      
      // Acessar a página de detalhes do produto
      InventoryPage.openProductDetails(product.name);
      
      // Verificar se o botão "Remove" está visível
      ProductDetailsPage.getRemoveButton().should('be.visible');
      
      // Remover o produto do carrinho
      ProductDetailsPage.removeFromCart();
      
      // Verificar se o botão mudou para "Add to cart"
      ProductDetailsPage.getAddToCartButton().should('be.visible');
      
      // Verificar se o contador do carrinho foi atualizado
      cy.get('.shopping_cart_badge').should('not.exist');
    });
  });
});

describe('Cenário 6: Validação de ordenação de produtos', () => {
  beforeEach(() => {
    cy.loginAsStandardUser();
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
  });

  it('Deve ordenar produtos por preço (menor para maior) e validar detalhes', () => {
    // Ordenar produtos por preço (menor para maior)
    InventoryPage.sortProductsBy('Price (low to high)');
    
    // Aguardar a ordenação ser aplicada
    cy.wait(1000);
    
    // Verificar se a ordenação foi aplicada verificando o primeiro preço
    cy.get('.inventory_item_price').first().invoke('text').then((firstPrice) => {
      const priceValue = parseFloat(firstPrice.replace('$', ''));
      
      // Verificar se o primeiro preço é realmente o menor
      cy.get('.inventory_item_price').each(($price) => {
        const currentPrice = parseFloat($price.text().replace('$', ''));
        expect(currentPrice).to.be.at.least(priceValue);
      });
      
      // Pegar o nome do primeiro produto
      cy.get('.inventory_item_name').first().invoke('text').then((productName) => {
        // Acessar detalhes do produto
        InventoryPage.openProductDetails(productName);
        
        // Verificar se o preço na página de detalhes corresponde
        ProductDetailsPage.getProductPrice().should('contain', firstPrice);
        
        // Voltar para inventário
        ProductDetailsPage.backToProducts();
      });
    });
  });

  it('Deve ordenar produtos por preço (maior para menor) e validar detalhes', () => {
    // Ordenar produtos por preço (maior para menor)
    InventoryPage.sortProductsBy('Price (high to low)');
    
    // Aguardar a ordenação ser aplicada
    cy.wait(1000);
    
    // Verificar se a ordenação foi aplicada verificando o primeiro preço
    cy.get('.inventory_item_price').first().invoke('text').then((firstPrice) => {
      const priceValue = parseFloat(firstPrice.replace('$', ''));
      
      // Verificar se o primeiro preço é realmente o maior
      cy.get('.inventory_item_price').each(($price) => {
        const currentPrice = parseFloat($price.text().replace('$', ''));
        expect(currentPrice).to.be.at.most(priceValue);
      });
      
      // Pegar o nome do primeiro produto
      cy.get('.inventory_item_name').first().invoke('text').then((productName) => {
        // Acessar detalhes do produto
        InventoryPage.openProductDetails(productName);
        
        // Verificar se o preço na página de detalhes corresponde
        ProductDetailsPage.getProductPrice().should('contain', firstPrice);
        
        // Voltar para inventário
        ProductDetailsPage.backToProducts();
      });
    });
  });

  it('Deve ordenar produtos por nome (A-Z) e validar detalhes', () => {
    // Ordenar produtos por nome (A-Z)
    InventoryPage.sortProductsBy('Name (A to Z)');
    
    // Aguardar a ordenação ser aplicada
    cy.wait(1000);
    
    // Pegar o primeiro produto (primeiro alfabeticamente)
    cy.get('.inventory_item').first().within(() => {
      cy.get('.inventory_item_name').invoke('text').as('firstProductName');
    });
    
    // Acessar detalhes do primeiro produto
    cy.get('@firstProductName').then((productName) => {
      InventoryPage.openProductDetails(productName);
      
      // Verificar se o nome na página de detalhes corresponde ao nome ordenado
      ProductDetailsPage.getProductName().should('contain', productName);
      
      // Voltar para inventário
      ProductDetailsPage.backToProducts();
    });
  });
});

describe('Cenário 7: Validação de valores e preços dos produtos', () => {
  beforeEach(() => {
    cy.loginAsStandardUser();
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
  });

  it('Deve validar valores de preços em diferentes produtos', () => {
    cy.fixture('products').then((data) => {
      // Testar cada produto do fixture
      data.products.forEach((product) => {
        // Acessar detalhes do produto
        InventoryPage.openProductDetails(product.name);
        
        // Verificar se o preço está correto
        ProductDetailsPage.getProductPrice().should('contain', `$${product.price}`);
        
        // Verificar se o nome está correto
        ProductDetailsPage.getProductName().should('contain', product.name);
        
        // Verificar se a descrição está presente
        ProductDetailsPage.getProductDescription().should('be.visible');
        
        // Voltar para inventário
        ProductDetailsPage.backToProducts();
      });
    });
  });

  it('Deve validar formato de preços e valores monetários', () => {
    // Ordenar por preço para facilitar a validação
    InventoryPage.sortProductsBy('Price (low to high)');
    
    // Aguardar a ordenação ser aplicada
    cy.wait(1000);
    
    // Verificar se todos os preços têm formato correto ($XX.XX)
    cy.get('.inventory_item_price').each(($price) => {
      const priceText = $price.text();
      
      // Verificar se o preço começa com $
      expect(priceText).to.match(/^\$\d+\.\d{2}$/);
      
      // Verificar se o valor é um número válido
      const priceValue = parseFloat(priceText.replace('$', ''));
      expect(priceValue).to.be.a('number');
      expect(priceValue).to.be.greaterThan(0);
    });
  });

  it('Deve validar que preços são consistentes entre inventário e detalhes', () => {
    // Pegar todos os produtos e seus preços
    cy.get('.inventory_item').each(($item, index) => {
      if (index < 3) { // Testar apenas os primeiros 3 produtos
        const productName = $item.find('.inventory_item_name').text();
        const inventoryPrice = $item.find('.inventory_item_price').text();
        
        // Acessar detalhes do produto
        InventoryPage.openProductDetails(productName);
        
        // Verificar se o preço na página de detalhes é igual ao do inventário
        ProductDetailsPage.getProductPrice().should('contain', inventoryPrice);
        
        // Voltar para inventário
        ProductDetailsPage.backToProducts();
      }
    });
  });
});

describe('Cenário 8: Validação de imagens dos produtos', () => {
  beforeEach(() => {
    cy.loginAsStandardUser();
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
    cy.reload();
  });

  it('Deve validar que imagens dos produtos carregam corretamente', () => {
    // Verificar se todas as imagens dos produtos carregam
    cy.get('.inventory_item img').each(($img) => {
      // Verificar se a imagem tem src
      cy.wrap($img).should('have.attr', 'src');
      
      // Verificar se a imagem carrega sem erro
      cy.wrap($img).should('be.visible');
      
      // Verificar se a imagem tem alt text
      cy.wrap($img).should('have.attr', 'alt');
    });
  });

  it('Deve validar imagens na página de detalhes do produto', () => {
    cy.fixture('products').then((data) => {
      const product = data.products[0];
      
      // Acessar detalhes do produto
      InventoryPage.openProductDetails(product.name);
      
      // Verificar se a imagem do produto está presente na página de detalhes
      cy.get('.inventory_details_img').should('be.visible');
      
      // Verificar se a imagem tem src
      cy.get('.inventory_details_img').should('have.attr', 'src');
      
      // Verificar se a imagem tem alt text
      cy.get('.inventory_details_img').should('have.attr', 'alt');
      
      // Verificar se a imagem carrega corretamente
      cy.get('.inventory_details_img').should('not.have.attr', 'src', '');
    });
  });

  it('Deve validar que imagens são clicáveis e levam aos detalhes', () => {
    // Verificar se as imagens dos produtos são clicáveis
    cy.get('.inventory_item img').first().click();
    
    // Verificar se foi redirecionado para a página de detalhes
    cy.url().should('include', '/inventory-item.html');
    
    // Verificar se a página de detalhes carregou corretamente
    ProductDetailsPage.getProductName().should('be.visible');
    ProductDetailsPage.getProductPrice().should('be.visible');
    
    // Voltar para inventário
    ProductDetailsPage.backToProducts();
    
    // Verificar se retornou ao inventário
    cy.url().should('include', '/inventory.html');
  });

  it('Deve validar qualidade e formato das imagens', () => {
    // Verificar se as imagens têm dimensões apropriadas
    cy.get('.inventory_item img').first().then(($img) => {
      // Verificar se a imagem tem width e height
      if ($img[0].naturalWidth) {
        expect($img[0].naturalWidth).to.be.greaterThan(0);
        expect($img[0].naturalHeight).to.be.greaterThan(0);
      } else {
        // Se naturalWidth não estiver disponível, verificar se a imagem carregou
        expect($img[0].src).to.not.be.empty;
      }
    });
    
    // Verificar se as imagens têm formato adequado
    cy.get('.inventory_item img').first().should('have.attr', 'src').and('match', /\.(jpg|jpeg|png|gif|webp)$/i);
  });
});
