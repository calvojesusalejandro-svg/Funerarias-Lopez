function calcularPrecio(precioFunerario, cantidad) {
    const total = precioFunerario * cantidad;
    return total;
}

// function puedesReservar(cantidad) {
//    return cantidad <= 1;
// }

function puedesReservar(funeralesDisponibles) {
    return funeralesDisponibles > 0;
}

// const botonReservar = document.querySelector("#boton-reservar");

// botonReservar.addEventListener("click", function() {
//    console.log("El peruano le metio un putazo");
// });

const botonReservar = document.querySelector("#boton-reservar");
const contadorFunerales = document.querySelector("#contador-funerales")

botonReservar.addEventListener("click", function() {
    const funeralesActuales = Number(contadorFunerales.textContent);

    if (puedesReservar(funeralesActuales)) {
        contadorFunerales.textContent = funeralesActuales -1;
    } else {
        botonReservar.textContent = "valiste vrg";
        botonReservar.disabled = true;
    }
});
