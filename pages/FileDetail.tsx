
import React, { useState, useMemo } from 'react';

interface FileDetailProps {
  batchId: string;
  fileName: string;
  onBack: () => void;
}

const FileDetail: React.FC<FileDetailProps> = ({ batchId, fileName, onBack }) => {
  // Mock internal file list for switching
  const mockFiles = useMemo(() => [
    { name: 'INV_20231024_001.pdf', id: '001', amount: '¥ 6,210.00', date: '2023-10-24' },
    { name: 'INV_20231024_002.jpg', id: '002', amount: '¥ 1,250.00', date: '2023-10-25' },
    { name: 'INV_20231024_003.png', id: '003', amount: '¥ 8,800.00', date: '2023-10-26' },
  ], []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentFile = mockFiles[currentIndex];

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % mockFiles.length);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + mockFiles.length) % mockFiles.length);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/50 animate-in fade-in duration-500 overflow-hidden">
      {/* Top Workspace Header */}
      <div className="bg-white px-8 py-4 border-b border-slate-100 flex items-center justify-between shrink-0 shadow-sm z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
            <button onClick={onBack} className="hover:text-primary transition-colors flex items-center gap-1 group">
               <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span>
               工作区
            </button>
            <span>/</span>
            <span className="text-slate-900 font-black">批次 {batchId}</span>
          </div>
          <div className="h-4 w-px bg-slate-200"></div>
          <div className="flex items-center gap-4">
             <button 
               onClick={handlePrev}
               className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-primary transition-all uppercase tracking-widest active:scale-95"
             >
                <span className="material-symbols-outlined text-lg">chevron_left</span>
                上一个
             </button>
             <div className="px-4 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black tabular-nums shadow-lg">
                {currentIndex + 1} / {mockFiles.length}
             </div>
             <button 
               onClick={handleNext}
               className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-primary transition-all uppercase tracking-widest active:scale-95"
             >
                下一个
                <span className="material-symbols-outlined text-lg">chevron_right</span>
             </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-100">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            自动识别中
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div className="flex items-center gap-2">
            <p className="text-xs font-black text-slate-900">审核员: 张明德</p>
            <div className="size-8 rounded-full bg-slate-200 border border-slate-100 overflow-hidden shadow-sm">
              <img src="https://picsum.photos/id/64/100/100" alt="" className="size-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 overflow-hidden p-6 flex flex-col gap-6">
        
        {/* Progress Card */}
        <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm flex items-center justify-between shrink-0">
          <div className="flex items-center gap-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">当前处理队列</h3>
            <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden">
               <div className="h-full bg-primary rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(59,130,246,0.3)]" style={{ width: '84%' }}></div>
            </div>
            <span className="text-[10px] font-black text-primary uppercase">84% 已完成</span>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-4 py-2 bg-slate-50 text-[10px] font-black text-slate-400 rounded-xl hover:bg-slate-100 transition-colors uppercase tracking-widest">暂停处理</button>
             <button className="px-4 py-2 bg-primary/10 text-[10px] font-black text-primary rounded-xl hover:bg-primary hover:text-white transition-all uppercase tracking-widest">立即全量同步</button>
          </div>
        </div>

        {/* Workspace Split Content */}
        <div className="flex-1 flex gap-6 overflow-hidden">
          
          {/* Left: Document Viewer with Animation */}
          <div className="flex-1 bg-white rounded-[32px] border border-slate-100 shadow-sm flex flex-col overflow-hidden relative">
            <div className="px-8 py-4 border-b border-slate-50 flex items-center justify-between shrink-0 bg-slate-50/20">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">file_present</span>
                <span className="text-xs font-black text-slate-900 tracking-tight">{currentFile.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 text-slate-400 hover:text-primary transition-colors hover:bg-white rounded-lg shadow-sm"><span className="material-symbols-outlined text-lg">zoom_in</span></button>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors hover:bg-white rounded-lg shadow-sm"><span className="material-symbols-outlined text-lg">zoom_out</span></button>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors hover:bg-white rounded-lg shadow-sm ml-2"><span className="material-symbols-outlined text-lg">download</span></button>
              </div>
            </div>
            
            {/* key={currentIndex} ensures re-mount and triggers animate-in */}
            <div 
              key={currentIndex}
              className="flex-1 overflow-auto bg-slate-100/30 p-12 flex items-center justify-center no-scrollbar animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-500"
            >
              {/* Mock Invoice Drawing */}
              <div className="w-[580px] min-h-[750px] bg-white shadow-2xl rounded-sm p-12 flex flex-col gap-10 border border-slate-200 relative">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="size-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg">
                        <span className="material-symbols-outlined">visibility</span>
                      </div>
                      <div className="h-4 w-32 bg-slate-100 rounded-sm"></div>
                    </div>
                    <div className="h-3 w-40 bg-slate-50 rounded-sm"></div>
                  </div>
                  <div className="text-right space-y-2">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter">电子发票</h2>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">NO. 20231024-{currentFile.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12 pt-6 border-t border-slate-100">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">销售方信息:</p>
                    <div className="space-y-1.5">
                      <p className="text-sm font-black text-slate-900 bg-blue-50/50 ring-2 ring-blue-500/10 px-1 -mx-1 rounded">能动科技服务有限公司</p>
                      <p className="text-xs text-slate-500 font-medium">北京市朝阳区科技园路45号</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">购买方信息:</p>
                    <div className="space-y-1.5">
                      <p className="text-sm font-black text-slate-900">智识全球解决方案中心</p>
                      <p className="text-xs text-slate-500 font-medium">上海市浦东新区张江高科</p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 pt-10">
                  <table className="w-full text-left">
                    <thead className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                      <tr>
                        <th className="py-4">项目名称</th>
                        <th className="py-4 text-center">数量</th>
                        <th className="py-4 text-right">金额 (RMB)</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm font-bold text-slate-700">
                      <tr>
                        <td className="py-6">基础能力订阅服务</td>
                        <td className="py-6 text-center">1</td>
                        <td className="py-6 text-right">¥ 4,500.00</td>
                      </tr>
                      <tr className="border-t border-slate-50">
                        <td className="py-6">流量包增购 (Q4)</td>
                        <td className="py-6 text-center">10</td>
                        <td className="py-6 text-right">¥ 1,250.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="pt-10 border-t border-slate-100 flex flex-col items-end gap-3">
                  <div className="flex items-center gap-12 text-xs font-black text-slate-50">
                    <div className="flex items-center gap-4 bg-amber-50/30 ring-2 ring-amber-500/10 p-1 -m-1 rounded">
                      <span className="text-slate-500">合计金额 (Net):</span>
                      <span className="text-slate-900 text-sm italic underline decoration-amber-300">{currentFile.amount}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-12 text-lg font-black text-slate-900 mt-4 pt-4 border-t border-slate-50 w-full justify-end">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">总计价税合计:</span>
                    <span className="text-primary italic font-black underline decoration-primary/20 underline-offset-4">{currentFile.amount}</span>
                  </div>
                </div>
                
                {/* Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 pointer-events-none opacity-[0.03]">
                   <h1 className="text-[80px] font-black tracking-tighter">ZHISHI OCR</h1>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Extraction Panel */}
          <div className="w-[420px] shrink-0 flex flex-col gap-6 overflow-hidden">
            <div className="flex-1 bg-white rounded-[32px] border border-slate-100 shadow-sm flex flex-col overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between shrink-0 bg-slate-50/20">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="size-2 bg-primary rounded-full"></span>
                  数据提取详情
                </h3>
                <div className="flex items-center gap-2">
                   <button className="size-8 rounded-lg bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-colors shadow-sm">
                      <span className="material-symbols-outlined text-sm">edit</span>
                   </button>
                </div>
              </div>

              <div key={`side-${currentIndex}`} className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar animate-in fade-in slide-in-from-right-2 duration-400">
                {/* Confidence Hero */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-6 space-y-3 shadow-sm">
                   <p className="text-[10px] font-black text-primary uppercase tracking-widest">平均识别置信度 (Confidence)</p>
                   <div className="flex items-baseline gap-2">
                      <h4 className="text-4xl font-black text-slate-900 tracking-tighter">98.5%</h4>
                      <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">High Accuracy</span>
                   </div>
                </div>

                {/* Fields */}
                <div className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">销售方名称</label>
                      <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black text-slate-900 shadow-inner outline-none focus:border-primary/30 transition-all" defaultValue="能动科技服务有限公司" />
                   </div>

                   <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">发票号码</label>
                      <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black text-slate-900 shadow-inner outline-none focus:border-primary/30 transition-all" defaultValue={`INV-2023-402-${currentFile.id}`} />
                   </div>

                   <div className="space-y-3">
                      <div className="flex justify-between items-center px-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">总计金额</label>
                        <span className="text-[9px] font-black text-green-500 bg-green-50 px-2 py-0.5 rounded-full border border-green-100 uppercase">Verified</span>
                      </div>
                      <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black text-primary shadow-inner outline-none" value={currentFile.amount} readOnly />
                   </div>

                   <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">开票日期</label>
                      <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black text-slate-900 shadow-inner outline-none focus:border-primary/30 transition-all" defaultValue={currentFile.date} />
                   </div>
                </div>

                <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl flex items-start gap-3">
                   <span className="material-symbols-outlined text-amber-500 text-lg">info</span>
                   <p className="text-[10px] text-amber-800 font-medium leading-relaxed">
                     该单据已通过系统初校验。点击“确认并复核”后，数据将自动同步至 <span className="font-black">SAP S/4HANA</span> ERP 系统。
                   </p>
                </div>
              </div>

              <div className="p-6 bg-white border-t border-slate-100 flex gap-4 shrink-0 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
                <button 
                  onClick={handleNext}
                  className="flex-1 bg-primary text-white py-4 rounded-2xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-3 uppercase tracking-widest active:scale-95"
                >
                  <span className="material-symbols-outlined text-xl">check_circle</span>
                  确认并复核
                </button>
                <button 
                  onClick={handleNext}
                  className="px-6 py-4 bg-slate-50 text-slate-500 text-xs font-black rounded-2xl hover:bg-slate-100 transition-all uppercase tracking-widest active:scale-95"
                >
                  跳过
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workspace Status Bar */}
      <div className="bg-white px-8 py-3 border-t border-slate-100 flex items-center justify-between shrink-0 shadow-sm">
        <div className="flex items-center gap-10">
           <div className="flex items-center gap-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">快捷键指引:</span>
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-[9px] font-black text-slate-500 uppercase">CTRL + S (Save)</span>
                 <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-[9px] font-black text-slate-500 uppercase">ENTER (Next)</span>
              </div>
           </div>
           <div className="h-4 w-px bg-slate-100"></div>
           <div className="flex items-center gap-2">
              <span className="size-2 bg-green-500 rounded-full"></span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">系统引擎: ZHISHI-LLM-V2.4</span>
           </div>
        </div>
        <div className="flex items-center gap-6">
          <p className="text-[10px] text-slate-400 font-bold italic tracking-tight">数据安全存储于华东1区 (Shanghai Region) 专用集群</p>
          <button className="flex items-center gap-2 text-primary hover:text-blue-700 transition-colors group">
             <span className="material-symbols-outlined text-lg group-hover:translate-y-0.5 transition-transform">output</span>
             <span className="text-[11px] font-black uppercase tracking-widest">导出为 JSON 报文</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileDetail;
