
class LoginPage {
  // Elements
  getUsernameInput() {
    return cy.get('[data-test="username"]');
  }

  getPasswordInput() {
    return cy.get('[data-test="password"]');
  }

  getLoginButton() {
    return cy.get('[data-test="login-button"]');
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]');
  }

  // Actions
  visit() {
    cy.visit('/');
    return this;
  }

  login(username, password) {
    this.getUsernameInput().type(username);
    this.getPasswordInput().type(password);
    this.getLoginButton().click();
    return this;
  }

  loginAsStandardUser() {
    return this.login(Cypress.env('username'), Cypress.env('password'));
  }

  verifyErrorMessage(message) {
    this.getErrorMessage().should('be.visible').and('contain', message);
    return this;
  }
}

export default new LoginPage();
