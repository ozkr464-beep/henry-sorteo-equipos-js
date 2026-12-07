console.log("holii");
console.log("Sistema de Sorteo de Equipos - Soy Henry");
console.log("JavaScript conectado correctamente");


console.log("Sistema de Sorteo de Equipos - Soy Henry");

const estudiantes = [
    "Ana Garcia",
    "Carlos Rodriguez",
    "Maria Lopez",
    "Juan Perez",
    "Laura Martinez",
    "Diego Fernandez",
    "Sofia Torres",
    "Miguel Sanchez",
    "Valentina Ruiz",
    "Lucas Diaz",
    "Camila Romero",
    "Mateo Silva"
];

console.log("Total de estudiantes:", estudiantes.length);

console.log("Lista de estudiantes:", estudiantes);
console.table(estudiantes);


function numeroAleatorio(min, max) {
    const numeroRandom = Math.random();
    return Math.floor(numeroRandom * (max - min + 1)) + min;
}



function obtenerEstudianteAleatorio() {
    const indice = numeroAleatorio(0, estudiantes.length - 1);
    console.log(estudiantes[indice]);
    return estudiantes[indice];
}


obtenerEstudianteAleatorio();


function mezclarArray(array) {
    const arrayCopia = [...array];

    for (let i = arrayCopia.length - 1; i > 0; i--) {
        const j = numeroAleatorio(0, i);

        [arrayCopia[i], arrayCopia[j]] =
            [arrayCopia[j], arrayCopia[i]];
    }

    return arrayCopia;
}


console.log("=== Array mezclado ===");

const estudiantesMezclados = mezclarArray(estudiantes);

console.log("Orden original:", estudiantes.slice(0, 3));
console.log("Orden mezclado:", estudiantesMezclados.slice(0, 3));

// DESAFÍO 2: CREAR EQUIPOS BÁSICOS

function crearEquipos(longEquipo) {
    const estudiantesMezclados = mezclarArray(estudiantes);
    const equipos = [];

    for (let i = 0; i < estudiantesMezclados.length; i += longEquipo) {
        const equipo = estudiantesMezclados.slice(i, i + longEquipo);

        equipos.push(equipo);
    }

    return equipos;
}console.log("=== Equipos creados ===");

const equiposCreados = crearEquipos(3);

console.log(equiposCreados);
console.table(equiposCreados);

function mostrarEquipos(equipos) {
    equipos.forEach(function (equipo, index) {
        console.log(`Equipo ${index + 1}:`);

        equipo.forEach((estudiante, indice) => {
            console.log(`${indice + 1}. ${estudiante}`);
        });
    });
}

mostrarEquipos(crearEquipos(4));


function crearEquiposBalanceados(longEquipo) {
    if (!Number.isInteger(longEquipo) || longEquipo <= 0) {
        return [];
    }

    const mezclados = mezclarArray(estudiantes);
    const equipos = [];

    if (mezclados.length === 0) {
        return equipos;
    }

    const cantidadEquipos = Math.ceil(mezclados.length / longEquipo);
    const tamanoBase = Math.floor(mezclados.length / cantidadEquipos);
    const sobrantes = mezclados.length % cantidadEquipos;

    let inicio = 0;

    for (let i = 0; i < cantidadEquipos; i++) {
        const tamanoActual = tamanoBase + (i < sobrantes ? 1 : 0);

        const equipo = mezclados.slice(inicio, inicio + tamanoActual);

        equipos.push(equipo);

        inicio += tamanoActual;
    }

    return equipos;
}

console.log("=== EQUIPOS BALANCEADOS ===");

const equiposBalanceados = crearEquiposBalanceados(4);

mostrarEquipos(equiposBalanceados);

console.log(
    "Tamaños de equipos:",
    equiposBalanceados.map(equipo => equipo.length)
);

const contenedor = document.getElementById("lista-equipos");

const botonSortear = document.getElementById("boton-sortear");

function mostrarEquiposEnPagina(equipos) {
    contenedor.replaceChildren();

    equipos.forEach(function(equipo, indice) {
        const titulo = document.createElement("h3");
        titulo.textContent = `Equipo ${indice + 1}`;

        const lista = document.createElement("ol");

        equipo.forEach(function(estudiante) {
            const elemento = document.createElement("li");
            elemento.textContent = estudiante;
            lista.appendChild(elemento);
        });

        contenedor.appendChild(titulo);
        contenedor.appendChild(lista);
    });
}


botonSortear.addEventListener("click", function() {
    const equipos = crearEquiposBalanceados(5);
    mostrarEquiposEnPagina(equipos);
});

contenedor.textContent = "Presiona el botón para sortear los equipos.";