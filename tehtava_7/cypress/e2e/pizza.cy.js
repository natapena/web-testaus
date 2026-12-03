describe('Pizzan tilaus sivusto', () => {
  it('Täytetään yhteystiedot, valitaan pizza ja tarkistetaan loppusumma', () => {
    //menee sivulle ja oottaa hetkoisen pienen
    cy.visit('https://tiko.jamk.fi/~imjar/fronttiper/esimteht/pizza_anim/');
    cy.wait(2000);

    //keksitään tiedot nimi kenttään
    cy.get('input[id="nimi"]').type('Nata').should('have.value', 'Nata');
    cy.wait(1500);
    cy.get('input[id="puhelin"]')
      .type('0400545810')
      .should('have.value', '0400545810');
    cy.wait(1500);
    cy.get('input[id="sposti"]')
      .type('nata@esim.com')
      .should('have.value', 'nata@esim.com');
    cy.wait(1500);

    //valitsetaan halutut asiat
    cy.get('select').select('Mega');
    cy.wait(2000);
    cy.get('[id=Gluteeniton]').click();
    cy.wait(2000);
    cy.get('[id=Kinkku]').click();
    cy.wait(2000);
    cy.get('[id=Ananas]').click();
    cy.wait(2000);
    cy.get('[id=Sipuli]').click();

    //tarkistetaan, että hinta on oikee :)
    cy.get('p').contains('17.00').should('be.visible');
  });
});
