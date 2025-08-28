"use client";

import { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import OrdersList from "../components/OrdersList";
import {
  fetchProducts,
  fetchOrders,
  createOrder,
  Product,
  Order,
} from "../lib/api";

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const [ps, os] = await Promise.all([fetchProducts(), fetchOrders()]);
      setProducts(ps);
      setOrders(os);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const onCreate = async (
    items: Array<{ productId: string; quantity: number }>,
    customerId: string
  ) => {
    await createOrder(customerId, items);
    await load();
    alert("Order created");
  };
  console.log("products", products);
  return (
    <main style={{ maxWidth: 900, margin: "20px auto", padding: 16 }}>
      <h1>DDD Orders Demo</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
          <section>
            <h2>Products</h2>
            <ProductList products={products} onSubmit={onCreate} />
          </section>
          <section>
            <h2>Orders</h2>
            <OrdersList orders={orders} />
          </section>
        </div>
      )}
    </main>
  );
}
