/*
TIKO RAVINTOLA
OHJELMAKOODI
*/

const Ravintola = function () {
  this.alkuruoat = [
    { nimi: 'Tomaattikeitto', hinta: 6 },
    { nimi: 'Leipä', hinta: 3 },
    { nimi: 'Vihersalaatti', hinta: 5 },
    { nimi: 'Salsa', hinta: 2 },
  ];
  this.paaruoat = [
    { nimi: 'Kalakeitto', hinta: 13 },
    { nimi: 'Makaroonilaatikko', hinta: 10 },
    { nimi: 'Kasvispihvi', hinta: 7 },
    { nimi: 'Kanasalaatti', hinta: 8.5 },
  ];
  this.jalkiruoat = [
    { nimi: 'Hedelmäsalaatti', hinta: 5 },
    { nimi: 'Jäätelö', hinta: 4 },
    { nimi: 'Pulla', hinta: 2 },
    { nimi: 'Donitsi', hinta: 3 },
  ];
  this.juomat = [
    { nimi: 'Tee', hinta: 2.5 },
    { nimi: 'Kahvi', hinta: 3 },
    { nimi: 'Maito', hinta: 1.5 },
    { nimi: 'Mehu', hinta: 2 },
  ];
  this.alkuruokaHinta = 4;
  this.paaruokaHinta = 6;
  this.jalkiruokaHinta = 4;
  this.juomaHinta = 3;
  this.paikkojenMaara = 15;
  this.paikat; // TÃ¤hÃ¤n muuttujaan paikkojen taulukko
};

/**
 * Palauttaa satunnaisen boolean arvon
 * @return {boolean} Randomized boolean
 */
function generoiBoolean() {
  return Math.random() < 0.5;
}

/**
 * Jos 'asiakkaidenMaara' on pienempi tai yhtÃ¤suuri kuin 'paikkojenMaara', luo taulukon 'tilaukset'
 * johon tallennetaan yksittÃ¤isen asiakkaan tilaus. tilaaAteria-funktiolle annetaan satunnaiset boolean arvot
 * argumentteina.
 *
 * Palauttaa pÃ¤Ã¤tteeksi 'tilaukset' taulukon.
 * @param {number} asiakkaidenMaara
 * @return {object} object array
 */
Ravintola.prototype.syoRavintolassa = function (asiakkaidenMaara) {
  // Otetaan varaaPaikat käyttöön heti alussa
  const onnistuikoVaraus = this.varaaPaikat(asiakkaidenMaara);
  if (!onnistuikoVaraus) {
    console.log('Ei tarpeeksi vapaita paikkoja!');
    return;
  }
  const tilaukset = [];

  for (let i = 0; i < asiakkaidenMaara; i++) {
    console.log('-------------------------------------------------------');
    console.log(
      'Tarjoillaan asiakasta numero ' + (i + 1) + '. MitÃ¤ teille saisi olla?',
    );
    tilaukset.push(
      this.tilaaAteria(generoiBoolean(), generoiBoolean(), generoiBoolean()),
    );
    console.log('Asiakkaalle tarjoiltu. HyvÃ¤Ã¤ ruokahalua!');
  }
  console.log('-------------------------------------------------------');
  console.log('Kaikille asiakkaille tarjoiltu!');

  return tilaukset;
};

/**
 * Tarkistaa, ettÃ¤ 'asiakkaidenMaara' on suurempi kuin 0, mutta pienempi tai yhtÃ¤suuri kuin 'paikkojenMaara'.
 *
 * Kirjoittaa konsoliin tulosteen tilanteesta, ja palauttaa onnistumisen boolean arvona.
 *
 * Jos 'asiakkaidenMaara' ei ole numero, heittÃ¤Ã¤ TypeErrorin.
 * @param {number} asiakkaidenMaara
 * @return {boolean} Onnistuminen
 */
Ravintola.prototype.tarkistaPaikkojenMaara = function (asiakkaidenMaara) {
  if (typeof asiakkaidenMaara !== 'number') {
    throw new TypeError();
  }
  if (asiakkaidenMaara <= 0) {
    console.log(
      'IkÃ¤vÃ¤ kyllÃ¤ emme voi tarjoilla ' + asiakkaidenMaara + ' asiakkaalle.',
    );
    return false;
  } else if (asiakkaidenMaara <= this.paikkojenMaara) {
    console.log(
      'Tilaa on ' +
        asiakkaidenMaara +
        ' asiakkaalle. Tervetuloa ravintolaamme!',
    );
    return true;
  } else {
    console.log(
      'IkÃ¤vÃ¤ kyllÃ¤ ravintolaamme ei mahdu ' +
        asiakkaidenMaara +
        ' asiakasta.',
    );
    return false;
  }
};

/**
 * Generoi taulukon paikoista.
 * @param {number} maara - Paikkojen kokonaismäärä.
 * @returns {boolean[]} Palauttaa taulukon totuusarvoja (false = vapaa).
 */

Ravintola.prototype.generoiPaikat = function (maara) {
  const paikat = [];
  for (let i = 0; i < maara; i++) {
    paikat.push(false);
  }
  return paikat;
};

