export const ivaRate = 0.12;

export interface Product {
  name: string;
  price: number;
}

export function calculateSubtotal(products: Product[]): number {
  return products.reduce((acc, product) => acc + product.price, 0);
}

export function calculateIVA(subtotal: number): number {
  return subtotal * ivaRate;
}

export function calculateTotal(subtotal: number, iva: number): number {
  return subtotal + iva;
}
