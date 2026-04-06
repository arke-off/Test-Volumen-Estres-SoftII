/*
Pilares de POO demostrados:

Encapsulación -> propiedades privadas
Abstracción -> clase Persona
Herencia -> clase Estudiante extiende Persona
Polimorfismo -> método presentarse redefinido
*/

export class Persona {

    private nombre: string;
    private edad: number;

    constructor(nombre: string, edad: number) {
        this.nombre = nombre;
        this.edad = edad;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public presentarse(): string {
        return `Hola, soy ${this.nombre}`;
    }
}

export class Estudiante extends Persona {

    private carrera: string;

    constructor(nombre: string, edad: number, carrera: string) {
        super(nombre, edad);
        this.carrera = carrera;
    }

    public presentarse(): string {
        return `Hola, soy ${this.getNombre()} y estudio ${this.carrera}`;
    }
}