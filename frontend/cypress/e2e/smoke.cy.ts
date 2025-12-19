describe('NauticalSports Smoke Test', () => {
    it('loads the homepage successfully', () => {
        cy.visit('/');
        cy.contains('Chase the Swell').should('be.visible');
        cy.get('a[href="/activities"]').should('exist');
    });

    it('navigates to activities page', () => {
        cy.visit('/activities');
        cy.contains('Available Adventures').should('be.visible');
    });
});
