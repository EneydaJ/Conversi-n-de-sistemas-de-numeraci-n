// Referencias a los elementos del DOM
const input = document.getElementById('inputValue');
const selector = document.getElementById('baseOrigen');

const resDecimal = document.getElementById('resDecimal');
const resBinario = document.getElementById('resBinario');
const resOctal = document.getElementById('resOctal');
const resHexa = document.getElementById('resHexa');

// Función principal de conversión
function convertir() {
    let valor = input.value.trim();
    let base = parseInt(selector.value);

    if (valor === "") {
        limpiar();
        return;
    }

    // 1. Convertir el valor de entrada a un número decimal (entero)
    // parseInt(valor, base) interpreta la cadena según la base dada
    let decimal = parseInt(valor, base);

    // Validar si el número es válido para esa base
    if (isNaN(decimal)) {
        resDecimal.textContent = "Valor inválido";
        return;
    }

    // 2. Convertir el decimal a los otros sistemas usando .toString(base)
    // .toString(base) convierte un número decimal a la base indicada
    resDecimal.textContent = decimal;
    resBinario.textContent = decimal.toString(2).toUpperCase();
    resOctal.textContent   = decimal.toString(8).toUpperCase();
    resHexa.textContent    = decimal.toString(16).toUpperCase();
}

function limpiar() {
    resDecimal.textContent = resBinario.textContent = resOctal.textContent = resHexa.textContent = "-";
}

// Eventos para que convierta en tiempo real al escribir o cambiar base
input.addEventListener('input', convertir);
selector.addEventListener('change', convertir);