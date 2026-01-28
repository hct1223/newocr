
import React, { useState, useRef, useEffect } from 'react';

interface CreateTrainingTaskModalProps {
  onClose: () => void;
  onStart?: (config: any) => void;
}

const CreateTrainingTaskModal: React.FC<CreateTrainingTaskModalProps> = ({ onClose, onStart }) => {
  const [activeStep, setActiveStep] = useState(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);

  // Form State
  const [taskName, setTaskName] = useState('Finance-OCR-2026-v1');
  const [baseModel, setBaseModel] = useState('Zhishi-LLM-v2.4 (推荐)');
  const [objective, setObjective] = useState<'extraction' | 'layout'>('extraction');
  const [selectedDatasetId, setSelectedDatasetId] = useState<string | null>('ds1');

  const datasets = [
    { id: 'ds1', name: '2025Q4 财务增值税发票集', count: '5,420 样本', time: '更新于 2天前', status: '已预处理', type: 'PDF' },
    { id: 'ds2', name: '多语种报关单据样本库', count: '1,280 样本', time: '更新于 1周前', status: '未清洗', type: 'JPG' },
  ];

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollTop = container.scrollTop;
    const containerHeight = container.clientHeight;

    if (scrollTop < containerHeight * 0.5) {
      setActiveStep(1);
    } else if (scrollTop < containerHeight * 1.5) {
      setActiveStep(2);
    } else {
      setActiveStep(3);
    }
  };

  const scrollToStep = (step: number) => {
    if (!scrollContainerRef.current) return;
    const containerHeight = scrollContainerRef.current.clientHeight;
    scrollContainerRef.current.scrollTo({
      top: (step - 1) * containerHeight,
      behavior: 'smooth'
    });
  };

  const handleNext = () => {
    if (activeStep < 3) {
      scrollToStep(activeStep + 1);
    } else {
      onStart?.({ taskName, baseModel, objective, selectedDatasetId });
    }
  };

  const handlePrev = () => {
    if (activeStep > 1) {
      scrollToStep(activeStep - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
      <div className="relative bg-white w-full max-w-5xl h-[85vh] rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="px-10 py-6 border-b border-slate-50 flex items-center justify-between shrink-0 bg-white z-20">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-blue-50 text-primary rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">add_task</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">新建训练任务</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Create New Training Session</p>
            </div>
          </div>
          <button onClick={onClose} className="size-10 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Stepper Navigation */}
        <div className="px-20 py-8 shrink-0 bg-white z-10">
          <div className="max-w-2xl mx-auto relative">
            {/* Background Gray Line - Only spans between step 1 and 3 */}
            <div className="absolute top-5 left-5 right-5 h-0.5 bg-slate-100"></div>
            
            {/* Active Blue Line - Progressively fills based on current step */}
            <div 
              className="absolute top-5 left-5 h-0.5 bg-primary transition-all duration-500 ease-in-out" 
              style={{ width: activeStep === 1 ? '0%' : activeStep === 2 ? '50%' : '100%', maxWidth: 'calc(100% - 40px)' }}
            ></div>

            <div className="flex justify-between relative z-10">
              {[
                { id: 1, label: '任务基础信息', sub: 'Step 01' },
                { id: 2, label: '选择训练数据集', sub: 'Step 02' },
                { id: 3, label: '训练超参数配置', sub: 'Step 03' },
              ].map((s) => (
                <button 
                  key={s.id} 
                  onClick={() => scrollToStep(s.id)}
                  className="flex flex-col items-center gap-3 bg-white px-2 group"
                >
                  <div className={`size-10 rounded-full flex items-center justify-center text-sm font-black transition-all duration-500 ${
                    activeStep > s.id ? 'bg-primary text-white' : 
                    activeStep === s.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {activeStep > s.id ? <span className="material-symbols-outlined text-sm font-bold">check</span> : s.id}
                  </div>
                  <div className="text-center">
                    <span className={`block text-xs font-black tracking-tight transition-colors ${activeStep >= s.id ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</span>
                    <span className={`block text-[9px] font-bold uppercase tracking-widest mt-0.5 transition-colors ${activeStep >= s.id ? 'text-primary' : 'text-slate-300'}`}>{s.sub}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto no-scrollbar scroll-smooth snap-y snap-mandatory"
        >
          {/* Step 1: Basic Info */}
          <div ref={step1Ref} className="h-full min-h-[500px] p-10 snap-start flex flex-col gap-10">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">1. 任务基础信息</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">任务名称</label>
                <input 
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all focus:bg-white" 
                  placeholder="请输入训练任务名称"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">基础模型选择</label>
                <div className="relative">
                  <select 
                    value={baseModel}
                    onChange={(e) => setBaseModel(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-sm font-bold focus:ring-primary/20 transition-all focus:bg-white appearance-none pr-12"
                  >
                    <option>Zhishi-LLM-v2.4 (推荐)</option>
                    <option>Zhishi-OCR-v2.0</option>
                    <option>Zhishi-Layout-v1.5</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">训练目标</label>
              <div className="grid grid-cols-2 gap-6">
                <button 
                  onClick={() => setObjective('extraction')}
                  className={`p-8 rounded-3xl border-2 text-left transition-all flex items-start gap-5 ${
                    objective === 'extraction' ? 'border-primary bg-primary/5 ring-8 ring-primary/5' : 'border-slate-50 bg-slate-50/30 hover:border-slate-200'
                  }`}
                >
                  <div className={`size-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${objective === 'extraction' ? 'border-primary' : 'border-slate-200'}`}>
                    {objective === 'extraction' && <div className="size-3 bg-primary rounded-full"></div>}
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900">文本提取 (Text Extraction)</p>
                    <p className="text-[11px] text-slate-400 font-medium mt-1.5 leading-relaxed">优化文字识别精准度与语义理解，适用于发票、单据、证件等Key-Value提取。</p>
                  </div>
                </button>
                <button 
                  onClick={() => setObjective('layout')}
                  className={`p-8 rounded-3xl border-2 text-left transition-all flex items-start gap-5 ${
                    objective === 'layout' ? 'border-primary bg-primary/5 ring-8 ring-primary/5' : 'border-slate-50 bg-slate-50/30 hover:border-slate-200'
                  }`}
                >
                  <div className={`size-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${objective === 'layout' ? 'border-primary' : 'border-slate-200'}`}>
                    {objective === 'layout' && <div className="size-3 bg-primary rounded-full"></div>}
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900">版面分析 (Layout Analysis)</p>
                    <p className="text-[11px] text-slate-400 font-medium mt-1.5 leading-relaxed">优化表格、段落及复杂版面还原，适用于多栏报表、研报及非结构化文档转写。</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Step 2: Dataset Selection */}
          <div ref={step2Ref} className="h-full min-h-[500px] p-10 snap-start flex flex-col gap-10">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">2. 选择训练数据集</h3>
            </div>

            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300" 
                placeholder="搜索已管理的数据集..."
              />
            </div>

            <div className="space-y-4">
              {datasets.map((ds) => (
                <button 
                  key={ds.id}
                  onClick={() => setSelectedDatasetId(ds.id)}
                  className={`w-full p-6 rounded-3xl border-2 text-left transition-all flex items-center justify-between ${
                    selectedDatasetId === ds.id ? 'border-primary bg-primary/5 ring-4 ring-primary/5' : 'border-slate-50 bg-white hover:border-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`size-6 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedDatasetId === ds.id ? 'border-primary' : 'border-slate-200'}`}>
                      {selectedDatasetId === ds.id && <div className="size-3 bg-primary rounded-full"></div>}
                    </div>
                    <div className={`size-12 rounded-xl flex items-center justify-center ${selectedDatasetId === ds.id ? 'bg-white shadow-sm text-primary' : 'bg-slate-50 text-slate-300'}`}>
                      <span className="material-symbols-outlined text-2xl">{ds.type === 'PDF' ? 'description' : 'image'}</span>
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">{ds.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{ds.type} • {ds.count} • {ds.time}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-[9px] font-black rounded-full border ${
                    ds.status === '已预处理' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-slate-50 text-slate-400 border-slate-100'
                  }`}>
                    {ds.status}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Hyperparameters */}
          <div ref={step3Ref} className="h-full min-h-[500px] p-10 snap-start flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">3. 训练超参数配置</h3>
            </div>

            {/* Summary Banner from Step 3 Design */}
            <div className="flex gap-6">
              <div className="flex-1 bg-slate-50/50 rounded-2xl border border-slate-100 p-5 flex items-center gap-4">
                <div className="size-10 bg-white rounded-xl flex items-center justify-center text-slate-300 shadow-sm">
                   <span className="material-symbols-outlined">info</span>
                </div>
                <div>
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">基础信息</p>
                   <p className="text-sm font-black text-slate-900">{taskName}</p>
                </div>
                <button onClick={() => scrollToStep(1)} className="ml-auto text-slate-300 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">edit</span>
                </button>
              </div>
              <div className="flex-1 bg-slate-50/50 rounded-2xl border border-slate-100 p-5 flex items-center gap-4">
                <div className="size-10 bg-white rounded-xl flex items-center justify-center text-slate-300 shadow-sm">
                   <span className="material-symbols-outlined">database</span>
                </div>
                <div>
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">数据集</p>
                   <p className="text-sm font-black text-slate-900">5,420 样本 (1个数据集)</p>
                </div>
                <button onClick={() => scrollToStep(2)} className="ml-auto text-slate-300 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">edit</span>
                </button>
              </div>
            </div>

            {/* Params Grid */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-8">
               <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-black text-slate-900 uppercase tracking-tight">超参数配置</p>
                    <p className="text-[11px] text-slate-400 font-medium mt-1">调整模型训练过程中的核心控制变量</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-50 text-primary text-[9px] font-black rounded-lg border border-blue-100 uppercase tracking-widest">PARAMETERS V2.0</span>
               </div>

               <div className="grid grid-cols-3 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                      学习率 (LEARNING RATE)
                      <span className="material-symbols-outlined text-xs">help</span>
                    </label>
                    <input className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm font-bold" defaultValue="0.0001" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                      批次大小 (BATCH SIZE)
                      <span className="material-symbols-outlined text-xs">help</span>
                    </label>
                    <div className="relative">
                      <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm font-bold appearance-none pr-10">
                        <option>32 (推荐 - 性能平衡)</option>
                        <option>16 (低显存占用)</option>
                        <option>64 (极速训练)</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                      训练轮次 (EPOCHS)
                      <span className="material-symbols-outlined text-xs">help</span>
                    </label>
                    <input className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm font-bold" defaultValue="50" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                      优化器 (OPTIMIZER)
                      <span className="material-symbols-outlined text-xs">help</span>
                    </label>
                    <div className="relative">
                      <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm font-bold appearance-none pr-10">
                        <option>AdamW</option>
                        <option>SGD</option>
                        <option>RMSprop</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                      权重衰减 (WEIGHT DECAY)
                      <span className="material-symbols-outlined text-xs">help</span>
                    </label>
                    <input className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm font-bold" defaultValue="0.01" />
                 </div>
               </div>

               <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                  <div className="w-10 h-5 bg-slate-200 rounded-full relative">
                    <div className="absolute left-1 top-1 size-3 bg-white rounded-full"></div>
                  </div>
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">显示高级配置 (ADVANCED SETTINGS)</span>
               </div>
            </div>

            {/* Advice Box */}
            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 flex items-start gap-5">
               <div className="size-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-2xl">lightbulb</span>
               </div>
               <div>
                 <p className="text-sm font-black text-slate-900">训练策略建议</p>
                 <p className="text-xs text-slate-600 leading-relaxed mt-1 font-medium">
                   当前模型与增值税发票集具有极高契合度。推荐使用 <span className="text-primary font-bold">AdamW</span> 优化器配合 <span className="text-primary font-bold">CosineAnnealingLR</span>，预计 30 轮次左右即可达到收敛状态。
                 </p>
               </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-10 py-6 bg-white border-t border-slate-50 flex items-center justify-between shrink-0 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] z-20">
          <div className="space-y-1">
             <div className="flex items-center gap-2 text-primary">
                <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                <p className="text-xs font-black tracking-tight">预计消耗计算资源: 12.5 GPU • h</p>
             </div>
             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">基于当前数据集规模与 50 轮次 Epochs 估算</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="px-8 py-3.5 text-xs font-black text-slate-400 hover:text-slate-900 transition-all uppercase tracking-widest"
            >
              取消
            </button>
            <button 
              onClick={handlePrev}
              disabled={activeStep === 1}
              className={`px-8 py-3.5 bg-white border border-slate-200 text-slate-600 rounded-2xl text-xs font-black hover:bg-slate-50 transition-all uppercase tracking-widest disabled:opacity-30`}
            >
              上一步
            </button>
            <button 
              onClick={handleNext}
              className="px-12 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-2xl shadow-primary/30 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-3 uppercase tracking-widest"
            >
              <span>{activeStep === 3 ? '启动训练任务' : '下一步'}</span>
              <span className="material-symbols-outlined text-xl">
                {activeStep === 3 ? 'rocket_launch' : 'arrow_forward'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTrainingTaskModal;
