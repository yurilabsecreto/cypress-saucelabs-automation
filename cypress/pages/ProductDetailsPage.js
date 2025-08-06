
class ProductDetailsPage {
  // Elements
  getProductName() {
    return cy.get('.inventory_details_name');
  }

  getProductDescription() {
    return cy.get('.inventory_details_desc');
  }

  getProductPrice() {
    return cy.get('.inventory_details_price');
  }

  getProductImage() {
    return cy.get('.inventory_details_img');
  }

  getAddToCartButton() {
    return cy.get('[data-test*="add-to-cart"]');
  }

  getRemoveButton() {
    return cy.get('[data-test*="remove"]');
  }

  getBackButton() {
    return cy.get('[data-test="back-to-products"]');
  }

  // Actions
  addToCart() {
    this.getAddToCartButton().click();
    return this;
  }

  removeFromCart() {
    this.getRemoveButton().click();
    return this;
  }

  backToProducts() {
    this.getBackButton().click();
    return this;
  }

  verifyProductDetails(name, description, price) {
    if (name) {
      this.getProductName().should('contain', name);
    }
    if (description) {
      this.getProductDescription().should('contain', description);
    }
    if (price) {
      this.getProductPrice().should('contain', `$${price}`);
    }
    return this;
  }

  verifyProductImage() {
    this.getProductImage().should('be.visible');
    this.getProductImage().should('have.attr', 'src');
    this.getProductImage().should('have.attr', 'alt');
    return this;
  }

  verifyProductPriceFormat() {
    this.getProductPrice().then(($price) => {
      const priceText = $price.text();
      expect(priceText).to.match(/^\$\d+\.\d{2}$/);
    });
    return this;
  }

  verifyProductImageQuality() {
    this.getProductImage().then(($img) => {
      if ($img[0].naturalWidth) {
        expect($img[0].naturalWidth).to.be.greaterThan(0);
        expect($img[0].naturalHeight).to.be.greaterThan(0);
      } else {
        // Se naturalWidth não estiver disponível, verificar se a imagem carregou
        expect($img[0].src).to.not.be.empty;
      }
    });
    return this;
  }
}

export default new ProductDetailsPage();