/**
 * Varaa tietyn määrän paikkoja ravintolasta, jos vapaita paikkoja on riittävästi.
 * @param {number} [varauksenMaara=1] - Varattavien paikkojen määrä.
 * @returns {boolean} Palauttaa true, jos varaus onnistui, tai false, jos tila loppui.
 */

Ravintola.prototype.varaaPaikat = function (varauksenMaara) {
  // 1. Tarkistetaan, että paikat-muuttujassa on taulukko. Jos ei, luodaan se generoiPaikat-funktiolla.
  if (!Array.isArray(this.paikat)) {
    this.paikat = this.generoiPaikat(this.paikkojenMaara);
  }

  // 2. Jos varauksenMaaralle ei ole annettu arvoa, asetetaan arvoksi 1.
  if (!varauksenMaara) {
    varauksenMaara = 1;
  }

  // 3. Lasketaan vapaiden paikkojen määrä (false = vapaa).
  let vapaatPaikat = 0;
  for (let i = 0; i < this.paikat.length; i++) {
    if (this.paikat[i] === false) {
      vapaatPaikat++;
    }
  }

  // 4. Jos vapaiden paikkojen määrä on pienempi kuin varauksenMaara, palautetaan false.
  if (vapaatPaikat < varauksenMaara) {
    return false;
  }

  // 5. Jos tilaa riittää, käydään läpi taulukkoa ja muutetaan false-arvoja trueksi varauksenMaaran mukaisesti.
  let varatut = 0;
  for (let i = 0; i < this.paikat.length; i++) {
    if (this.paikat[i] === false && varatut < varauksenMaara) {
      this.paikat[i] = true;
      varatut++;
    }
  }

  // 6. Palautetaan true, kun varaus on tehty.
  return true;
};

/**
 * Ottaa parametreina 3 boolean arvoa, joiden avulla mÃ¤Ã¤ritellÃ¤Ã¤n mitÃ¤ ruokia asiakas tilaa.
 * Jos parametrit eivÃ¤t ole tyyppiÃ¤ boolean, heitetÃ¤Ã¤n TypeError.
 *
 * Tilaukset tallennetaan 'ruoat' taulukkoon boolean parametrien mukaisesti.
 *
 * Lopuksi kutsutaan 'laskeLasku' funktiota, jolla lasketaan tilauksen lasku.
 *
 * Palauttaa objektin, joka sisÃ¤ltÃ¤Ã¤ numeron ja string-taulukon
 *
 * @param {boolean} ottaaAlkuruoan
 * @param {boolean} ottaaJalkiruoan
 * @param {boolean} ottaaJuoman
 * @return {object} object - number, string[]
 */
Ravintola.prototype.tilaaAteria = function (
  ottaaAlkuruoan,
  ottaaJalkiruoan,
  ottaaJuoman,
) {
  if (
    typeof ottaaAlkuruoan !== 'boolean' ||
    typeof ottaaJalkiruoan !== 'boolean' ||
    typeof ottaaJuoman !== 'boolean'
  ) {
    throw new TypeError();
  }

  const ruoat = [];
  let ruoka;

  if (ottaaAlkuruoan) {
    ruoka = this.palautaTaulukonSatunnainenArvo(this.alkuruoat);
    console.log('Ottaisin alkuruoaksi: ' + ruoka);
    ruoat.push(ruoka);
  }

  ruoka = this.palautaTaulukonSatunnainenArvo(this.paaruoat);
  console.log('Ottaisin pÃ¤Ã¤ruoaksi: ' + ruoka);
  ruoat.push(ruoka);

  if (ottaaJalkiruoan) {
    ruoka = this.palautaTaulukonSatunnainenArvo(this.jalkiruoat);
    console.log('Ottaisin jÃ¤lkiruoaksi: ' + ruoka);
    ruoat.push(ruoka);
  }

  if (ottaaJuoman) {
    ruoka = this.palautaTaulukonSatunnainenArvo(this.juomat);
    console.log('Ottaisin juomaksi: ' + ruoka);
    ruoat.push(ruoka);
  }

  const summa = this.laskeLasku(ottaaAlkuruoan, ottaaJalkiruoan, ottaaJuoman);

  return { summa, ruoat };
};

/**
 * Palauttaa satunnaisen arvon annetusta taulukosta
 * @param {string[]} taulukko
 * @return {string}
 */
Ravintola.prototype.palautaTaulukonSatunnainenArvo = function (taulukko) {
  return taulukko[Math.floor(Math.random() * taulukko.length)];
};
/**
 * Laskee summan annettujen ruoka-olioiden hintojen perusteella.
 * @param {object} ateria - Ateria-olio, joka sisältää valitut ruoat.
 * @return {number} Laskun loppusumma.
 */
Ravintola.prototype.laskeLasku = function (ateria) {
  let loppuSumma = 0;
  for (let i = 0; i < ateria.length; i++) {
    loppuSumma += ateria[i].hinta;
  }

  return loppuSumma;
};

const uusi_ravintola = new Ravintola();

export default uusi_ravintola;
