
import React, { useState } from 'react';
import CreateKGModal from '../components/modals/CreateKGModal';

interface KnowledgeGraphListProps {
  onViewDetail: (name: string) => void;
}

const KnowledgeGraphList: React.FC<KnowledgeGraphListProps> = ({ onViewDetail }) => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingGraph, setEditingGraph] = useState<any>(null);

  const [graphs, setGraphs] = useState([
    { name: '供应链上下游图谱', entities: 1240, relations: 3500, time: '2024-10-24', status: 'Active', color: 'blue', desc: '基于全量采购合同识别出的供应商、母子公司及股权关联关系。' },
    { name: '法律合规风险库', entities: 450, relations: 820, time: '2024-10-22', status: 'Processing', color: 'amber', desc: '识别合同文本中的风险条款与相关主体的关联关系。' },
    { name: '财务对账关联图', entities: 8200, relations: 12000, time: '2024-10-20', status: 'Active', color: 'emerald', desc: '基于发票与收付款凭证建立的资金流转知识库。' },
  ]);

  const handleDelete = (name: string) => {
    if (confirm(`确定要删除“${name}”吗？此操作不可撤销。`)) {
      setGraphs(graphs.filter(g => g.name !== name));
    }
  };

  const handleEdit = (graph: any) => {
    setEditingGraph(graph);
    setIsCreateModalOpen(true);
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">知识图谱管理</h3>
          <p className="text-sm text-slate-500 font-medium mt-1">从非结构化文档中自动提取实体关系，构建企业级知识网络</p>
        </div>
        <button 
          onClick={() => { setEditingGraph(null); setIsCreateModalOpen(true); }}
          className="px-6 py-3 bg-primary text-white rounded-2xl text-sm font-black shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add_circle</span>
          <span>构建新图谱</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: '总图谱数', val: graphs.length, icon: 'hub', color: 'blue' },
          { label: '累计实体', val: '15.4k', icon: 'category', color: 'emerald' },
          { label: '累计关系', val: '42.8k', icon: 'share', color: 'indigo' },
          { label: '计算活跃度', val: '92%', icon: 'bolt', color: 'orange' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
               <div className={`p-2 rounded-xl bg-${item.color}-50 text-${item.color}-600`}>
                  <span className="material-symbols-outlined">{item.icon}</span>
               </div>
               <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Global Stats</span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{item.val}</h3>
          </div>
        ))}
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="flex-1 relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold focus:ring-primary/20" placeholder="搜索图谱名称或描述关键字..." type="text"/>
        </div>
        <select className="bg-slate-50 border-none rounded-xl text-sm font-bold py-3 px-4 pr-10 focus:ring-primary/20">
          <option>全部状态</option>
          <option>运行中</option>
          <option>已挂起</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {graphs.map((g, i) => (
          <div key={i} className="bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all flex flex-col group overflow-hidden">
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div className={`size-14 rounded-[20px] bg-${g.color}-50 text-${g.color}-600 flex items-center justify-center border border-${g.color}-100 group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined text-3xl">hub</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black border uppercase tracking-widest ${g.status === 'Active' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'}`}>
                  {g.status}
                </span>
              </div>
              <div>
                <h4 
                  onClick={() => onViewDetail(g.name)}
                  className="text-lg font-black text-slate-900 cursor-pointer hover:text-primary transition-colors"
                >
                  {g.name}
                </h4>
                <p className="text-xs text-slate-400 font-medium mt-2 line-clamp-2 leading-relaxed">{g.desc}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                 <div className="space-y-0.5">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">实体节点</p>
                    <p className="text-sm font-black text-slate-700">{g.entities}</p>
                 </div>
                 <div className="space-y-0.5">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">关联关系</p>
                    <p className="text-sm font-black text-slate-700">{g.relations}</p>
                 </div>
              </div>
            </div>
            <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
               <span className="text-[10px] font-bold text-slate-400">更新于 {g.time}</span>
               <div className="flex gap-2">
                 <button 
                   onClick={() => handleEdit(g)}
                   className="size-9 bg-white border border-slate-200 text-slate-400 hover:text-primary hover:border-primary rounded-xl flex items-center justify-center transition-all shadow-sm"
                 >
                   <span className="material-symbols-outlined text-xl">edit</span>
                 </button>
                 <button 
                   onClick={() => handleDelete(g.name)}
                   className="size-9 bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-500 rounded-xl flex items-center justify-center transition-all shadow-sm"
                 >
                   <span className="material-symbols-outlined text-xl">delete</span>
                 </button>
                 <button 
                   onClick={() => onViewDetail(g.name)}
                   className="px-4 h-9 bg-slate-900 text-white text-[10px] font-black rounded-xl hover:bg-slate-800 transition-all uppercase tracking-widest"
                 >
                   进入图谱
                 </button>
               </div>
            </div>
          </div>
        ))}
      </div>

      {isCreateModalOpen && (
        <CreateKGModal 
          graph={editingGraph}
          onClose={() => setIsCreateModalOpen(false)}
          onSuccess={(newGraph) => {
            if (editingGraph) {
              setGraphs(graphs.map(g => g.name === editingGraph.name ? { ...g, ...newGraph } : g));
            } else {
              setGraphs([...graphs, { ...newGraph, entities: 0, relations: 0, time: '2024-10-25', status: 'Processing', color: 'blue' }]);
            }
            setIsCreateModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default KnowledgeGraphList;
