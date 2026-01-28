
import React, { useState } from 'react';
import ImportDatasetModal from '../components/modals/ImportDatasetModal';

interface DatasetManagementProps {
  onLabeling?: (datasetName: string) => void;
  onViewDetail?: (datasetName: string) => void;
}

const DatasetManagement: React.FC<DatasetManagementProps> = ({ onLabeling, onViewDetail }) => {
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const datasets = [
    { name: 'Finance_Invoice_V2', status: 'Ready', statusText: '训练就绪', color: 'green', count: '1,240', progress: 98, source: 'S3 Bucket' },
    { name: 'Contract_Legal_2023', status: 'Labeled', statusText: '标注中', color: 'amber', count: '4,850', progress: 42, source: '本地上传' },
    { name: 'Identity_Cards_BatchA', status: 'Raw', statusText: '未标注', color: 'slate', count: '820', progress: 0, source: 'OCR批次' },
  ];

  return (
    <div className="flex-1 overflow-hidden flex h-full">
      <div className="flex-1 overflow-auto p-8 space-y-8 no-scrollbar">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">数据集管理</h3>
            <p className="text-sm text-slate-500 font-medium mt-1">构建、清洗并标注高质量的 OCR 训练语料库</p>
          </div>
          <button 
            onClick={() => setIsImportModalOpen(true)}
            className="px-6 py-3 bg-primary text-white rounded-2xl text-sm font-black shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-lg font-bold">upload_file</span>
            <span>导入数据集</span>
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: '数据集总数', val: '42', unit: '个合集' },
            { label: '总图像/文档数', val: '128,402', trend: '↑ 1.2k today' },
            { label: '总体标注率', val: '86.4%', bar: true },
            { label: '已用存储', val: '84.5 GB', unit: 'S3 Bucket' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 border border-border-soft rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
              <div className="flex justify-between items-end">
                <h3 className="text-2xl font-black text-slate-900">{item.val}</h3>
                {item.unit && <span className="text-xs text-slate-500 font-bold mb-1">{item.unit}</span>}
                {item.trend && <span className="text-xs text-blue-600 font-black mb-1">{item.trend}</span>}
                {item.bar && (
                  <div className="w-20 bg-slate-100 h-2 rounded-full mb-3 ml-2">
                    <div className="bg-green-500 h-full rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)]" style={{ width: '86%' }}></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Filters Bar */}
        <div className="bg-white border border-border-soft rounded-2xl p-4 flex flex-wrap gap-4 items-center shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">文档类型:</span>
            <select className="text-sm font-bold border-slate-100 bg-slate-50 rounded-xl focus:ring-primary/20 px-4 py-2 pr-10">
              <option>全部类型</option>
              <option>增值税发票</option>
              <option>法律合同</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">标注状态:</span>
            <select className="text-sm font-bold border-slate-100 bg-slate-50 rounded-xl focus:ring-primary/20 px-4 py-2 pr-10">
              <option>全部状态</option>
              <option>待标注</option>
              <option>已就绪</option>
            </select>
          </div>
        </div>

        {/* Dataset Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {datasets.map((d, idx) => (
            <div key={idx} className={`bg-white rounded-[24px] border group hover:shadow-xl transition-all overflow-hidden ${d.name === 'Contract_Legal_2023' ? 'border-primary ring-4 ring-primary/5' : 'border-border-soft'}`}>
              <div 
                onClick={() => onViewDetail?.(d.name)}
                className="h-44 bg-slate-100 flex p-1.5 gap-1.5 relative overflow-hidden group cursor-pointer"
              >
                 <div className="flex-1 bg-cover bg-center rounded-xl shadow-inner group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url('https://picsum.photos/id/${idx + 10}/400/600')` }}></div>
                 <div className="flex-1 flex flex-col gap-1.5">
                    <div className="flex-1 bg-cover bg-center rounded-xl shadow-inner group-hover:translate-x-1 transition-transform duration-500" style={{ backgroundImage: `url('https://picsum.photos/id/${idx + 20}/400/600')` }}></div>
                    <div className="flex-1 bg-cover bg-center rounded-xl shadow-inner group-hover:translate-y-1 transition-transform duration-500" style={{ backgroundImage: `url('https://picsum.photos/id/${idx + 30}/400/600')` }}></div>
                 </div>
                 <span className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-md text-[10px] font-black rounded-xl shadow-xl border border-white/50 group-hover:scale-110 transition-transform">
                   {d.count} 文档
                 </span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 onClick={() => onViewDetail?.(d.name)} className="font-black text-slate-900 truncate tracking-tight cursor-pointer hover:text-primary transition-colors">{d.name}</h4>
                  <span className={`px-2.5 py-1 bg-${d.color}-50 text-${d.color}-600 text-[10px] font-black rounded-full border border-${d.color}-100 uppercase tracking-widest`}>
                    {d.statusText}
                  </span>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">来源: {d.source}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-black">
                    <span className="text-slate-500 uppercase tracking-widest">标注进度</span>
                    <span className={`text-${d.progress > 0 ? 'primary' : 'slate-400'}`}>{d.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full transition-all duration-1000 shadow-[0_0_8px_rgba(59,130,246,0.3)]" style={{ width: `${d.progress}%` }}></div>
                  </div>
                </div>
                <div className="mt-8 pt-5 border-t border-slate-50 flex items-center gap-3">
                  <button 
                    onClick={() => onViewDetail?.(d.name)}
                    className="flex-1 text-[11px] font-black py-3 bg-slate-50 hover:bg-slate-900 hover:text-white transition-all rounded-xl text-slate-600 uppercase tracking-widest"
                  >
                    详情
                  </button>
                  <button 
                    onClick={() => onLabeling?.(d.name)}
                    className="flex-1 text-[11px] font-black py-3 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all rounded-xl uppercase tracking-widest"
                  >
                    标注
                  </button>
                  <button className="p-3 text-slate-300 hover:text-red-500 transition-colors"><span className="material-symbols-outlined text-xl">delete</span></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      {isSidebarVisible && (
        <aside className="w-80 border-l border-border-soft bg-white hidden xl:flex flex-col shrink-0 animate-in slide-in-from-right duration-500">
          <div className="p-6 border-b border-border-soft bg-slate-50/50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">正在查看</span>
              <button 
                onClick={() => setIsSidebarVisible(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <span className="material-symbols-outlined text-lg font-bold">close</span>
              </button>
            </div>
            <h3 className="font-black text-slate-900 text-lg tracking-tight">Contract_Legal_2023</h3>
            <p className="text-[10px] font-black text-slate-400 mt-2 flex items-center gap-1.5 uppercase tracking-widest">
              <span className="material-symbols-outlined text-sm">calendar_today</span> 创建于 2023-11-20
            </p>
          </div>
          <div className="flex-1 overflow-auto p-6 space-y-8 no-scrollbar">
            <div>
              <h4 className="text-[10px] font-black text-slate-900 mb-4 flex items-center justify-between uppercase tracking-widest">
                <span>样本预览</span>
                <span className="text-primary cursor-pointer hover:underline">查看全部</span>
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-slate-100 rounded-xl bg-cover hover:scale-110 transition-transform cursor-pointer shadow-sm" style={{ backgroundImage: `url('https://picsum.photos/id/${i+100}/200/200')` }}></div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-slate-900 mb-4 uppercase tracking-widest">标注分布 (Top 3)</h4>
              <div className="space-y-6">
                {[
                  { label: '甲方信息 (Party A)', val: 2402, p: 75, color: 'blue' },
                  { label: '公章/印章 (Seal)', val: 1220, p: 40, color: 'indigo' },
                  { label: '签署日期 (Date)', val: 1190, p: 38, color: 'teal' },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      <span>{item.label}</span>
                      <span className="text-slate-900">{item.val}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className={`bg-${item.color}-500 h-full shadow-[0_0_6px_rgba(var(--color-acc),0.3)]`} style={{ width: `${item.p}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-border-soft bg-white">
            <button 
              onClick={() => onLabeling?.('Contract_Legal_2023')}
              className="w-full flex items-center justify-center gap-3 py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 uppercase tracking-widest"
            >
              <span className="material-symbols-outlined text-lg">edit_note</span>
              <span>进入标注控制台</span>
            </button>
          </div>
        </aside>
      )}

      {isImportModalOpen && (
        <ImportDatasetModal 
          onClose={() => setIsImportModalOpen(false)}
          onImport={() => setIsImportModalOpen(false)}
        />
      )}
    </div>
  );
};

export default DatasetManagement;
