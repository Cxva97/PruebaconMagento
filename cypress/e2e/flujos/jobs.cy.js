describe('Flujo completo de jobs', () => {
    beforeEach(() => {
        cy.visit('https://magento2demo.firebearstudio.com/admin_k1b5n8');
    });
    
    it('Agregar un job', () => {
        cy.login('demo', '1q2w3e4r5t');
        cy.get('[id="add"]').click();
        cy.get('input.admin__actions-switch-checkbox[name="is_active"]')
        .check({ force: true })
        .should('be.checked');

        cy.get('[data-index="title"]').type('nuevoJobCypress');
        cy.get('[name="frequency"]').select('None (manual run only)');
        cy.get('[name="cron_groups"]').select('firebear_importexport');
        cy.get('[name="language"]').select('English (United States) / English (United States)');
        cy.get('[data-index="settings"]').click();
        cy.get('[name="entity"]').select('Orders');

        cy.get('[name="behavior"]').select('Add/Update');
        cy.get('[name="validation_strategy"]').select('Stop on Error');
        cy.get('[name="allowed_error_count"]').type('10');
        cy.get('[name="_import_field_separator"]').type(' ');
        cy.get('[name="_import_multiple_value_separator"]').type(' ');
        cy.get('[name="category_levels_separator"]').type(' ');
        cy.get('[name="categories_separator"]').type(' ');
        cy.get('[name="_import_empty_attribute_value_constant"]').type(' ');
        cy.get('[name="type_file"]').select('CSV');
        cy.get('[name="import_source"]').select('File'); 
        cy.get('[name="file_path"]').type('media/importexport/m/a/mastertable.csv');
        cy.get('[data-index="check_button"]').click();

    });

    it('Editar un job', () => {
        const namejob = 'PruebaJobQA1768279416052';
        const newnamejob = 'Editado12';
        cy.login('demo', '1q2w3e4r5t');   
        cy.contains('tr',namejob)
        .within(()=>{
            cy.contains('Edit').click();
        })
        cy.get('input[name="title"]').clear()
        .type(newnamejob);
        cy.get('[data-index="check_button"]').click();
        cy.get('[data-ui-id="save-button"]').click();
    });


    it('Eliminar un job', () => {
        const namejob = 'Prueba-1766295588768-EDIT';
        cy.login('demo', '1q2w3e4r5t');
        cy.contains('tr',namejob)
        .within(()=>{
            cy.contains('Edit').click();
        })
        cy.get('[data-ui-id="delete-button"]').click();
        cy.get('.action-primary.action-accept').click();
    });



});