
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

describe('Cenário 7: Validação de campos obrigatórios no checkout', () => {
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
    
    // Abrir o carrinho
    InventoryPage.openCart();
    
    // Iniciar o checkout
    CartPage.checkout();
  });

  it('Deve validar campos obrigatórios na primeira etapa do checkout', () => {
    // Deixar todos os campos em branco e tentar continuar
    CheckoutPage.continue();
    
    // Verificar a mensagem de erro
    CheckoutPage.verifyErrorMessage('Error: First Name is required');
    
    // Preencher apenas o campo "First Name"
    CheckoutPage.getFirstNameInput().type('João');
    CheckoutPage.continue();
    
    // Verificar a mensagem de erro
    CheckoutPage.verifyErrorMessage('Error: Last Name is required');
    
    // Preencher o campo "Last Name"
    CheckoutPage.getLastNameInput().type('Silva');
    CheckoutPage.continue();
    
    // Verificar a mensagem de erro
    CheckoutPage.verifyErrorMessage('Error: Postal Code is required');
    
    // Preencher o campo "Postal Code"
    CheckoutPage.getPostalCodeInput().type('12345');
    CheckoutPage.continue();
    
    // Verificar se o usuário avançou para a próxima etapa
    cy.url().should('include', '/checkout-step-two.html');
  });

  it('Deve validar o preenchimento parcial dos campos', () => {
    // Testar diferentes combinações de campos preenchidos
    
    // Apenas First Name
    CheckoutPage.getFirstNameInput().type('João');
    CheckoutPage.continue();
    CheckoutPage.verifyErrorMessage('Error: Last Name is required');
    CheckoutPage.getFirstNameInput().clear();
    
    // Apenas Last Name
    CheckoutPage.getLastNameInput().type('Silva');
    CheckoutPage.continue();
    CheckoutPage.verifyErrorMessage('Error: First Name is required');
    CheckoutPage.getLastNameInput().clear();
    
    // Apenas Postal Code
    CheckoutPage.getPostalCodeInput().type('12345');
    CheckoutPage.continue();
    CheckoutPage.verifyErrorMessage('Error: First Name is required');
    CheckoutPage.getPostalCodeInput().clear();
    
    // First Name e Last Name, sem Postal Code
    CheckoutPage.getFirstNameInput().type('João');
    CheckoutPage.getLastNameInput().type('Silva');
    CheckoutPage.continue();
    CheckoutPage.verifyErrorMessage('Error: Postal Code is required');
  });
});
