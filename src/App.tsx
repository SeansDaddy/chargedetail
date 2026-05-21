/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Sidebar from './components/Sidebar';
import { MetricsSection } from './components/Metrics';
import { DataTable } from './components/DataTable';
import { ChevronRight, Filter } from 'lucide-react';

export default function App() {
  return (
    <div className="flex bg-[#141721] min-h-screen text-gray-200 font-sans selection:bg-blue-500/30">
      <Sidebar />
      
      <main className="flex-1 flex flex-col p-4 md:p-8 pb-32">
        {/* Header / Breadcrumbs */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-2 uppercase tracking-widest">
              <span>运营支撑中心</span>
              <ChevronRight size={10} />
              <span className="text-gray-400">设备运行监控</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              运维稽核
              <span className="text-[10px] font-normal bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full uppercase tracking-tighter align-middle">
                Internal Only
              </span>
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#212735] border border-[#2d3446] rounded-full px-4 py-2">
                <Filter size={14} className="text-blue-400" />
                <span className="text-xs text-gray-400">筛选模式: </span>
                <span className="text-xs font-medium text-white">标准视图</span>
                <ChevronRight size={12} className="text-gray-600 rotate-90 ml-1" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="max-w-[1600px] w-full mx-auto">
          <MetricsSection />
          <DataTable />
        </div>
      </main>
      
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-purple-600/5 rounded-full blur-[100px]" />
      </div>
    </div>
  );
}
