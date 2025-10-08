//Bloque 1: Ejercicios con Arreglos de Abjetos
//Ejercicio 1: Arreglo de Objetos Libros
// Crear un arreglo con 5 libros. Cada libro debe tener las propiedades título, autor y año de publicación.
// variables globales
let libros = [
    { titulo: "Cien Años de Soledad", autor: "Gabriel García Márquez", anio: 1967 },
    { titulo: "1984", autor: "George Orwell", anio: 1949 },
    { titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", anio: 1605 },
    { titulo: "La Sombra del Viento", autor: "Carlos Ruiz Zafón", anio: 2001 },
    { titulo: "El Amor en los Tiempos del Cólera", autor: "Gabriel García Márquez", anio: 1985 }
];

//console.log(libros);
function mostrarLibros() {
    console.log("---- Lista de Libros ----");

    for (let i = 0; i < libros.length; i++) {
        let libro = libros[i];
        console.log(`\n${i + 1}. Título: ${libro.titulo}, Autor: ${libro.autor}, Año de Publicación: ${libro.anio}`);
    }
    //return libros;
}

//mostrarLibros();
//console.log(mostrarLibros());

//Ejercicio 2: Función para Buscar un Libro por Título
// Crear una función que pida al usuario un titulo y verifique si el libro existe en el arreglo. Si existe, mostrar los detalles del libro; si no, mostrar un mensaje indicando que el libro no fue encontrado.
function buscarLibroTitulo(titulo) {
    let libro = {} 
    let encontrado = false;

    for (let i = 0; i < libros.length; i++) {
        libro = libros[i];

        if (libro.titulo === titulo) {
            encontrado = true;
            console.log("---- Libro Encontrado ----");
            console.log(`\n${i + 1}. Libro Encontrado: Título: ${libro.titulo}, Autor: ${libro.autor}, Año de Publicación: ${libro.anio}`);
            break; 
            //return `Libro Encontrado: Título: ${libro.titulo}, Autor: ${libro.autor}, Año de Publicación: ${libro.anio}`;
        }
    }

    if (!encontrado) {
        console.log("---- Libro No Encontrado ----");
        console.log(`\nEl libro ${nombreLibro} no existe en el arreglo de libros.`);
        //return`Libro no encontrado`; 
    }
}

//let nombreLibro = prompt("Ingrese el título del libro que desea buscar:");
//buscarLibroTitulo(nombreLibro);

//console.log(buscarLibro("1984"));


//Ejercicio 3: Función contar libros publicados después del año 2000.
function contarLibrosAnio(anio) {
    let libro = {};
    let contador = 0;

    if (anio === "" || isNaN(anio) || Number(anio) === 0) {
        console.log("Ingrese un año válido (no vacío ni cero).");
        return null;
    }

    anio = Number(anio);

    for (let i = 0; i < libros.length; i++) {
        libro = libros[i];

        if (libro.anio > anio) {
            contador++;
        }
    }

    return contador;
}
//let anioConsulta = prompt("Ingrese un año para contar los libros publicados después de ese año:");
//console.log(`Número de libros publicados después del año ${anioConsulta}: ${contarLibrosAnio(Number(anioConsulta))}`);



/* if (anioConsulta === "" || isNaN(anioConsulta) || Number(anioConsulta) === 0) {
    console.log("Ingrese un año válido (no vacío ni cero).");
} else {
    anioConsulta = Number(anioConsulta);
    let resultado = contarLibrosAnio(anioConsulta);
    console.log(`Número de libros publicados después del año ${anioConsulta}: ${resultado}`);
} */

//Ejercicio 4: Función para concatenar todos los títulos en una sola cadena.
function concatenarTitulos() {
    let libro = {};
    let titulosConcatenados = "";   

    for (let i = 0; i < libros.length; i++) {
        libro = libros[i];
        titulosConcatenados += libro.titulo;

        if (i < libros.length - 1) {
            titulosConcatenados += " - "; // Agregar una coma y espacio entre títulos, excepto después del último
        }
    }

    return titulosConcatenados;
}

//console.log(`Títulos de los libros: \n${concatenarTitulos()}`);


//Ejercicio 5: Función para actualizar el año de publicación de un libro.
function actualizarAnioPublicacion(titulo, nuevoAnio) {
    let libro = {};
    let actualizado = false;    

    if (nuevoAnio === "" || isNaN(nuevoAnio) || Number(nuevoAnio) === 0) {
        console.log("Ingrese un año válido (no vacío ni cero).");
        return;
    }

    for (let i = 0; i < libros.length; i++) {
        libro = libros[i];
        if (libro.titulo === titulo) {
            libro.anio = nuevoAnio;
            actualizado = true;
            console.log("---- Año de Publicación Actualizado ----");
            console.log(`\n${i + 1}. Libro Actualizado: Título: ${libro.titulo}, Autor: ${libro.autor}, Año de Publicación: ${libro.anio}`);
            break; // Salir del bucle una vez que se ha actualizado el libro
        }
    }

    if (!actualizado) {
        console.log("---- Libro No Encontrado ----");
        console.log(`\nEl libro ${titulo} no existe en el arreglo de libros.`);
    }
    return actualizado;
}
//let tituloActualizar = prompt("Ingrese el título del libro que desea actualizar:");
//let nuevoAnio = prompt("Ingrese el nuevo año de publicación:");
//actualizarAnioPublicacion(tituloActualizar, Number(nuevoAnio));
//mostrarLibros();
