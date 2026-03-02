// Función que procesa la solicitud de préstamo de libros
function procesarSolicitud(solicitud) {

    // 1. Sacar el nombre del usuario
    let nombreUsuario = solicitud[0];

    // 2. Añadir "Carné de socio" al inicio
    solicitud.unshift("Carné de socio");

    // 3. Añadir el nombre del usuario al final
    solicitud.push(nombreUsuario);

    // 4. Devolver el array modificado
    return solicitud;
}

// ejemplo
let solicitud = ["Ana", "Harry Potter", "El principito", "1984"];

let resultado = procesarSolicitud(solicitud);

console.log(resultado);
