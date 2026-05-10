/// <reference types="cypress" />

describe('Angular App E2E', () => {

  it('visita la aplicación', () => {
    cy.visit('http://localhost:4200');
  });

  it('verifica que el título exista', () => {
    cy.visit('http://localhost:4200');
    cy.contains('Proyecto Angular');
  });

  it('puede hacer click en el botón del contador', () => {
    cy.visit('http://localhost:4200');

    cy.get('button').click();
    cy.contains('Clicks');
  });

});