/*AAA-kaava = Arrange - valmistele, Act - suorita, Assert - tarkistus*/
/*TEHTÄVÄ 1.1
Testaa, että laskeLasku -funktio palauttaa oikein summan.*/

import { describe, it, expect } from 'vitest'; //Tuodaan vitest kirjastosta tarvittavat testauskomennot
import ravintola from '../ravintola.js'; //Tuodaan testattava ravintolaolio toisesta tiedostosta
import uusi_ravintola from '../ravintola_update.js';

describe('Ravintola-luokan laskeLasku-testit', () => {
  //luodaan testiryhmä tälle
  it('laskee oikein kun otetaan alkuruoka ja jälkiruoka', () => {
    //Määritellään yksittäinen testi ja sen kuvaus
    // 1. Arrange: määritellään syötteet
    const ottiAlkuruoan = true;
    const ottiJalkiruoan = true;
    const ottiJuoman = false;

    // 2. Act: suoritetaan testattava funktio annetuilla arvoilla
    const result = ravintola.laskeLasku(
      ottiAlkuruoan,
      ottiJalkiruoan,
      ottiJuoman,
    ); // Kutsutaan funktiota ja tallennetaan sen palauttama loppusumma 'result'-muuttujaan

    // 3. Assert: tarkistetaan
    expect(result).toBe(14); // Varmistetaan, että laskettu summa on 14€
  });
});

/*TEHTÄVÄ 1.2*/
it('palauttaa arvon, joka löytyy ravintolan alkuruoat-taulukosta', () => {
  //Määritellään yksittäinen testi ja sen kuvaus
  // 1. Arrange: haetaan ravintolan alkuruoat-taulukko muuttujaan
  const taulukko = ravintola.alkuruoat;

  // 2. Act: Annetaan taulukko funktiolle, joka arpoo sieltä yhden arvon
  const result = ravintola.palautaTaulukonSatunnainenArvo(taulukko);

  // 3. Assert: tarkistetaan
  expect(taulukko).toContain(result); // Varmistetaan, että arvo löytyy taulukosta (.toContain)
});

/*TEHTÄVÄ 1.3*/
it('syoRavintolassa palauttaa taulukon tilauksista, kun asiakkaita on sopiva määrä', () => {
  const asiakkaidenMaara = 2;

  const result = ravintola.syoRavintolassa(asiakkaidenMaara);

  expect(result).toBeInstanceOf(Array);
});

/* TEHTÄVÄ 2*/

// Testitapaus 1: Kutsu syoRavintolassa funktiota argumentilla,
// joka on pienempi tai yhtäsuuri kuin paikkojen määrä.
it('Testitapaus 1: syoRavintolassa onnistuu, kun asiakasmäärä on pienempi tai yhtäsuuri kuin paikkojen määrä', () => {
  // Paikkoja on 15, joten 10 on pienempi tai yhtäsuuri
  const tulos = uusi_ravintola.syoRavintolassa(10);
  expect(tulos).toBeInstanceOf(Array);
});

// Testitapaus 2: Kutsu syoRavintolassa ensiksi argumentilla 10, ja sen jälkeen argumentilla 6.
// Yhteensä 16 asiakasta ylittää 15 paikan rajan, joten toisen kutsun pitäisi epäonnistua.
it('Testitapaus 2: paikkojen loppuminen estää toisen varauksen onnistumisen', () => {
  // Ensimmäinen varaus (10 paikkaa) menee läpi
  uusi_ravintola.syoRavintolassa(10);

  // Toinen varaus (6 paikkaa) ylittää jäljellä olevat paikat (15 - 10 = 5),
  // joten kutsun tulee palauttaa undefined (tai estää toiminta)
  const toinenYritys = uusi_ravintola.syoRavintolassa(6);
  expect(toinenYritys).toBeUndefined();
});

// Testitapaus 3: Tarkista, että laskeLasku-funktio toimii oikein uudella ohjelmakoodilla.
it('Testitapaus 3: laskeLasku laskee hinnan oikein ateria-olion perusteella', () => {
  const testiAteria = [
    { nimi: 'Leipä', hinta: 3 },
    { nimi: 'Kalakeitto', hinta: 13 },
    { nimi: 'Jäätelö', hinta: 4 },
    { nimi: 'Kahvi', hinta: 3 },
  ];

  const summa = uusi_ravintola.laskeLasku(testiAteria);
  // 3 + 13 + 4 + 3 = 23
  expect(summa).toBe(23);
});
