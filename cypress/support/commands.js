Cypress.Commands.add('login', (email, password) => { 
    cy.get('[id="username"]').type(email);
    cy.get('[id="login"]').type(password);
    cy.get('.action-login.action-primary').click();
})