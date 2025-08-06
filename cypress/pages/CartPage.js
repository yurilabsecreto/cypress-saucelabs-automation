
class CartPage {
  // Elements
  getCartItems() {
    return cy.get('.cart_item');
  }

  getCartItemByName(name) {
    return cy.contains('.inventory_item_name', name).parents('.cart_item');
  }

  getCheckoutButton() {
    return cy.get('[data-test="checkout"]');
  }

  getContinueShoppingButton() {
    return cy.get('[data-test="continue-shopping"]');
  }

  getRemoveButton(productName) {
    if (productName) {
      return this.getCartItemByName(productName).find('[data-test*="remove"]');
    }
    return cy.get('[data-test*="remove"]');
  }

  // Actions
  visit() {
    cy.visit('/cart.html');
    return this;
  }

  checkout() {
    this.getCheckoutButton().click();
    return this;
  }

  continueShopping() {
    this.getContinueShoppingButton().click();
    return this;
  }

  removeItem(productName) {
    this.getRemoveButton(productName).click();
    return this;
  }

  verifyItemInCart(productName) {
    cy.contains('.inventory_item_name', productName).should('be.visible');
    return this;
  }

  verifyCartItemCount(count) {
    this.getCartItems().should('have.length', count);
    return this;
  }
}

export default new CartPage();
