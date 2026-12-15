
let aktualis = 'start';
let elozmenyek = [];
let aktualisEmelet = 0;
let aktivSzuro = 'mind';

const elerheto = Object.keys(helyszinek);

function kepMeret() {
    if (window.innerWidth <= 600) return 'small';
    if (window.innerWidth <= 1200) return 'medium';
    return 'large';
}

function kepUtvonal(kep) {
    const meret = kepMeret();
    let utvonal = kep.replace('/small/', '/' + meret + '/');

    if (meret === 'large') {
        utvonal = utvonal.replace('.jpg', '.JPG');
    }

    return utvonal;
}

let utolsoMeret = kepMeret();

function megnyit(id) {
    if (!helyszinek[id]) return;

    if (id !== aktualis) {
        elozmenyek.push(aktualis);
    }

    aktualis = id;
    megjelenit();
}

function megjelenit() {
    const hely = helyszinek[aktualis];
    if (!hely) return;

    document.getElementById('cim').textContent =
        hely.title;

    document.getElementById('info').textContent =
        hely.info;

    document.getElementById('kep').src =
        kepUtvonal(hely.image);

    document.getElementById('kep').alt =
        hely.title;

    document.getElementById('szint').textContent =
        ('Szint: ' + hely.szint + '. emelet')
            .replace('0. emelet', 'Földszint');

    document.getElementById('helyszam').textContent =
        'Helyszín: ' + (elerheto.indexOf(aktualis) + 1)
        + ' / ' + elerheto.length;

    const pontok = document.getElementById('pontok');
    pontok.innerHTML = '';

    hely.points.forEach(pont => {
        if (!helyszinek[pont.target]) return;

        const gomb = document.createElement('button');
        gomb.className = 'pont';
        gomb.textContent = pont.name;
        gomb.style.left = pont.x + '%';
        gomb.style.top = pont.y + '%';

        gomb.onclick = () => megnyit(pont.target);

        pontok.appendChild(gomb);
    });

    document.getElementById('vissza').disabled =
        elozmenyek.length === 0;

    eloZmenyekFrissit();
    listaFrissit();
    terkepFrissit();
}

function visszalep() {
    if (!elozmenyek.length) return;

    aktualis = elozmenyek.pop();
    megjelenit();
}

function elozmenyekTorlese() {
    elozmenyek = [];
    megjelenit();
}

function eloZmenyekFrissit() {
    const lista = document.getElementById('elozmenyLista');
    lista.innerHTML = '';

    [...elozmenyek].reverse().forEach(id => {
        const gomb = document.createElement('button');
        gomb.textContent = helyszinek[id].title;
        gomb.onclick = () => megnyit(id);
        lista.appendChild(gomb);
    });

    if (!elozmenyek.length) {
        lista.textContent = 'Még nincs navigációs előzmény.';
    }
}

function szuroValt(szuro) {
    aktivSzuro = szuro;
    listaFrissit();
}

function listaFrissit() {
    const lista = document.getElementById('lista');
    const keres = document.getElementById('kereses')
        .value.toLocaleLowerCase('hu');

    lista.innerHTML = '';

    elerheto.forEach(id => {
        const hely = helyszinek[id];

        const szoveg = (
            hely.title + ' ' + hely.info
        ).toLocaleLowerCase('hu');

        if (!szoveg.includes(keres)) return;

        if (
            aktivSzuro !== 'mind' &&
            String(hely.szint) !== aktivSzuro
        ) return;

        const gomb = document.createElement('button');

        gomb.textContent = hely.title;

        if (id === aktualis) {
            gomb.classList.add('aktiv');
        }

        gomb.onclick = () => {
            megnyit(id);
            nezetValt('seta');
        };

        lista.appendChild(gomb);
    });

    if (!lista.children.length) {
        lista.textContent = 'Nincs találat.';
    }
}

function emeletValt(szint) {
    aktualisEmelet = szint;
    terkepFrissit();
}

function terkepFrissit() {
    const tartalom =
        document.getElementById('terkepTartalom');

    if (!tartalom) return;

    tartalom.innerHTML = '';

    const helyek = elerheto.filter(id =>
        helyszinek[id].szint === aktualisEmelet
    );

    if (!helyek.length) {
        tartalom.textContent =
            'Ezen az emeleten még nincs elérhető helyszín.';
        return;
    }

    helyek.forEach(id => {
        const hely = helyszinek[id];

        const gomb = document.createElement('button');
        gomb.className = 'terem';

        if (id === aktualis) {
            gomb.classList.add('aktiv');
        }

        const nev = document.createElement('strong');
        nev.textContent = hely.title;

        const leiras = document.createElement('small');
        leiras.textContent = 'Megnyitás';

        gomb.appendChild(nev);
        gomb.appendChild(leiras);

        gomb.onclick = () => {
            megnyit(id);
            nezetValt('seta');
        };

        tartalom.appendChild(gomb);
    });
}

function nezetValt(nezet) {
    document.querySelectorAll('.oldal').forEach(elem => {
        elem.classList.toggle(
            'aktiv',
            elem.id === nezet
        );
    });

    document.querySelectorAll('.nezet').forEach(gomb => {
        gomb.classList.toggle(
            'aktiv',
            gomb.dataset.nezet === nezet
        );
    });

    if (nezet === 'terkep') terkepFrissit();
    if (nezet === 'helyek') listaFrissit();
}
+
document.querySelectorAll('.nezet').forEach(gomb => {
    gomb.addEventListener('click', () => {
        nezetValt(gomb.dataset.nezet);
    });
});

window.addEventListener('resize', () => {
    if (kepMeret() === utolsoMeret) return;

    utolsoMeret = kepMeret();
    document.getElementById('kep').src =
        kepUtvonal(helyszinek[aktualis].image);
});

megjelenit();
