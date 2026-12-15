import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // Vaihda tähän todellinen osoite ja portti, jossa ToDo-sovelluksesi pyörii
    baseUrl: 'http://localhost:5173',
    specPattern: 'tehtava_8/**/*.cy.js',
    supportFile: false,
  },
});
