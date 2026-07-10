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
RangeError: Maximum call stack size exceeded
