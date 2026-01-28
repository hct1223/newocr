
import React, { useState, useMemo } from 'react';
import ImportDatasetModal from '../components/modals/ImportDatasetModal';

interface DatasetDetailProps {
  datasetName: string;
  onBack: () => void;
  onStartLabeling: (name: string) => void;
}

const DatasetDetail: React.FC<DatasetDetailProps> = ({ datasetName, onBack, onStartLabeling }) => {
  const [activeTab, setActiveTab] = useState('全部');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const stats = [
    { label: '全部', count: '1,240' },
    { label: '待标注', count: '245' },
    { label: '已标注', count: '860' },
    { label: '已校验', count: '112' },
    { label: '异常', count: '23' },
  ];

  // 扩展 Mock 数据以支持过滤
  const allFiles = useMemo(() => [
    { name: 'IMG_20231102.jpg', status: '已校验', progress: 100, color: 'emerald', bg: 'bg-gradient-to-br from-orange-800/80 to-orange-400/80' },
    { name: 'INV_X0293.pdf', status: '已标注', progress: 85, color: 'amber', bg: 'bg-gradient-to-br from-slate-400 to-slate-200' },
    { name: 'RECEIPT_8821.jpg', status: '待标注', progress: 0, color: 'slate', bg: 'bg-gradient-to-br from-slate-300 to-slate-100' },
    { name: 'IMG_20231105.jpg', status: '异常', progress: 30, color: 'red', bg: 'bg-gradient-to-br from-orange-400 to-orange-200' },
    { name: 'CONTRACT_B22.pdf', status: '已标注', progress: 90, color: 'amber', bg: 'bg-gradient-to-br from-slate-500 to-slate-300' },
    { name: 'FORM_A_102.jpg', status: '待标注', progress: 0, color: 'slate', bg: 'bg-gradient-to-br from-slate-200 to-slate-50' },
    { name: 'IMG_ERR_01.png', status: '异常', progress: 12, color: 'red', bg: 'bg-gradient-to-br from-red-400 to-red-200' },
    { name: 'VALID_DOC_04.pdf', status: '已校验', progress: 100, color: 'emerald', bg: 'bg-gradient-to-br from-emerald-600/80 to-emerald-300/80' },
  ], []);

  const filteredFiles = useMemo(() => {
    if (activeTab === '全部') return allFiles;
    return allFiles.filter(f => f.status === activeTab);
  }, [activeTab, allFiles]);

  return (
    <div className="flex h-full bg-slate-50/30 overflow-hidden animate-in fade-in duration-500">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header Section */}
        <div className="px-10 py-8 bg-white border-b border-slate-100 shadow-sm relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-6 uppercase tracking-widest">
            <button onClick={onBack} className="hover:text-primary transition-colors flex items-center gap-1">
               <span className="material-symbols-outlined text-sm">arrow_back</span>
               数据集管理
            </button>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span>数据集详情: {datasetName}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="size-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary border border-primary/10">
                  <span className="material-symbols-outlined text-3xl">database</span>
               </div>
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">{datasetName}</h2>
            </div>
            
            <div className="flex items-center gap-8">
              <div className="hidden xl:flex items-center gap-8 border-r border-slate-100 pr-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">总体标注进度</p>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-black text-slate-900">76.4%</span>
                    <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full shadow-[0_0_8px_rgba(16,185,129,0.4)]" style={{ width: '76.4%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsUploadModalOpen(true)}
                  className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-2 uppercase tracking-widest shadow-sm"
                >
                  <span className="material-symbols-outlined text-xl">upload</span>
                  上传样本文件
                </button>
                <button 
                  onClick={() => onStartLabeling(datasetName)}
                  className="px-8 py-3 bg-primary text-white rounded-xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all active:scale-95 flex items-center gap-2 uppercase tracking-widest"
                >
                  <span className="material-symbols-outlined text-xl">edit_square</span>
                  进入工作区
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs & Main Grid */}
        <div className="flex-1 overflow-y-auto p-10 no-scrollbar">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-100 rounded-2xl shadow-sm">
              {stats.map((s) => (
                <button
                  key={s.label}
                  onClick={() => setActiveTab(s.label)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${
                    activeTab === s.label 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {s.label}
                  <span className={`text-[10px] font-bold ${activeTab === s.label ? 'text-white/60' : 'text-slate-300'}`}>
                    ({s.count})
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center bg-white border border-slate-100 rounded-xl px-4 py-2.5 w-72 shadow-sm focus-within:border-primary/40 transition-all">
              <span className="material-symbols-outlined text-slate-300 text-lg mr-2">search</span>
              <input className="bg-transparent border-none focus:ring-0 text-xs w-full placeholder:text-slate-300 font-bold" placeholder="搜索文件名/ID..." />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-20">
             {/* Upload Trigger Card (Always show in 'All' or 'To label') */}
            {(activeTab === '全部' || activeTab === '待标注') && (
              <button 
                onClick={() => setIsUploadModalOpen(true)}
                className="aspect-[4/3] rounded-[24px] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-4 text-slate-400 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all bg-white/50 group"
              >
                <div className="size-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined text-4xl">add</span>
                </div>
                <div className="text-center">
                    <p className="text-xs font-black uppercase tracking-widest">上传新样本</p>
                    <p className="text-[10px] font-medium opacity-60 mt-1">PDF, JPG, PNG (Max 50MB)</p>
                </div>
              </button>
            )}

            {filteredFiles.map((file, i) => (
              <div 
                key={file.name} 
                onClick={() => onStartLabeling(file.name)}
                className="bg-white rounded-[24px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col cursor-pointer active:scale-[0.98] animate-in zoom-in-95 duration-300"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`aspect-[4/3] ${file.bg} relative overflow-hidden flex items-center justify-center`}>
                  <div className={`absolute top-3 left-3 px-2.5 py-1 text-[9px] font-black rounded-lg shadow-xl uppercase tracking-widest border border-white/20 backdrop-blur-md ${
                    file.status === '已校验' ? 'bg-emerald-500 text-white' :
                    file.status === '已标注' ? 'bg-orange-500 text-white' :
                    file.status === '异常' ? 'bg-red-500 text-white' :
                    'bg-slate-500/80 text-white'
                  }`}>
                    {file.status}
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 bg-black/10 flex items-center justify-center backdrop-blur-[2px]">
                     <span className="material-symbols-outlined text-white text-4xl transform scale-75 group-hover:scale-100 transition-transform">edit_square</span>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <p className="text-xs font-black text-slate-900 truncate">{file.name}</p>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      <span>已标注率</span>
                      <span className="text-slate-900">{file.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className={`h-full bg-primary transition-all duration-1000 ${file.progress > 0 ? 'shadow-[0_0_6px_rgba(59,130,246,0.3)]' : ''}`} style={{ width: `${file.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredFiles.length === 0 && (
              <div className="col-span-full py-32 flex flex-col items-center justify-center text-slate-300">
                <span className="material-symbols-outlined text-6xl mb-4 opacity-50">folder_off</span>
                <p className="text-sm font-black uppercase tracking-widest opacity-50">当前分类下无数据记录</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Operation Sidebar */}
      <aside className="w-[360px] bg-white border-l border-slate-100 flex flex-col shrink-0 animate-in slide-in-from-right duration-500">
        <div className="flex-1 overflow-y-auto p-8 space-y-10 no-scrollbar">
          
          <div className="space-y-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] flex items-center justify-between">
              数据集统计概览
              <span className="material-symbols-outlined text-slate-300">insights</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">本周新增</p>
                  <p className="text-xl font-black text-slate-900 mt-1">1,240</p>
               </div>
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">待复核项</p>
                  <p className="text-xl font-black text-red-500 mt-1">23</p>
               </div>
            </div>
          </div>

          <div className="h-px bg-slate-50"></div>

          <div className="space-y-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">活跃成员控制</h3>
            <div className="space-y-4">
              {[
                { name: '张明德', role: '管理员', status: '在线', img: 'https://picsum.photos/id/64/100/100' },
                { name: '李建国', role: '标注员', status: '离线', img: 'https://picsum.photos/id/66/100/100' },
              ].map((m, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full border-2 border-white shadow-sm overflow-hidden relative">
                       <img src={m.img} alt="" className="size-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900">{m.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{m.role}</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-widest ${m.status === '在线' ? 'text-blue-500' : 'text-slate-300'}`}>
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-slate-50"></div>

          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">批量操作</h3>
            <div className="space-y-3">
              <button 
                onClick={() => setIsUploadModalOpen(true)}
                className="w-full p-4 bg-slate-900 text-white rounded-2xl flex items-center gap-4 hover:bg-slate-800 transition-all text-left group shadow-xl shadow-slate-100"
              >
                <span className="material-symbols-outlined text-xl">upload</span>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-widest">批量上传文件</p>
                  <p className="text-[9px] text-slate-400 font-bold mt-0.5">支持 ZIP 压缩包极速导入</p>
                </div>
              </button>
              <button className="w-full p-4 bg-white border border-slate-200 text-slate-600 rounded-2xl flex items-center gap-4 hover:bg-slate-50 transition-all text-left">
                <span className="material-symbols-outlined text-xl">download</span>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-widest">导出标注数据</p>
                  <p className="text-[9px] text-slate-400 font-bold mt-0.5">支持 JSON, COCO, YOLO 格式</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {isUploadModalOpen && (
        <ImportDatasetModal 
          onClose={() => setIsUploadModalOpen(false)}
          onImport={() => {
            setIsUploadModalOpen(false);
            // 这里可以添加上传成功的全局通知
          }}
        />
      )}
    </div>
  );
};

export default DatasetDetail;
