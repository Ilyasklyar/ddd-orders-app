// Simple fetch wrapper for our API
export type Product = { id: string; name: string; price: number };
export type OrderItem = { productId: string; quantity: number };
export type Order = {
  id: string;
  customerId: string;
  status: string;
  items: OrderItem[];
};

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API}/products`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load products");
  return res.json();
}

export async function fetchOrders(): Promise<Order[]> {
  const res = await fetch(`${API}/orders`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load orders");
  return res.json();
}

export async function createOrder(customerId: string, items: OrderItem[]) {
  const res = await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId, items }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Create order failed: ${text}`);
  }
  return res.json();
}
