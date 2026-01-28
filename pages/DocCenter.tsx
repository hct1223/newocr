
import React, { useState, useMemo } from 'react';
import ExportDataModal from '../components/modals/ExportDataModal';

interface DocCenterProps {
  onViewDoc: (fileName: string) => void;
}

const DocCenter: React.FC<DocCenterProps> = ({ onViewDoc }) => {
  const [activeTab, setActiveTab] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const docs = [
    { name: '2023_Q3_Invoice_Apple.pdf', type: '发票', typeColor: 'blue', batch: 'BATCH_20231012A', time: '2023-10-12 14:20', status: '处理成功', statusColor: 'green' },
    { name: 'Project_Contract_V2_Final.docx', type: '合同', typeColor: 'purple', batch: 'BATCH_20231012A', time: '2023-10-12 14:15', status: '处理成功', statusColor: 'green' },
    { name: 'Annual_Report_2022_Scan.pdf', type: '报告', typeColor: 'emerald', batch: 'BATCH_20231011F', time: '2023-10-11 09:30', status: '识别预警', statusColor: 'amber' },
    { name: 'Invoice_Receipt_IMG004.png', type: '发票', typeColor: 'blue', batch: 'BATCH_20231010C', time: '2023-10-10 15:20', status: '处理成功', statusColor: 'green' },
    { name: 'User_Manual_v1.2_ZH.pdf', type: '产品手册', typeColor: 'orange', batch: 'BATCH_20231009K', time: '2023-10-09 11:45', status: '处理成功', statusColor: 'green' },
  ];

  const filteredDocs = useMemo(() => {
    return docs.filter(doc => {
      const matchesTab = activeTab === '全部' || doc.type === activeTab;
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            doc.batch.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const toggleSelect = (name: string) => {
    setSelectedNames(prev => prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]);
  };

  const toggleSelectAll = () => {
    if (selectedNames.length === filteredDocs.length && filteredDocs.length > 0) {
      setSelectedNames([]);
    } else {
      setSelectedNames(filteredDocs.map(d => d.name));
    }
  };

  const summaryCards = [
    { label: '总文档数', value: '12,840', sub: '较上月增长 12%', icon: 'description', color: 'blue' },
    { label: '近24小时处理', value: '452', sub: '预计剩余 2 小时', icon: 'trending_up', color: 'indigo' },
    { label: '存储空间', value: '75%', sub: '已使用 1.5TB / 共 2.0TB', icon: 'cloud', color: 'amber', isProgress: true, progressVal: 75 },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      {/* Search Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">文档中心</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Enterprise Document Repository</p>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center bg-white rounded-2xl px-5 py-2.5 w-96 border border-slate-100 shadow-sm focus-within:border-primary/30 transition-all">
             <span className="material-symbols-outlined text-slate-400 text-xl mr-3">search</span>
             <input 
               className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400 font-medium" 
               placeholder="搜索文档名称、批次或 ID..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
           </div>
           <button className="px-6 py-2.5 bg-primary text-white text-xs font-black rounded-xl hover:bg-blue-600 transition-all shadow-xl shadow-primary/20 active:scale-95 flex items-center gap-2 uppercase tracking-widest">
             <span className="material-symbols-outlined text-lg">upload_file</span>
             上传新文档
           </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summaryCards.map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-primary/20 transition-all">
            <div className="space-y-4 flex-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{card.label}</p>
              <h3 className="text-4xl font-black text-slate-900 tracking-tight">{card.value}</h3>
              {card.isProgress ? (
                <div className="space-y-2">
                   <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full bg-primary shadow-[0_0_8px_rgba(59,130,246,0.3)] transition-all duration-1000" style={{ width: `${card.progressVal}%` }}></div>
                   </div>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{card.sub}</p>
                </div>
              ) : (
                <p className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${card.sub.includes('增长') ? 'text-green-500' : 'text-primary'}`}>
                  <span className="material-symbols-outlined text-sm">{card.sub.includes('增长') ? 'trending_up' : 'schedule'}</span>
                  {card.sub}
                </p>
              )}
            </div>
            <div className={`size-14 bg-${card.color}-50 text-${card.color}-600 rounded-2xl flex items-center justify-center border border-${card.color}-100 shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
               <span className="material-symbols-outlined text-3xl">{card.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
        {/* Toolbar */}
        <div className="px-10 py-8 border-b border-slate-50 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-1 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
            {['全部', '发票', '合同', '报告', '产品手册'].map(tab => (
              <button 
                key={tab}
                onClick={() => { setActiveTab(tab); setSelectedNames([]); }}
                className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${activeTab === tab ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
            <button 
              onClick={() => setIsExportModalOpen(true)}
              disabled={selectedNames.length === 0}
              className="flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary text-xs font-black rounded-xl hover:bg-primary hover:text-white transition-all uppercase tracking-widest disabled:opacity-30 disabled:cursor-not-allowed"
            >
               <span className="material-symbols-outlined text-lg">ios_share</span>
               批量导出
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-slate-50 text-slate-400 text-xs font-black rounded-xl hover:bg-slate-100 hover:text-slate-600 transition-all uppercase tracking-widest">
               <span className="material-symbols-outlined text-lg">download</span>
               批量下载
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-400 text-xs font-black rounded-xl hover:bg-red-100 transition-all uppercase tracking-widest">
               <span className="material-symbols-outlined text-lg">delete</span>
               批量删除
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/30 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                <th className="px-10 py-6 w-12 text-center">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-200 text-primary focus:ring-primary/20" 
                    checked={selectedNames.length > 0 && selectedNames.length === filteredDocs.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-10 py-6">文档名称</th>
                <th className="px-10 py-6">文档类型</th>
                <th className="px-10 py-6">所属批次</th>
                <th className="px-10 py-6">处理时间</th>
                <th className="px-10 py-6">状态</th>
                <th className="px-10 py-6 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {filteredDocs.map((doc, i) => (
                <tr key={i} className={`hover:bg-slate-50/50 transition-colors group ${selectedNames.includes(doc.name) ? 'bg-blue-50/30' : ''}`}>
                  <td className="px-10 py-7 text-center">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-200 text-primary focus:ring-primary/20" 
                      checked={selectedNames.includes(doc.name)}
                      onChange={() => toggleSelect(doc.name)}
                    />
                  </td>
                  <td className="px-10 py-7">
                    <button 
                      onClick={() => onViewDoc(doc.name)}
                      className="flex items-center gap-4 font-black text-slate-900 hover:text-primary transition-colors text-left"
                    >
                      <div className={`p-2 rounded-xl bg-${doc.typeColor}-50 text-${doc.typeColor}-500 shrink-0 border border-${doc.typeColor}-100/50 group-hover:scale-110 transition-transform`}>
                        <span className="material-symbols-outlined text-xl">{doc.type === '发票' ? 'receipt_long' : doc.type === '报告' ? 'description' : doc.type === '合同' ? 'contract' : 'book'}</span>
                      </div>
                      <span className="truncate max-w-[240px]">{doc.name}</span>
                    </button>
                  </td>
                  <td className="px-10 py-7">
                    <span className={`px-2.5 py-1 bg-${doc.typeColor}-50 text-${doc.typeColor}-700 text-[10px] font-black rounded-full border border-${doc.typeColor}-100 uppercase tracking-tighter`}>
                      {doc.type}
                    </span>
                  </td>
                  <td className="px-10 py-7 text-[11px] font-black text-slate-400 tracking-tight uppercase">{doc.batch}</td>
                  <td className="px-10 py-7 text-slate-500 font-bold">{doc.time}</td>
                  <td className="px-10 py-7">
                    <div className="flex items-center gap-2">
                      <span className={`size-2 rounded-full bg-${doc.statusColor}-500 shadow-[0_0_8px_rgba(var(--color-${doc.statusColor}-500),0.4)]`}></span>
                      <span className={`text-[11px] font-black text-${doc.statusColor}-600 uppercase tracking-widest`}>{doc.status}</span>
                    </div>
                  </td>
                  <td className="px-10 py-7 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => onViewDoc(doc.name)} className="size-10 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100 transition-all"><span className="material-symbols-outlined text-xl">visibility</span></button>
                      <button className="size-10 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100 transition-all"><span className="material-symbols-outlined text-xl">download</span></button>
                      <button className="size-10 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100 transition-all"><span className="material-symbols-outlined text-xl">delete</span></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredDocs.length === 0 && (
            <div className="py-32 flex flex-col items-center justify-center text-slate-300">
               <span className="material-symbols-outlined text-7xl mb-4">folder_off</span>
               <p className="text-sm font-black uppercase tracking-[0.2em]">没有匹配到相关文档</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="px-10 py-8 bg-slate-50/20 border-t border-slate-50 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-[11px] font-black text-slate-400 tracking-tight uppercase">显示 1 到 {filteredDocs.length} 条，共 12,840 条文档</p>
            {selectedNames.length > 0 && (
              <p className="text-[10px] font-black text-primary uppercase tracking-widest animate-in fade-in">当前已选择 {selectedNames.length} 个项目</p>
            )}
          </div>
          <div className="flex gap-3">
            <button className="size-11 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 disabled:opacity-30 hover:bg-white transition-all" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <div className="flex gap-2">
              <button className="size-11 rounded-2xl bg-primary text-white text-xs font-black shadow-xl shadow-primary/20">1</button>
              <button className="size-11 rounded-2xl text-slate-400 hover:bg-white hover:border-slate-200 text-xs font-bold border border-transparent transition-all">2</button>
              <button className="size-11 rounded-2xl text-slate-400 hover:bg-white hover:border-slate-200 text-xs font-bold border border-transparent transition-all">3</button>
            </div>
            <button className="size-11 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {isExportModalOpen && (
        <ExportDataModal 
          selectedCount={selectedNames.length}
          docType={activeTab === '全部' ? '混合文档' : activeTab}
          onClose={() => setIsExportModalOpen(false)}
          onExport={(config) => {
            console.log('Exporting documents from DocCenter:', config, selectedNames);
            setIsExportModalOpen(false);
            setSelectedNames([]);
          }}
        />
      )}
    </div>
  );
};

export default DocCenter;
