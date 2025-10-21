export interface ITarea {
    titulo: string;
    descripcion: string;
    estado: string;
    dificultad: string;
    vencimiento: Date;
    getTitulo(): string;
    getDescripcion(): string;
    getEstado(): string;
    getDificultad(): string;
    getVencimiento(): Date;
}

export function Tarea(this: ITarea, titulo: string, descripcion: string, estado: string, dificultad: string, vencimiento: Date) {
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.estado = estado;
    this.dificultad = dificultad;
    this.vencimiento = vencimiento;
}

Tarea.prototype.getTitulo = function () {
    return this.titulo;
}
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
