async function tablaBetoltes() {
  try {
    const response = await fetch("/test.json");
    const adatok = await response.json();

    const tbody = document.getElementById("tabla");

    adatok.forEach(function (elem) {
      const tr = document.createElement("tr");

      tr.innerHTML =
        "<td>" + elem.nev + "</td>" +
        "<td>" + elem.vernyomas + "</td>";

      tbody.appendChild(tr);
    });

  } catch (err) {
    console.error("Hiba az adatok betöltésekor:", err);
  }
}

tablaBetoltes();
