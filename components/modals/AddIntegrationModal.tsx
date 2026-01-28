
import React, { useState, useRef, useEffect } from 'react';

interface AddIntegrationModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

const AddIntegrationModal: React.FC<AddIntegrationModalProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Form States
  const [selectedSystem, setSelectedSystem] = useState('SAP S/4HANA');
  const [authMethod, setAuthMethod] = useState('OAuth 2.0');
  const [syncDirection, setSyncDirection] = useState('one-way');
  const [triggerType, setTriggerType] = useState('webhook');
  const [conflictRes, setConflictRes] = useState('overwrite');
  const [showSecret, setShowSecret] = useState(false);

  const systems = [
    { category: 'ERP 系统', items: [
      { name: 'SAP S/4HANA', icon: 'storage', color: 'blue' },
      { name: '金蝶云星空', icon: 'account_balance_wallet', color: 'cyan' },
      { name: '用友 BIP', icon: 'apartment', color: 'slate' },
      { name: 'Oracle NetSuite', icon: 'cloud', color: 'orange' },
    ]},
    { category: 'CRM & 协同办公', items: [
      { name: 'Salesforce', icon: 'group', color: 'blue' },
      { name: '飞书审批', icon: 'rocket_launch', color: 'emerald' },
      { name: '钉钉 OA', icon: 'chat_bubble', color: 'blue' },
      { name: '致远 OA', icon: 'domain', color: 'purple' },
    ]},
    { category: '自定义 API', items: [
      { name: 'HTTP Webhook', icon: 'hub', color: 'slate' },
      { name: 'SQL 直接写入', icon: 'database', color: 'slate' },
    ]}
  ];

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollTop = container.scrollTop;
    const containerHeight = container.clientHeight;

    // Determine current step based on scroll position
    if (scrollTop < containerHeight * 0.5) {
      setStep(1);
    } else if (scrollTop < containerHeight * 1.5) {
      setStep(2);
    } else {
      setStep(3);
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
      onSuccess?.();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      scrollToStep(step - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="relative bg-white w-full max-w-5xl rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300 h-[90vh]">
        
        {/* Header - Fixed */}
        <div className="px-10 py-6 border-b border-slate-50 flex items-center justify-between shrink-0 bg-white z-20">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-blue-50 text-primary rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">hub</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">添加新系统集成</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Setup External System Integration</p>
            </div>
          </div>
          <button onClick={onClose} className="size-10 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Stepper - Fixed */}
        <div className="px-20 py-8 relative shrink-0 bg-white z-10 border-b border-slate-50/50">
          <div className="absolute top-[48px] left-44 right-44 h-0.5 bg-slate-100"></div>
          <div 
            className="absolute top-[48px] left-44 h-0.5 bg-primary transition-all duration-500" 
            style={{ width: `${(step - 1) * 50}%` }}
          ></div>
          <div className="flex justify-between relative z-10 max-w-2xl mx-auto">
            {[
              { id: 1, label: '系统类型', sub: 'Step 01' },
              { id: 2, label: '连接认证', sub: 'Step 02' },
              { id: 3, label: '同步策略', sub: 'Step 03' },
            ].map((s) => (
              <button 
                key={s.id}
                onClick={() => scrollToStep(s.id)}
                className="flex flex-col items-center gap-2 bg-white px-4 group"
              >
                <div className={`size-10 rounded-full flex items-center justify-center text-xs font-black transition-all duration-500 ${
                  step > s.id ? 'bg-green-500 text-white' : 
                  step === s.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 
                  'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                }`}>
                  {step > s.id ? <span className="material-symbols-outlined text-sm font-bold">check</span> : s.id}
                </div>
                <div className="text-center">
                  <span className={`block text-[11px] font-black tracking-tight transition-colors ${step >= s.id ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</span>
                  <span className={`block text-[9px] font-bold uppercase tracking-widest mt-0.5 transition-colors ${step >= s.id ? 'text-primary' : 'text-slate-300'}`}>{s.sub}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area - Scrollable with Snapping */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto no-scrollbar scroll-smooth snap-y snap-mandatory"
        >
          {/* Step 1: System Type & Basic Info */}
          <section className="h-full min-h-full snap-start p-10 space-y-12 shrink-0">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">1. 选择集成系统类型</h3>
              </div>

              {systems.map((cat, ci) => (
                <div key={ci} className="space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">{cat.category}</p>
                  <div className="grid grid-cols-4 gap-5">
                    {cat.items.map((item, ii) => (
                      <button 
                        key={ii}
                        onClick={() => setSelectedSystem(item.name)}
                        className={`p-6 rounded-[28px] border-2 transition-all flex flex-col items-center justify-center gap-4 h-32 ${
                          selectedSystem === item.name ? 'border-primary bg-primary/5 ring-4 ring-primary/5' : 'border-slate-50 bg-slate-50/20 hover:border-slate-200 hover:bg-white'
                        }`}
                      >
                        <span className={`material-symbols-outlined text-3xl text-${item.color}-500`}>{item.icon}</span>
                        <span className="text-[11px] font-black text-slate-900">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6 pt-10 border-t border-slate-100">
               <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 pl-1">集成项目名称 <span className="text-red-500">*</span></label>
                    <input className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary focus:bg-white transition-all shadow-sm" placeholder="例如: 财务 SAP ERP 对接" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 pl-1">目标系统 Base URL <span className="text-red-500">*</span></label>
                    <input className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary focus:bg-white transition-all shadow-sm" placeholder="https://api.internal-system.com" />
                  </div>
               </div>
            </div>
          </section>

          {/* Step 2: Authentication */}
          <section className="h-full min-h-full snap-start p-10 space-y-10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">2. 安全认证与连接配置</h3>
            </div>

            <div className="bg-slate-50/50 border border-slate-100 rounded-[32px] p-8 space-y-8">
              <div className="grid grid-cols-2 gap-x-10 gap-y-8">
                <div className="space-y-2.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 pl-1">授权认证方式</label>
                  <div className="relative">
                    <select value={authMethod} onChange={(e) => setAuthMethod(e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 transition-all appearance-none cursor-pointer shadow-sm">
                      <option>OAuth 2.0 (Bearer Token)</option>
                      <option>API Key (Header)</option>
                      <option>Basic Auth</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 pl-1">认证端点 (Endpoint)</label>
                  <input className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 transition-all shadow-sm" defaultValue="https://auth.sap-system.com/oauth/token" />
                </div>
                <div className="space-y-2.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 pl-1">Client ID</label>
                  <input className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 transition-all shadow-sm" defaultValue="CLI_998273645" />
                </div>
                <div className="space-y-2.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 pl-1">Client Secret</label>
                  <div className="relative">
                    <input 
                      type={showSecret ? "text" : "password"} 
                      className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 transition-all pr-14 shadow-sm" 
                      defaultValue="highly_sensitive_secret_data" 
                    />
                    <button 
                      onClick={() => setShowSecret(!showSecret)}
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                    >
                      <span className="material-symbols-outlined text-2xl">{showSecret ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-8 pt-4 border-t border-slate-100">
                <button className="px-8 py-3.5 bg-white border border-primary text-primary rounded-2xl text-xs font-black shadow-sm flex items-center gap-3 hover:bg-blue-50 transition-all active:scale-95">
                  <span className="material-symbols-outlined text-xl">sync_alt</span>
                  立即测试连通性
                </button>
                <div className="flex items-center gap-2.5 text-green-500 text-xs font-black bg-green-50 px-4 py-2 rounded-full border border-green-100">
                  <span className="material-symbols-outlined text-xl">check_circle</span>
                  已成功建立安全连接 (TLS 1.3)
                </div>
              </div>
            </div>

            <div className="p-6 bg-amber-50/50 border border-amber-100 rounded-2xl flex items-start gap-4">
              <span className="material-symbols-outlined text-amber-500">warning_amber</span>
              <p className="text-[11px] text-amber-700 font-medium leading-relaxed">
                <span className="font-black block mb-1 uppercase tracking-widest">安全提示</span>
                您的 Client Secret 将在保存后以 AES-256 标准加密存储。我们强烈建议仅为智识OCR分配具有“写入/读取文档”最小权限的服务账号。
              </p>
            </div>
          </section>

          {/* Step 3: Strategy */}
          <section className="h-full min-h-full snap-start p-10 space-y-12 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">3. 数据流转与同步策略</h3>
            </div>

            <div className="space-y-10">
              <div className="space-y-6">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">同步流向 (Data Flow)</p>
                <div className="grid grid-cols-2 gap-6">
                  <button 
                    onClick={() => setSyncDirection('one-way')} 
                    className={`p-7 rounded-[32px] border-2 text-left transition-all flex items-center justify-between h-28 ${
                      syncDirection === 'one-way' ? 'border-primary bg-primary/5 ring-8 ring-primary/5' : 'border-slate-50 bg-slate-50/30 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`size-14 rounded-2xl flex items-center justify-center transition-all ${
                        syncDirection === 'one-way' ? 'bg-white shadow-lg text-primary' : 'bg-slate-100 text-slate-400'
                      }`}>
                        <span className="material-symbols-outlined text-3xl">logout</span>
                      </div>
                      <div>
                        <p className="text-[14px] font-black text-slate-900 leading-none">单向推送至 ERP</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-2.5">仅推送识别完成后的结构化数据</p>
                      </div>
                    </div>
                    <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                      syncDirection === 'one-way' ? 'border-primary' : 'border-slate-200'
                    }`}>
                      {syncDirection === 'one-way' && <div className="size-3 bg-primary rounded-full animate-in zoom-in duration-300"></div>}
                    </div>
                  </button>
                  <button 
                    onClick={() => setSyncDirection('two-way')} 
                    className={`p-7 rounded-[32px] border-2 text-left transition-all flex items-center justify-between h-28 ${
                      syncDirection === 'two-way' ? 'border-primary bg-primary/5 ring-8 ring-primary/5' : 'border-slate-50 bg-slate-50/30 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`size-14 rounded-2xl flex items-center justify-center transition-all ${
                        syncDirection === 'two-way' ? 'bg-white shadow-lg text-primary' : 'bg-slate-100 text-slate-400'
                      }`}>
                        <span className="material-symbols-outlined text-3xl">sync</span>
                      </div>
                      <div>
                        <p className="text-[14px] font-black text-slate-900 leading-none">双向链路同步</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-2.5">推送识别结果并同步业务审核状态</p>
                      </div>
                    </div>
                    <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                      syncDirection === 'two-way' ? 'border-primary' : 'border-slate-200'
                    }`}>
                      {syncDirection === 'two-way' && <div className="size-3 bg-primary rounded-full animate-in zoom-in duration-300"></div>}
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-12 pt-4">
                 <div className="space-y-6">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">触发时序</p>
                    <div className="space-y-4">
                      <button onClick={() => setTriggerType('webhook')} className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-5 ${triggerType === 'webhook' ? 'border-primary bg-primary/5' : 'border-slate-50 bg-slate-50/20'}`}>
                         <div className={`size-5 rounded-full border-2 flex items-center justify-center shrink-0 ${triggerType === 'webhook' ? 'border-primary' : 'border-slate-200'}`}>
                           {triggerType === 'webhook' && <div className="size-2.5 bg-primary rounded-full animate-in fade-in"></div>}
                         </div>
                         <div className="flex-1">
                           <p className="text-xs font-black text-slate-900">实时推送 (Webhook)</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">处理完成后立即执行</p>
                         </div>
                      </button>
                      <button onClick={() => setTriggerType('cron')} className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-5 ${triggerType === 'cron' ? 'border-primary bg-primary/5' : 'border-slate-50 bg-slate-50/20'}`}>
                         <div className={`size-5 rounded-full border-2 flex items-center justify-center shrink-0 ${triggerType === 'cron' ? 'border-primary' : 'border-slate-200'}`}>
                           {triggerType === 'cron' && <div className="size-2.5 bg-primary rounded-full animate-in fade-in"></div>}
                         </div>
                         <div className="flex-1">
                           <p className="text-xs font-black text-slate-900">定时周期同步</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">每晚 24:00 执行汇总同步</p>
                         </div>
                      </button>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">冲突解决逻辑</p>
                    <div className="space-y-4">
                      <button onClick={() => setConflictRes('overwrite')} className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-5 ${conflictRes === 'overwrite' ? 'border-primary bg-primary/5' : 'border-slate-50 bg-slate-50/20'}`}>
                         <div className={`size-5 rounded-full border-2 flex items-center justify-center shrink-0 ${conflictRes === 'overwrite' ? 'border-primary' : 'border-slate-200'}`}>
                           {conflictRes === 'overwrite' && <div className="size-2.5 bg-primary rounded-full animate-in fade-in"></div>}
                         </div>
                         <div className="flex-1">
                           <p className="text-xs font-black text-slate-900">覆盖目标记录</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">强制同步最新的识别修正值</p>
                         </div>
                      </button>
                      <button onClick={() => setConflictRes('keep_latest')} className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-5 ${conflictRes === 'keep_latest' ? 'border-primary bg-primary/5' : 'border-slate-50 bg-slate-50/20'}`}>
                         <div className={`size-5 rounded-full border-2 flex items-center justify-center shrink-0 ${conflictRes === 'keep_latest' ? 'border-primary' : 'border-slate-200'}`}>
                           {conflictRes === 'keep_latest' && <div className="size-2.5 bg-primary rounded-full animate-in fade-in"></div>}
                         </div>
                         <div className="flex-1">
                           <p className="text-xs font-black text-slate-900">跳过冲突项</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">若目标系统已有变更则保留</p>
                         </div>
                      </button>
                    </div>
                 </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-8 border-t border-slate-50">
               <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="size-5 rounded border-slate-200 text-primary focus:ring-primary/20" defaultChecked />
                  <span className="text-xs font-black text-slate-600 group-hover:text-slate-900 transition-colors">开启失败自动重试 (3次)</span>
               </label>
               <div className="h-4 w-px bg-slate-200 mx-4"></div>
               <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="size-5 rounded border-slate-200 text-primary focus:ring-primary/20" defaultChecked />
                  <span className="text-xs font-black text-slate-600 group-hover:text-slate-900 transition-colors">完成后发送系统通知</span>
               </label>
            </div>
          </section>
        </div>

        {/* Footer - Fixed with Shadow */}
        <div className="px-10 py-8 bg-white border-t border-slate-50 flex items-center justify-between shrink-0 z-20 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-4 text-slate-400">
            <span className="material-symbols-outlined text-xl">info</span>
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest leading-none">同步引擎状态</span>
              <span className="text-[10px] font-bold text-slate-500 mt-1">
                {step === 1 ? '请选择一个系统以继续' : step === 2 ? '正在验证连接安全性...' : '集成规则配置就绪'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={handleBack}
              disabled={step === 1}
              className={`flex items-center gap-2 px-6 py-3.5 text-xs font-black text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-2xl transition-all uppercase tracking-widest disabled:opacity-0 disabled:pointer-events-none`}
            >
              <span className="material-symbols-outlined text-lg">chevron_left</span>
              上一步
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-3.5 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
            >
              取消
            </button>
            <button 
              onClick={handleNext}
              className="px-12 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-2xl shadow-primary/30 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-3 uppercase tracking-widest"
            >
              <span>{step === 3 ? '启用并同步集成' : '继续下一步'}</span>
              <span className="material-symbols-outlined text-lg">
                {step === 3 ? 'rocket_launch' : 'arrow_forward'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddIntegrationModal;
