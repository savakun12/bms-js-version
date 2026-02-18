import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { Users, Building, Ticket } from "lucide-react";

// Custom Rupiah Icon
const RupiahIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14 7.66922V6C14 4.89543 13.1046 4 12 4H8C6.89543 4 6 4.89543 6 6V18C6 19.1046 6.89543 20 8 20H12C13.1046 20 14 19.1046 14 18V16.3308" />
    <path d="M11 11H18" />
    <path d="M11 8H18" />
    <path d="M11 14H18" />
  </svg>
);

// Format Rupiah function
const formatRupiah = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

const Index = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Residents"
            value="234"
            icon={Users}
            trend={{ value: 12, isPositive: true }}
          />
          <MetricCard
            title="Unpaid Bills"
            value={formatRupiah(12543000)}
            icon={RupiahIcon}
            trend={{ value: 8, isPositive: false }}
          />
          <MetricCard
            title="Monthly Income"
            value={formatRupiah(45234000)}
            icon={RupiahIcon}
            trend={{ value: 23, isPositive: true }}
          />
          <MetricCard
            title="Occupancy Rate"
            value="87%"
            icon={Building}
            trend={{ value: 5, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-white border border-gold-light/50 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tiket Terbaru</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center p-4 rounded-lg bg-cream">
                  <Ticket className="w-5 h-5 text-gold mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Permintaan Perbaikan #{i}</p>
                    <p className="text-sm text-gray-600">Unit 304 - Menunggu</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl bg-white border border-gold-light/50 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Gedung</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-cream">
                  <div className="flex items-center">
                    <Building className="w-5 h-5 text-gold mr-3" />
                    <p className="text-sm font-medium text-gray-900">Tower {i}</p>
                  </div>
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                    Beroperasi
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;