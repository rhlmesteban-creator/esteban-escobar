let contadorPares = 0;
let numero = prompt("Ingrese un número par:");

while (numero % 2 === 0) {
    contadorPares = contadorPares + 1;
    numero = prompt("Ingrese otro número par:");
}

document.write("El programa acabó porque ingresó un impar.<br>");
document.write("Cantidad de números pares ingresados: " + contadorPares);