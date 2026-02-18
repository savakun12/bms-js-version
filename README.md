# Building Management System (BMS)

Sistem manajemen gedung berbasis web yang dibangun dengan React, TypeScript, dan Supabase untuk mengelola operasional gedung secara efisien.

## 🚀 Fitur Utama

- **Dashboard** - Overview metrics dan statistik gedung
- **User Management** - Kelola pengguna dan hak akses
- **Building Management** - Manajemen data gedung dan unit
- **Residence Management** - Kelola data penghuni
- **Tenant Management** - Manajemen data penyewa
- **Billing System** - Sistem tagihan dan pembayaran
- **Ticket System** - Sistem tiket untuk keluhan dan permintaan
- **Facilities Management** - Kelola fasilitas gedung
- **Community Features** - Fitur komunitas penghuni
- **Package Delivery** - Manajemen paket dengan QR Scanner
- **Reports** - Laporan dan analitik

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Components**: Shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Form Handling**: React Hook Form + Zod
- **Backend**: Supabase
- **Icons**: Lucide React
- **Charts**: Recharts
- **QR Scanner**: html5-qrcode

## 📋 Prerequisites

Pastikan Anda telah menginstall:

- Node.js (v18 atau lebih tinggi)
- npm atau yarn atau bun
- Git

## 🔧 Installation

1. Clone repository:
```bash
git clone https://github.com/savakun12/bms-js-version.git
cd bms-js-version
```

2. Install dependencies:
```bash
npm install
# atau
yarn install
# atau
bun install
```

3. Setup environment variables:
Buat file `.env` di root project dan tambahkan konfigurasi Supabase:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Jalankan development server:
```bash
npm run dev
# atau
yarn dev
# atau
bun dev
```

5. Buka browser dan akses `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Menjalankan development server
- `npm run build` - Build production
- `npm run build:dev` - Build development mode
- `npm run lint` - Menjalankan ESLint
- `npm run preview` - Preview production build

## 📁 Project Structure

```
bms-js-version/
├── src/
│   ├── components/        # Reusable components
│   │   ├── ui/           # Shadcn UI components
│   │   ├── billing/      # Billing components
│   │   ├── building/     # Building components
│   │   ├── community/    # Community components
│   │   ├── facilities/   # Facilities components
│   │   ├── packages/     # Package delivery components
│   │   ├── residence/    # Residence components
│   │   ├── tenant/       # Tenant components
│   │   ├── tickets/      # Ticket system components
│   │   └── users/        # User management components
│   ├── pages/            # Page components
│   ├── hooks/            # Custom React hooks
│   ├── integrations/     # Third-party integrations
│   │   └── supabase/     # Supabase client & types
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main App component
│   └── main.tsx          # Entry point
├── public/               # Static assets
└── supabase/            # Supabase configuration

```

## 🔐 Authentication

Sistem ini menggunakan Supabase Authentication. Pastikan Anda telah mengkonfigurasi authentication di Supabase dashboard.

## 🗄️ Database

Database menggunakan Supabase PostgreSQL. Schema dan migrations dapat ditemukan di folder `supabase/`.

## 🎨 UI Components

Project ini menggunakan Shadcn/ui yang dibangun di atas Radix UI. Semua komponen UI dapat ditemukan di `src/components/ui/`.

## 📱 Responsive Design

Aplikasi ini fully responsive dan dapat diakses dari desktop, tablet, dan mobile devices.

## 🤝 Contributing

Contributions are welcome! Silakan buat pull request atau buka issue untuk bug reports dan feature requests.

## 📄 License

ISC

## 👨‍💻 Author

savakun12

## 📞 Support

Jika Anda memiliki pertanyaan atau membutuhkan bantuan, silakan buka issue di repository ini.

---

Made with ❤️ using React + TypeScript + Supabase
