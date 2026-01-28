
import React, { useState, useEffect } from 'react';

interface CreateTemplateModalProps {
  template?: any; // Existing template data for editing
  onClose: () => void;
  onSuccess?: () => void;
}

const CreateTemplateModal: React.FC<CreateTemplateModalProps> = ({ template, onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(template?.name || '');
  const [category, setCategory] = useState(template?.type || '金融票据');
  const [description, setDescription] = useState(template?.desc || '');
  
  const [fields, setFields] = useState(
    template ? Array.from({ length: template.fields }).map((_, i) => ({
      id: `init-${i}`,
      name: `预设字段 ${i + 1}`,
      key: `KEY_${i + 1}`,
      type: 'text'
    })) : [
      { id: '1', name: '字段一', key: 'FIELD_01', type: 'text' }
    ]
  );

  const addField = () => {
    setFields([...fields, { id: Date.now().toString(), name: `新增字段 ${fields.length + 1}`, key: `KEY_${fields.length + 1}`, type: 'text' }]);
  };

  const removeField = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[160] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-4xl rounded-[40px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300 max-h-[90vh]">
        
        {/* Header */}
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-2xl">{template ? 'edit_note' : 'dashboard_customize'}</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">{template ? '编辑识别模版' : '定义新识别模版'}</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                {template ? `Modifying: ${template.name}` : 'Configure Custom Extraction Template'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="size-10 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Stepper Nav */}
        <div className="px-20 py-8 border-b border-slate-50 shrink-0">
           <div className="flex justify-between relative max-w-lg mx-auto">
              <div className="absolute top-[18px] left-0 w-full h-0.5 bg-slate-100"></div>
              <div className="absolute top-[18px] left-0 h-0.5 bg-primary transition-all" style={{ width: step === 1 ? '0%' : '100%' }}></div>
              
              {[
                { id: 1, label: '基础信息配置' },
                { id: 2, label: '字段规则管理' }
              ].map(s => (
                <div key={s.id} className="relative z-10 flex flex-col items-center gap-2 bg-white px-4">
                   <div className={`size-9 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                     step >= s.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-400'
                   }`}>
                     {s.id}
                   </div>
                   <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s.id ? 'text-primary' : 'text-slate-300'}`}>{s.label}</span>
                </div>
              ))}
           </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-10 no-scrollbar">
          {step === 1 ? (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
               <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">模版显示名称</label>
                    <input 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all" 
                      placeholder="例如: 某某银行承兑汇票模版" 
                    />
                  </div>
                  <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">所属单据大类</label>
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 transition-all appearance-none"
                    >
                      <option>金融票据</option>
                      <option>物流单证</option>
                      <option>政务证照</option>
                      <option>其他商务文件</option>
                    </select>
                  </div>
               </div>
               
               <div className="space-y-2.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">模版描述说明</label>
                  <textarea 
                    rows={4} 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-medium focus:ring-primary/20 focus:border-primary transition-all resize-none" 
                    placeholder="描述该模版的应用场景与特殊要求..."
                  ></textarea>
               </div>

               {!template && (
                 <div className="p-8 bg-blue-50/50 border border-blue-100 rounded-[32px] flex items-center gap-6">
                    <div className="size-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <span className="material-symbols-outlined text-3xl">auto_awesome</span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="text-sm font-black text-slate-900 uppercase">AI 智能辅助分析</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">您可以上传一张此类单据的样张，智识 AI 将自动为您分析并推荐最优字段集，准确率提升 40%。</p>
                    </div>
                    <button className="px-6 py-3 bg-primary text-white text-[11px] font-black rounded-xl hover:bg-blue-600 transition-all uppercase tracking-widest shadow-xl shadow-primary/20">立即上传样张</button>
                 </div>
               )}
            </div>
          ) : (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
               <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">字段定义列表 ({fields.length})</h3>
                  <button onClick={addField} className="text-primary text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5 hover:underline">
                    <span className="material-symbols-outlined text-lg">add_box</span>
                    添加新字段
                  </button>
               </div>

               <div className="space-y-3">
                  {fields.map((f, i) => (
                    <div key={f.id} className="p-5 bg-slate-50/50 border border-slate-100 rounded-2xl flex items-center gap-6 hover:bg-white hover:shadow-lg transition-all group">
                       <div className="size-8 bg-white border border-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-slate-300">{i + 1}</div>
                       <div className="flex-1 grid grid-cols-3 gap-6">
                          <div className="space-y-1">
                             <p className="text-[9px] font-black text-slate-300 uppercase">字段名称</p>
                             <input className="w-full bg-transparent border-none p-0 text-sm font-black text-slate-900 focus:ring-0" defaultValue={f.name} />
                          </div>
                          <div className="space-y-1">
                             <p className="text-[9px] font-black text-slate-300 uppercase">标识符 (Key)</p>
                             <input className="w-full bg-transparent border-none p-0 text-xs font-mono font-bold text-slate-400 focus:ring-0 uppercase" defaultValue={f.key} />
                          </div>
                          <div className="space-y-1">
                             <p className="text-[9px] font-black text-slate-300 uppercase">数据类型</p>
                             <select className="w-full bg-transparent border-none p-0 text-xs font-bold text-slate-500 focus:ring-0 cursor-pointer">
                                <option>纯文本 (Text)</option>
                                <option>日期 (Date)</option>
                                <option>数值 (Number)</option>
                                <option>复选框 (Checkbox)</option>
                             </select>
                          </div>
                       </div>
                       <button onClick={() => removeField(f.id)} className="text-slate-200 hover:text-red-500 transition-colors">
                          <span className="material-symbols-outlined">delete</span>
                       </button>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-10 py-8 border-t border-slate-50 bg-slate-50/20 flex items-center justify-between shrink-0">
          <button 
            onClick={() => step === 1 ? onClose() : setStep(1)}
            className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
          >
            {step === 1 ? '取消操作' : '返回上一步'}
          </button>
          <button 
            onClick={() => step === 1 ? setStep(2) : onSuccess?.()}
            className="px-12 py-4 bg-primary text-white rounded-2xl text-sm font-black shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-3 uppercase tracking-widest"
          >
            <span>{step === 1 ? '下一步: 配置字段' : (template ? '保存模版修改' : '保存并应用模版')}</span>
            <span className="material-symbols-outlined text-xl">{step === 1 ? 'arrow_forward' : 'save'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTemplateModal;
