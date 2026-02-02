describe('Login tests - SauceDemo', () => {

it('Successful login with valid credentials', () => {
  cy.login()
  cy.url().should('include', '/inventory.html')
})




  it('Login fails with invalid credentials', () => {
  cy.visit('https://www.saucedemo.com/')

  cy.get('#user-name').type('wrong_user')
  cy.get('#password').type('wrong_password')
  cy.get('#login-button').click()

  cy.get('[data-test="error"]').should('be.visible')
})




})
