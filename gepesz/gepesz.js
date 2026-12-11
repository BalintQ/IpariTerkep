const mappa = "../pictures/large/corridor/Gepesz_SMC_Kozossegi";
const kezdoKep = 9847;

const kepElem = document.getElementById("terkep-kep");
const gombokHelye = document.getElementById("gombok-helye");
const cimElem = document.getElementById("hely-cim");
const leirasElem = document.getElementById("hely-leiras");
const teremListaElem = document.getElementById("terem-lista");
const fajlElem = document.getElementById("fajl-nev");

function ugrasKepre(kepSzam) {
  const fajl = `_MG_${kepSzam}.JPG`;
  kepElem.src = `${mappa}/${fajl}`;
  fajlElem.textContent = fajl;
  gombokHelye.innerHTML = "";
  teremListaElem.innerHTML = "";

  const adat = terkepAdatok[kepSzam];

  if (adat) {
    cimElem.textContent = adat.cim;
    leirasElem.textContent = adat.leiras;

    if (adat.termek) {
      adat.termek.forEach(terem => {
        const li = document.createElement("li");
        li.className = "list-group-item px-0 py-1";
        li.textContent = "• " + terem;
        teremListaElem.appendChild(li);
      });
    }

    adat.merre.forEach(nyil => {
      const gomb = document.createElement("button");
      gomb.className = "irany-gomb shadow";
      if (nyil.tipus === "fordulas") {
        gomb.classList.add("fordulas");
      }
      gomb.textContent = nyil.szoveg;
      gomb.style.left = nyil.x + "%";
      gomb.style.top = nyil.y + "%";

      gomb.addEventListener("click", () => ugrasKepre(nyil.kep));
      gombokHelye.appendChild(gomb);
    });
  } else {
    cimElem.textContent = `Kép: ${kepSzam}`;
    leirasElem.textContent = "Ehhez a képhez még nincsenek irányok megadva.";
  }
}

// Indítás
ugrasKepre(kezdoKep);