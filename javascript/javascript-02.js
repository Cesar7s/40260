let resultado = document.getElementById("resultado");
let botones = document.getElementsByTagName("button");
let prm1;
let prm2;
let operacion = "";

for (const key in botones) {
    if (Object.prototype.hasOwnProperty.call(botones, key)) {
        const boton = botones[key];
        
        if (boton.className != "operadores") {
            boton.addEventListener("click", pintar);
        } else {
            boton.addEventListener("click", (e) => {
                const clickValor = e.target.innerText; // Guardamos temporalmente el texto del botón
                
                switch (clickValor) {
                    case '+':
                    case '-':
                    case 'x':
                    case '/':
                        operacion = clickValor; // Guardamos el operador en la variable global
                        lecturaP1();
                        break;
                    case '=':
                        igual();
                        break;
                    case 'Ce':
                        prm1 = null;
                        prm2 = null;
                        operacion = "";
                        resultado.value = "";
                        break;
                }
            }); // <-- CORREGIDO: Cierre correcto del eventListener
        } // <-- CORREGIDO: Cierre correcto del else
    }
}

function pintar(e) {
    console.log(e.target.innerText);
    resultado.value += e.target.innerText;
}

function procesoLogico(){
    console.log(boton.target.innerText)
}

function lecturaP1(){
    prm1 = resultado.value
    resultado.value = ""
}

function igual(){
    prm2 = resultado.value
    if(operacion ==="+") {
        resultado.value= parseInt(prm1) + parseInt(prm2)
    }
    if(operacion ==="-") {
        resultado.value= parseInt(prm1) - parseInt(prm2)
    }
    if(operacion ==="x") {
        resultado.value= parseInt(prm1) * parseInt(prm2)
    }
    if(operacion ==="/") {
        resultado.value= parseInt(prm1) / parseInt(prm2)
    }
}