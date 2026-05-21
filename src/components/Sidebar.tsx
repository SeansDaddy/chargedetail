import { Home, BarChart2, Calendar, ClipboardCheck, Settings, Users, ArrowLeftRight } from 'lucide-react';
import { cn } from '../lib/utils';

const menuItems = [
  { icon: Home, label: '首页', active: true },
  { icon: BarChart2, label: '数据监控', active: false },
  { icon: Calendar, label: '排单管理', active: false },
  { icon: ClipboardCheck, label: '订单管理', active: false },
  { icon: Users, label: '运维管理', active: false },
  { icon: Settings, label: '基准数据', active: false },
  { icon: ArrowLeftRight, label: '越商', active: false },
];

export default function Sidebar() {
  return (
    <aside className="w-16 md:w-20 bg-[#1e222d] border-r border-[#2d3446] flex flex-col items-center py-6 gap-8 shrink-0 h-screen sticky top-0">
      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
        <div className="w-6 h-6 bg-white rounded-sm rotate-45" />
      </div>
      
      <nav className="flex flex-col gap-6">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={cn(
              "p-3 rounded-xl transition-all duration-200 group relative",
              item.active 
                ? "bg-blue-600/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]" 
                : "text-gray-500 hover:text-gray-300 hover:bg-gray-800"
            )}
          >
            <item.icon size={24} />
            <span className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
              {item.label}
            </span>
          </button>
        ))}
      </nav>
      
      <div className="mt-auto">
        <div className="w-10 h-10 rounded-full border-2 border-gray-700 overflow-hidden cursor-pointer hover:border-blue-500 transition-colors">
          <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" />
        </div>
      </div>
    </aside>
  );
}
