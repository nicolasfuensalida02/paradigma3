// import { input, rl } from "./input"

export class Calculadora {

    numeroUno!: number;
    numeroDos!: number;

    public constructor(numeroUno: number, numeroDos: number) {
        this.numeroUno = numeroUno;
        this.numeroDos = numeroDos;
    }

    public getNumeroUno(): number {
        return this.numeroUno;
    }

    public setNumeroUno(numeroUno: number) {
        this.numeroUno = numeroUno;
    }

    public getNumeroDos(): number {
        return this.numeroDos;
    }

    public setNumeroDos(numeroDos: number) {
        this.numeroDos = numeroDos;
    }

    async suma(): Promise<void> {
        const suma = this.numeroUno + this.numeroDos;
        console.log(`La suma entre ${this.numeroUno} y ${this.numeroDos} es: [${suma}]`);
    }

    async resta(): Promise<void> {
        const resta = this.numeroUno - this.numeroDos;
        console.log(`La resta entre ${this.numeroUno} y ${this.numeroDos} es: [${resta}]`);
    }

    async multiplicacion(): Promise<void> {
        const multiplicacion = this.numeroUno * this.numeroDos;
        console.log(`La multiplicacion entre ${this.numeroUno} y ${this.numeroDos} es: [${multiplicacion}]`);
    }

    async division(): Promise<void> {
        if (this.numeroDos === 0) {
            console.log("No se puede dividir por 0...");
            return;
        }

        const division = this.numeroUno / this.numeroDos;
        console.log(`La division entre ${this.numeroUno} y ${this.numeroDos} es: [${division}]`);

    }

}
