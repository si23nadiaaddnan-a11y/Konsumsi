import { Button } from "@/components/ui/button";
import MainLayout from "@/components/ui/layout/mainlayout";

export default function HomePage() {
  return (
    <MainLayout>
      <div className="p-6">
        <p className="mb-6 text-gray-600">
         Pengajuan Konsumsi Karyawan
        </p>
        <Button>New Order</Button>
      </div>
    </MainLayout>
  );
}
