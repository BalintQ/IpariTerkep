
// =====================================================
// JELENETEK / HELYISÉGEK
// =====================================================
// Itt tudod megadni az összes helyszínt.
// Minden helyszínhez külön kép és kattintható pontok tartoznak.
//
// MÓDOSÍTANDÓ:
// 1. title  = helyiség neve
// 2. image  = a helyiséghez tartozó kép elérési útja
// 3. points = kattintható pontok a képen
// 4. info   = opcionális információ a helyiségről
//
// A képeket az images mappába helyezd el!
// =====================================================

const scenes = {

    // KEZDŐOLDAL
    start: {
        title: 'Kezdőkép - iskola',

        // IDE ÍRD A KEZDŐKÉP FÁJLNEVÉT
        image: 'images/iskola.jpg',

        points: [
            {
                name: 'Mirelit',

                // Kattintási pont helye százalékban (0-100)
                x: 50,
                y: 55,

                // Kattintáskor erre a jelenetre vált
                target: 'corridor'
            },

            {
                name: 'Könyvtár',
                x: 24,
                y: 48,
                target: 'library'
            }
        ]
    },

    // MIRELIT / SZŰKFOLYOSÓ
    corridor: {
        title: 'Mirelit - Szűkfolyosó',

        // IDE ÍRD A SZŰKFOLYOSÓ KÉPÉNEK NEVÉT
        image: 'images/mirelit.jpg',

        points: [
            {
                name: 'Informatika terem',
                x: 30,
                y: 42,
                target: 'computer'
            },

            {
                name: 'Aula',
                x: 70,
                y: 55,
                target: 'aula'
            }
        ],

        // IDE ÍRHATSZ INFORMÁCIÓKAT A HELYISÉGRŐL
        info: 'Nyíló tantermek: F217, F218, F219. Továbbhaladási irány: szűk folyosó. Ügyintézés esetén: tanári, titkárság.'
    },

    // KÖNYVTÁR
    library: {
        title: 'Könyvtár',

        // IDE ÍRD A KÖNYVTÁR KÉPÉNEK NEVÉT
        image: 'images/konyvtar.jpg',

        points: [
            {
                name: 'Vissza a Mirelitre',
                x: 82,
                y: 78,
                target: 'corridor'
            }
        ],

        info: 'Könyvtár információk.'
    },

    // INFORMATIKA TEREM
    computer: {
        title: 'Informatika terem',

        // IDE ÍRD AZ INFORMATIKA TEREM KÉPÉNEK NEVÉT
        image: 'images/infoterem.jpg',

        points: [
            {
                name: 'Vissza a Mirelitre',
                x: 15,
                y: 80,
                target: 'corridor'
            }
        ],

        info: 'Informatika terem információk.'
    },

    // AULA
    aula: {
        title: 'Aula',

        // IDE ÍRD AZ AULA KÉPÉNEK NEVÉT
        image: 'images/aula.jpg',

        points: [
            {
                name: 'Vissza a Mirelitre',
                x: 15,
                y: 80,
                target: 'corridor'
            }
        ],

        info: 'Aula információk.'
    }

    // =================================================
    // ÚJ HELYISÉG HOZZÁADÁSA:
    //
    // newroom: {
    //     title: 'Új helyiség',
    //     image: 'images/ujhelyiseg.jpg',
    //     points: [
    //         {
    //             name: 'Vissza',
    //             x: 15,
    //             y: 80,
    //             target: 'corridor'
    //         }
    //     ],
    //     info: 'Helyiség leírása.'
    // }
    //
    // FONTOS: Az utolsó előtti jelenet után vessző kell!
    // =================================================

};


// =====================================================
// HTML ELEMEK KIVÁLASZTÁSA
// =====================================================

const photo = document.getElementById('photo');
const points = document.getElementById('points');
const breadcrumb = document.getElementById('breadcrumb');

