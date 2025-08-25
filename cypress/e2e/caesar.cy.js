describe('Composant Chiffrement César', () => {
  beforeEach(() => {
    cy.visit('/caesar/index.html');
  });

  it('Automatise la complétion du formulaire', () => {
    cy.get('#message').type('abc');
    cy.get('#shift').clear().type('2');
  });

  it('Automatise la validation du formulaire', () => {
    cy.get('#message').type('abc');
    cy.get('#shift').clear().type('2');
    cy.get('button[type="submit"]').click();
  });

  it('Vérifie l\'affichage du bon résultat', () => {
    cy.get('#message').type('abc');
    cy.get('#shift').clear().type('2');
    cy.get('button[type="submit"]').click();
    cy.get('#result').should('contain', 'cde');
  });
});
