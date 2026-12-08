const colors = require('colors');

console.log("Qlq".green);
const grupo = "fila 1";
const integrantes = [
  "jesus ramos",
  "maria duin",
  "maxiel gonzalez",
  "jose perez"
];

console.log(`Grupo: ${grupo}`.cyan.bold);
console.log("Integrantes:".yellow);
integrantes.forEach((integrante) => {
  console.log(`- ${integrante}`.white);
});