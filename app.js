

let numeroMaximo = 100;
let maximoIntentos = 10;
let intentos = maximoIntentos; 
let numeroSecreto = generarNumeroSecreto();

//TEXTO A MOSTRAR
function asignarTextoHTML(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

//VERIFICAR INTENTO
function verificarIntento (){
  let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);

    if (numeroUsuario === numeroSecreto ) {
        let intentosUsados = maximoIntentos - intentos + 1;
        asignarTextoHTML("p", `🎉 ¡Acertaste el número en ${intentosUsados} ${intentosUsados === 1 ? "intento" : "intentos"}! Te quedaban ${intentos -1 } ${intentos - 1 === 1 ? "intento" : "intentos"}.`);
        document.getElementById("reiniciar").removeAttribute("disabled");
        document.getElementById("nuevoJuego").setAttribute("disabled","true");
        document.getElementById("valorUsuario").setAttribute("disabled", "true");
    } else {
        intentos--;
        if(intentos > 0){ 
            let pista =numeroUsuario > numeroSecreto ?"El número secreto es menor" : "El número secreto es mayor";
            asignarTextoHTML("p",`${pista}. Te quedan ${intentos} ${intentos === 1 ? "intento" : "intentos"}.`);
        
        } else {
            asignarTextoHTML("p", `❌ ¡Perdiste! El número secreto era ${numeroSecreto}.`);
            document.getElementById("nuevoJuego").setAttribute("disabled", "true");
            document.getElementById("reiniciar").removeAttribute("disabled");
            document.getElementById("valorUsuario").setAttribute("disabled", "true");
        }
         limpiarCaja();
    }
}

//LIMPIAR CAJA
function limpiarCaja(){ 
document.querySelector("#valorUsuario").value = "";
}

//GENERAR NÚMERO SECRETO
function generarNumeroSecreto() {
    return Math.floor(Math.random() * numeroMaximo) + 1;
}

//Mensajes iniciales
function mensajesIniciales (){
    asignarTextoHTML("h1", 'Juego del número Secreto');
    asignarTextoHTML("p" , `Indica un número del 1 a ${numeroMaximo}`);
}

//REINICIAR JUEGO CONDICION INICIAL
function condicionesIniciales (){
    mensajesIniciales();
    limpiarCaja();
    intentos = maximoIntentos;
    numeroSecreto = generarNumeroSecreto();
    console.log(numeroSecreto);
    document.getElementById("valorUsuario").removeAttribute("disabled");
}

//REINICIAR JUEGO EN EL BOTÓN
function reiniciarJuego(){

    condicionesIniciales();
    document.getElementById("reiniciar").setAttribute("disabled", "true");
    document.getElementById("nuevoJuego").removeAttribute("disabled");
}
condicionesIniciales();