# Análisis de Herencia y Polimorfismo en JavaScript

## Pregunta

> La clase `PeliculaVIP` no define `ficha()`. Aun así, al imprimir la ficha de una película VIP el precio sale más alto. ¿Por qué, si `ficha()` es la misma que heredó de `Pelicula`?

## Respuesta

La clase `PeliculaVIP` hereda el método `ficha()` de la clase `Pelicula`, por lo que no es necesario volver a implementarlo.

Dentro del método `ficha()` se invoca el método `precioBoleta()` mediante la expresión:

```javascript
this.precioBoleta()
```

Cuando `ficha()` se ejecuta sobre un objeto de tipo `PeliculaVIP`, la palabra clave `this` hace referencia a ese objeto. Debido a que `PeliculaVIP` sobrescribe el método `precioBoleta()`, JavaScript ejecuta la versión definida en la clase hija y no la de la clase padre.

Como resultado, el precio mostrado corresponde al cálculo de una película VIP, que incluye el incremento por la silla VIP y, si aplica, el costo adicional por la comida.

## Conceptos aplicados

- **Herencia:** `PeliculaVIP` reutiliza el método `ficha()` definido en `Pelicula`.
- **Sobrescritura de métodos (Method Overriding):** `PeliculaVIP` redefine el método `precioBoleta()`.
- **Polimorfismo:** Aunque `ficha()` es el mismo método heredado, el comportamiento cambia según el tipo del objeto que lo ejecuta (`Pelicula` o `PeliculaVIP`).

## Conclusión

No es necesario redefinir `ficha()` en la clase `PeliculaVIP` porque el método heredado utiliza `this.precioBoleta()`. Al ejecutarse sobre una instancia de `PeliculaVIP`, JavaScript invoca automáticamente la versión sobrescrita de `precioBoleta()`, permitiendo que el precio mostrado sea el correspondiente a una película VIP.


## Para pensar

### ¿Qué ocurre si dentro de `ComercioNequi` se usa `this.enviar(total)` en lugar de `super.enviar(total)`?

Si dentro de la clase `ComercioNequi` se utiliza `this.enviar(total)`, se estaría llamando nuevamente al método `enviar()` de la propia clase `ComercioNequi`, ya que `this` hace referencia al objeto actual.

Esto produciría una **llamada recursiva infinita**, porque el método volvería a ejecutarse una y otra vez sin llegar nunca al método de la clase padre. Como consecuencia, el programa terminaría lanzando un error similar a:

```text
RangeError: ```Maximum call stack size exceeded
```

## Para pensar

### ¿Quién decide qué tarifa se muestra si el `for` no pregunta el tipo del vehículo?

El `for` no necesita preguntar el tipo de cada vehículo porque todos los objetos de la flota tienen el método `reporte()`. Dentro de este método se llama a `this.tarifa()`, y JavaScript ejecuta automáticamente la versión de `tarifa()` que corresponde a la clase del objeto.

Por ejemplo:

- Un objeto `Vehiculo` utiliza `tarifa()` y retorna **2950**.
- Un objeto `Alimentador` sobrescribe `tarifa()` y retorna **0**.
- Un objeto `BusDual` sobrescribe `tarifa()` y retorna **2500** o **3200**, según si es eléctrico o no.

Este comportamiento se conoce como **polimorfismo**, ya que un mismo método (`reporte()`) obtiene resultados diferentes dependiendo del tipo de objeto que lo ejecuta, sin necesidad de realizar validaciones con `if` o `switch`.

### Reto extra

Si se agrega una nueva clase `BusArticulado` con una tarifa de **3500** y se incluye en el arreglo `flota`, **no es necesario modificar ninguna línea del `for`**.

Solo se debe crear la nueva clase y agregar una instancia al arreglo:

```javascript
class BusArticulado extends Vehiculo {

    tarifa() {
        return 3500;
    }
}

flota.push(new BusArticulado("JKL123", 50));
```

El ciclo continúa funcionando exactamente igual:

```javascript
for (const vehiculo of flota) {
    console.log(vehiculo.reporte());
}
```

### Conclusión

No fue necesario cambiar **ninguna línea del `for`**. Esto demuestra una de las principales ventajas del polimorfismo: es posible agregar nuevos tipos de objetos sin modificar el código que los utiliza, ya que cada clase conoce su propio comportamiento y responde de forma adecuada cuando se invocan sus métodos.
