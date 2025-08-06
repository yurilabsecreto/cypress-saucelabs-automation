
// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// -- Login Command --
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('[data-test="username"]').type(username);
  cy.get('[data-test="password"]').type(password);
  cy.get('[data-test="login-button"]').click();
  cy.url().should('include', '/inventory.html');
});

// -- Standard Login Command --
Cypress.Commands.add('loginAsStandardUser', () => {
  cy.login('standard_user', 'secret_sauce');
});

// -- Add Product to Cart Command --
Cypress.Commands.add('addProductToCart', (productName) => {
  if (productName) {
    cy.contains('.inventory_item_name', productName)
      .parents('.inventory_item')
      .find('[data-test*="add-to-cart"]')
      .click();
  } else {
    // Add first product if no name specified
    cy.get('[data-test*="add-to-cart"]').first().click();
  }
});

// -- Remove Product from Cart Command --
Cypress.Commands.add('removeProductFromCart', (productName) => {
  if (productName) {
    cy.contains('.inventory_item_name', productName)
      .parents('.inventory_item')
      .find('[data-test*="remove"]')
      .click();
  } else {
    // Remove first product if no name specified
    cy.get('[data-test*="remove"]').first().click();
  }
});

// -- Open Cart Command --
Cypress.Commands.add('openCart', () => {
  cy.get('.shopping_cart_link').click();
  cy.url().should('include', '/cart.html');
});

// -- Open Menu Command --
Cypress.Commands.add('openMenu', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('.bm-menu').should('be.visible');
});

// -- Fill Checkout Information Command --
Cypress.Commands.add('fillCheckoutInfo', (firstName, lastName, postalCode) => {
  cy.get('[data-test="firstName"]').type(firstName);
  cy.get('[data-test="lastName"]').type(lastName);
  cy.get('[data-test="postalCode"]').type(postalCode);
  cy.get('[data-test="continue"]').click();
});

// -- Complete Checkout Command --
Cypress.Commands.add('completeCheckout', () => {
  cy.get('[data-test="finish"]').click();
  cy.url().should('include', '/checkout-complete.html');
  cy.contains('Thank you for your order!').should('be.visible');
});

// -- Sort Products Command --
Cypress.Commands.add('sortProducts', (sortOption) => {
  cy.get('[data-test="product_sort_container"]').select(sortOption);
});

// -- Get Product Prices Command --
Cypress.Commands.add('getProductPrices', () => {
  return cy.get('.inventory_item_price').then($prices => {
    return Cypress._.map($prices, (el) => {
      return parseFloat(el.innerText.replace('$', ''));
    });
  });
});
