
class InventoryPage {
  // Elements
  getProductSortContainer() {
    return cy.get('select');
  }

  getInventoryItems() {
    return cy.get('.inventory_item');
  }

  getInventoryItemByName(name) {
    return cy.contains('.inventory_item_name', name).parents('.inventory_item');
  }

  getAddToCartButton(productName) {
    if (productName) {
      return this.getInventoryItemByName(productName).find('[data-test*="add-to-cart"]');
    }
    return cy.get('[data-test*="add-to-cart"]');
  }

  getRemoveButton(productName) {
    if (productName) {
      return this.getInventoryItemByName(productName).find('[data-test*="remove"]');
    }
    return cy.get('[data-test*="remove"]');
  }

  getProductPrices() {
    return cy.get('.inventory_item_price');
  }

  getProductNames() {
    return cy.get('.inventory_item_name');
  }

  getProductImages() {
    return cy.get('.inventory_item img');
  }

  getShoppingCartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  getShoppingCartLink() {
    return cy.get('.shopping_cart_link');
  }

  getBurgerMenu() {
    return cy.get('#react-burger-menu-btn');
  }

  getMenuItems() {
    return cy.get('.bm-menu-list');
  }

  // Actions
  visit() {
    cy.visit('/inventory.html');
    return this;
  }

  sortProductsBy(option) {
    this.getProductSortContainer().select(option);
    return this;
  }

  addProductToCart(productName) {
    this.getAddToCartButton(productName).click();
    return this;
  }

  removeProductFromCart(productName) {
    this.getRemoveButton(productName).click();
    return this;
  }

  openProductDetails(productName) {
    cy.contains('.inventory_item_name', productName).click();
    return this;
  }

  openCart() {
    this.getShoppingCartLink().click();
    return this;
  }

  openMenu() {
    this.getBurgerMenu().click();
    return this;
  }

  clickMenuOption(option) {
    cy.get('.bm-menu-list').contains(option).click();
    return this;
  }

  verifyProductsAreSortedByPriceLowToHigh() {
    return this.getProductPrices().then($prices => {
      const prices = Cypress._.map($prices, (el) => {
        return parseFloat(el.innerText.replace('$', ''));
      });
      
      const sortedPrices = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sortedPrices);
    });
  }

  verifyProductsAreSortedByPriceHighToLow() {
    return this.getProductPrices().then($prices => {
      const prices = Cypress._.map($prices, (el) => {
        return parseFloat(el.innerText.replace('$', ''));
      });
      
      const sortedPrices = [...prices].sort((a, b) => b - a);
      expect(prices).to.deep.equal(sortedPrices);
    });
  }

  verifyProductsAreSortedByNameAZ() {
    return this.getProductNames().then($names => {
      const names = Cypress._.map($names, (el) => {
        return el.innerText;
      });
      
      const sortedNames = [...names].sort();
      expect(names).to.deep.equal(sortedNames);
    });
  }

  verifyProductsAreSortedByNameZA() {
    return this.getProductNames().then($names => {
      const names = Cypress._.map($names, (el) => {
        return el.innerText;
      });
      
      const sortedNames = [...names].sort().reverse();
      expect(names).to.deep.equal(sortedNames);
    });
  }

  verifyAllProductImages() {
    this.getProductImages().each(($img) => {
      cy.wrap($img).should('have.attr', 'src');
      cy.wrap($img).should('be.visible');
      cy.wrap($img).should('have.attr', 'alt');
    });
    return this;
  }

  verifyAllProductPrices() {
    this.getProductPrices().each(($price) => {
      const priceText = $price.text();
      expect(priceText).to.match(/^\$\d+\.\d{2}$/);
      const priceValue = parseFloat(priceText.replace('$', ''));
      expect(priceValue).to.be.a('number');
      expect(priceValue).to.be.greaterThan(0);
    });
    return this;
  }

  verifyCartBadgeCount(count) {
    if (count > 0) {
      this.getShoppingCartBadge().should('be.visible').and('have.text', count.toString());
    } else {
      this.getShoppingCartBadge().should('not.exist');
    }
    return this;
  }
}

export default new InventoryPage();
