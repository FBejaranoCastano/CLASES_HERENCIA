class Pelicula {
    constructor (titulo, duracion) {
        this.titulo = titulo;
        this.duracion = duracion;
        this.precioBase = 15000;
    }

    precioBoleta () {
        return this.precioBase;
    }

    ficha () {
        console.log (`${"🎬".padEnd (3)} ${"Título".padEnd (15)} -> ${this.titulo}`);
        console.log (`${"⏱️".padEnd (3)} ${"Duración".padEnd (15)} -> ${this.duracion} minutos\n`);
        console.log (`${"💰".padEnd (3)} ${"Precio base".padEnd (15)} -> $${this.precioBoleta()}\n`);
    }
}

class PeliculaVIP extends Pelicula {
    constructor (titulo, duracion,incluyeComida) {
        super (titulo, duracion);
        this.incluyeComida = incluyeComida;
    }

    precioBoleta () {
        let precio = super.precioBoleta() + 25000;

        if (this.incluyeComida) {
            precio += 18000;
        }

        return precio;
    }

}

const normal = new Pelicula("Superman", 130);
const vip = new PeliculaVIP("Jurassic World", 145, false);

normal.ficha();

console.log("=".repeat(30));
console.log (`El precio para Pelicula VIP`)
console.log("=".repeat(30));

vip.ficha();
