let misNumeros = [];
let entrada = prompt("Ingresa un número (0 o letra para terminar):");

while (entrada != 0 && !isNaN(entrada)) {
    misNumeros.push(Number(entrada));
    entrada = prompt("Ingresa otro número (0 o letra para terminar):");
}

let pares = 0;
let impares = 0;

for (let i = 0; i < misNumeros.length; i++) {
    if (misNumeros[i] % 2 === 0) {
        pares = pares + 1;
    } else {
        impares = impares + 1;
    }
}

document.write("Números ingresados: " + misNumeros + "<br>");
document.write("Cantidad de pares: " + pares + "<br>");
document.write("Cantidad de impares: " + impares + "<br>");