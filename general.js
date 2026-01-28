import fs from "fs";
import path from "path";

const vezeteknevek = [
  "Nagy", "Kovács", "Tóth", "Szabó", "Horváth",
  "Varga", "Kiss", "Molnár", "Németh", "Farkas"
];

const keresztnevek = [
  "János", "Péter", "László", "Gábor", "Zoltán",
  "Anna", "Katalin", "Éva", "Zsuzsa", "Mária"
];

function nevGeneralas(){
    const vezeteknev = vezeteknevek[Math.floor(Math.random() * vezeteknevek.length)];
    const keresztnev = keresztnevek[Math.floor(Math.random() * keresztnevek.length)];
    return `${vezeteknev} ${keresztnev}`;
}

function verNyomas(){
      const szisztolés = Math.floor(Math.random() * (200 - 90)) + 90; 
      const diasztolés = Math.floor(Math.random() * (120 - 60) + 60); 
      return `${szisztolés}/${diasztolés}`;
}

const ember = [];
for (let i = 0; i < 10; i++) {
    const emb = {
        nev: nevGeneralas(),
        vernyomas: verNyomas(),
    };
    ember.push(emb);
}

const json = JSON.stringify(ember, null, 2);

const filePath = path.join("public", "test.json");
fs.writeFileSync(filePath, json, "utf-8");