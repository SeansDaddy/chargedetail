import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { dailyMetrics, anomalyReasons } from '../mockData';
import { MoreHorizontal, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export function MetricsSection() {
  return (
    <div className="flex gap-6 mb-8">
      {/* Line Chart Card */}
      <div className="bg-[#1c222d] rounded-2xl p-6 border border-[#2d3446] flex-1 shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">充电枪可用率</h3>
            <div className="flex items-center gap-3">
              <span className="text-5xl font-bold bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent tracking-tighter">95.1%</span>
              <div className="px-2 py-1 bg-emerald-500/10 rounded-md">
                <span className="text-emerald-400 text-[10px] font-bold flex items-center gap-0.5 whitespace-nowrap">
                   <span className="mb-0.5">▲</span> 3.8%
                </span>
              </div>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full border border-[#2d3446] flex items-center justify-center text-gray-500 hover:text-white transition-colors hover:bg-[#2d3446]">
            <MoreHorizontal size={16} />
          </button>
        </div>
        
        <div className="h-64 mt-4 relative">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyMetrics}>
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="5 5" stroke="#2d3446" vertical={false} strokeOpacity={0.5} />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#4b5563', fontSize: 11, fontWeight: 500 }} 
                dy={12}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#4b5563', fontSize: 11, fontWeight: 500 }} 
                domain={[90, 98]}
              />
              <Tooltip 
                cursor={{ stroke: '#3b82f6', strokeWidth: 1 }}
                contentStyle={{ backgroundColor: '#1a1e2a', border: '1px solid #2d3446', borderRadius: '12px', padding: '8px 12px' }}
                itemStyle={{ color: '#fff', fontSize: '12px' }}
              />
              <Line 
                type="monotone" 
                dataKey="rate" 
                stroke="#3b82f6" 
                strokeWidth={4} 
                dot={{ fill: '#3b82f6', r: 5, strokeWidth: 2, stroke: '#1c222d' }}
                activeDot={{ r: 7, strokeWidth: 0, fill: '#60a5fa' }}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
