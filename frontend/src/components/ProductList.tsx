"use client";
import { Product } from "../lib/api";
import { useState } from "react";

type Props = {
  products: Product[];
  onSubmit: (
    items: Array<{ productId: string; quantity: number }>,
    customerId: string
  ) => void;
};

export default function ProductList({ products, onSubmit }: Props) {
  // Local state for simple cart
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [customerId, setCustomerId] = useState("cust-001");

  const total = products.reduce(
    (sum, p) => sum + (quantities[p.id] || 0) * p.price,
    0
  );

  const updateQty = (id: string, val: number) => {
    console.log("id", id);
    console.log("val", val);

    setQuantities((q) => ({ ...q, [id]: Math.max(0, Math.floor(val) || 0) }));
  };
  console.log("vvvv", quantities);
  const submit = () => {
    const items = Object.entries(quantities)
      .filter(([_, q]) => q > 0)
      .map(([productId, quantity]) => ({ productId, quantity }));
    if (items.length === 0) return alert("Select at least one item");
    onSubmit(items, customerId);
  };

  return (
    <div className="space-y-4">
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <label>Customer ID:</label>
        <input
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          placeholder="cust-001"
          style={{ padding: 6, border: "1px solid #ddd", borderRadius: 6 }}
        />
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #eee" }}>
            <th>Name</th>
            <th>Price</th>
            <th style={{ width: 120 }}>Qty</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} style={{ borderBottom: "1px solid #f2f2f2" }}>
              <td>{p.name}</td>
              <td>${p.price.toFixed(2)}</td>
              <td>
                <input
                  type="number"
                  min={0}
                  value={quantities[p.id] || 0}
                  onChange={(e) => updateQty(p.id, Number(e.target.value))}
                  style={{
                    width: 80,
                    padding: 6,
                    border: "1px solid #ddd",
                    borderRadius: 6,
                  }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>

      <button
        onClick={submit}
        style={{
          padding: "8px 16px",
          borderRadius: 8,
          border: "1px solid #333",
          cursor: "pointer",
        }}
      >
        Create Order
      </button>
    </div>
  );
}
