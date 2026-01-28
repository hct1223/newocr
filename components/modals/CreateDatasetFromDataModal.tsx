
import React, { useState } from 'react';

interface CreateDatasetFromDataModalProps {
  selectedCount: number;
  docType: string;
  onClose: () => void;
  onConfirm: (data: any) => void;
}

const CreateDatasetFromDataModal: React.FC<CreateDatasetFromDataModalProps> = ({ selectedCount, docType, onClose, onConfirm }) => {
  const [name, setName] = useState(`${docType}_Cleaning_${new Date().toLocaleDateString().replace(/\//g, '')}`);
  const [cleanLowConfidence, setCleanLowConfidence] = useState(true);
  const [includeGroundTruth, setIncludeGroundTruth] = useState(true);

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-white">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-2xl font-black">database</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">创建新标注数据集</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Convert Records to Training Set</p>
            </div>
          </div>
          <button onClick={onClose} className="size-10 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-10 space-y-8">
          <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 flex items-center justify-between">
            <div className="space-y-1">
               <p className="text-[10px] font-black text-primary uppercase tracking-widest">已选择导入文档</p>
               <h4 className="text-2xl font-black text-slate-900 tracking-tight">{selectedCount} 份</h4>
            </div>
            <div className="px-4 py-1.5 bg-white border border-blue-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest shadow-sm">
              类型: {docType}
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">数据集显示名称</label>
              <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                placeholder="请输入数据集名称..."
              />
            </div>

            <div className="space-y-4">
               <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">导入配置选项</p>
               <div className="space-y-3">
                  <label className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-white transition-all group">
                     <div className="flex items-center gap-4">
                        <div className="size-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                           <span className="material-symbols-outlined text-xl">auto_fix_high</span>
                        </div>
                        <div>
                           <p className="text-sm font-black text-slate-900">同步预标注结果</p>
                           <p className="text-[10px] text-slate-400 font-bold uppercase">将当前结构化数据直接作为初始标签</p>
                        </div>
                     </div>
                     <input 
                       type="checkbox" 
                       checked={includeGroundTruth}
                       onChange={() => setIncludeGroundTruth(!includeGroundTruth)}
                       className="size-6 rounded-lg border-slate-200 text-primary focus:ring-primary/20"
                     />
                  </label>

                  <label className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-white transition-all group">
                     <div className="flex items-center gap-4">
                        <div className="size-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-amber-500 transition-colors">
                           <span className="material-symbols-outlined text-xl">cleaning_services</span>
                        </div>
                        <div>
                           <p className="text-sm font-black text-slate-900">自动过滤低置信度</p>
                           <p className="text-[10px] text-slate-400 font-bold uppercase">剔除置信度低于 85% 的文档记录</p>
                        </div>
                     </div>
                     <input 
                       type="checkbox" 
                       checked={cleanLowConfidence}
                       onChange={() => setCleanLowConfidence(!cleanLowConfidence)}
                       className="size-6 rounded-lg border-slate-200 text-primary focus:ring-primary/20"
                     />
                  </label>
               </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-10 py-8 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-4">
          <button 
            onClick={onClose}
            className="px-8 py-3 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
          >
            取消
          </button>
          <button 
            onClick={() => onConfirm({ name, cleanLowConfidence, includeGroundTruth })}
            className="px-12 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-3 uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-xl">rocket_launch</span>
            确认并创建数据集
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateDatasetFromDataModal;
