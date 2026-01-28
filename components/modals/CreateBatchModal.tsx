import React, { useState, useRef } from 'react';

interface CreateBatchModalProps {
  onClose: () => void;
  onStart?: (batchId: string) => void;
}

const CreateBatchModal: React.FC<CreateBatchModalProps> = ({ onClose, onStart }) => {
  const [step, setStep] = useState(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Form States
  const [batchName, setBatchName] = useState('2023Q4 财务报销凭证');
  const [priority, setPriority] = useState('标准 (Standard)');
  const [selectedModel, setSelectedModel] = useState('invoice');
  const [confidence, setConfidence] = useState(85);
  const [outputFormat, setOutputFormat] = useState('JSON');

  const modelTypes = [
    { id: 'invoice', label: '标准发票', desc: '适用于增值税专用/普通发票识别', icon: 'receipt_long' },
    { id: 'contract', label: '通用合同', desc: '包含条款提取与多页文本识别', icon: 'description' },
    { id: 'report', label: '财务报表', desc: '资产负债表、利润表等表格提取', icon: 'bar_chart' },
    { id: 'custom', label: '自定义模版', desc: '使用已训练的特定行业文档模型', icon: 'edit_square' },
  ];

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollTop = container.scrollTop;
    const containerHeight = container.clientHeight;

    // Calculate step based on scroll position (0.5 threshold)
    const currentStep = Math.floor((scrollTop + containerHeight / 2) / containerHeight) + 1;
    if (currentStep !== step && currentStep >= 1 && currentStep <= 3) {
      setStep(currentStep);
    }
  };

  const scrollToStep = (targetStep: number) => {
    if (!scrollContainerRef.current) return;
    const containerHeight = scrollContainerRef.current.clientHeight;
    scrollContainerRef.current.scrollTo({
      top: (targetStep - 1) * containerHeight,
      behavior: 'smooth'
    });
  };

  const handleNext = () => {
    if (step < 3) {
      scrollToStep(step + 1);
    } else {
      onStart?.('#4020231024');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      scrollToStep(step - 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
      <div className="relative bg-white w-full h-full lg:max-w-6xl lg:max-h-[90vh] lg:rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header - Fixed */}
        <div className="px-10 py-6 flex items-center justify-between bg-white border-b border-slate-50 shrink-0 z-20">
          <div className="flex items-center gap-2 text-sm text-slate-400 font-medium">
            <span>批次管理</span>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-slate-900 font-bold">新建处理项目</span>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-slate-500">Step 0{step}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900">张明德</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">系统管理员</p>
            </div>
            <div className="size-10 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <img src="https://picsum.photos/id/64/100/100" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Stepper - Fixed */}
        <div className="px-10 py-8 bg-white border-b border-slate-50/50 shrink-0 z-10">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">创建新 OCR 处理批次</h1>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Current: {step === 1 ? '基础配置' : step === 2 ? '选择模型' : '高级设置'}</p>
            </div>
            
            <div className="relative py-2">
              <div className="absolute top-[20px] left-0 w-full h-0.5 bg-slate-100"></div>
              <div 
                className="absolute top-[20px] left-0 h-0.5 bg-primary transition-all duration-500" 
                style={{ width: `${(step - 1) * 50}%` }}
              ></div>
              <div className="relative z-10 flex justify-between">
                {[
                  { id: 1, label: '上传文档', sub: 'Step 01' },
                  { id: 2, label: '识别类型', sub: 'Step 02' },
                  { id: 3, label: '高级设置', sub: 'Step 03' },
                ].map((s) => (
                  <button 
                    key={s.id}
                    onClick={() => scrollToStep(s.id)}
                    className="flex flex-col items-center gap-2 group bg-white px-4"
                  >
                    <div className={`size-10 rounded-full flex items-center justify-center transition-all duration-500 border-4 border-white ${
                      step > s.id ? 'bg-green-500 text-white shadow-lg' : 
                      step === s.id ? 'bg-primary text-white shadow-xl shadow-primary/30' : 
                      'bg-slate-100 text-slate-400'
                    }`}>
                      {step > s.id ? <span className="material-symbols-outlined text-sm font-bold">check</span> : <span className="text-sm font-black">{s.id}</span>}
                    </div>
                    <div className="text-center">
                      <span className={`block text-[11px] font-black tracking-tight ${step >= s.id ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</span>
                      <span className={`block text-[9px] font-bold uppercase tracking-widest mt-0.5 ${step >= s.id ? 'text-primary' : 'text-slate-300'}`}>{s.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Area - Scrollable with Snap */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto no-scrollbar scroll-smooth snap-y snap-mandatory bg-slate-50/20"
        >
          {/* Step 1: Upload & Basic Info */}
          <section className="h-full min-h-full snap-start p-10 flex flex-col">
            <div className="max-w-5xl mx-auto w-full space-y-10">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">1. 文档上传与基础信息</h3>
              </div>

              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-8">
                <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">项目名称</label>
                    <input 
                      value={batchName}
                      onChange={(e) => setBatchName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                      placeholder="例如: 2023Q4 财务报销凭证"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">处理优先级</label>
                    <select 
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20"
                    >
                      <option>标准 (Standard)</option>
                      <option>高优先级 (High)</option>
                      <option>紧急 (Urgent)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="border-2 border-dashed border-slate-200 rounded-[32px] p-20 flex flex-col items-center justify-center bg-slate-50/30 hover:bg-slate-50 hover:border-primary/40 transition-all cursor-pointer group">
                    <div className="size-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-lg shadow-primary/5 mb-6 group-hover:scale-110 transition-transform border border-slate-50">
                      <span className="material-symbols-outlined text-3xl">upload_file</span>
                    </div>
                    <p className="text-lg font-black text-slate-900">点击或将文件拖拽至此处</p>
                    <p className="text-sm text-slate-400 font-medium mt-2">支持 PDF, JPG, PNG, TIFF, Word (单个文件最大 50MB)</p>
                    <div className="flex gap-3 mt-8">
                      {['PDF', 'IMAGE', 'OFFICE'].map(tag => (
                        <span key={tag} className="px-4 py-1.5 bg-white border border-slate-100 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest shadow-sm">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Step 2: Model Selection */}
          <section className="h-full min-h-full snap-start p-10 flex flex-col">
            <div className="max-w-5xl mx-auto w-full space-y-10">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">2. 选择识别模型类型</h3>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {modelTypes.map((m) => (
                  <div 
                    key={m.id}
                    onClick={() => setSelectedModel(m.id)}
                    className={`p-8 rounded-[32px] border-2 transition-all cursor-pointer flex flex-col gap-6 shadow-sm group ${
                      selectedModel === m.id 
                      ? 'border-primary bg-primary/5 ring-8 ring-primary/5' 
                      : 'border-slate-50 bg-white hover:border-slate-100 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className={`size-14 rounded-2xl flex items-center justify-center transition-all ${selectedModel === m.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-400 group-hover:bg-white group-hover:text-primary'}`}>
                      <span className="material-symbols-outlined text-3xl">{m.icon}</span>
                    </div>
                    <div>
                      <p className="text-base font-black text-slate-900">{m.label}</p>
                      <p className="text-xs text-slate-400 font-medium mt-2 leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-start gap-4">
                 <span className="material-symbols-outlined text-primary">info</span>
                 <p className="text-xs text-slate-600 font-medium leading-relaxed">
                   如果您不确定选择哪个模型，系统将使用 <span className="font-black text-primary italic">Zhishi-LLM-v2.4</span> 自动识别文档结构。
                 </p>
              </div>
            </div>
          </section>

          {/* Step 3: Advanced Settings */}
          <section className="h-full min-h-full snap-start p-10 flex flex-col">
            <div className="max-w-5xl mx-auto w-full space-y-10">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">3. 提取规则与高级配置</h3>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {/* Extraction Rules */}
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex items-start gap-10">
                  <div className="size-16 bg-blue-50 text-primary rounded-[22px] flex items-center justify-center shrink-0 border border-blue-100 shadow-sm">
                    <span className="material-symbols-outlined text-3xl">rule</span>
                  </div>
                  <div className="flex-1 space-y-8">
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest pt-1">自动化校验规则</h3>
                    <div className="grid grid-cols-2 gap-12">
                      <div className="space-y-4">
                        <label className="flex items-start gap-3 cursor-pointer group">
                           <input type="checkbox" className="rounded border-slate-200 text-primary focus:ring-primary size-5" defaultChecked />
                           <div>
                             <p className="text-sm font-black text-slate-900">开启勾稽关系智能校验</p>
                             <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">自动比对发票金额、税率逻辑</p>
                           </div>
                        </label>
                        <label className="flex items-start gap-3 cursor-pointer group">
                           <input type="checkbox" className="rounded border-slate-200 text-primary focus:ring-primary size-5" />
                           <div>
                             <p className="text-sm font-black text-slate-900">执行名单/黑名单校验</p>
                             <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">实时比对供应商档案信息</p>
                           </div>
                        </label>
                      </div>
                      <div className="space-y-6">
                        <div className="flex justify-between items-center">
                           <p className="text-sm font-black text-slate-900">置信度阈值 (Confidence)</p>
                           <span className="text-sm font-black text-primary bg-blue-50 px-2.5 py-1 rounded-xl border border-blue-100">{confidence}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={confidence} 
                          onChange={(e) => setConfidence(parseInt(e.target.value))}
                          className="w-full h-2 bg-slate-100 rounded-full appearance-none cursor-pointer accent-primary" 
                        />
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">低于此值的字段将自动标记为“待复核”</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Output Settings */}
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex items-start gap-10">
                  <div className="size-16 bg-blue-50 text-primary rounded-[22px] flex items-center justify-center shrink-0 border border-blue-100 shadow-sm">
                    <span className="material-symbols-outlined text-3xl">output</span>
                  </div>
                  <div className="flex-1 space-y-8">
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest pt-1">输出与流转策略</h3>
                    <div className="grid grid-cols-2 gap-12">
                      <div className="space-y-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">导出数据格式</p>
                        <div className="flex gap-2">
                          {['Excel', 'JSON', 'PDF'].map(f => (
                            <button 
                              key={f}
                              onClick={() => setOutputFormat(f)}
                              className={`flex-1 py-4 rounded-2xl text-xs font-black transition-all border-2 ${
                                outputFormat === f ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-slate-50 text-slate-400 hover:border-slate-100'
                              }`}
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">完成后同步至</p>
                        <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-xs font-bold focus:ring-primary/20">
                          <option>暂不执行外部同步 (本地处理)</option>
                          <option>SAP S/4HANA</option>
                          <option>Oracle NetSuite</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pb-10"></div>
            </div>
          </section>
        </div>

        {/* Footer - Fixed */}
        <div className="px-10 py-8 bg-white border-t border-slate-50 flex items-center justify-between shrink-0 shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.1)] z-20">
          <button 
            onClick={onClose}
            className="flex items-center gap-3 text-slate-400 hover:text-slate-600 transition-colors group"
          >
            <span className="material-symbols-outlined group-hover:rotate-180 transition-transform duration-500">logout</span>
            <span className="text-xs font-black uppercase tracking-widest">取消并退出</span>
          </button>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={handleBack}
              className="px-8 py-4 bg-white border border-slate-200 text-slate-500 rounded-[20px] text-xs font-black hover:bg-slate-50 transition-all uppercase tracking-widest"
            >
              {step === 1 ? '取消' : '上一步'}
            </button>
            <button 
              onClick={handleNext}
              className="px-16 py-5 bg-primary text-white rounded-[22px] text-xs font-black shadow-2xl shadow-primary/30 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-4 uppercase tracking-[0.1em]"
            >
              <span>{step === 3 ? '启用引擎并开始处理' : '下一步：配置识别规则'}</span>
              <span className="material-symbols-outlined text-xl">
                {step === 3 ? 'rocket_launch' : 'arrow_forward'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateBatchModal;