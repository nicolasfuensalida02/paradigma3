import { input, rl } from "./input"
import { Calculadora } from "./Calculadora";

async function main(): Promise<void> {

    let opcion;

    do {

        let num1: number = Number(await input("Ingrese el primer numero: "));
        let num2: number = Number(await input("Ingrese el segundo numero: "));

        let calculadora = new Calculadora(num1, num2);

        console.log("\nSeleccione una operación:");
        console.log("1. Suma");
        console.log("2. Resta");
        console.log("3. Multiplicación");
        console.log("4. División");
        console.log("0. Salir");

        opcion = await input("Ingrese la opcion: ");

        switch (opcion) {
            case "1": await calculadora.suma(); break;
            case "2": await calculadora.resta(); break;
            case "3": await calculadora.multiplicacion(); break;
            case "4": await calculadora.division(); break;
            case "0": console.log("Saliendo..."); rl.close(); break;
            default: console.log("Opcion incorrecta..."); break;
        }

    } while (opcion !== "0");

    console.log(".................");

}

main();