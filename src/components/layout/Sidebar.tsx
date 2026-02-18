import { useState } from "react";
import { Building, Users, DollarSign, Ticket, Dumbbell, Package, ChartBar, MessageSquare, Home, Store } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Dashboard", icon: Building, path: "/" },
  { title: "Users", icon: Users, path: "/users" },
  { title: "Building", icon: Building, path: "/building" },
  { title: "Residence", icon: Home, path: "/residence" },
  { title: "Billing", icon: DollarSign, path: "/billing" },
  { title: "Tickets", icon: Ticket, path: "/tickets" },
  { title: "Facilities", icon: Dumbbell, path: "/facilities" },
  { title: "Community", icon: MessageSquare, path: "/community" },
  { title: "Packages", icon: Package, path: "/packages" },
  { title: "Tenant", icon: Store, path: "/tenant" },
  { title: "Reports", icon: ChartBar, path: "/report" },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="relative">
      {/* Backdrop overlay when sidebar is open */}
      {!isCollapsed && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}
      
      {/* Toggle button that appears when sidebar is collapsed */}
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="fixed left-0 top-4 p-2 bg-[#a98142] text-white rounded-r-lg z-50 shadow-lg hover:bg-[#b68e4c] transition-colors"
          aria-label="Open Sidebar"
        >
          <svg 
            className="w-6 h-6"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      )}
      
      <aside className={cn(
        "h-screen fixed left-0 top-0 z-40 transition-all duration-300 ease-in-out",
        "bg-gradient-to-b from-[#a17c3a] to-[#b8934d]", // Warna old gold yang lebih halus
        isCollapsed ? "w-0 lg:w-20" : "w-64",
        "transform transition-transform duration-300",
        isCollapsed ? "-translate-x-full lg:translate-x-0" : "translate-x-0"
      )}>
        <div className="h-full px-3 py-4 overflow-y-auto">
          <div className="mb-8 flex items-center justify-between">
            <h2 className={cn(
              "text-white font-semibold transition-all duration-300 origin-left",
              isCollapsed ? "opacity-0 scale-0" : "opacity-100 scale-100"
            )}>
              Building Management
            </h2>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg hover:bg-[#b08c44]/50 transition-colors"
              aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              <svg 
                className="w-6 h-6 text-white transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ transform: isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isCollapsed ? "M13 19l9-7 -9-7v14zm-10 0l9-7 -9-7v14z" : "M11 19l-9-7 9-7v14zm10 0l-9-7 9-7v14z"}
                />
              </svg>
            </button>
          </div>

          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.title}>
                <a
                  href={item.path}
                  className="flex items-center p-2 text-base font-normal text-white rounded-lg hover:bg-[#b08c44]/50 group transition-all duration-200"
                >
                  <item.icon className={cn(
                    "w-6 h-6 transition-all duration-300",
                    isCollapsed ? "text-white" : "text-[#e3d4a7]"
                  )} />
                  <span className={cn(
                    "ml-3 whitespace-nowrap transition-all duration-300 origin-left",
                    isCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto"
                  )}>
                    {item.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}