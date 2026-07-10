class Restaurante {
    constructor(nombre, categoria, calificacion) {
        this.nombre = nombre;
        this.categoria = categoria;
        this.calificacion = calificacion;
    }

    describir() {
        console.log(`${"⛺".padEnd(3)} ${"Nombre".padEnd(15)} -> ${this.nombre}`);
        console.log(`${"👌".padEnd(3)} ${"Categoría".padEnd(15)} -> ${this.categoria}`);
        console.log(`${"⭐".padEnd(3)} ${"Calificación".padEnd(15)} -> ${this.calificacion}\n`);
    }

    estaBienCalificado(){
        return this.calificacion >= 4.5;
    }
}

const restaurante = new Restaurante("Doña Isidra", "Corrientazo", 3.5);
const restaurante2 = new Restaurante("El Buen Sabor", "Comida rápida", 4.7);


restaurante.describir();
restaurante2.describir();

console.log (`El restaurante ${restaurante.nombre} está bien calificado? ${restaurante.estaBienCalificado() ? "Sí" : "No"}`);
console.log (`El restaurante ${restaurante2.nombre} está bien calificado? ${restaurante2.estaBienCalificado() ? "Sí" : "No"}`);
