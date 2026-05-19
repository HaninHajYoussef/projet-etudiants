describe('Gestion des étudiants', () => {
  it('affiche la liste des étudiants', () => {
    cy.visit('http://localhost:3000/etudiants');
    cy.get('table').should('be.visible');
    cy.get('tbody tr').should('have.length.greaterThan', 0);
  });

  it('navigue vers le formulaire de création', () => {
    cy.visit('http://localhost:3000/etudiants');
    cy.contains('Nouvel étudiant').click();
    cy.url().should('include', '/etudiants/nouveau');
    cy.get('form').should('be.visible');
  });

  it('crée un nouvel étudiant', () => {
    cy.visit('http://localhost:3000/etudiants/nouveau');
    cy.get('input[type="text"]').first().type('Alice Martin');
    cy.get('input[type="text"]').eq(1).type('12345678');
    cy.get('input[type="email"]').type('alice@test.com');
    cy.get('input[type="date"]').type('2002-05-10');
    cy.get('input[type="number"]').clear().type('2021');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/etudiants');
    cy.contains('Alice Martin').should('be.visible');
  });
});
