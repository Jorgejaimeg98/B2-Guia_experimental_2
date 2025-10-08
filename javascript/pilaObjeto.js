//Bloque 2: Ejercicios con Pila de Objetos
//Ejercicio 6: Implementar una pila de libros (push).
let pilaLibros = [];

function agregarLibro(n) {

    // Solicitar detalles del libro al usuario
    for (let i = 0; i < n; i++) {
        let newTitulo = prompt(`Ingrese el título del libro ${i + 1}:`);
        let newAutor = prompt(`Ingrese el autor del libro ${i + 1}:`);
        let newAnio = prompt(`Ingrese el año de publicación del libro ${i + 1}:`);

        // Convertir año a número
        anio = parseInt(newAnio); //Number(newAnio);

        // Validar entradas básicas
        if (newTitulo === "" || newAutor === "" || isNaN(newAnio) || newAnio === 0) {
            console.log("Entrada inválida. Por favor, intente de nuevo.");
            i--;
            continue; // Repetir la iteración actual
        }

        // Crear objeto libro y agregarlo a la pila
        let libro = { titulo: newTitulo, autor: newAutor, anio: anio };
        pilaLibros.push(libro);

        console.log(`Libro agregado: ${newTitulo} de ${newAutor} (${anio})`);
    }

    // Mostrar la pila completa
    console.log(`\nPila de libros completa:`);
    console.log(pilaLibros);
}

// Solicitar al usuario cuántos libros desea agregar
let numLibros = parseInt(prompt("¿Cuántos libros desea agregar?"));
numLibros = Number(numLibros);

// Validar la entrada y llamar a la función
if (!isNaN(numLibros) && numLibros <= 0) {
    //agregarLibro(numLibros);
    console.log("Ingerese un número válido mayor a 0");
} else {
    agregarLibro(numLibros);
}


//Ejercicio 7: Eliminar el último libro ingresado (pop).
function eliminarUltimoLibro() {

    if (pilaLibros.length === 0) {
        console.log("\nLa pila está vacía. No hay libros para eliminar.");
        return;
    }

    let libroEliminado = pilaLibros.pop();
    console.log(`\nLibro eliminado: ${libroEliminado.titulo} de ${libroEliminado.autor} (${libroEliminado.anio})`);
    console.log(`Pila de libros actualizada:`);
    console.log(pilaLibros);
}

eliminarUltimoLibro();


//Ejercicio 8: Ver el libro en la cima de la pila sin eliminarlo (peek).
function verUltimoLibro() {
    if (pilaLibros.length === 0) {
        console.log("\nLa pila está vacía. No hay libros para ver.");
        return;
    }
    let ultimoLibro = pilaLibros[pilaLibros.length - 1];
    console.log(`\nLibro en la cima de la pila: ${ultimoLibro.titulo} de ${ultimoLibro.autor} (${ultimoLibro.anio})`);
}

verUltimoLibro();


//Ejercicio 9: Verificar si la pila está vacía (isEmpty).
function estaVacia() {
    if (pilaLibros.length === 0) {
        console.log("\nLa pila está vacía.");
    } else {
        console.log(`\nLa pila contiene ${pilaLibros.length} libro(s).`);
    }
}
estaVacia();


//Ejercicio 10: Vaciar completamente la pila sin usar clear().
function vaciarPila() {
    while (pilaLibros.length > 0) {
        pilaLibros.pop(); // Eliminar el último libro
    }
    console.log("\nLa pila se ha vaciado completamente.");
    console.log(pilaLibros);
}
vaciarPila();
estaVacia();