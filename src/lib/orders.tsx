export interface Order {
  id: string;
  kegiatan: string;
  menu: string;
  status: "Menunggu" | "Diproses" | "Selesai";
}

export const dummyOrders: Order[] = [
  {
    id: "ORD001",
    kegiatan: "Rapat Divisi",
    menu: "Nasi Kotak",
    status: "Menunggu",
  },
  {
    id: "ORD002",
    kegiatan: "Pelatihan",
    menu: "Snack Box",
    status: "Diproses",
  },
  {
    id: "ORD003",
    kegiatan: "Workshop",
    menu: "Buffet",
    status: "Selesai",
  },
];
