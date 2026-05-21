import { useState } from 'react';
import { ChevronDown, ChevronRight, Search, RotateCcw, Download } from 'lucide-react';
import { stations } from '../mockData';
import { cn } from '../lib/utils';

export function DataTable() {
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  const toggleRow = (id: string) => {
    setExpandedRows(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-[#212735] rounded-2xl border border-[#2d3446] overflow-hidden">
      {/* Search Header */}
      <div className="p-6 border-b border-[#2d3446] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center bg-[#1a1e2a] border border-[#2d3446] rounded-lg px-3 py-2 gap-2 w-64">
            <Search size={16} className="text-gray-500" />
            <input 
              type="text" 
              placeholder="查询站点名称" 
              className="bg-transparent text-sm text-white outline-none w-full placeholder:text-gray-600"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">异常率</span>
            <select className="bg-[#1a1e2a] border border-[#2d3446] rounded-lg px-3 py-2 text-xs text-white outline-none cursor-pointer">
              <option>95% 以上</option>
              <option>80%-95%</option>
              <option>80% 以下</option>
            </select>
          </div>
          
          <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-lg transition-colors">
            查询
          </button>
          <button className="bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <RotateCcw size={14} /> 重置
          </button>
        </div>
        
        <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-xs">
          <Download size={16} /> 导出
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-gray-500 font-medium bg-[#1a1e2a] uppercase text-[10px] tracking-wider border-b border-[#2d3446]">
            <tr>
              <th className="px-6 py-4">站点名称</th>
              <th className="px-6 py-4 w-40">办事处</th>
              <th className="px-6 py-4 w-48">充电枪可用率 (%)</th>
              <th className="px-6 py-4">设备地址</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2d3446]">
            {stations.map((station) => (
              <>
                <tr 
                  key={station.id} 
                  className={cn(
                    "hover:bg-[#2d3446]/30 transition-colors cursor-pointer group",
                    expandedRows.includes(station.id) && "bg-blue-500/5"
                  )}
                  onClick={() => toggleRow(station.id)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="text-gray-600 group-hover:text-blue-400 transition-colors">
                        {expandedRows.includes(station.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      </div>
                      <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      </div>
                      <span className="font-semibold text-white tracking-tight">{station.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-medium">{station.region}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "font-mono font-bold",
                      station.successRate < 80 ? "text-red-400" : "text-emerald-400"
                    )}>
                      {station.successRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-xs truncate max-w-md">{station.address}</td>
                </tr>
                
                {/* Expanded Details Header and Rows */}
                {expandedRows.includes(station.id) && (
                  <>
                    <tr className="bg-[#1a1e2a]/80 text-[#545c71] text-[10px] font-bold uppercase tracking-wider">
                      <td className="px-6 py-2 border-l-2 border-blue-500 pl-16">设备</td>
                      <td className="px-6 py-2">ESN</td>
                      <td className="px-6 py-2 font-medium">充电枪可用率</td>
                      <td className="px-6 py-2">设备地址</td>
                    </tr>
                    {station.details?.map((unit) => (
                      <tr key={unit.id} className="bg-[#1a1e2a]/40 group/sub">
                        <td className="px-6 py-2 border-l-2 border-blue-500 pl-16 text-gray-400 text-xs group-hover/sub:text-gray-200 transition-colors">{unit.name}</td>
                        <td className="px-6 py-2 text-gray-500 text-xs font-mono">{unit.sn}</td>
                        <td className="px-6 py-2 text-gray-400 font-mono text-xs">{unit.successRate}%</td>
                        <td className="px-6 py-2 text-gray-600 text-[10px] truncate max-w-md">{unit.address}</td>
                      </tr>
                    ))}
                  </>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="p-4 bg-[#1a1e2a] flex items-center justify-between">
        <span className="text-xs text-gray-500">共计 12 条记录</span>
        <div className="flex items-center gap-2">
            <button className="px-2 py-1 bg-[#2d3446] rounded text-gray-400 hover:text-white transition-colors">&lt;</button>
            <button className="px-2 py-1 bg-blue-600 rounded text-white text-xs">1</button>
            <button className="px-2 py-1 bg-[#2d3446] rounded text-gray-400 hover:text-white transition-colors">&gt;</button>
            <select className="bg-transparent border-none text-xs text-gray-500 focus:ring-0">
                <option>10条/页</option>
            </select>
        </div>
      </div>
    </div>
  );
}
