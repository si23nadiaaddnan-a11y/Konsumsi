"use client";

import { useState } from "react";
// Pastikan file ini ada di src/lib/orders.ts
import { dummyOrders, type Order } from "@/lib/orders"; 
import OrderTable from "@/components/order/ordertable";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(dummyOrders);

  const handleAddOrder = (newOrder: Order) => {
    setOrders((prev) => [...prev, newOrder]);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Pengajuan Konsumsi Karyawan</h1>

      {/* 📜 Daftar Order */}
      {/* Perbaikan dilakukan di sini.
        Kita asumsikan OrderTable menerima prop bernama 'orders'.
      */}
      <OrderTable orders={orders} /> 
    </div>
  );
}