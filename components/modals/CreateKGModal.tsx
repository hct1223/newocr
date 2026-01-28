
import React, { useState } from 'react';

interface CreateKGModalProps {
  graph?: any;
  onClose: () => void;
  onSuccess: (data: any) => void;
}

const CreateKGModal: React.FC<CreateKGModalProps> = ({ graph, onClose, onSuccess }) => {
  const [name, setName] = useState(graph?.name || '');
  const [desc, setDesc] = useState(graph?.desc || '');
  const [sourceType, setSourceType] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onSuccess({ name, desc, sourceType });
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="size-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-2xl font-black">schema</span>
             </div>
             <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">{graph ? '修改图谱配置' : '构建新知识图谱'}</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Extract Knowledge from Unstructured Data</p>
             </div>
          </div>
          <button onClick={onClose} className="size-10 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8">
           <div className="space-y-6">
              <div className="space-y-2.5">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">图谱名称 <span className="text-red-500">*</span></label>
                <input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                  placeholder="例如: 全球供应链关联图谱"
                />
              </div>

              <div className="space-y-2.5">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">数据源范围</label>
                <select 
                  value={sourceType}
                  onChange={(e) => setSourceType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 appearance-none"
                >
                  <option value="all">全量文档中心数据</option>
                  <option value="contract">仅限“合同”类文档</option>
                  <option value="invoice">仅限“财务发票”类文档</option>
                  <option value="selected">手动选择指定批次</option>
                </select>
              </div>

              <div className="space-y-2.5">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">业务描述 (可选)</label>
                <textarea 
                  rows={3}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-medium focus:ring-primary/20 transition-all resize-none"
                  placeholder="描述该图谱的业务目标, 如: 用于年度供应商审计..."
                />
              </div>
           </div>

           <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-3xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase">
                <span className="material-symbols-outlined text-sm">psychology</span>
                AI 模型提示
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                系统将启动针对该数据源的 <span className="text-primary font-bold">实体关系抽取 (RE)</span> 任务。由于涉及跨文档关联，处理可能需要几分钟至几小时不等。
              </p>
           </div>

           <div className="flex gap-4 pt-4 border-t border-slate-50">
             <button type="button" onClick={onClose} className="flex-1 py-4 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">取消</button>
             <button type="submit" className="flex-1 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-xl shadow-primary/30 hover:bg-blue-600 transition-all active:scale-95 uppercase tracking-widest">
               {graph ? '保存修改' : '确认并启动构建任务'}
             </button>
           </div>
        </form>
      </div>
    </div>
  );
};

export default CreateKGModal;
