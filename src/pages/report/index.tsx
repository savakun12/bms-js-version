import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  BadgeDollarSign,
  Users,
  Ticket,
  Building2,
  Shield,
  ChevronLeft,
  FileText,
  BarChart,
  PieChart,
  LineChart,
  Table
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

const ReportTile = ({ title, icon: Icon, bgColor, borderColor, onClick }) => (
  <Card 
    className={`${bgColor} p-6 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer border-l-4 ${borderColor}`}
    onClick={onClick}
  >
    <div className="flex flex-col items-center text-center space-y-4">
      <div className="p-3 bg-white rounded-full">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    </div>
  </Card>
);

const SimpleView = ({ title, onBack, bgColor }) => (
  <div className="animate-in slide-in-from-right">
    <button 
      onClick={onBack}
      className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
    >
      <ChevronLeft className="w-5 h-5 mr-2" />
      Kembali
    </button>
    <Card className={`p-6 border-l-4 ${bgColor}`}>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-gray-600">Preview laporan {title}</p>
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg mt-4">
          <p className="text-gray-500">Data laporan akan ditampilkan di sini</p>
        </div>
      </div>
    </Card>
  </div>
);

export default function DashboardPage() {
  const [selectedReport, setSelectedReport] = useState(null);
  const [selectedSubItem, setSelectedSubItem] = useState(null);

  const getIcon = (index) => {
    const icons = [FileText, BarChart, PieChart, LineChart, Table];
    return icons[index % icons.length];
  };

  const reports = [
    {
      title: "Laporan Keuangan",
      icon: BadgeDollarSign,
      bgColor: "bg-blue-50",
      borderColor: "border-blue-500",
      subItems: [
        { title: "Laporan Tagihan Penghuni", bgColor: "bg-blue-100", borderColor: "border-blue-400" },
        { title: "Laporan Pembayaran Penghuni", bgColor: "bg-indigo-100", borderColor: "border-indigo-400" },
        { title: "Laporan Pemasukan dan Pengeluaran", bgColor: "bg-cyan-100", borderColor: "border-cyan-400" },
        { title: "Laporan Rekapan Denda dan Keterlambatan", bgColor: "bg-sky-100", borderColor: "border-sky-400" }
      ]
    },
    {
      title: "Laporan Penghuni & Unit",
      icon: Users,
      bgColor: "bg-green-50",
      borderColor: "border-green-500",
      subItems: [
        { title: "Laporan Unit Terisi vs Kosong", bgColor: "bg-green-100", borderColor: "border-green-400" },
        { title: "Laporan Penghuni Aktif", bgColor: "bg-emerald-100", borderColor: "border-emerald-400" },
        { title: "Laporan Penghuni yang Keluar/Menunggak", bgColor: "bg-lime-100", borderColor: "border-lime-400" },
        { title: "Laporan Kepemilikan dan Penyewa", bgColor: "bg-teal-100", borderColor: "border-teal-400" }
      ]
    },
    {
      title: "Laporan Tiket & Performa Tim",
      icon: Ticket,
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-500",
      subItems: [
        { title: "Laporan Tiket Pengaduan", bgColor: "bg-yellow-100", borderColor: "border-yellow-400" },
        { title: "Laporan Performa Teknisi dan Security", bgColor: "bg-amber-100", borderColor: "border-amber-400" }
      ]
    },
    {
      title: "Laporan Fasilitas dan Komunitas",
      icon: Building2,
      bgColor: "bg-purple-50",
      borderColor: "border-purple-500",
      subItems: [
        { title: "Laporan Pemakaian Fasilitas", bgColor: "bg-purple-100", borderColor: "border-purple-400" },
        { title: "Laporaan Aktivitas Komunitas", bgColor: "bg-violet-100", borderColor: "border-violet-400" }
      ]
    },
    {
      title: "Laporan Paket dan Keamanan",
      icon: Shield,
      bgColor: "bg-red-50",
      borderColor: "border-red-500",
      subItems: [
        { title: "Laporan Paket Diterima/Dijemput", bgColor: "bg-red-100", borderColor: "border-red-400" },
        { title: "Laporan Keamanan dan Insiden", bgColor: "bg-rose-100", borderColor: "border-rose-400" }
      ]
    }
  ];

  const renderContent = () => {
    if (selectedSubItem) {
      return (
        <SimpleView 
          title={selectedSubItem.title}
          onBack={() => setSelectedSubItem(null)}
          bgColor={selectedSubItem.borderColor}
        />
      );
    }

    if (selectedReport) {
      return (
        <div className="space-y-4 animate-in slide-in-from-right">
          <button 
            onClick={() => setSelectedReport(null)}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Kembali
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedReport.subItems.map((item, index) => {
              const Icon = getIcon(index);
              return (
                <ReportTile
                  key={index}
                  title={item.title}
                  icon={Icon}
                  bgColor={item.bgColor}
                  borderColor={item.borderColor}
                  onClick={() => setSelectedSubItem(item)}
                />
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <ReportTile
            key={index}
            title={report.title}
            icon={report.icon}
            bgColor={report.bgColor}
            borderColor={report.borderColor}
            onClick={() => setSelectedReport(report)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Reports</h2>
        </div>

        {renderContent()}
      </main>
    </div>
  );
}