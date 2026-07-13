console.log("V60");
console.log("Kyoto drip");
console.log("Siphon");
console.log("Prensa francesa");

const metodos = ["V60", "Kyoto drip", "Siphon", "Prensa francesa"]

for (const metodo of metodos) {
    console.log(metodo);
} 

console.log("Fin del programa")

const reservasDelDía = [2, 1, 2, 1, 2];
let totalTazas = 0;

for (const cantidad of reservasDelDía) {
    totalTazas = totalTazas + cantidad;
}

console.log(totalTazas)
