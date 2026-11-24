import { describe, it, expect } from 'vitest';
import {
  escapeHtml,
  generateId,
  loadTasks,
  saveTasks,
  statusLabel,
  updateTask,
  sortTasks,
  createTask,
  toggleTaskCompletion,
} from '../testaus-todo/public/taskStore.js';

// Luodaan simuloitu localStorage-muisti testeitä varten
global.localStorage = {
  store: {},
  clear() {
    this.store = {};
  },
  getItem(key) {
    return this.store[key] || null;
  },
  setItem(key, value) {
    this.store[key] = String(value);
  },
};

describe('Taskstoren moduulin yksikkötestit', () => {
  it('loadTask palauttaa tyhjän taulukon, jos muistissa ei ole tehtäviä', () => {
    //varmistetaan, että localstorage on tyhjä
    localStorage.clear();

    //ajetaan funktio
    const tulos = loadTasks();

    //tarkistetaan, että tulos on taulukko ja sen pituus on 0 eli tyhjä
    expect(tulos).toEqual([]);
  });

  it('saveTasks tallentaa tehtävät localStorageen oikein', () => {
    //luodaan testattavat tehtävät
    const tehtavat = [{ id: 1, text: 'Osta maitoa', completed: false }];

    //ajetaan tallennusfunktio
    saveTasks(tehtavat);

    //haetaan tiedot localstoragesta, muutetaan takaisin taulukoiksi ja verrataan
    const tallennettu = JSON.parse(localStorage.getItem('todo_tasks_v1'));
    expect(tallennettu).toEqual(tehtavat);
  });

  it('generateId luo uniikin tunnisteen', () => {
    //luodaan kaksi id peräkkäin
    const id1 = generateId();
    const id2 = generateId();

    //Varmistetaan, että kumpikin on olemassa eikä ole tyhjä
    expect(id1).toBeDefined();
    expect(id2).toBeDefined();

    //varmistetaan vielä että tunnisteet eivät ole keskenään samoja
    expect(id1).not.toEqual(id2);
  });

  it('escapeHtml poistaa vaaralliset html merkit', () => {
    // 1. arrange, luodaan muuttujaan syöte, jossa on vaarallisia html merkkejä (>,<,")
    const syote = '<script>alert("hei")</script>';

    //2. act, ajetaan testattava funktio antamalla sille äskeinen syöte ja tallennetaan palautettu arvo muuttujaan
    const tulos = escapeHtml(syote);

    //3. assert, verrataan expect lauseella, että funktion tuottama tulos vastaa täsmälleen odotettua turvallista merkkijonoa
    expect(tulos).toBe('&lt;script&gt;alert(&quot;hei&quot;)&lt;/script&gt;');
  });

  it('statsuLabel palauttaa oikean tekstin statukselle', () => {
    expect(statusLabel('todo')).toBe('To do');
    expect(statusLabel('in-progress')).toBe('In progress');
    expect(statusLabel('blocked')).toBe('Blocked');
    expect(statusLabel('done')).toBe('Done');
    expect(statusLabel('tuntematon')).toBe('tuntematon'); // Tuntematon palautetaan sellaisenaan
  });

  it('sortTask järjestää tehtävän oikeaan järjestykseen', () => {
    // luodaan sekaisin olevia tehtäivä
    const tehtavat = [
      { id: '1', priority: 'low', completed: true, createdAt: 100 },
      { id: '2', priority: 'high', completed: false, createdAt: 100 },
      { id: '3', priority: 'high', completed: false, createdAt: 200 },
    ];

    //ajetaan järjestysfunktio
    const jarjestetyt = sortTasks(tehtavat);

    //tarkistetaan tulos odotetun järjestyksen mukaan, eka tulee kesken olevat high tehtävät
    expect(jarjestetyt[0].id).toBe('3');
    //toisena vanhempi high kesken oleva tehtävä
    expect(jarjestetyt[1].id).toBe('2');
    //vikana valmiiksi merkityt tehtävät
    expect(jarjestetyt[2].id).toBe('1');
  });

  it('createtask luo uuden tehtävän annetuilla tiedoilla ja aikaleimalla', () => {
    //määritetään lomakkeen tiedot ja aikaleima
    const payload = {
      topic: 'kuolema',
      priority: 'high',
      status: 'todo',
      description: 'tehdään yksikkötestejä',
    };
    //esim aikaleima
    const now = 170000000;

    //luodaan tehtävä funktion avulla
    const uusiTehtava = createTask(payload, now);

    //varmistetaan että kaikki kentät täsmäävät odotettuihin
    expect(uusiTehtava.id).toBeDefined(); // Varmistetaan että ID on luotu
    expect(uusiTehtava.topic).toBe('kuolema');
    expect(uusiTehtava.priority).toBe('high');
    expect(uusiTehtava.status).toBe('todo');
    expect(uusiTehtava.description).toBe('tehdään yksikkötestejä');
    expect(uusiTehtava.completed).toBe(false); // Koska status ei ole 'done', completed on false
    expect(uusiTehtava.createdAt).toBe(now);
    expect(uusiTehtava.updatedAt).toBe(now);
  });

  it('updatetask päivittää olemassa olevan tehtävän tiedot', () => {
    const vanhaTehtava = {
      id: 't_123',
      topic: 'Vanha aihe',
      priority: 'low',
      status: 'todo',
      description: 'Vanha kuvaus',
      completed: false,
      createdAt: 100,
      updatedAt: 100,
    };

    const payload = {
      topic: 'Uusi aihe',
      priority: 'medium',
      status: 'in-progress',
      description: 'Uusi kuvaus',
    };
    const now = 999999;

    const paivitetty = updateTask(vanhaTehtava, payload, now);

    expect(paivitetty.id).toBe('t_123'); // ID säilyy
    expect(paivitetty.topic).toBe('Uusi aihe'); // Päivittyi
    expect(paivitetty.priority).toBe('medium'); // Päivittyi
    expect(paivitetty.updatedAt).toBe(now); // Aikaleima päivittyi
  });

  it('togglejuttu kääntää tehtävän completed tilan ja päivittää statuksen', () => {
    //luodaan tehtävä joka on kesken
    const tehtava = {
      id: 't_123',
      topic: 'Vessan siivous',
      status: 'todo',
      completed: false,
      updatedAt: 100,
    };
    const now = 500;

    // käännetään tehtävä tehdyksi
    const valmis = toggleTaskCompletion(tehtava, now);
    expect(valmis.completed).toBe(true);
    expect(valmis.status).toBe('done');
    expect(valmis.updatedAt).toBe(now);

    //käännetään tehtävä takaisin kesken olevaksi
    const kesken = toggleTaskCompletion(valmis, now);
    expect(kesken.completed).toBe(false);
    expect(kesken.status).toBe('todo');
  });
});
