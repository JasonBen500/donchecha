//aqui empezamos a usar el numero de desplazamientos recibidos de html
//esta primera funcion hace que: con el % asegure que solo esten 25 letras del abecedario
//tambien asegura que un numero no sea mayor a 26 y tampoco que un valor negativo
function seguro(desplazamiento) {
    desplazamiento = desplazamiento % 26;
    return desplazamiento < 0 ? desplazamiento + 26 : desplazamiento;
}


function cifrador(texto, desplazamiento) {  //funcion en donde usamos datos del html
    if (!texto) return texto; //aqui recibimos el texto del html
    desplazamiento = seguro(desplazamiento); //se recibe cuantos numeros se desplaza
    let resultado = '';
    for (let i = 0; i < texto.length; i++) {
        let c = texto[i]; //vector para recibir texto o abecedario
        let nuevoCaracter; //aqui se guardara las letras devueltas de ASCII a norml
        if (c >= 'A' && c <= 'Z') {
            nuevoCaracter = ((c.charCodeAt(0) - 65 + desplazamiento) % 26) + 65; //transformamos las letras en ASCII y le sumamos el valor de desplazamiento y asegurando que sean menor a 26
            resultado += String.fromCharCode(nuevoCaracter); //devuelve las letras de ASCII a normal, guardandolo en nuevocaracter
        } else if (c >= 'a' && c <= 'z') { //lo mismo de arriba pero en minuscula
            let nuevoCaracter = ((c.charCodeAt(0) - 97 + desplazamiento) % 26) + 97;
            resultado += String.fromCharCode(nuevoCaracter);
        } else {
            resultado += c; //evita simbolos y toda esa wea
        }
    }
    return resultado; 
}

function descifrador(texto, desplazamiento) {
    return cifrador(texto, 26 - seguro(desplazamiento)); //usa el vacio de arriba y lo revierte con signo menos
}

// Funciones conectadas a los botones
function cifrar() { 
    let texto = document.getElementById('texto').value;
    let desplazamiento = parseInt(document.getElementById('desplazamiento').value);
    let resultado = cifrador(texto, desplazamiento);
    document.getElementById('resultado').textContent = resultado;
}

function descifrar() {
    let texto = document.getElementById('texto').value;
    let desplazamiento = parseInt(document.getElementById('desplazamiento').value);
    let resultado = descifrador(texto, desplazamiento);
    document.getElementById('resultado').textContent = resultado;
}
