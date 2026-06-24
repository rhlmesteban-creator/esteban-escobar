let ajedrez = 0;
let atletismo = 0;
let futbol = 0;
let gimnasia = 0;
let natacion = 0;

for (let i = 1; i <= 400; i++) {
    let deporte = prompt("Persona " + i + ". Ingrese deporte (1-Ajedrez, 2-Atletismo, 3-Fútbol, 4-Gimnasia, 5-Natación):");
    
    if (deporte == "1") {
        ajedrez = ajedrez + 1;
    } else if (deporte == "2") {
        atletismo = atletismo + 1;
    } else if (deporte == "3") {
        futbol = futbol + 1;
    } else if (deporte == "4") {
        gimnasia = gimnasia + 1;
    } else if (deporte == "5") {
        natacion = natacion + 1;
    } else {
        alert("Opción no válida");
        i = i - 1;
    }
}

document.write("Ajedrez: " + ajedrez + "<br>");
document.write("Atletismo: " + atletismo + "<br>");
document.write("Fútbol: " + futbol + "<br>");
document.write("Gimnasia: " + gimnasia + "<br>");
document.write("Natación: " + natacion + "<br>");