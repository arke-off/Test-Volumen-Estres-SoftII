import { Persona } from "../src/modelos/Persona";

test("persona se presenta correctamente", () => {
    const p = new Persona("Luis",25);
    expect(p.presentarse()).toContain("Luis");
});