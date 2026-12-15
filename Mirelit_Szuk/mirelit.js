
let Mirelit = {};

let photo = document.getElementById('photo');
let points = document.getElementById('points');

let infoBtn = document.getElementById('infoBtn');
let infoModal = document.getElementById('infoModal');
let infoTitle = document.getElementById('infoTitle');
let infoText = document.getElementById('infoText');
let closeInfo = document.getElementById('closeInfo');

let flipBtn = document.getElementById('flipBtn');

let helyzet = 'szuk_vege';
let megforditva = false;


// JSON BETÖLTÉSE
async function Betoltes() {

    try {

        let response = await fetch('./adat.json');

        if (!response.ok) {
            throw new Error('Nem sikerült betölteni a JSON fájlt!');
        }

        Mirelit = await response.json();

        General('szuk_vege');

    } catch (error) {

        console.error('Hiba:', error);

        alert('Hiba történt az adatok betöltésekor!');

    }

}


// HELYSZÍN GENERÁLÁSA
function General(id) {

    if (!Mirelit[id]) {
        console.warn('Nem található ez a helyszín:', id);
        return;
    }

    helyzet = id;

    megforditva = false;

    let helyszin = Mirelit[id];

    // KÉP BETÖLTÉSE
    photo.src = helyszin.image;

    photo.alt = helyszin.title;

    photo.style.transform = 'none';


    // NAVIGÁCIÓS PONTOK TÖRLÉSE
    points.innerHTML = '';

    let i = 1;


    // NAVIGÁCIÓS PONTOK LÉTREHOZÁSA
    for (const elem of helyszin.points) {

        let point = document.createElement('button');

        point.className = 'point';

        point.name = 'point';

        point.style.left = elem.x + '%';

        point.style.top = elem.y + '%';

        point.textContent = i;

        point.title = elem.name;


        // KATTINTÁSRA HELYSZÍNVÁLTÁS
        point.addEventListener('click', () => {

            if (elem.target) {
                General(elem.target);
            }

        });


        // FELIRAT
        let label = document.createElement('div');

        label.className = 'label';

        label.style.left = elem.x + '%';

        label.style.top = elem.y + '%';

        label.textContent = elem.name;


        points.append(point, label);

        i++;

    }

}


// KÉP MEGFORDÍTÁSA

flipBtn.addEventListener('click', () => {

    let helyszin = Mirelit[helyzet];

    megforditva = !megforditva;

    if (megforditva) {

        if (helyszin.flippedImage) {
            photo.src = helyszin.flippedImage;
        } else {
            megforditva = false;
            alert('Ehhez a helyszínhez még nincs második kép!');
        }

    } else {

        photo.src = helyszin.image;

    }

    flipBtn.textContent = megforditva
        ? 'Eredeti kép'
        : 'Megfordítás';

});


// INFORMÁCIÓS ABLAK MEGNYITÁSA
infoBtn.addEventListener('click', () => {

    let helyszin = Mirelit[helyzet];

    infoTitle.textContent = helyszin.title;

    // IDE KERÜL AZ AKTUÁLIS KÉP INFORMÁCIÓJA
    infoText.textContent = helyszin.info;

    infoModal.classList.add('show');

});


// INFORMÁCIÓS ABLAK BEZÁRÁSA
closeInfo.addEventListener('click', () => {

    infoModal.classList.remove('show');

});


// INDÍTÁS
Betoltes();