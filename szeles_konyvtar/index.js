const byID = (id) => document.getElementById(id);
const container = byID("image");
const footer = byID("footer");
const main = byID("main")

let folyosoData = null;

function loadImage(image, id)
{
    if (image == undefined) localStorage.setItem("lastPlace", Object.keys(folyosoData)[0])
    else localStorage.setItem("lastPlace", id);
    container.style.backgroundImage = `url("${image.image}")`;
    container.innerHTML = "";
    image.points.forEach(p => container.innerHTML += `
        <button
            data-href="${p.target}"
            style="top: ${p.y}%; left: ${p.x}%;">
            ${p.name == "Visszafordulás" ? "↺" : "X"}
            <span>${p.name}</span>
        </button>`
    );
    container.querySelectorAll("button").forEach(b =>
        b.addEventListener('click', () => {
            console.log(folyosoData[`${b.dataset.href}`])
            loadImage(folyosoData[b.dataset.href], b.dataset.href);
        })
    )
}

function loadData(data)
{
    folyosoData = data;
    const key = localStorage.getItem("lastPlace") ?? Object.keys(data)[0]
    loadImage(data[key]);
}

fetch("/szeles_konyvtar/temp_database.json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r; })
    .then(res => res.json())
    .then(data => loadData(data))
    .catch(err => alert(err));

main.style.marginBottom = getComputedStyle(footer).height;