const back = document.getElementById('back');
const home = document.getElementById('home');

const roomSearch = document.getElementById('roomSearch');
const roomList = document.getElementById('roomList');

const infoBtn = document.getElementById('infoBtn');
const infoModal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const closeInfo = document.getElementById('closeInfo');


// =====================================================
// HELYISÉGEK FELTÖLTÉSE A KERESŐBE
// =====================================================

Object.entries(scenes).forEach(([key, scene]) => {

    const option = document.createElement('option');

    option.value = scene.title;

    roomList.appendChild(option);

});


// =====================================================
// AKTUÁLIS HELYISÉG ÉS ELŐZMÉNYEK
// =====================================================

// IDE ÁLLÍTHATOD BE, MELYIK JELENET JELENJEN MEG ELŐSZÖR
let current = 'start';

let history = [];


// =====================================================
// JELENET MEGJELENÍTÉSE
// =====================================================

function render(id, push = true) {

    if (!scenes[id]) return;

    if (push && id !== current) {
        history.push(current);
    }

    current = id;

    const scene = scenes[id];

    // Helyiség képének betöltése
    photo.src = scene.image;

    // Helyiség nevének megjelenítése
    breadcrumb.textContent = scene.title;

    // Régi kattintható pontok törlése
    points.innerHTML = '';

    // Kattintható pontok létrehozása
    scene.points.forEach((p, i) => {

        const point = document.createElement('button');

        point.className = 'point';

        // PONT HELYZETE A KÉPEN
        point.style.left = p.x + '%';
        point.style.top = p.y + '%';

        // A pont sorszáma
        point.textContent = i + 1;

        // Egérrel rámutatva megjelenő név
        point.title = p.name;

        // KATTINTÁS UTÁN MEGNYÍLIK A CÉLHELYISÉG
        point.onclick = () => {
            render(p.target, true);
        };

        // Pont neve
        const label = document.createElement('div');

        label.className = 'label';
        label.style.left = p.x + '%';
        label.style.top = p.y + '%';
        label.textContent = p.name;

        points.append(label, point);

    });

    // VISSZA GOMB MEGJELENÍTÉSE
    back.style.display =
        history.length ? 'inline-block' : 'none';

    // INFORMÁCIÓS GOMB MEGJELENÍTÉSE
    infoBtn.style.display =
        scene.info ? 'inline-block' : 'none';

}


// =====================================================
// VISSZA GOMB
// =====================================================

back.onclick = () => {

    if (!history.length) return;

    render(history.pop(), false);

};


// =====================================================
// KEZDŐOLDAL GOMB
// =====================================================

home.onclick = () => {

    // Előzmények törlése
    history = [];

    // Kezdőjelenet betöltése
    render('start', false);

};


// =====================================================
// INFORMÁCIÓS ABLAK
// =====================================================

infoBtn.onclick = () => {

    const scene = scenes[current];

    // Aktuális helyiség neve
    modalTitle.textContent = scene.title;

    // Aktuális helyiség információi
    // A szöveget a scenes résznél tudod megváltoztatni.
    modalContent.textContent = scene.info || 'Nincs információ.';

    infoModal.classList.add('show');

};


// Információs ablak bezárása
closeInfo.onclick = () => {

    infoModal.classList.remove('show');

};


// =====================================================
// HELYISÉG KERESÉSE
// =====================================================

roomSearch.addEventListener('change', () => {

    const value = roomSearch.value.trim().toLowerCase();

    const found = Object.entries(scenes).find(
        ([id, scene]) =>
            scene.title.toLowerCase() === value
    );

    if (!found) {
        return;
    }

    // Keresett helyiség megnyitása
    render(found[0], true);

    // Keresőmező ürítése
    roomSearch.value = '';

});


// =====================================================
// INDÍTÁS
// =====================================================

// IDE ÁLLÍTHATOD BE A KEZDŐJELENET AZONOSÍTÓJÁT
render('start', false);