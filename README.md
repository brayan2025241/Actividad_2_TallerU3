# Actividad_2_TallerU3
Actividad 2 de taller Bimestre 3

PROYECTO:

- Define la constante ivaRate con un valor de 0.12 (12% de IVA).
- Define la interfaz Product con las propiedades name (string) y price (number).
- Exporta tres funciones:
  - calculateSubtotal(products): suma los precios de todos los productos.
  - calculateIVA(subtotal): calcula el IVA multiplicando el subtotal por ivaRate.
  - calculateTotal(subtotal, iva): suma el subtotal y el IVA para obtener el total.

src/index.ts:
- Importa las funciones y la interfaz desde ./functions.js.
- Define un arreglo de productos de ejemplo con precios en quetzales.
- Recorre el arreglo e imprime en consola el detalle individual de cada producto (nombre, subtotal, IVA y total).
- Al final, calcula e imprime un resumen general de toda la compra (items comprados, subtotal general, IVA general y total final).
- Todos los mensajes en consola estan en ingles.