let a = parseFloat(prompt("Ingrese valor de a:"));
let b = parseFloat(prompt("Ingrese valor de b:"));
let c = parseFloat(prompt("Ingrese valor de c:"));
let discriminante = (b * b) - (4 * a * c);

console.log("Discriminante:", discriminante);

if (discriminante > 0) {

    let x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
    let x2 = (-b - Math.sqrt(discriminante)) / (2 * a);

    console.log("Hay DOS soluciones reales");
    console.log("x1 =", x1);
    console.log("x2 =", x2);
}
else if (discriminante === 0) {

    let x = (-b) / (2 * a);

    console.log("Hay UNA solución real");
    console.log("x =", x);
}

else {

    console.log("Hay DOS soluciones imaginarias");

    let parteReal = (-b / (2 * a));
    let parteImaginaria =
        Math.sqrt(-discriminante) / (2 * a);

    console.log(
        "x1 =",
        parteReal + " + " + parteImaginaria + "i"
    );

    console.log(
        "x2 =",
        parteReal + " - " + parteImaginaria + "i"
    );
}