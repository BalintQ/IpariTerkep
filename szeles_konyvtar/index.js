const byID = (id) => document.getElementById(id);
const container = byID("container");
const imageDiv = byID("image");
const footer = byID("footer");
const main = byID("main");
const debugimgdisplay = byID("debugimgdisplay");

let folyosoData = null;
let backList = JSON.parse(localStorage.getItem("backList")) ?? [];
let currentId = null;

function loadImage(id)
{
    currentId = id;
    const image = folyosoData[id];
    if (image == undefined) localStorage.setItem("lastPlace", Object.keys(folyosoData)[0])
    else localStorage.setItem("lastPlace", id);
    debugimgdisplay.innerText = image.image + " ------ " + id;
    imageDiv.style.backgroundImage = `url("${image.image}")`;
    container.innerHTML = "";
    image.points.forEach(p => container.innerHTML += `
        <button
            data-href="${p.target}"
            style="top: ${p.y}%; left: ${p.x}%;">
            ${p.name == "Visszafordulás" ? "replay" : p.name === "Vissza" ? "expand_circle_down" : "location_on"}
            <span>${p.name}</span>
        </button>`
    );
    container.querySelectorAll("button").forEach(b =>
        b.addEventListener('click', () => {
            if (folyosoData[b.dataset.href] == undefined) alert("Nincs ilyen target");
            loadImage(b.dataset.href);
            backList.push(currentId);
            localStorage.setItem("backList", JSON.stringify(backList));
            currentId = b.dataset.href;
        })
    )
}

function loadData(data)
{
    folyosoData = data;
    const key = localStorage.getItem("lastPlace") ?? Object.keys(data)[0];
    loadImage(key);
}

fetch("/szeles_konyvtar/temp_database.json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r; })
    .then(res => res.json())
    .then(data => loadData(data))
    .catch(err => console.log(err));

main.style.marginBottom = getComputedStyle(footer).height;

document.body.addEventListener("keypress", (e) =>
{
    if (e.key == "b")
    {
        id = backList.pop();
        loadImage(id);
        currentId = id;
        localStorage.setItem("backList", JSON.stringify(backList));
    }
    else if (e.key == "r")
    {
        id = Object.keys(folyosoData)[0];
        loadImage(id);
        currentId = id;
        backList = [];
        localStorage.setItem("backList", JSON.stringify(backList));
    }
});