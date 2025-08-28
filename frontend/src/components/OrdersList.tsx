"use client";
import { Order } from "../lib/api";

export default function OrdersList({ orders }: { orders: Order[] }) {
  if (!orders.length) return <div>No orders yet.</div>;
  return (
    <div className="space-y-2">
      {orders.map((o) => (
        <div
          key={o.id}
          style={{ border: "1px solid #eee", borderRadius: 8, padding: 12 }}
        >
          <div>
            <strong>Order:</strong> {o.id}
          </div>
          <div>
            <strong>Customer:</strong> {o.customerId}
          </div>
          <div>
            <strong>Status:</strong> {o.status}
          </div>
          <div>
            <strong>Items:</strong>
          </div>
          <ul>
            {o.items.map((it, idx) => (
              <li key={idx}>
                • {it.productId} × {it.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
