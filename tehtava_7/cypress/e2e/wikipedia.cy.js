describe('Wikipedia End-to-End Test', () => {
  it('hakee Jamkia, tarkistaa sivun, rullaa kampuksiin ja vaihtaa kieltä', () => {
    //menee suomenkieliselle wikipedian pääsivulle
    cy.visit('https://fi.wikipedia.org');
    cy.wait(2000);

    //ettii hakukentän, odottaa että se on näkyvissä ja kirjoittaa haun
    cy.get('#p-search > a').click();
    cy.get('input#searchInput').type('Jamk{enter}');

    //tarkistaa et ollaan oikeel sivul
    cy.url().should('include', 'Jyv%C3%A4skyl%C3%A4n_ammattikorkeakoulu');

    //menee kohtaan kampukset ja varmistaa näkyvyyden
    cy.get('section').contains('Kampukset').scrollIntoView();

    //oottaa 5 sekuntia
    cy.wait(5000);

    //vaihtaa kielen englanniksi
    cy.get('#p-lang-btn').click();
    cy.get('span > a').contains('English').click();

    //tarkistaa, että uus sivu on englanninkielisessä Wikipediassa oikea
    cy.origin('https://en.wikipedia.org', () => {
      cy.url().should('include', 'JAMK_University_of_Applied_Sciences');
    });
  });
});
