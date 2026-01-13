describe('Flujo completo de customers', () => {
    beforeEach(() => {
        cy.visit('https://magento2demo.firebearstudio.com/admin_k1b5n8');
    });
    it('Crear un costumer', () => {
        const prefix = 'Ms.';
        const first = 'Gabriela';
        const last = 'Arteaga';
        const suffix = 'Jr.';
        const email = 'gaby@test.com';
        const fullName = `${prefix} ${first} ${last} ${suffix}`;
        cy.login('demo', '1q2w3e4r5t');
        cy.get('[data-ui-id="menu-magento-customer-customer"]')
        .trigger('mouseover'); //click manualmente en el menu customer

        cy.get('[data-ui-id="menu-magento-customer-customer"] .submenu')
        .should('be.visible')
        .contains('All Customers')
        .click();

        cy.get('[title="Add New Customer"]').click();
        cy.get('input[name="customer[prefix]"]').type(prefix);
        cy.get('input[name="customer[firstname]"]').type(first);
        cy.get('input[name="customer[lastname]"]').type(last);
        cy.get('input[name="customer[suffix]"]').type(suffix);
        cy.get('input[name="customer[email]"]').type(email);
        cy.get('button[title="Save Customer"]').click();
        cy.contains('td',fullName).should('be.visible');
    });
    
});