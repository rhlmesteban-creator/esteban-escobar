let claveCorrecta = "1234";
let intentos = 0;
let acertado = false;

while (intentos < 3 && acertado == false) {
    let password = prompt("Ingrese su contraseña:");
    intentos = intentos + 1;
    
    if (password == claveCorrecta) {
        alert("Acceso concedido");
        acertado = true;
    } else {
        alert("Acceso Denegado");
    }
}

if (acertado == false) {
    alert("Alerta, intruso");
}