describe('Flujo completo de customers', () => {
    beforeEach(() => {
        cy.visit('https://magento2demo.firebearstudio.com/admin_k1b5n8');
    });
    it('Crear un costumer', () => {
        cy.login('demo', '1q2w3e4r5t');
        const productName = '7/8 Shaft 15.25 Oal';
        const sku = '257341S-FRDKWWE';
        const price = '40.50';
        const urlKey = '7-8-shaft-15-25-oal-11-travel-short-icon-vehicle-dynamics';
        
        cy.get('[data-ui-id="menu-magento-catalog-catalog"]')
        .trigger('mouseover'); //click manualmente en el menu customer
        cy.get('[data-ui-id="menu-magento-catalog-catalog-products"]')
        .should('be.visible')
        .contains('Products')
        .click();
        cy.contains('button', 'Add Product')
        .should('be.visible')
        .click({ force: true });
        cy.get('input[name="product[name]"]').type(productName);
        cy.get('input[name="product[sku]"]').type(sku);
        cy.get('input[name="product[price]"]').type(price);
        cy.get('[data-index="gallery"]').click();

        cy.get('[data-index="gallery"]')
        .find('input[type="file"]')
        .first()
        .selectFile('cypress/fixtures/pen.jpeg', { force: true });

        cy.get('[data-ui-id="save-button"]').click();
        cy.get('.message').should('be.visible');
    });
    
});