"use client";

// 1. Impor tipe data 'Order' yang Anda butuhkan
import { dummyOrders, type Order } from "@/lib/orders"; 
// ^^^ Pastikan Anda mengimpor 'type Order' juga

// 2. Definisikan interface untuk props
// Nama prop 'orders' harus SAMA PERSIS dengan yang Anda kirim dari OrdersPage
interface OrderTableProps {
  orders: Order[];
}

// 3. Terapkan props ke fungsi komponen
// Hapus dummyOrders dari import jika Anda hanya ingin menampilkan data dari props
// Jika Anda tetap ingin menggunakannya, gunakan saja untuk tipe datanya
export default function OrderTable({ orders }: OrderTableProps) {
  
  // Jika Anda mengirim data melalui props, Anda TIDAK perlu menggunakan dummyOrders di sini.
  // Gunakan saja variabel 'orders' yang berasal dari props.
  // Namun, jika Anda menggunakan dummyOrders sebagai fallback, Anda bisa melakukannya.
  const dataToDisplay = orders.length > 0 ? orders : dummyOrders;
  
  return (
    <div className="w-full border rounded-lg overflow-hidden shadow">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Kegiatan</th>
            <th className="p-3">Menu</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {/* Menggunakan data dari props (atau fallback jika Anda menambahkannya) */}
          {dataToDisplay.map((order) => ( 
            <tr key={order.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{order.id}</td>
              <td className="p-3">{order.kegiatan}</td>
              <td className="p-3">{order.menu}</td>
              <td className="p-3">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}