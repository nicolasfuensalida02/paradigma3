"use strict";
// import { input, rl } from "./input"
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
exports.Calculadora = void 0;
class Calculadora {
    constructor(numeroUno, numeroDos) {
        this.numeroUno = numeroUno;
        this.numeroDos = numeroDos;
    }
    getNumeroUno() {
        return this.numeroUno;
    }
    setNumeroUno(numeroUno) {
        this.numeroUno = numeroUno;
    }
    getNumeroDos() {
        return this.numeroDos;
    }
    setNumeroDos(numeroDos) {
        this.numeroDos = numeroDos;
    }
    suma() {
        return __awaiter(this, void 0, void 0, function* () {
            const suma = this.numeroUno + this.numeroDos;
            console.log(`La suma entre ${this.numeroUno} y ${this.numeroDos} es: [${suma}]`);
        });
    }
    resta() {
        return __awaiter(this, void 0, void 0, function* () {
            const resta = this.numeroUno - this.numeroDos;
            console.log(`La resta entre ${this.numeroUno} y ${this.numeroDos} es: [${resta}]`);
        });
    }
    multiplicacion() {
        return __awaiter(this, void 0, void 0, function* () {
            const multiplicacion = this.numeroUno - this.numeroDos;
            console.log(`La multiplicacion entre ${this.numeroUno} y ${this.numeroDos} es: [${multiplicacion}]`);
        });
    }
    division() {
        return __awaiter(this, void 0, void 0, function* () {
            if (this.numeroDos === 0) {
                console.log("No se puede dividir por 0...");
                return;
            }
            const division = this.numeroUno / this.numeroDos;
            console.log(`La division entre ${this.numeroUno} y ${this.numeroDos} es: [${division}]`);
        });
    }
}
exports.Calculadora = Calculadora;
// Construye una calculadora que pueda resolver las 4 operaciones básicas (suma, resta, multiplicación y división). La calculadora debe limitarse a operar con un operador y dos operandos, los cuales debe pedir a la persona usuaria.
