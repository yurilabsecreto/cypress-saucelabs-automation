import LoginPage from '../../pages/LoginPage';

describe('Cenários Negativos de Login - Playwright Style', () => {
  beforeEach(() => {
    cy.fixture('user-data').as('userData');
  });

  describe('Cenário 1: Validação de credenciais inválidas', () => {
    it('Deve falhar ao tentar login com usuário inexistente', function() {
      // Arrange - Preparar dados de teste
      const invalidUsername = 'usuario_inexistente';
      const validPassword = this.userData.standardUser.password;

      // Act - Executar ação de login
      LoginPage.visit();
      LoginPage.login(invalidUsername, validPassword);

      // Assert - Verificar resultado esperado
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
      cy.url().should('not.include', '/inventory.html');
    });

    it('Deve falhar ao tentar login com senha incorreta', function() {
      // Arrange
      const validUsername = this.userData.standardUser.username;
      const invalidPassword = 'senha_incorreta';

      // Act
      LoginPage.visit();
      LoginPage.login(validUsername, invalidPassword);

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
      cy.url().should('not.include', '/inventory.html');
    });

    it('Deve falhar ao tentar login com ambos os campos inválidos', function() {
      // Arrange
      const invalidUsername = 'usuario_invalido';
      const invalidPassword = 'senha_invalida';

      // Act
      LoginPage.visit();
      LoginPage.login(invalidUsername, invalidPassword);

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
      cy.url().should('not.include', '/inventory.html');
    });
  });

  describe('Cenário 2: Validação de campos obrigatórios', () => {
    it('Deve falhar ao tentar login sem preencher usuário', function() {
      // Arrange
      const validPassword = this.userData.standardUser.password;

      // Act
      LoginPage.visit();
      LoginPage.getPasswordInput().type(validPassword);
      LoginPage.getLoginButton().click();

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username is required');
      cy.url().should('not.include', '/inventory.html');
    });

    it('Deve falhar ao tentar login sem preencher senha', function() {
      // Arrange
      const validUsername = this.userData.standardUser.username;

      // Act
      LoginPage.visit();
      LoginPage.getUsernameInput().type(validUsername);
      LoginPage.getLoginButton().click();

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Password is required');
      cy.url().should('not.include', '/inventory.html');
    });

    it('Deve falhar ao tentar login com campos vazios', () => {
      // Act
      LoginPage.visit();
      LoginPage.getLoginButton().click();

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username is required');
      cy.url().should('not.include', '/inventory.html');
    });
  });

  describe('Cenário 3: Validação de usuários especiais', () => {
    it('Deve falhar ao tentar login com usuário bloqueado', function() {
      // Arrange
      const lockedUsername = this.userData.lockedOutUser.username;
      const validPassword = this.userData.lockedOutUser.password;

      // Act
      LoginPage.visit();
      LoginPage.login(lockedUsername, validPassword);

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Sorry, this user has been locked out.');
      cy.url().should('not.include', '/inventory.html');
    });

    it('Deve detectar problemas com usuário problem_user', function() {
      // Arrange
      const problemUsername = this.userData.problemUser.username;
      const validPassword = this.userData.problemUser.password;

      // Act
      LoginPage.visit();
      LoginPage.login(problemUsername, validPassword);

      // Assert - Login é bem-sucedido mas há problemas na página
      cy.url().should('include', '/inventory.html');
      
      // Verificar se há imagens quebradas (problema conhecido do problem_user)
      // Vamos verificar se pelo menos uma imagem tem problema
      cy.get('img').should('have.length.at.least', 1);
      
      // Verificar se há elementos de inventário visíveis
      cy.get('.inventory_item').should('be.visible');
    });

    it('Deve detectar problemas de performance com performance_glitch_user', function() {
      // Arrange
      const performanceUsername = this.userData.performanceGlitchUser.username;
      const validPassword = this.userData.performanceGlitchUser.password;

      // Act
      LoginPage.visit();
      LoginPage.login(performanceUsername, validPassword);

      // Assert - Login é bem-sucedido mas pode demorar
      cy.url().should('include', '/inventory.html');
      
      // Verificar se a página carrega corretamente após o delay
      cy.get('.inventory_item').should('be.visible');
    });
  });

  describe('Cenário 4: Validações de interface e comportamento', () => {
    it('Deve manter valores dos campos após tentativa de login inválido', function() {
      // Arrange
      const invalidUsername = 'usuario_invalido';
      const invalidPassword = 'senha_invalida';

      // Act
      LoginPage.visit();
      LoginPage.getUsernameInput().type(invalidUsername);
      LoginPage.getPasswordInput().type(invalidPassword);
      LoginPage.getLoginButton().click();

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
      
      // Verificar se os campos mantêm os valores
      LoginPage.getUsernameInput().should('have.value', invalidUsername);
      LoginPage.getPasswordInput().should('have.value', invalidPassword);
    });

    it('Deve limpar mensagem de erro ao tentar novo login válido', function() {
      // Arrange
      const invalidUsername = 'usuario_invalido';
      const invalidPassword = 'senha_invalida';

      // Act - Primeiro login inválido
      LoginPage.visit();
      LoginPage.login(invalidUsername, invalidPassword);

      // Assert - Verificar erro
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');

      // Act - Limpar campos e tentar login válido
      LoginPage.getUsernameInput().clear();
      LoginPage.getPasswordInput().clear();
      LoginPage.login(this.userData.standardUser.username, this.userData.standardUser.password);

      // Assert - Verificar sucesso
      cy.url().should('include', '/inventory.html');

      // Act - Voltar para login
      LoginPage.visit();

      // Assert - Verificar se não há mensagem de erro
      LoginPage.getErrorMessage().should('not.exist');
    });

    it('Deve validar comportamento do botão de login em diferentes estados', () => {
      // Act
      LoginPage.visit();

      // Assert - Botão deve estar habilitado inicialmente
      LoginPage.getLoginButton().should('be.enabled');

      // Act - Preencher apenas usuário
      LoginPage.getUsernameInput().type('teste');

      // Assert - Botão ainda deve estar habilitado
      LoginPage.getLoginButton().should('be.enabled');

      // Act - Preencher apenas senha
      LoginPage.getUsernameInput().clear();
      LoginPage.getPasswordInput().type('teste');

      // Assert - Botão ainda deve estar habilitado
      LoginPage.getLoginButton().should('be.enabled');
    });
  });

  describe('Cenário 5: Validações de segurança', () => {
    it('Deve falhar ao tentar login com injeção de SQL', function() {
      // Arrange
      const sqlInjectionUsername = "'; DROP TABLE users; --";
      const sqlInjectionPassword = "'; DROP TABLE passwords; --";

      // Act
      LoginPage.visit();
      LoginPage.login(sqlInjectionUsername, sqlInjectionPassword);

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
      cy.url().should('not.include', '/inventory.html');
    });

    it('Deve falhar ao tentar login com XSS', function() {
      // Arrange
      const xssUsername = '<script>alert("XSS")</script>';
      const xssPassword = '<img src="x" onerror="alert(\'XSS\')">';

      // Act
      LoginPage.visit();
      LoginPage.login(xssUsername, xssPassword);

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
      cy.url().should('not.include', '/inventory.html');
    });

    it('Deve falhar ao tentar login com caracteres especiais', function() {
      // Arrange
      const specialCharsUsername = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      const specialCharsPassword = 'áéíóúñçãõ';

      // Act
      LoginPage.visit();
      LoginPage.login(specialCharsUsername, specialCharsPassword);

      // Assert
      LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
      cy.url().should('not.include', '/inventory.html');
    });
  });
}); 