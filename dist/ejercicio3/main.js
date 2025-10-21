"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const input_1 = require("./input");
const Tarea_1 = require("./Tarea");
const tareas = [];
function crearTarea() {
    return __awaiter(this, void 0, void 0, function* () {
        let titulo;
        do {
            titulo = yield (0, input_1.input)("Título de la tarea: ");
            if (titulo.trim() === "" || titulo.length > 500) {
                console.log("El titulo no puede ir vacio...\n");
                return;
            }
        } while (titulo.trim() === "" || titulo.length > 500);
        let descripcion = yield (0, input_1.input)("Descripción: ");
        if (descripcion.length > 1000) {
            console.log("La descripcion no puede tener mas de 1000 caracteres...\n");
            return;
        }
        const estado = yield (0, input_1.input)("Estado (Pendiente/En Curso/Terminada/Cancelada): ");
        if (estado !== "pendiente" &&
            estado !== "en curso" &&
            estado !== "terminada" &&
            estado !== "cancelada") {
            console.log("Estado invalido. usa: pendiente, en curso, terminada o cancelada.\n");
            return;
        }
        const estadoFinal = estado.charAt(0).toUpperCase() + estado.slice(1);
        const dificultad = yield (0, input_1.input)("Dificultad (Facil/Medio/Dificil): ");
        dificultad.toUpperCase();
        if (!["Facil", "Medio", "Dificil"].includes(dificultad)) {
            console.log("Dificultades aceptadas: Facil / Medio / Dificil");
            console.log("Respuesta incorrecta: ", dificultad);
            return;
        }
        const vencimientoStr = yield (0, input_1.input)("Fecha de vencimiento (YYYY-MM-DD): ");
        const vencimiento = new Date(vencimientoStr);
        const nuevaTarea = new Tarea_1.Tarea(titulo, descripcion, estado, dificultad, vencimiento);
        tareas.push(nuevaTarea);
        console.log("\n✅ Tarea creada exitosamente...\n");
    });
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
function menu() {
    return __awaiter(this, void 0, void 0, function* () {
        let opcion = "";
        while (opcion !== "4") {
            console.log("=== MENÚ ===");
            console.log("1. Crear tareas");
            console.log("2. Ver tareas");
            console.log("3. Buscar tareas");
            console.log("4. Salir");
            opcion = yield (0, input_1.input)("Selecciona una opción: ");
            switch (opcion) {
                case "1":
                    yield crearTarea();
                    break;
                case "2":
                    mostrarTareas();
                    break;
                case "4":
                    console.log("¡Hasta luego!");
                    input_1.rl.close();
                    break;
                default:
                    console.log("Opcion incorrecta.\n");
            }
        }
    });
}
menu();
