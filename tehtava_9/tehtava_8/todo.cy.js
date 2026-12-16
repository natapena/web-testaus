/* global describe, beforeEach, it, cy*/

describe('Todo sovelluksen e2e testit', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('/');
  });

  it('näyttää tyhjän tilan viestin alussa', () => {
    cy.get('#empty-state')
      .should('be.visible')
      .and('contain', 'No tasks yet. Add your first task above.');
  });

  it('luo uuden tehtävän ja näyttää sen listassa', () => {
    cy.get('#topic').type('Kirjoita testaussuunnitelma');
    cy.get('#priority').select('high');
    cy.get('#status').select('in-progress');
    cy.get('#description').type('Testaa perustoiminnot selaimessa');
    cy.get('#save-btn').click();

    cy.get('#empty-state').should('not.be.visible');
    cy.get('#task-list')
      .should('contain', 'Kirjoita testaussuunnitelma')
      .and('contain', 'Testaa perustoiminnot selaimessa')
      .and('contain', 'High')
      .and('contain', 'In progress');
  });

  it('säilyttää tehtävän sivun uudelleenlatauksen jälkeen', () => {
    cy.get('#topic').type('Pysyvä tehtävä');
    cy.get('#description').type('Tämän pitää säilyä reloadin jälkeen');
    cy.get('#save-btn').click();

    cy.get('#task-list').should('contain', 'Pysyvä tehtävä');

    cy.reload();

    cy.get('#task-list')
      .should('contain', 'Pysyvä tehtävä')
      .and('contain', 'Tämän pitää säilyä reloadin jälkeen');
  });
  it('muokkaa olemassa olevaa tehtävää', () => {
    cy.get('#topic').type('Alkuperäinen otsikko');
    cy.get('#description').type('Vanha kuvaus');
    cy.get('#save-btn').click();

    cy.get('#task-list')
      .contains('.task', 'Alkuperäinen otsikko')
      .within(() => {
        cy.get('button[data-action="edit"]').click();
      });

    cy.get('#form-title').should('contain', 'Edit Task');
    cy.get('#topic').clear().type('Päivitetty otsikko');
    cy.get('#description').clear().type('Uusi kuvaus');
    cy.get('#save-btn').click();

    cy.get('#task-list')
      .should('contain', 'Päivitetty otsikko')
      .and('contain', 'Uusi kuvaus')
      .and('not.contain', 'Alkuperäinen otsikko');
  });

  it('merkkaa tehtävän valmiiksi ja takaisin keskeneräiseksi', () => {
    cy.get('#topic').type('Valmistuva tehtävä');
    cy.get('#save-btn').click();

    cy.get('#task-list')
      .contains('.task', 'Valmistuva tehtävä')
      .within(() => {
        cy.get('button[data-action="complete"]').click();
      });

    cy.get('#task-list')
      .contains('.task', 'Valmistuva tehtävä')
      .should('have.class', 'done')
      .and('contain', 'Undo');

    cy.get('#task-list')
      .contains('.task', 'Valmistuva tehtävä')
      .within(() => {
        cy.get('button[data-action="complete"]').click();
      });

    cy.get('#task-list')
      .contains('.task', 'Valmistuva tehtävä')
      .should('not.have.class', 'done')
      .and('contain', 'Complete');
  });

  it('poistaa tehtävän listalta', () => {
    cy.get('#topic').type('Poistettava tehtävä');
    cy.get('#save-btn').click();
    cy.get('#task-list').should('contain', 'Poistettava tehtävä');

    cy.on('window:confirm', () => true);

    cy.get('#task-list')
      .contains('.task', 'Poistettava tehtävä')
      .within(() => {
        cy.get('button[data-action="delete"]').click();
      });

    cy.get('#task-list').should('not.contain', 'Poistettava tehtävä');
    cy.get('#empty-state').should('be.visible');
  });

  it('suodattaa tehtävät prioriteetin mukaan ja palauttaa kaikki all napilla', () => {
    //luodaan kolme eri prioriteetti tehtävää
    cy.get('#topic').type('Siivoa vessa');
    cy.get('#priority').select('low');
    cy.get('#save-btn').click();

    cy.get('#topic').type('Tee Heikin tehtävät');
    cy.get('#priority').select('medium');
    cy.get('#save-btn').click();

    cy.get('#topic').type('Tee kurssivalinnat');
    cy.get('#priority').select('high');
    cy.get('#save-btn').click();

    //suodatus high
    cy.get('.filter-btn[data-priority="high"]').click();
    cy.get('#task-list')
      .should('contain', 'Tee kurssivalinnat')
      .and('not.contain', 'Siivoa vessa')
      .and('not.contain', 'Tee Heikin tehtävät');

    //suodatus low
    cy.get('.filter-btn[data-priority="low"]').click();
    cy.get('#task-list')
      .should('contain', 'Siivoa vessa')
      .and('not.contain', 'Tee kurssivalinnat')
      .and('not.contain', 'Tee Heikin tehtävät');

    //suodatus medium
    cy.get('.filter-btn[data-priority="medium"]').click();
    cy.get('#task-list')
      .should('contain', 'Tee Heikin tehtävät')
      .and('not.contain', 'Siivoa vessa')
      .and('not.contain', 'Tee kurssivalinnat');

    //suodatuksen poisto eli all
    cy.get('.filter-btn[data-priority="all"]').click();
    cy.get('#task-list')
      .should('contain', 'Siivoa vessa')
      .and('contain', 'Tee Heikin tehtävät')
      .and('contain', 'Tee kurssivalinnat');
  });
  it('näyttää tyhjän suodatustilan viestin jos valitulla prioriteetilla ei ole tehtäviä', () => {
    cy.get('#topic').type('Siivoa vessa');
    cy.get('#priority').select('low');
    cy.get('#save-btn').click();

    cy.get('.filter-btn[data-priority="high"]').click();

    cy.get('#empty-state')
      .should('be.visible')
      .and('contain', 'No high priority tasks found.');
  });
});
