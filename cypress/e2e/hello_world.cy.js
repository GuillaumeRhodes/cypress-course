describe('Hello World', () => {
    it('displays the correct heading', () => {
        cy.visit('/pages/index.html');
        cy.get('h1').should('contain', 'Hello World !');
    });
});
