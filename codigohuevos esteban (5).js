
let continuarPrograma = true;

let entrada1 = prompt("Escribe el primer digito:");
let digito1 = parseInt(entrada1);

if (digito1 % 2 === 0) {
    alert("Hay una aeronave en el aire.");
} else {
    alert("No hay aeronaves en el aire. Operación cancelada.");
    continuarPrograma = false; 
}

if (continuarPrograma) {

    let entrada2 = prompt("Escribe el segundo digito:");
    let digito2 = parseInt(entrada2);

    if (digito2 === 1) {
        alert('Avion Militar');
    } else if (digito2 === 2) {
        alert('Avion civil de carga');
    } else if (digito2 === 3) {
        alert('Avion civil de pasajeros');
    } else if (digito2 === 4) {
        alert('Aeronave sin permiso');
    } else if (digito2 === 5) {
        alert('Aeronave de supertransporte');
    } else if (digito2 === 6) {
        alert('Aeronave enemiga');
    } else if (digito2 === 7) {
        alert('Avion Mixto');
    } else if (digito2 === 8) {
        alert('Helicoptero');
    } else if (digito2 === 9) {
        alert('Globo Aerostatico');
    } else if (digito2 === 0) {
        alert('Dirigible');
    } else {
        alert('Aeronave no registrada');
    }
    let entradaKilometros = prompt('Escribe el tercer digito:');
    let kilometros = parseInt(entradaKilometros);
    
    alert('La distancia es: ' + kilometros + ' kilometros ');

    let entrada4 = prompt('Escribe el cuarto digito:');
    let digito4 = parseInt(entrada4);

    if (digito4 === 0 || digito4 === 1) {
        alert("La direccion es: Norte");
    } else if (digito4 === 2 || digito4 === 3) {
        alert("La direccion es: Sur");
    } else if (digito4 === 4 || digito4 === 5) {
        alert("La direccion es: Oriente");
    } else if (digito4 === 6 || digito4 === 7) {
        alert("La direccion es: Occidente");
    } else if (digito4 === 8 || digito4 === 9) {
        alert("La direccion es: Desconocida");
    } else {
        alert("Direccion no valida");
    }
}