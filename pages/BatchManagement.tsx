
import React, { useState } from 'react';
import CreateTemplateModal from '../components/modals/CreateTemplateModal';

interface BatchManagementProps {
  onCreateBatch?: () => void;
  onViewDetail?: (id: string) => void;
}

const BatchManagement: React.FC<BatchManagementProps> = ({ onCreateBatch, onViewDetail }) => {
  const [activeTab, setActiveTab] = useState<'batches' | 'templates'>('batches');
  const [isCreateTemplateModalOpen, setIsCreateTemplateModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<any>(null);

  const customTemplates = [
    { id: 't1', name: '医疗报销单模版_V1', type: '医疗票据', fields: 18, time: '2024-10-20', icon: 'medical_services', color: 'blue', desc: '用于处理各类公立医院及民营诊所的医疗费用明细单据。' },
    { id: 't2', name: '国际海运提单 (Standard)', type: '物流单据', fields: 24, time: '2024-10-18', icon: 'directions_boat', color: 'indigo', desc: '支持标准海运、陆运提单的结构化提取，包含箱号、铅封号等字段。' },
    { id: 't3', name: '非固定格式采购协议', type: '法律合同', fields: 12, time: '2024-10-15', icon: 'description', color: 'purple', desc: '针对各类非标准化采购协议，采用 LLM 语义识别技术提取关键条款。' },
  ];

  const handleEditTemplate = (tpl: any) => {
    setEditingTemplate(tpl);
    setIsCreateTemplateModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsCreateTemplateModalOpen(false);
    setEditingTemplate(null);
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">批次管理与模版</h3>
          <p className="text-sm text-slate-500 font-medium mt-1">
            {activeTab === 'batches' ? '监控并处理所有文档识别批次的实时运行状态' : '管理与定义针对特定业务场景的自定义识别模版'}
          </p>
        </div>
        
        {activeTab === 'batches' ? (
          <button 
            onClick={onCreateBatch}
            className="px-6 py-3 bg-primary text-white rounded-2xl text-sm font-black shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">add_circle</span>
            <span>新建处理批次</span>
          </button>
        ) : (
          <button 
            onClick={() => setIsCreateTemplateModalOpen(true)}
            className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-black shadow-xl shadow-slate-200 hover:bg-slate-800 active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">dashboard_customize</span>
            <span>定义新模版</span>
          </button>
        )}
      </div>

      {/* Tabs Selection */}
      <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-100 rounded-2xl shadow-sm w-fit">
        <button 
          onClick={() => setActiveTab('batches')}
          className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${activeTab === 'batches' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <span className="material-symbols-outlined text-lg">layers</span>
          任务批次
        </button>
        <button 
          onClick={() => setActiveTab('templates')}
          className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${activeTab === 'templates' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <span className="material-symbols-outlined text-lg">schema</span>
          自定义模版库
        </button>
      </div>

      {activeTab === 'batches' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-top-2 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: '今日批次总数', val: '128', icon: 'history', color: 'blue' },
              { label: '进行中任务', val: '14', icon: 'sync', color: 'amber' },
              { label: '待复核异常', val: '32', icon: 'error_med', color: 'red' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 hover:border-primary/30 transition-all cursor-pointer group">
                <div className={`p-3.5 bg-${item.color}-50 text-${item.color}-600 rounded-xl group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                  <h3 className={`text-2xl font-black text-slate-900 ${item.color === 'red' ? 'text-red-600' : ''} mt-0.5`}>{item.val}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[240px] relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
              <input className="w-full pl-12 pr-4 py-3 bg-slate-50 border-slate-100 rounded-xl text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300" placeholder="搜索批次编号 (#ID) 或任务名称..." type="text"/>
            </div>
            <div className="flex items-center gap-3">
              <select className="text-sm font-bold bg-slate-50 border-slate-100 rounded-xl py-3 pl-4 pr-10 focus:ring-primary/20">
                <option value="">文档类型</option>
                <option>财务发票</option>
                <option>法律合同</option>
                <option>营业执照</option>
              </select>
              <select className="text-sm font-bold bg-slate-50 border-slate-100 rounded-xl py-3 pl-4 pr-10 focus:ring-primary/20">
                <option value="">状态</option>
                <option>已完成</option>
                <option>处理中</option>
                <option>待复核</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/80 text-[11px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <th className="px-8 py-5">批次编号</th>
                    <th className="px-8 py-5">文档类型</th>
                    <th className="px-8 py-5 text-center">数量</th>
                    <th className="px-8 py-5">状态</th>
                    <th className="px-8 py-5">识别准确率</th>
                    <th className="px-8 py-5">完成时间</th>
                    <th className="px-8 py-5 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                  {[
                    { id: '#20241024-001', type: '财务发票', count: 150, status: '已完成', color: 'green', acc: 99.8, time: '2024-10-24 14:20' },
                    { id: '#20241024-002', type: '通用合同', count: 45, status: '处理中', color: 'blue', acc: 0, time: '-' },
                    { id: '#20241024-003', type: '营业执照', count: 82, status: '待复核', color: 'amber', acc: 85.4, time: '2024-10-24 15:05' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <button 
                          onClick={() => onViewDetail && onViewDetail(row.id)}
                          className="font-black text-primary hover:underline cursor-pointer text-left"
                        >
                          {row.id}
                        </button>
                      </td>
                      <td className="px-8 py-5 text-slate-600 font-bold">{row.type}</td>
                      <td className="px-8 py-5 text-center text-slate-900 font-black">{row.count}</td>
                      <td className="px-8 py-5">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-${row.color}-50 text-${row.color}-600 text-[10px] font-black border border-${row.color}-100 uppercase tracking-widest`}>
                          <span className={`w-1.5 h-1.5 bg-${row.color}-500 rounded-full ${row.status === '处理中' ? 'animate-pulse' : ''}`}></span>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <span className={`font-black ${row.acc > 90 ? 'text-green-600' : row.acc === 0 ? 'text-slate-300' : 'text-amber-600'}`}>
                            {row.acc > 0 ? `${row.acc}%` : '--'}
                          </span>
                          {row.acc > 0 && (
                            <div className="flex-1 max-w-[80px] h-1.5 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                              <div className={`h-full bg-${row.color}-500`} style={{ width: `${row.acc}%` }}></div>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-8 py-5 text-slate-400 text-[11px] font-bold italic tracking-tight">{row.time}</td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                          <button 
                            onClick={() => onViewDetail && onViewDetail(row.id)}
                            className="size-9 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-white rounded-xl shadow-sm transition-all border border-transparent hover:border-slate-100"
                          >
                            <span className="material-symbols-outlined text-xl">visibility</span>
                          </button>
                          <button className="size-9 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100"><span className="material-symbols-outlined text-xl">download</span></button>
                          <button className="size-9 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-white rounded-xl shadow-sm transition-all border border-transparent hover:border-slate-100"><span className="material-symbols-outlined text-xl">delete</span></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-8 py-5 border-t border-slate-50 flex items-center justify-between bg-slate-50/30">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Showing 1 to 3 of 128 results</p>
              <div className="flex gap-2">
                <button className="size-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors disabled:opacity-30 flex items-center justify-center" disabled>
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <button className="size-10 rounded-xl bg-primary text-white text-xs font-black shadow-lg shadow-primary/20">1</button>
                  <button className="size-10 rounded-xl text-slate-600 text-xs font-bold hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-100 transition-all">2</button>
                </div>
                <button className="size-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Template Management Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
           {customTemplates.map((tpl) => (
             <div key={tpl.id} className="bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all overflow-hidden flex flex-col group">
                <div className="p-8 flex items-start justify-between">
                   <div className={`size-16 rounded-[22px] bg-${tpl.color}-50 text-${tpl.color}-600 flex items-center justify-center border border-${tpl.color}-100 group-hover:scale-110 transition-transform shadow-sm`}>
                      <span className="material-symbols-outlined text-3xl">{tpl.icon}</span>
                   </div>
                   <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">模版精度评级</span>
                      <div className="flex gap-0.5 text-amber-400 mt-1">
                         <span className="material-symbols-outlined text-sm fill-1">star</span>
                         <span className="material-symbols-outlined text-sm fill-1">star</span>
                         <span className="material-symbols-outlined text-sm fill-1">star</span>
                         <span className="material-symbols-outlined text-sm fill-1">star</span>
                         <span className="material-symbols-outlined text-sm">star</span>
                      </div>
                   </div>
                </div>
                <div className="px-8 pb-8 flex-1 space-y-4">
                   <div className="space-y-1">
                      <h4 className="text-lg font-black text-slate-900 group-hover:text-primary transition-colors">{tpl.name}</h4>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{tpl.type}</p>
                   </div>
                   
                   <div className="flex items-center gap-6 pt-4 border-t border-slate-50">
                      <div className="space-y-0.5">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-tight">提取字段</p>
                         <p className="text-sm font-black text-slate-700">{tpl.fields} 核心项</p>
                      </div>
                      <div className="space-y-0.5">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-tight">最后更新</p>
                         <p className="text-sm font-black text-slate-700">{tpl.time}</p>
                      </div>
                   </div>
                </div>
                <div className="px-6 py-5 bg-slate-50/50 border-t border-slate-50 flex gap-3">
                   <button 
                     onClick={() => handleEditTemplate(tpl)}
                     className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                   >
                     编辑模版
                   </button>
                   <button className="size-11 flex items-center justify-center bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-red-500 transition-colors shadow-sm">
                      <span className="material-symbols-outlined text-xl">delete</span>
                   </button>
                </div>
             </div>
           ))}
           
           {/* Add New Template Button Card */}
           <button 
             onClick={() => { setEditingTemplate(null); setIsCreateTemplateModalOpen(true); }}
             className="bg-slate-50/30 rounded-[32px] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-slate-400 hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all group min-h-[320px]"
           >
              <div className="size-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">add</span>
              </div>
              <p className="text-sm font-black uppercase tracking-widest">定义新的业务模版</p>
              <p className="text-[11px] font-medium mt-2 max-w-[200px] text-center">针对特定的单据类型<br/>定制结构化提取字段</p>
           </button>
        </div>
      )}

      {isCreateTemplateModalOpen && (
        <CreateTemplateModal 
          template={editingTemplate}
          onClose={handleCloseModal}
          onSuccess={handleCloseModal}
        />
      )}
    </div>
  );
};

export default BatchManagement;
