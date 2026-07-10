class Vehiculo {
    constructor(placa, pasajeros){
        this.placa = placa;
        this.pasajeros =pasajeros;
    }

    tarifa(){
        return 2950;
    }

    reporte(){
        return `${"🚗".padEnd(3)} ${"Placa".padEnd(15)} -> ${this.placa}\n` +
               `${"👥".padEnd(3)} ${"Pasajeros".padEnd(15)} -> ${this.pasajeros}\n` +
               `${"💰".padEnd(3)} ${"Tarifa".padEnd(15)} -> $${this.tarifa()}\n`;
    }
}

class Alimentador extends Vehiculo {

    tarifa () {
        return 0;
    }
}

class BusDual extends Vehiculo {
    constructor (placa, pasajeros, esElectrico) {
        super (placa, pasajeros);
        this.esElectrico = esElectrico;
    }

    tarifa () {
        return this.esElectrico ? 2500 : 3200;
    }

}

class BusArticulado extends Vehiculo {
    tarifa () {
        return 3500;
    }
    
}

const flota = [
    new Vehiculo("ABC123", 4),
    new Alimentador("DEF456", 30),
    new BusDual("GHI789", 40, true),
    new BusDual("JKL012", 40, false),
    new BusArticulado("MNO345", 60)
];

for (const flotaElement of flota) {
    console.log(flotaElement.reporte());
}
