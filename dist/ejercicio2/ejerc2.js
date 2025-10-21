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
const Calculadora_1 = require("./Calculadora");
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        let opcion;
        do {
            let num1 = Number(yield (0, input_1.input)("Ingrese el primer numero: "));
            let num2 = Number(yield (0, input_1.input)("Ingrese el segundo numero: "));
            let calculadora = new Calculadora_1.Calculadora(num1, num2);
            console.log("\nSeleccione una operación:");
            console.log("1. Suma");
            console.log("2. Resta");
            console.log("3. Multiplicación");
            console.log("4. División");
            console.log("0. Salir");
            opcion = yield (0, input_1.input)("Ingrese la opcion: ");
            switch (opcion) {
                case "1":
                    yield calculadora.suma();
                    break;
                case "2":
                    yield calculadora.resta();
                    break;
                case "3":
                    yield calculadora.multiplicacion();
                    break;
                case "4":
                    yield calculadora.division();
                    break;
                case "0":
                    console.log("Saliendo...");
                    input_1.rl.close();
                    break;
                default:
                    console.log("Opcion incorrecta...");
                    break;
            }
        } while (opcion !== "0");
        console.log(".................");
    });
}
main();
