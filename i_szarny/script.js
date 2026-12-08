let Iszarny;
let icons = [
    "./Icons/c-sharp.png",
    "./Icons/css-3.png",
    "./Icons/js.png",
    "./Icons/PHP_Elefant.png",
    "./Icons/python.png",
    "./Icons/text.png",
]

const getIszarny = async () => {
    try {
        let response = await fetch("./i_szarny.json");
        if (response.ok) {
            Iszarny = await response.json();
            // console.log(Iszarny);
            General("start");

        }
    } catch (error) {
        console.log(error);

    }
}


let photo = document.getElementById('photo');
let points = document.getElementById('points');
let infoButton = document.getElementById("infoBtn")
let infoText = document.getElementById("info-text")

let helyzet = "start";

const General = (id) => {
    if (!Iszarny[id]) {
        return
    }
    else {
        helyzet = id;
        let helyszin = Iszarny[id];
        photo.src = helyszin.image;
        photo.alt = helyszin.title;
        points.innerHTML = '';
        infoText.style.display = 'none';
        infoText.textContent = helyszin.info;

        for (const elem of helyszin.points) {
            let point = document.createElement('img');
            point.src = icons[Math.floor(Math.random() * icons.length)];
            point.className = "point-icon";
            point.className = 'point';
            point.style.left = elem.x + '%';
            point.style.top = elem.y + '%';
            point.title = elem.name;

            point.addEventListener('click', () => {
                General(elem.target);
            });

            let label = document.createElement('div');
            label.className = 'label';
            label.style.left = elem.x + '%';
            label.style.top = elem.y + '%';
            label.textContent = elem.name;
            points.append(point, label);

        }
    }
}



infoBtn.addEventListener('click', () => {
    if (!Iszarny || !Iszarny[helyzet]) return;

    if (infoText.style.display === 'none') {
        infoText.textContent = Iszarny[helyzet].info;
        infoText.style.display = 'block';
    } else {
        infoText.style.display = 'none';
    }
});


getIszarny();
