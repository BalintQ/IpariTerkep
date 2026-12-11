const Altalanos = (helyzet) => {
  let photo = document.getElementById("photo");
  let helyszin = Labor[helyzet];
  
  photo.src = helyszin.images.large; 
  
  let points = document.getElementById("points");
  points.innerHTML = "";

  for (let point of helyszin.points) {
    let pointElement = document.createElement("button");
    pointElement.className = "nav-point"; 
    pointElement.style.left = point.x + "%";
    pointElement.style.top = point.y + "%";

    let pointText = document.createElement("span");
    pointText.className = "nav-label";
    pointText.textContent = point.name;

    pointElement.appendChild(pointText);
    points.appendChild(pointElement);

    pointElement.addEventListener("click", () => {
      Altalanos(point.target);
    });
  }
}
