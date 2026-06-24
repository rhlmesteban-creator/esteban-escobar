let segundo,hora, minute;
segundo = parseInt(prompt("Ingrese segundos: "));
hora = parseInt(prompt("Ingrese horas: "));
minuto = parseInt(prompt("Ingrese minutos: "));

segundo++;

if (segundo === 60) {
    segundo = 0;
    minuto++;

    if (minuto === 60) {
        minuto = 0;
        hour++;

        if (hora === 24) {
            hora = 0;
        }
    }
}
alert("Nueva hora: " + hora + ":" + minuto + ":" + segundo);