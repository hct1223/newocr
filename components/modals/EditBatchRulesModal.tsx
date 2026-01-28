
import React, { useState } from 'react';

interface EditBatchRulesModalProps {
  onClose: () => void;
  onSave: (config: any) => void;
}

const EditBatchRulesModal: React.FC<EditBatchRulesModalProps> = ({ onClose, onSave }) => {
  const [selectedTemplate, setSelectedTemplate] = useState('invoice_v2');
  const [activeTab, setActiveTab] = useState('template'); // 'template' | 'fields' | 'logic'

  const templates = [
    { id: 'invoice_v2', name: '通用增值税发票 v2.1', icon: 'receipt_long', desc: '支持专票、普票、电子发票全字段提取', fields: 12 },
    { id: 'contract_gen', name: '通用商业合同提取', icon: 'description', desc: '自动识别甲乙方、金额、起止日期及关键条款', fields: 8 },
    { id: 'business_license', name: '营业执照/证照识别', icon: 'badge', desc: '多证合一识别，包含社会信用代码提取', fields: 15 },
    { id: 'custom_llm', name: 'Zhishi-LLM 自适应提取', icon: 'psychology', desc: '基于大模型的非结构化文档智能抽取', fields: '动态' },
  ];

  const [fields, setFields] = useState([
    { id: 'f1', name: '发票号码', key: 'invoice_no', enabled: true, required: true },
    { id: 'f2', name: '开票日期', key: 'invoice_date', enabled: true, required: true },
    { id: 'f3', name: '购买方识别号', key: 'buyer_tax_id', enabled: true, required: true },
    { id: 'f4', name: '总金额 (含税)', key: 'total_amount', enabled: true, required: true },
    { id: 'f5', name: '销售方名称', key: 'seller_name', enabled: true, required: false },
    { id: 'f6', name: '备注信息', key: 'remarks', enabled: false, required: false },
  ]);

  const toggleField = (id: string) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  const toggleRequired = (id: string) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, required: !f.required } : f));
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-6xl h-[85vh] rounded-[40px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between shrink-0 bg-white z-10">
          <div className="flex items-center gap-5">
            <div className="size-14 bg-primary/5 text-primary rounded-[24px] flex items-center justify-center border border-primary/10 shadow-sm">
              <span className="material-symbols-outlined text-3xl">rule_settings</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">修改提取规则配置</h2>
              <p className="text-sm text-slate-400 font-medium mt-1 uppercase tracking-widest">Adjustment of Extraction Logic & Templates</p>
            </div>
          </div>
          <button onClick={onClose} className="size-12 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar Nav */}
          <aside className="w-72 border-r border-slate-50 flex flex-col bg-slate-50/30 p-6 gap-2">
            {[
              { id: 'template', label: '识别模版库', icon: 'dashboard_customize' },
              { id: 'fields', label: '精细化字段管理', icon: 'list_alt' },
              { id: 'logic', label: '校验与逻辑', icon: 'fact_check' },
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-black text-sm uppercase tracking-widest ${
                  activeTab === item.id ? 'bg-white text-primary shadow-lg shadow-primary/5 border border-slate-100' : 'text-slate-400 hover:bg-slate-100'
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.label}
              </button>
            ))}
            <div className="mt-auto p-4 bg-blue-50/50 rounded-3xl border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                AI 提示
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                如果您更改了模版，建议保存后手动触发“增量重新识别”以更新存量文档的数据。
              </p>
            </div>
          </aside>

          {/* Main Config Area */}
          <main className="flex-1 overflow-y-auto p-10 no-scrollbar">
            {activeTab === 'template' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-black text-slate-900 tracking-tight">1. 选择行业标准模版</h3>
                <div className="grid grid-cols-2 gap-6">
                  {templates.map(t => (
                    <button 
                      key={t.id}
                      onClick={() => setSelectedTemplate(t.id)}
                      className={`p-8 rounded-[32px] border-2 text-left transition-all flex flex-col gap-6 relative group ${
                        selectedTemplate === t.id 
                        ? 'border-primary bg-primary/5 ring-8 ring-primary/5' 
                        : 'border-slate-50 bg-white hover:border-slate-200'
                      }`}
                    >
                      {selectedTemplate === t.id && (
                        <span className="absolute top-6 right-6 material-symbols-outlined text-primary font-black">check_circle</span>
                      )}
                      <div className={`size-14 rounded-2xl flex items-center justify-center transition-all ${
                        selectedTemplate === t.id ? 'bg-white shadow-lg text-primary' : 'bg-slate-50 text-slate-400 group-hover:text-primary'
                      }`}>
                        <span className="material-symbols-outlined text-3xl">{t.icon}</span>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-black text-slate-900">{t.name}</h4>
                        <p className="text-xs text-slate-400 font-medium leading-relaxed">{t.desc}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                         <span className="px-2.5 py-1 bg-slate-900 text-white text-[9px] font-black rounded-lg uppercase tracking-widest">
                           {t.fields} 字段
                         </span>
                         <span className="px-2.5 py-1 bg-slate-100 text-slate-400 text-[9px] font-black rounded-lg uppercase tracking-widest">
                           官方推荐
                         </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'fields' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">2. 精细化字段提取配置</h3>
                  <button className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">+ 添加自定义字段</button>
                </div>
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                   <table className="w-full text-left">
                     <thead>
                       <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                         <th className="px-8 py-5">字段名称</th>
                         <th className="px-8 py-5">标识符 (Key)</th>
                         <th className="px-8 py-5 text-center">启用提取</th>
                         <th className="px-8 py-5 text-center">设为必填</th>
                         <th className="px-8 py-5 text-right">预览</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {fields.map(f => (
                          <tr key={f.id} className="hover:bg-slate-50/30 transition-colors">
                            <td className="px-8 py-6">
                              <input className="bg-transparent border-none focus:ring-0 p-0 text-sm font-black text-slate-900 w-full" defaultValue={f.name} />
                            </td>
                            <td className="px-8 py-6 text-[11px] font-bold text-slate-400 font-mono tracking-tight uppercase">{f.key}</td>
                            <td className="px-8 py-6">
                               <div className="flex justify-center">
                                  <button 
                                    onClick={() => toggleField(f.id)}
                                    className={`w-12 h-6 rounded-full relative transition-all duration-300 ${f.enabled ? 'bg-primary shadow-[0_0_12px_rgba(59,130,246,0.3)]' : 'bg-slate-200'}`}
                                  >
                                    <div className={`absolute top-1 size-4 bg-white rounded-full transition-all duration-300 shadow-sm ${f.enabled ? 'left-7' : 'left-1'}`}></div>
                                  </button>
                               </div>
                            </td>
                            <td className="px-8 py-6">
                               <div className="flex justify-center">
                                  <button 
                                    onClick={() => toggleRequired(f.id)}
                                    className={`size-6 rounded-lg border-2 flex items-center justify-center transition-all ${f.required ? 'bg-amber-500 border-amber-500 text-white shadow-lg shadow-amber-500/20' : 'border-slate-100 bg-white text-slate-100'}`}
                                  >
                                    <span className="material-symbols-outlined text-xs font-black">star</span>
                                  </button>
                               </div>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <span className="material-symbols-outlined text-slate-300 hover:text-primary transition-colors cursor-pointer">visibility</span>
                            </td>
                          </tr>
                        ))}
                     </tbody>
                   </table>
                </div>
              </div>
            )}

            {activeTab === 'logic' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-black text-slate-900 tracking-tight">3. 自动化校验逻辑</h3>
                <div className="grid grid-cols-1 gap-6">
                   <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-start gap-8 group">
                      <div className="size-16 bg-blue-50 text-primary rounded-[22px] flex items-center justify-center shrink-0 border border-blue-100 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-3xl">calculate</span>
                      </div>
                      <div className="flex-1 space-y-4">
                        <div>
                           <p className="text-sm font-black text-slate-900">算术逻辑自动勾稽</p>
                           <p className="text-xs text-slate-400 font-medium mt-1">自动验证：金额 + 税额 = 总额。误差范围 ±0.01</p>
                        </div>
                        <div className="flex items-center gap-6">
                           <label className="flex items-center gap-3 cursor-pointer">
                              <input type="checkbox" className="rounded border-slate-200 text-primary size-5" defaultChecked />
                              <span className="text-xs font-bold text-slate-600">开启校验</span>
                           </label>
                           <label className="flex items-center gap-3 cursor-pointer">
                              <input type="checkbox" className="rounded border-slate-200 text-primary size-5" defaultChecked />
                              <span className="text-xs font-bold text-slate-600">校验失败自动标记为“异常”</span>
                           </label>
                        </div>
                      </div>
                   </div>

                   <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-start gap-8 group">
                      <div className="size-16 bg-emerald-50 text-emerald-600 rounded-[22px] flex items-center justify-center shrink-0 border border-emerald-100 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-3xl">verified</span>
                      </div>
                      <div className="flex-1 space-y-4">
                        <div>
                           <p className="text-sm font-black text-slate-900">税务局官方接口查验 (实时)</p>
                           <p className="text-xs text-slate-400 font-medium mt-1">对增值税发票执行官方 API 状态查验（仅限已认证企业）</p>
                        </div>
                        <div className="flex items-center gap-4">
                           <button className="px-5 py-2 bg-slate-900 text-white text-[10px] font-black rounded-xl uppercase tracking-widest shadow-xl shadow-slate-200">去开启企业认证</button>
                           <span className="text-[10px] text-slate-300 italic">当前状态: 未开通</span>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Footer */}
        <div className="px-10 py-8 bg-white border-t border-slate-50 flex items-center justify-between shrink-0 shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.1)] z-20">
          <div className="flex items-center gap-3 text-slate-400">
            <span className="material-symbols-outlined text-xl">info</span>
            <p className="text-[10px] font-black uppercase tracking-widest">保存后仅影响该批次后续处理，不会追溯已完成文档</p>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={onClose}
              className="px-6 py-3.5 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
            >
              放弃更改
            </button>
            <button 
              onClick={() => onSave({})}
              className="px-12 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-2xl shadow-primary/30 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-3 uppercase tracking-widest"
            >
              <span>保存并应用规则</span>
              <span className="material-symbols-outlined text-xl">save_as</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditBatchRulesModal;
