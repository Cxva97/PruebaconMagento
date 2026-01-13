describe('Flujo de login', () => {
  beforeEach(() => {
    cy.visit('https://magento2demo.firebearstudio.com/admin_k1b5n8')
  })

  it('Login Exitoso', () => {
    cy.login('demo', '1q2w3e4r5t');
  })
})
