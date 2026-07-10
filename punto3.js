class UsuarioNequi {

    constructor (nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }

    enviar (monto) {

        if (monto > this.saldo) {
            return `No tienes suficiente saldo para enviar $${monto}. Saldo disponible: $${this.saldo}`;
        }

        this.saldo -= monto;
        return `Has enviado $${monto}. Saldo restante: $${this.saldo}`;
    }
}

class ComercioNequi extends UsuarioNequi {

    constructor (nombre, saldo, comision) {
        super (nombre, saldo);
        this.comision = comision;
    }

    enviar (monto) {

        const valorComision = monto * (this.comision / 100);
        const montoTotal = monto + valorComision;

        const mensaje = super.enviar (montoTotal);

        return `${mensaje} (Incluye una comisión de $${valorComision})`;
    }
}

console.log ("--- INICIANDO PRUEBAS ---");

const cliente = new UsuarioNequi ("Carlos", 100000);
const tienda = new ComercioNequi ("Supermercado Éxito", 100000, 3);

console.log (`Saldo inicial de ${cliente.nombre}: $${cliente.saldo}`);
console.log (`Saldo inicial de ${tienda.nombre}: $${tienda.saldo} (Comisión: ${tienda.comision}%)`);
console.log ("---------------------------------------\n");

console.log ("Resultado Cliente:", cliente.enviar (50000));

console.log ("Resultado Comercio:", tienda.enviar (50000));

console.log ("---------------------------------------");
console.log ("--- COMPARACIÓN DE SALDOS FINALES ---");
console.log (`Saldo final de ${cliente.nombre}: $${cliente.saldo}`);
console.log (`Saldo final de ${tienda.nombre}: $${tienda.saldo}`);
