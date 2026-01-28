
import React, { useState } from 'react';

interface ImportDatasetModalProps {
  onClose: () => void;
  onImport?: (config: any) => void;
}

const ImportDatasetModal: React.FC<ImportDatasetModalProps> = ({ onClose, onImport }) => {
  const [step, setStep] = useState(1);
  const [source, setSource] = useState('local');
  const [storage, setStorage] = useState('standard');
  const [priority, setPriority] = useState(50);

  const steps = [
    { id: 1, label: '基本信息' },
    { id: 2, label: '上传文件' },
    { id: 3, label: '导入设置' },
  ];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else onImport?.({});
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
      <div className="relative bg-white w-full max-w-4xl rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined font-bold">cloud_upload</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">导入数据集</h2>
          </div>
          <button 
            onClick={onClose}
            className="size-8 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Stepper */}
        <div className="px-20 py-10 relative">
          <div className="absolute top-[52px] left-32 right-32 h-px bg-slate-100"></div>
          <div className="flex justify-between relative z-10">
            {steps.map((s) => (
              <div key={s.id} className="flex flex-col items-center gap-2">
                <div className={`size-10 rounded-full flex items-center justify-center text-sm font-black transition-all ${
                  step >= s.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-400'
                }`}>
                  {step > s.id ? <span className="material-symbols-outlined text-lg">check</span> : s.id}
                </div>
                <span className={`text-[11px] font-black uppercase tracking-widest ${step >= s.id ? 'text-primary' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 px-12 pb-12 overflow-y-auto no-scrollbar max-h-[60vh]">
          {step === 1 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 before:content-[''] before:w-1 before:h-4 before:bg-primary before:rounded-full">1. 基本信息</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">数据集名称</label>
                  <input 
                    className="w-full bg-slate-50 border-slate-100 rounded-xl px-4 py-3.5 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300" 
                    placeholder="例如: Finance_Invoice_2024_Q1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">文档类型</label>
                    <select className="w-full bg-slate-50 border-slate-100 rounded-xl px-4 py-3.5 text-sm font-bold focus:ring-primary/20">
                      <option>增值税发票</option>
                      <option>通用合同</option>
                      <option>身份证</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">标签类型</label>
                    <select className="w-full bg-slate-50 border-slate-100 rounded-xl px-4 py-3.5 text-sm font-bold focus:ring-primary/20">
                      <option>Key-Value 对提取</option>
                      <option>文本分类</option>
                      <option>表格结构化</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 before:content-[''] before:w-1 before:h-4 before:bg-primary before:rounded-full">2. 上传文件</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: 'local', label: '本地上传', icon: 'upload_file' },
                  { id: 's3', label: '从 S3 导入', icon: 'cloud_sync' },
                  { id: 'history', label: '历史批次提取', icon: 'history' },
                ].map(opt => (
                  <button 
                    key={opt.id}
                    onClick={() => setSource(opt.id)}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                      source === opt.id ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 bg-white text-slate-400 hover:border-slate-100'
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{opt.icon}</span>
                    <span className="text-xs font-black uppercase tracking-widest">{opt.label}</span>
                  </button>
                ))}
              </div>
              <div className="border-2 border-dashed border-slate-100 rounded-3xl p-16 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-slate-50 hover:border-primary/30 transition-all cursor-pointer group">
                <div className="size-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl text-slate-300">upload</span>
                </div>
                <p className="text-sm font-black text-slate-900">点击或将文件拖拽至此上传</p>
                <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-tight">支持格式: PDF, JPG, PNG, TIFF (单个文件不超过 50MB)</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs font-bold text-slate-400">
                <p>1. 基本信息 & 2. 上传文件</p>
                <p className="text-slate-900 mt-1">已完成基础配置与文件选择 (Finance_Invoice_2024_Q1, 124个文件)</p>
              </div>

              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 before:content-[''] before:w-1 before:h-4 before:bg-primary before:rounded-full">3. 导入设置</h3>
                  <div className="space-y-4">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">magic_button</span> 数据预处理
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                        <div>
                          <p className="text-xs font-black text-slate-900">自动旋转纠正</p>
                          <p className="text-[10px] text-slate-400 font-medium">检测倾斜并自动扶正文档</p>
                        </div>
                        <div className="size-6 rounded-full bg-primary text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm">check</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm opacity-50">
                        <div>
                          <p className="text-xs font-black text-slate-900">去噪增强</p>
                          <p className="text-[10px] text-slate-400 font-medium">滤除背景杂点，提升识别率</p>
                        </div>
                        <div className="w-10 h-6 bg-slate-200 rounded-full relative">
                           <div className="absolute left-1 top-1 size-4 bg-white rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">database</span> 存储策略
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => setStorage('standard')}
                        className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                          storage === 'standard' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 bg-white text-slate-400'
                        }`}
                      >
                        <span className="material-symbols-outlined">database</span>
                        <div className="text-center">
                          <p className="text-[10px] font-black uppercase">标准存储</p>
                          <p className="text-[8px] font-medium opacity-70">适用于高频访问实时导出</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => setStorage('archive')}
                        className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                          storage === 'archive' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 bg-white text-slate-400'
                        }`}
                      >
                        <span className="material-symbols-outlined">archive</span>
                        <div className="text-center">
                          <p className="text-[10px] font-black uppercase">归档存储</p>
                          <p className="text-[8px] font-medium opacity-70">低成本存储适用于长期备份</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4 pt-10">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">psychology</span> 智能标注设置
                    </p>
                    <div className="space-y-4">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400">预标注模型版本</label>
                          <select className="w-full bg-white border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold">
                            <option>General-OCR-v4.2 (最新)</option>
                            <option>Legal-Special-v1.0</option>
                          </select>
                       </div>
                       <div className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                          <div className="size-5 bg-primary text-white rounded-md flex items-center justify-center">
                            <span className="material-symbols-outlined text-xs">check</span>
                          </div>
                          <div>
                            <p className="text-xs font-black text-slate-900">自动解析表格结构</p>
                            <p className="text-[10px] text-slate-400 font-medium">支持复杂表头与单元格合并识别</p>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">format_list_numbered</span> 任务优先级
                    </p>
                    <div className="p-6 bg-white border border-slate-100 rounded-3xl space-y-4 shadow-sm">
                       <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                         <span>低</span>
                         <span className="text-primary bg-blue-50 px-3 py-0.5 rounded-full">中 (默认)</span>
                         <span>高</span>
                       </div>
                       <div className="relative pt-2">
                         <div className="absolute top-[18px] left-0 w-full h-1.5 bg-slate-100 rounded-full"></div>
                         <div className="absolute top-[18px] left-0 w-1/2 h-1.5 bg-primary rounded-full"></div>
                         <input type="range" className="absolute top-0 w-full h-8 opacity-0 cursor-pointer" />
                         <div className="absolute left-1/2 top-4 -translate-x-1/2 size-4 bg-primary border-4 border-white rounded-full shadow-md"></div>
                       </div>
                       <p className="text-[9px] text-slate-400 font-medium text-center pt-2">高优先级任务将优先分配 GPU 算力进行预处理与识别</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-50 flex items-center gap-8">
                 <label className="flex items-center gap-2 cursor-pointer group">
                   <div className="size-5 bg-primary rounded-full flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-xs font-bold">check</span>
                   </div>
                   <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">开启上传后自动去重</span>
                 </label>
                 <label className="flex items-center gap-2 cursor-pointer group">
                   <div className="size-5 bg-primary rounded-full flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-xs font-bold">check</span>
                   </div>
                   <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">完成后发送通知</span>
                 </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-10 py-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
          <button 
            onClick={handlePrev}
            className={`flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors font-black text-xs uppercase tracking-widest ${step === 1 ? 'invisible' : ''}`}
          >
            <span className="material-symbols-outlined">arrow_back</span>
            返回上一步骤
          </button>
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="px-6 py-2.5 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
            >
              取消
            </button>
            <button 
              onClick={handleNext}
              className="px-10 py-3.5 bg-primary text-white rounded-2xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-2 uppercase tracking-widest"
            >
              <span>{step === 3 ? '开始导入' : '开始导入'}</span>
              <span className="material-symbols-outlined text-sm">{step === 3 ? 'rocket_launch' : 'arrow_forward'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportDatasetModal;
