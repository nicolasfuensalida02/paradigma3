import { input, rl } from "./input";
import { Tarea, ITarea } from "./Tarea";

const tareas: ITarea[] = [];

async function crearTarea() {

    let titulo: string;
    do {
        titulo = await input("Título de la tarea: ");
        if (titulo.trim() === "") {
            console.log("El titulo no puede ir vacio...\n");
            return;
        } else if (titulo.length > 500) {
            console.log("El titulo no puede tener mas de 500 caracteres...\n");
            return;
        }
    } while (titulo.trim() === "" || titulo.length > 500);



    let descripcion: string;
    do {
        descripcion = await input("Descripción: ");
        if (descripcion.length > 1000) {
            console.log("La descripcion no puede tener mas de 1000 caracteres...\n");
            return;
        }
    } while (descripcion.length > 1000);


    let estadoFinal: string;
    do {
        const estado = await input("Estado (Pendiente/En curso/Terminada/Cancelada): ");
        estadoFinal = estado.charAt(0).toUpperCase() + estado.slice(1).toLowerCase();
        if (!["Pendiente", "En curso", "Terminada", "Cancelada"].includes(estadoFinal)) {
            console.log("Estado invalido. Usa: Pendiente / En curso / Terminada / Cancelada\n");
        }
    } while (!["Pendiente", "En curso", "Terminada", "Cancelada"].includes(estadoFinal));



    let dificultadFinal: string;
    do {
        const dificultad = await input("Dificultad (Facil/Medio/Dificil): ");
        dificultadFinal = dificultad.charAt(0).toUpperCase() + dificultad.slice(1).toLowerCase();
        if (!["Facil", "Medio", "Dificil"].includes(dificultadFinal)) {
            console.log("Dificultad invalida. Usa: Facil / Medio / Dificil\n");
        }
    } while (!["Facil", "Medio", "Dificil"].includes(dificultadFinal));

    let vencimiento: Date;
    do {
        const vencimientoStr = await input("Fecha de vencimiento (YYYY-MM-DD): ");
        vencimiento = new Date(vencimientoStr);
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        if (isNaN(vencimiento.getTime())) {
            console.log("La fecha ingresada no es valida.\n");
        } else if (vencimiento < hoy) {
            console.log("La fecha debe ser hoy o una fecha futura.\n");
        } else {
            break;
        }
    } while (true);



    let nuevaTarea = new (Tarea as any)(titulo, descripcion, estadoFinal, dificultadFinal, vencimiento);
    tareas.push(nuevaTarea);
    console.log("\nTarea creada exitosamente...\n");
}

function mostrarTareas() {
    if (tareas.length === 0) {
        console.log("No hay tareas registradas.");
        return;
    }

    console.log("\n📋 Lista de tareas:");
    tareas.forEach((tarea, i) => {
        console.log(`\nTarea ${i + 1}:`);
        console.log(`Título: ${tarea.getTitulo()}`);
        console.log(`Descripción: ${tarea.getDescripcion()}`);
        console.log(`Estado: ${tarea.getEstado()}`);
        console.log(`Dificultad: ${tarea.getDificultad()}`);
        console.log(`Vencimiento: ${tarea.getVencimiento().toDateString()}`);
    });
    console.log();
}

async function buscarTarea() {
    const tituloBuscado = await input("Ingresa el título de la tarea a buscar: ");
    const tareaEncontrada = tareas.find(t => t.getTitulo().toLowerCase() === tituloBuscado.toLowerCase());

    if (tareaEncontrada) {
        console.log("\nTarea encontrada:");
        console.log(`Título: ${tareaEncontrada.getTitulo()}`);
        console.log(`Descripción: ${tareaEncontrada.getDescripcion()}`);
        console.log(`Estado: ${tareaEncontrada.getEstado()}`);
        console.log(`Dificultad: ${tareaEncontrada.getDificultad()}`);
        console.log(`Vencimiento: ${tareaEncontrada.getVencimiento().toDateString()}\n`);
    } else {
        console.log("\nNo se encontró ninguna tarea con ese título.\n");
    }
}


async function menu() {
    let nombre: string = await input("Ingrese su nombre: ");
    console.clear();
    console.log(`Bienvenido [${nombre}]\n\n`);
    let opcion = "";
    while (opcion !== "4") {
        console.log("[Menu de tareas]\n\n");
        console.log("1 - Crear tareas");
        console.log("2 - Ver tareas");
        console.log("3 - Buscar tareas");
        console.log("4 - Salir");
        opcion = await input("Selecciona una opción: ");

        switch (opcion) {
            case "1": await crearTarea(); break;
            case "2": await mostrarTareas(); break;
            case "3": await buscarTarea(); break;
            case "4": console.log("Saliendo...\n"); rl.close(); break;
            default: console.log("Opcion incorrecta.\n"); break;
        }
    }
}

menu();
