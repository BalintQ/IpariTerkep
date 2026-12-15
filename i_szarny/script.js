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

let photo = document.getElementById("photo");
let points = document.getElementById("points");
let infoButton = document.getElementById("infoBtn");
let infoText = document.getElementById("info-text");

let helyzet = "start";


const KepBetoltes = () => {
    let helyszin = Iszarny[helyzet];

    if (window.innerWidth <= 768) {
        photo.src = helyszin.image.replace("/medium/", "/small/");
    }
    else {
        photo.src = helyszin.image;
    }
}

const General = (id) => {
    if (!Iszarny[id]) {
        return
    }
    else {
        helyzet = id;
        let helyszin = Iszarny[id];
        KepBetoltes();
        photo.alt = helyszin.title;
        points.innerHTML = "";
        infoText.style.display = "none";
        infoText.textContent = helyszin.info;
        let hasznaltIkonok = [];

        for (const elem of helyszin.points) {
            let point = document.createElement("img");
            if (hasznaltIkonok.length == icons.length) {
                hasznaltIkonok = [];
            }
            let random = Math.floor(Math.random() * icons.length);
            while (hasznaltIkonok.includes(icons[random])) {
                random = Math.floor(Math.random() * icons.length);
            }

            hasznaltIkonok.push(icons[random]);
            point.src =icons[random];
            point.className = "point";
            point.style.left = elem.x + "%";
            point.style.top = elem.y + "%";
            point.title = elem.name;

            point.addEventListener("click", () => {
                General(elem.target);
            });

            let label = document.createElement("div");
            label.className = "label";
            label.style.left = elem.x + "%";
            label.style.top = elem.y + "%";
            label.textContent = elem.name;
            points.append(point, label); 

        }
    }
}

infoButton.addEventListener("click", () => {
    if (!Iszarny || !Iszarny[helyzet]) return;

    if (infoText.style.display === "none") {
        infoText.textContent = Iszarny[helyzet].info;
        infoText.style.display = "block";
    } else {
        infoText.style.display = "none";
    }
});

getIszarny();

window.addEventListener("resize", () => {
    if (Iszarny) {
        KepBetoltes();
    }
});
