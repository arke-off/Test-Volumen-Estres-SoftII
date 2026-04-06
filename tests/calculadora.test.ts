import { CalculadoraServicio } from "../src/servicios/CalculadoraServicio";

const calc = new CalculadoraServicio();

test("suma correctamente", () => {
    expect(calc.sumar(2,3)).toBe(5);
});

test("resta correctamente", () => {
    expect(calc.restar(5,3)).toBe(2);
});

test("multiplica correctamente", () => {
    expect(calc.multiplicar(3,4)).toBe(12);
});