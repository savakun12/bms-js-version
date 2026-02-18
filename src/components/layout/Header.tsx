
import { BellIcon, UserCircle } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 fixed top-0 right-0 left-64 bg-white/80 backdrop-blur-sm border-b border-gold-light/50 z-30">
      <div className="flex items-center justify-between h-full px-8">
        <h1 className="text-2xl font-semibold text-gold">Dashboard</h1>
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gold-light/50 transition-colors">
            <BellIcon className="w-6 h-6 text-gold" />
          </button>
          <button className="p-2 rounded-full hover:bg-gold-light/50 transition-colors">
            <UserCircle className="w-6 h-6 text-gold" />
          </button>
        </div>
      </div>
    </header>
  );
}
