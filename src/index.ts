import { ivaRate, type Product, calculateSubtotal, calculateIVA, calculateTotal } from "./functions.js";

const products: Product[] = [
  { name: "Laptop Acer", price: 250.00 },
  { name: "Logitech Mouse", price: 150.50 },
  { name: "USB-C", price: 320.00 },
  { name: "Teclado Personalizado", price: 850.00 },
];

for (const product of products) {
  const subtotal = product.price;
  const iva = calculateIVA(subtotal);
  const total = calculateTotal(subtotal, iva);
  console.log(`Product: ${product.name}, Subtotal: Q${subtotal.toFixed(2)}, IVA: Q${iva.toFixed(2)}, Total: Q${total.toFixed(2)}`);
}

const generalSubtotal = calculateSubtotal(products);
const generalIVA = calculateIVA(generalSubtotal);
const generalTotal = calculateTotal(generalSubtotal, generalIVA);

console.log(`\nItems purchased: ${products.length}`);
console.log(`General subtotal: Q${generalSubtotal.toFixed(2)}`);
console.log(`General IVA (${ivaRate * 100}%): Q${generalIVA.toFixed(2)}`);
console.log(`Final total: Q${generalTotal.toFixed(2)}`);
