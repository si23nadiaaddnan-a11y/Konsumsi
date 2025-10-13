import { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold">Sistem Konsumsi</h1>
        </div>
      </header>

      {/* Konten utama */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-8 w-full">
        {children}
      </main>

      {/* Footer (opsional) */}
      <footer className="py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} IT Department
      </footer>
    </div>
  );
}
