
class CheckoutPage {
  // Elements
  getFirstNameInput() {
    return cy.get('[data-test="firstName"]');
  }

  getLastNameInput() {
    return cy.get('[data-test="lastName"]');
  }

  getPostalCodeInput() {
    return cy.get('[data-test="postalCode"]');
  }

  getContinueButton() {
    return cy.get('[data-test="continue"]');
  }

  getCancelButton() {
    return cy.get('[data-test="cancel"]');
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]');
  }

  getFinishButton() {
    return cy.get('[data-test="finish"]');
  }

  getCheckoutItems() {
    return cy.get('.cart_item');
  }

  getCheckoutItemByName(name) {
    return cy.contains('.inventory_item_name', name).parents('.cart_item');
  }

  getSubtotalLabel() {
    return cy.get('.summary_subtotal_label');
  }

  getTaxLabel() {
    return cy.get('.summary_tax_label');
  }

  getTotalLabel() {
    return cy.get('.summary_total_label');
  }

  getCompleteHeader() {
    return cy.get('.complete-header');
  }

  getCompleteText() {
    return cy.get('.complete-text');
  }

  getBackHomeButton() {
    return cy.get('[data-test="back-to-products"]');
  }

  // Actions
  visit() {
    cy.visit('/checkout-step-one.html');
    return this;
  }

  fillInformation(firstName, lastName, postalCode) {
    this.getFirstNameInput().type(firstName);
    this.getLastNameInput().type(lastName);
    this.getPostalCodeInput().type(postalCode);
    return this;
  }

  continue() {
    this.getContinueButton().click();
    return this;
  }

  cancel() {
    this.getCancelButton().click();
    return this;
  }

  finish() {
    this.getFinishButton().click();
    return this;
  }

  backHome() {
    this.getBackHomeButton().click();
    return this;
  }

  verifyErrorMessage(message) {
    this.getErrorMessage().should('be.visible').and('contain', message);
    return this;
  }

  verifyCheckoutComplete() {
    this.getCompleteHeader().should('be.visible').and('contain', 'Thank you for your order!');
    this.getCompleteText().should('be.visible');
    this.getBackHomeButton().should('be.visible');
    return this;
  }

  verifyItemInCheckout(productName) {
    cy.contains('.inventory_item_name', productName).should('be.visible');
    return this;
  }
}

export default new CheckoutPage();
