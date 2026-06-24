let dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
let numero = prompt("Ingresa un número del 1 al 7:");

if (numero >= 1 && numero <= 7) {
    let indice = numero - 1; 
    document.write("El día es: " + dias[indice]);
} else {
    document.write("Número inválido. Debe ser entre 1 y 7.");
}