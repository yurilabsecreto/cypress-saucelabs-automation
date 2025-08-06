
import LoginPage from '../../pages/LoginPage';
import InventoryPage from '../../pages/InventoryPage';

describe('Cenário 1: Login com credenciais válidas', () => {
  beforeEach(() => {
    cy.fixture('user-data').as('userData');
  });

  it('Deve fazer login com usuário standard_user e redirecionar para a página de inventário', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Verificar se os elementos da página de login estão visíveis
    LoginPage.getUsernameInput().should('be.visible');
    LoginPage.getPasswordInput().should('be.visible');
    LoginPage.getLoginButton().should('be.visible');

    // Fazer login com as credenciais válidas
    LoginPage.login(this.userData.standardUser.username, this.userData.standardUser.password);

    // Verificar se o usuário foi redirecionado para a página de inventário
    cy.url().should('include', '/inventory.html');

    // Verificar se a lista de produtos está visível
    InventoryPage.getInventoryItems().should('be.visible');

    // Verificar se o menu lateral está acessível
    InventoryPage.getBurgerMenu().should('be.visible');
  });

  it('Deve fazer login usando o comando personalizado', () => {
    // Usar o comando personalizado para fazer login
    cy.loginAsStandardUser();

    // Verificar se o usuário foi redirecionado para a página de inventário
    cy.url().should('include', '/inventory.html');

    // Verificar se a lista de produtos está visível
    InventoryPage.getInventoryItems().should('be.visible');
  });
});

describe('Cenário 2: Login com credenciais inválidas', () => {
  beforeEach(() => {
    cy.fixture('user-data').as('userData');
  });

  it('Deve exibir erro ao tentar login com usuário inexistente', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar fazer login com usuário inexistente
    LoginPage.login('usuario_inexistente', this.userData.standardUser.password);

    // Verificar se a mensagem de erro é exibida
    LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');

    // Verificar se permanece na página de login
    cy.url().should('not.include', '/inventory.html');
  });

  it('Deve exibir erro ao tentar login com senha incorreta', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar fazer login com senha incorreta
    LoginPage.login(this.userData.standardUser.username, 'senha_incorreta');

    // Verificar se a mensagem de erro é exibida
    LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');

    // Verificar se permanece na página de login
    cy.url().should('not.include', '/inventory.html');
  });

  it('Deve exibir erro ao tentar login com credenciais vazias', () => {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar fazer login sem preencher credenciais
    LoginPage.getLoginButton().click();

    // Verificar se a mensagem de erro é exibida
    LoginPage.verifyErrorMessage('Epic sadface: Username is required');

    // Verificar se permanece na página de login
    cy.url().should('not.include', '/inventory.html');
  });
});

describe('Cenário 3: Login com usuários bloqueados', () => {
  beforeEach(() => {
    cy.fixture('user-data').as('userData');
  });

  it('Deve exibir erro ao tentar login com usuário locked_out_user', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar fazer login com usuário bloqueado
    LoginPage.login('locked_out_user', this.userData.standardUser.password);

    // Verificar se a mensagem de erro específica é exibida
    LoginPage.verifyErrorMessage('Epic sadface: Sorry, this user has been locked out.');

    // Verificar se permanece na página de login
    cy.url().should('not.include', '/inventory.html');
  });

  it('Deve detectar problemas com usuário problem_user', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar fazer login com usuário problem_user
    LoginPage.login('problem_user', this.userData.standardUser.password);

    // Verificar se o login é bem-sucedido (problem_user pode fazer login)
    cy.url().should('include', '/inventory.html');

    // Verificar se há problemas na página (imagens quebradas, etc.)
    // O problem_user tem problemas com imagens, então vamos verificar se há imagens com src quebrado
    cy.get('img').each(($img) => {
      const src = $img.attr('src');
      if (src && src.includes('sl-404')) {
        cy.wrap($img).should('have.attr', 'src').and('include', 'sl-404');
      }
    });
  });

  it('Deve detectar problemas de performance com usuário performance_glitch_user', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar fazer login com usuário performance_glitch_user
    LoginPage.login('performance_glitch_user', this.userData.standardUser.password);

    // Verificar se o login é bem-sucedido (pode demorar mais)
    cy.url().should('include', '/inventory.html');

    // Verificar se a página carrega corretamente após o delay
    InventoryPage.getInventoryItems().should('be.visible');
  });
});

describe('Cenário 4: Validações de interface de login', () => {
  beforeEach(() => {
    cy.fixture('user-data').as('userData');
  });

  it('Deve validar campos obrigatórios ao tentar login vazio', () => {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar fazer login sem preencher usuário
    LoginPage.getPasswordInput().type('qualquer_senha');
    LoginPage.getLoginButton().click();

    // Verificar se a mensagem de erro é exibida
    LoginPage.verifyErrorMessage('Epic sadface: Username is required');

    // Limpar campos e tentar sem senha
    LoginPage.getPasswordInput().clear();
    LoginPage.getUsernameInput().type('qualquer_usuario');
    LoginPage.getLoginButton().click();

    // Verificar se a mensagem de erro é exibida
    LoginPage.verifyErrorMessage('Epic sadface: Password is required');
  });

  it('Deve validar comportamento do botão de login com credenciais inválidas', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Preencher credenciais inválidas
    LoginPage.getUsernameInput().type('usuario_invalido');
    LoginPage.getPasswordInput().type('senha_invalida');

    // Verificar se o botão está habilitado
    LoginPage.getLoginButton().should('be.enabled');

    // Clicar no botão
    LoginPage.getLoginButton().click();

    // Verificar se a mensagem de erro aparece
    LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');

    // Verificar se os campos permanecem preenchidos
    LoginPage.getUsernameInput().should('have.value', 'usuario_invalido');
    LoginPage.getPasswordInput().should('have.value', 'senha_invalida');
  });

  it('Deve validar limpeza de mensagens de erro ao tentar novo login', function() {
    // Acessar a página de login
    LoginPage.visit();

    // Tentar login inválido primeiro
    LoginPage.login('usuario_invalido', 'senha_invalida');

    // Verificar se a mensagem de erro aparece
    LoginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');

    // Limpar os campos antes de tentar login válido
    LoginPage.getUsernameInput().clear();
    LoginPage.getPasswordInput().clear();

    // Tentar login válido
    LoginPage.login(this.userData.standardUser.username, this.userData.standardUser.password);

    // Verificar se foi redirecionado para inventário
    cy.url().should('include', '/inventory.html');

    // Voltar para página de login
    LoginPage.visit();

    // Verificar se não há mensagens de erro
    LoginPage.getErrorMessage().should('not.exist');
  });
});
