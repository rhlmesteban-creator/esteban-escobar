let unidad, cantidad, mi, km,mt;
unidad = parseInt(prompt("digite 1 para millas - 2 para kilometros - 3 para metros"));
cantidad =prompt("digite el valor a convertir");
switch(unidad){
    case 1:
        km = cantidad * 1.6093;
        mt = cantidad * 1609.34;
        document.write(cantidad + "millas, equivalen a" + km + "kilometros, a "+ mt + "metros");
        break;
        case 2:
            mi = cantidad * 0.00062137;
            mt = cantidad * 1000; 
            document.write(cantidad + "kilometros equivalen a" + mi + "millas, a" + mt + "metros");
        break;

        case 3:
            mi = cantidad * 0.00062137
            km = cantidad * 0.001;
            document.write(cantidad + "metros, equivalen a" + mi + "millas, a" + km + "kilometros");
             break;
            default:

                document.write("valor incorrecto");
                break;

}
