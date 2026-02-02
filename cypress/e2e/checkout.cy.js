describe('Checkout flow - SauceDemo', () => {

   beforeEach(() => {
   cy.login()
 })


  it('Complete purchase successfully', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_link').click()

    cy.get('[data-test="checkout"]').click()

    cy.get('[data-test="firstName"]').type('Kasia')
    cy.get('[data-test="lastName"]').type('Test')
    cy.get('[data-test="postalCode"]').type('00-001')
    cy.get('[data-test="continue"]').click()

    cy.get('[data-test="finish"]').click()

    cy.get('.complete-header')
      .should('contain', 'Thank you for your order')
  })

})
