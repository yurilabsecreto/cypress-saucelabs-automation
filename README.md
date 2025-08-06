
# 🧪 SauceDemo Cypress Automation Framework

Framework de automação de testes E2E para o site [SauceDemo](https://www.saucedemo.com/) usando Cypress com Allure Report.

## 📋 Índice

- [Funcionalidades](#-funcionalidades)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Executando os Testes](#-executando-os-testes)
- [Relatórios](#-relatórios)
- [Cenários de Teste](#-cenários-de-teste)
- [Page Objects](#-page-objects)
- [Comandos Personalizados](#-comandos-personalizados)
- [Contribuição](#-contribuição)

## 🚀 Funcionalidades

### ✅ **Cenários de Teste Implementados**

#### **Cenário 1: Login**
- ✅ Login com credenciais válidas
- ✅ Login com credenciais inválidas
- ✅ Login com usuários bloqueados
- ✅ Validações de campos obrigatórios
- ✅ Testes de segurança (SQL Injection, XSS)

#### **Cenário 2: Ordenação de Produtos**
- ✅ Ordenação por preço (menor → maior)
- ✅ Ordenação por preço (maior → menor)
- ✅ Ordenação por nome (A-Z)
- ✅ Validação de detalhes após ordenação

#### **Cenário 3: Validação de Valores e Preços**
- ✅ Validação de preços em diferentes produtos
- ✅ Formato de preços monetários
- ✅ Consistência entre inventário e detalhes

#### **Cenário 4: Validação de Imagens**
- ✅ Carregamento de imagens dos produtos
- ✅ Imagens na página de detalhes
- ✅ Navegação clicável
- ✅ Qualidade e formato das imagens

#### **Cenário 5: Detalhes do Produto**
- ✅ Navegação para detalhes do produto
- ✅ Adição ao carrinho
- ✅ Remoção do carrinho

#### **Cenário 6: Remoção de Itens**
- ✅ Remoção de produtos do carrinho
- ✅ Validação de diferentes tipos de itens no checkout
- ✅ Cenários extremos de remoção e inserção

### 🛠️ **Tecnologias Utilizadas**

- **Cypress 14.3.3** - Framework de automação
- **Allure Report** - Geração de relatórios
- **Page Object Model** - Padrão de design
- **JavaScript ES6+** - Linguagem de programação

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Git

## ⚙️ Instalação

1. **Clone o repositório:**
```bash
git clone <url-do-repositorio>
cd sauce-cy
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Verifique a instalação:**
```bash
npx cypress verify
```

## 📁 Estrutura do Projeto

```
sauce-cy/
├── cypress/
│   ├── e2e/
│   │   └── specs/
│   │       ├── 01-login.cy.js
│   │       ├── 02-product-sorting.cy.js
│   │       ├── 03-add-multiple-items.cy.js
│   │       ├── 04-remove-item-inventory.cy.js
│   │       ├── 05-product-details.cy.js
│   │       ├── 06-checkout-complete.cy.js
│   │       ├── 07-checkout-validation.cy.js
│   │       ├── 08-sidebar-menu.cy.js
│   │       ├── 09-reset-app-state.cy.js
│   │       └── 10-logout.cy.js
│   ├── fixtures/
│   │   ├── products.json
│   │   └── user-data.json
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   ├── ProductDetailsPage.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── allure-results/
├── allure-report/
├── cypress.config.js
├── package.json
└── README.md
```

## 🧪 Executando os Testes

### **Comandos Básicos**

```bash
# Executar todos os testes
npm test

# Abrir Cypress em modo interativo
npm run open

# Executar testes em modo headed (com navegador visível)
npm run test:headed

# Executar testes em navegadores específicos
npm run test:chrome
npm run test:firefox
```

### **Comandos com Relatórios**

```bash
# Executar testes e gerar relatório Allure
npm run test:report

# Executar testes headed e gerar relatório
npm run test:report:headed

# Apenas gerar relatório (após executar testes)
npm run allure:generate

# Abrir relatório no navegador
npm run allure:open

# Servir relatório localmente
npm run allure:serve
```

### **Executar Testes Específicos**

```bash
# Executar um arquivo específico
npx cypress run --spec "cypress/e2e/specs/01-login.cy.js"

# Executar múltiplos arquivos
npx cypress run --spec "cypress/e2e/specs/01-login.cy.js,cypress/e2e/specs/02-product-sorting.cy.js"
```

## 📊 Relatórios

### **Allure Report**

O framework está configurado para gerar relatórios detalhados usando Allure Report.

**Para gerar e visualizar relatórios:**

```bash
# Executar testes e gerar relatório completo
npm run test:report

# Ou executar passos separadamente:
npm run test:allure          # Executar testes
npm run allure:generate      # Gerar relatório
npm run allure:open          # Abrir relatório
```

**Recursos do Relatório:**
- 📈 Gráficos de execução
- 📋 Detalhes dos testes
- 🖼️ Screenshots de falhas
- ⏱️ Tempo de execução
- 📊 Métricas de performance

## 🎯 Cenários de Teste

### **Cenário 1: Login (01-login.cy.js)**
- **Cenários Positivos:**
  - Login com usuário standard_user
  - Login usando comando personalizado
- **Cenários Negativos:**
  - Login com usuário inexistente
  - Login com senha incorreta
  - Login com campos vazios
  - Login com usuário bloqueado
  - Testes de segurança (SQL Injection, XSS)

### **Cenário 2: Ordenação de Produtos (02-product-sorting.cy.js)**
- Ordenação por preço (menor → maior)
- Ordenação por preço (maior → menor)
- Ordenação por nome (A-Z)
- Ordenação por nome (Z-A)

### **Cenário 3: Adição de Múltiplos Itens (03-add-multiple-items.cy.js)**
- Adicionar múltiplos produtos ao carrinho
- Verificar contador do carrinho
- Validação de produtos no carrinho

### **Cenário 4: Remoção de Itens (04-remove-item-inventory.cy.js)**
- Remoção de produtos do carrinho
- Validação de diferentes tipos de itens no checkout
- Cenários extremos de remoção e inserção

### **Cenário 5: Detalhes do Produto (05-product-details.cy.js)**
- Navegação para detalhes do produto
- Validação de ordenação, valores e imagens
- Adição e remoção de produtos

### **Cenário 6: Checkout Completo (06-checkout-complete.cy.js)**
- Processo completo de checkout
- Preenchimento de informações
- Finalização da compra

### **Cenário 7: Validação de Checkout (07-checkout-validation.cy.js)**
- Validações de campos obrigatórios
- Validações de formato de dados
- Tratamento de erros

### **Cenário 8: Menu Lateral (08-sidebar-menu.cy.js)**
- Navegação pelo menu lateral
- Funcionalidades do menu

### **Cenário 9: Reset do Estado (09-reset-app-state.cy.js)**
- Reset do estado da aplicação
- Limpeza de dados

### **Cenário 10: Logout (10-logout.cy.js)**
- Processo de logout
- Validação de logout

## 🏗️ Page Objects

O projeto utiliza o padrão Page Object Model para melhor organização e manutenibilidade.

### **LoginPage.js**
```javascript
// Métodos disponíveis:
LoginPage.visit()                    // Acessar página de login
LoginPage.login(username, password)  // Fazer login
LoginPage.verifyErrorMessage()       // Verificar mensagens de erro
```

### **InventoryPage.js**
```javascript
// Métodos disponíveis:
InventoryPage.sortProductsBy()       // Ordenar produtos
InventoryPage.addProductToCart()     // Adicionar produto ao carrinho
InventoryPage.removeProductFromCart() // Remover produto do carrinho
InventoryPage.openProductDetails()   // Abrir detalhes do produto
```

### **ProductDetailsPage.js**
```javascript
// Métodos disponíveis:
ProductDetailsPage.addToCart()       // Adicionar ao carrinho
ProductDetailsPage.removeFromCart()  // Remover do carrinho
ProductDetailsPage.verifyProductDetails() // Verificar detalhes
```

### **CartPage.js**
```javascript
// Métodos disponíveis:
CartPage.checkout()                  // Ir para checkout
CartPage.removeItem()               // Remover item
CartPage.verifyItemInCart()         // Verificar item no carrinho
```

### **CheckoutPage.js**
```javascript
// Métodos disponíveis:
CheckoutPage.fillInformation()       // Preencher informações
CheckoutPage.continue()             // Continuar checkout
CheckoutPage.finish()               // Finalizar compra
```

## 🔧 Comandos Personalizados

O framework inclui comandos personalizados para facilitar os testes:

```javascript
// Login
cy.loginAsStandardUser()

// Carrinho
cy.addProductToCart(productName)
cy.removeProductFromCart(productName)
cy.openCart()

// Checkout
cy.fillCheckoutInfo(firstName, lastName, postalCode)
cy.completeCheckout()

// Menu
cy.openMenu()

// Ordenação
cy.sortProducts(sortOption)
```

## 📝 Dados de Teste

### **user-data.json**
```json
{
  "standardUser": {
    "username": "standard_user",
    "password": "secret_sauce"
  },
  "lockedOutUser": {
    "username": "locked_out_user",
    "password": "secret_sauce"
  }
}
```

### **products.json**
```json
{
  "products": [
    {
      "name": "Sauce Labs Backpack",
      "price": 29.99,
      "description": "carry.allTheThings() with the sleek..."
    }
  ]
}
```

## 🐛 Troubleshooting

### **Problemas Comuns**

1. **Erro de certificado SSL:**
   - Ignore os avisos de certificado no console
   - Não afeta a execução dos testes

2. **Timeout em elementos:**
   - Verifique se o site está carregando corretamente
   - Aumente o timeout se necessário

3. **Falhas intermitentes:**
   - Execute os testes múltiplas vezes
   - Verifique a conectividade com a internet

### **Logs e Debug**

```bash
# Executar com logs detalhados
DEBUG=cypress:* npm test

# Executar um teste específico com debug
npx cypress run --spec "cypress/e2e/specs/01-login.cy.js" --headed
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no repositório
- Consulte a documentação do Cypress: https://docs.cypress.io/
- Consulte a documentação do Allure: https://docs.qameta.io/allure/

---

**Desenvolvido com ❤️ usando Cypress e Allure Report**
