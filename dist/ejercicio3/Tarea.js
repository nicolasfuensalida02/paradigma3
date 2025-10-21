"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarea = Tarea;
function Tarea(titulo, descripcion, estado, dificultad, vencimiento) {
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.estado = estado;
    this.dificultad = dificultad;
    this.vencimiento = vencimiento;
}
Tarea.prototype.getTitulo = function () {
    return this.titulo;
};
Tarea.prototype.getDescripcion = function () {
    return this.descripcion;
};
Tarea.prototype.getEstado = function () {
    return this.estado;
};
Tarea.prototype.getDificultad = function () {
    return this.dificultad;
};
Tarea.prototype.getVencimiento = function () {
    return this.vencimiento;
};
