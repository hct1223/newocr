
import React, { useState, useEffect } from 'react';

interface ExportDataModalProps {
  selectedCount: number;
  docType: string;
  onClose: () => void;
  onExport: (config: any) => void;
}

const ExportDataModal: React.FC<ExportDataModalProps> = ({ selectedCount, docType, onClose, onExport }) => {
  const [format, setFormat] = useState('XLSX');
  const [scope, setScope] = useState<'selected' | 'all'>('selected');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (selectedCount === 0) setScope('all');
    else setScope('selected');
  }, [selectedCount]);

  const handleStartExport = () => {
    setIsProcessing(true);
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          onExport({ format, scope });
        }, 500);
      }
      setProgress(p);
    }, 150);
  };

  const formats = [
    { id: 'XLSX', label: 'Excel (XLSX)', icon: 'table_view', desc: '财务报表标准格式' },
    { id: 'JSON', label: 'JSON 结构', icon: 'code', desc: '系统对接高兼容性' },
    { id: 'CSV', label: 'CSV 数据流', icon: 'view_list', desc: '数据库极速导入' },
  ];

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-2xl font-black">download</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">批量导出结构化数据</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Exporting {docType} Extraction Results</p>
            </div>
          </div>
          <button onClick={onClose} className="size-10 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-10 space-y-10">
          {/* Scope Selection */}
          <div className="space-y-4">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">1. 选择导出范围</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setScope('selected')}
                disabled={selectedCount === 0}
                className={`flex-1 p-5 rounded-2xl border-2 transition-all text-left flex items-center gap-4 ${
                  scope === 'selected' 
                  ? 'border-primary bg-primary/5 ring-4 ring-primary/5' 
                  : 'border-slate-50 bg-slate-50/50 hover:border-slate-100 disabled:opacity-30'
                }`}
              >
                <div className={`size-5 rounded-full border-2 flex items-center justify-center ${scope === 'selected' ? 'border-primary' : 'border-slate-200'}`}>
                   {scope === 'selected' && <div className="size-2.5 bg-primary rounded-full"></div>}
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">仅选中的文档</p>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">已选 {selectedCount} 份文档</p>
                </div>
              </button>
              <button 
                onClick={() => setScope('all')}
                className={`flex-1 p-5 rounded-2xl border-2 transition-all text-left flex items-center gap-4 ${
                  scope === 'all' 
                  ? 'border-primary bg-primary/5 ring-4 ring-primary/5' 
                  : 'border-slate-50 bg-slate-50/50 hover:border-slate-100'
                }`}
              >
                <div className={`size-5 rounded-full border-2 flex items-center justify-center ${scope === 'all' ? 'border-primary' : 'border-slate-200'}`}>
                   {scope === 'all' && <div className="size-2.5 bg-primary rounded-full"></div>}
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">全部查询结果</p>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">包含所有当前过滤项</p>
                </div>
              </button>
            </div>
          </div>

          {/* Format Selection */}
          <div className="space-y-4">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">2. 选择导出格式</p>
            <div className="grid grid-cols-3 gap-4">
              {formats.map((f) => (
                <button 
                  key={f.id}
                  onClick={() => setFormat(f.id)}
                  className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${
                    format === f.id ? 'border-primary bg-primary/5 shadow-sm' : 'border-slate-50 bg-slate-50/30 hover:border-slate-100'
                  }`}
                >
                  <div className={`size-12 rounded-2xl flex items-center justify-center transition-all ${format === f.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white shadow-sm text-slate-400'}`}>
                     <span className="material-symbols-outlined text-2xl">{f.icon}</span>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-black text-slate-900">{f.label}</p>
                    <p className="text-[8px] text-slate-400 font-bold uppercase mt-0.5 tracking-tight">{f.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Configuration Options */}
          <div className="space-y-4">
             <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">3. 高级配置</p>
             <div className="p-6 bg-slate-50/50 border border-slate-100 rounded-3xl space-y-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="size-5 rounded border-slate-200 text-primary focus:ring-primary/20" />
                  <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900">包含文档元数据 (文件ID, 处理时间等)</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="size-5 rounded border-slate-200 text-primary focus:ring-primary/20" />
                  <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900">包含 AI 置信度分数</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="size-5 rounded border-slate-200 text-primary focus:ring-primary/20" />
                  <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900">同时下载对应的原始影像包 (.zip)</span>
                </label>
             </div>
          </div>

          {isProcessing && (
            <div className="space-y-3 animate-in fade-in duration-300">
               <div className="flex justify-between text-[11px] font-black text-primary uppercase tracking-[0.2em]">
                  <span>正在处理数据包...</span>
                  <span>{Math.round(progress)}%</span>
               </div>
               <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-300 shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${progress}%` }}></div>
               </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-10 py-8 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-4">
          {!isProcessing && (
            <>
              <button 
                onClick={onClose}
                className="px-8 py-3 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
              >
                取消
              </button>
              <button 
                onClick={handleStartExport}
                className="px-12 py-4 bg-slate-900 text-white rounded-2xl text-xs font-black shadow-2xl shadow-slate-200 hover:bg-slate-800 active:scale-95 transition-all flex items-center gap-3 uppercase tracking-widest"
              >
                <span className="material-symbols-outlined text-xl">ios_share</span>
                开始导出数据包
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExportDataModal;
