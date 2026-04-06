import { sumar } from "./tipos/TiposBasicos";
import { Persona, Estudiante } from "./modelos/Persona";
import { CalculadoraServicio } from "./servicios/CalculadoraServicio";

console.log("Resultado suma:", sumar(5,3));

const persona = new Persona("Carlos",30);
console.log(persona.presentarse());

const estudiante = new Estudiante("Ana",22,"Ingeniería");
console.log(estudiante.presentarse());

const calc = new CalculadoraServicio();
console.log("Multiplicación:", calc.multiplicar(4,5));