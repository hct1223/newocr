
import React, { useState, useMemo } from 'react';
import CreateDatasetFromDataModal from '../components/modals/CreateDatasetFromDataModal';
import ExportDataModal from '../components/modals/ExportDataModal';

interface DataCenterProps {
  onViewDoc: (fileName: string) => void;
}

type DocType = '发票' | '合同' | '营业执照';

const DataCenter: React.FC<DataCenterProps> = ({ onViewDoc }) => {
  const [activeType, setActiveType] = useState<DocType>('发票');
  const [searchQuery, setSearchQuery] = useState('');
  const [confidenceFilter, setConfidenceFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isCreateDatasetModalOpen, setIsCreateDatasetModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Mock data for different types
  const invoiceData = [
    { id: '1', fileName: 'INV_Apple_001.pdf', invoiceNo: '2023102401', seller: '苹果电子产品(北京)有限公司', amount: '¥ 12,800.00', tax: '¥ 1,664.00', date: '2023-10-12', confidence: 99.8 },
    { id: '2', fileName: 'Huawei_Bill_X8.png', invoiceNo: '2023102588', seller: '华为技术有限公司', amount: '¥ 45,000.00', tax: '¥ 5,850.00', date: '2023-10-15', confidence: 82.5 },
    { id: '3', fileName: 'Xiaomi_Store_RCP.jpg', invoiceNo: '2023110212', seller: '小米通讯技术有限公司', amount: '¥ 3,299.00', tax: '¥ 428.87', date: '2023-11-01', confidence: 95.0 },
    { id: '4', fileName: 'Dell_Invoice_2023.pdf', invoiceNo: '2023091245', seller: '戴尔(中国)有限公司', amount: '¥ 8,450.00', tax: '¥ 1,098.50', date: '2023-09-12', confidence: 98.2 },
  ];

  const contractData = [
    { id: 'c1', fileName: 'Project_Alpha_Contract.pdf', title: '软件开发服务框架协议', partyA: '智识科技有限公司', partyB: '创意互联外包服务有限公司', amount: '¥ 1,200,000.00', signDate: '2023-11-20', confidence: 99.2 },
    { id: 'c2', fileName: 'Lease_Agreement_V2.docx', title: '上海张江高科技园区租赁合同', partyA: '张江置业集团', partyB: '智识科技有限公司', amount: '¥ 240,000.00', signDate: '2023-10-01', confidence: 88.4 },
  ];

  const licenseData = [
    { id: 'l1', fileName: 'License_Zhishi_2024.jpg', name: '智识科技有限公司', code: '91110108MA01X8Y29N', legalRep: '张明德', type: '有限责任公司', confidence: 100 },
    { id: 'l2', fileName: 'Partner_Biz_License.png', name: '大唐数据服务中心', code: '91310115568291034L', legalRep: '李建国', type: '合伙企业', confidence: 94.5 },
  ];

  const filteredData = useMemo(() => {
    let data = [];
    if (activeType === '发票') data = invoiceData;
    else if (activeType === '合同') data = contractData;
    else if (activeType === '营业执照') data = licenseData;

    return data.filter(item => {
      const searchStr = JSON.stringify(item).toLowerCase();
      const matchesSearch = searchStr.includes(searchQuery.toLowerCase());
      
      const conf = (item as any).confidence;
      let matchesConf = true;
      if (confidenceFilter === 'high') matchesConf = conf >= 95;
      else if (confidenceFilter === 'low') matchesConf = conf < 90;
      
      return matchesSearch && matchesConf;
    });
  }, [activeType, searchQuery, confidenceFilter]);

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    if (selectedIds.length === filteredData.length) setSelectedIds([]);
    else setSelectedIds(filteredData.map(d => d.id));
  };

  const stats = [
    { label: '本月新增记录', value: '4,285', icon: 'add_chart', color: 'blue' },
    { label: '平均置信度', value: '96.8%', icon: 'verified', color: 'emerald' },
    { label: '待复核项', value: '24', icon: 'rate_review', color: 'amber' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      {/* Header with Search */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">结构化数据中心</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Structured Extraction Results Hub</p>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center bg-white rounded-2xl px-5 py-3 w-[450px] border border-slate-100 shadow-sm focus-within:border-primary/40 transition-all">
             <span className="material-symbols-outlined text-slate-400 text-xl mr-3">search</span>
             <input 
               className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400 font-medium" 
               placeholder={`在${activeType}数据中搜索关键词...`} 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
           </div>
           <button 
             onClick={() => setIsExportModalOpen(true)}
             className="px-8 py-3 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 flex items-center gap-2 uppercase tracking-widest"
           >
             <span className="material-symbols-outlined text-lg">download</span>
             批量导出结果
           </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s, idx) => (
          <div key={idx} className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-primary/20 transition-all">
            <div className={`size-14 bg-${s.color}-50 text-${s.color}-600 rounded-2xl flex items-center justify-center border border-${s.color}-100 group-hover:scale-110 transition-transform`}>
              <span className="material-symbols-outlined text-3xl">{s.icon}</span>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
              <h4 className="text-3xl font-black text-slate-900 tracking-tight">{s.value}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Main Filter & Table Area */}
      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
        {/* Type Tabs & Filters */}
        <div className="px-10 py-8 border-b border-slate-50 flex flex-wrap items-center justify-between gap-6 bg-slate-50/20">
          <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-100 rounded-2xl shadow-sm">
            {(['发票', '合同', '营业执照'] as DocType[]).map(type => (
              <button 
                key={type}
                onClick={() => { setActiveType(type); setSelectedIds([]); }}
                className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all ${activeType === type ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">置信度筛选:</span>
               <select 
                 value={confidenceFilter}
                 onChange={(e) => setConfidenceFilter(e.target.value)}
                 className="bg-white border border-slate-100 rounded-xl px-4 py-2 text-xs font-bold focus:ring-primary/20 pr-10"
               >
                 <option value="all">显示全部</option>
                 <option value="high">高置信度 (≥95%)</option>
                 <option value="low">低置信度 (≤90%)</option>
               </select>
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-100 text-slate-400 text-xs font-black rounded-xl hover:text-primary transition-all shadow-sm group">
               <span className="material-symbols-outlined text-lg group-hover:rotate-180 transition-transform duration-500">tune</span>
               高级过滤
            </button>
          </div>
        </div>

        {/* Dynamic Data Table */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                <th className="px-10 py-6 w-12 text-center">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-200 text-primary focus:ring-primary" 
                    checked={selectedIds.length > 0 && selectedIds.length === filteredData.length}
                    onChange={toggleAll}
                  />
                </th>
                <th className="px-10 py-6">原始文件</th>
                {activeType === '发票' && (
                  <>
                    <th className="px-10 py-6">发票号码</th>
                    <th className="px-10 py-6">销售方</th>
                    <th className="px-10 py-6">总金额</th>
                    <th className="px-10 py-6">开票日期</th>
                  </>
                )}
                {activeType === '合同' && (
                  <>
                    <th className="px-10 py-6">合同标题</th>
                    <th className="px-10 py-6">甲方</th>
                    <th className="px-10 py-6">乙方</th>
                    <th className="px-10 py-6">签署日期</th>
                  </>
                )}
                {activeType === '营业执照' && (
                  <>
                    <th className="px-10 py-6">企业名称</th>
                    <th className="px-10 py-6">社会信用代码</th>
                    <th className="px-10 py-6">法定代表人</th>
                    <th className="px-10 py-6">企业类型</th>
                  </>
                )}
                <th className="px-10 py-6">AI 置信度</th>
                <th className="px-10 py-6 text-right">查看原文</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {filteredData.map((row, i) => (
                <tr key={i} className={`hover:bg-slate-50/50 transition-colors group ${selectedIds.includes(row.id) ? 'bg-blue-50/30' : ''}`}>
                  <td className="px-10 py-7 text-center">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-200 text-primary focus:ring-primary" 
                      checked={selectedIds.includes(row.id)}
                      onChange={() => toggleSelect(row.id)}
                    />
                  </td>
                  <td className="px-10 py-7">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-100 text-slate-400">
                        <span className="material-symbols-outlined text-lg">insert_drive_file</span>
                      </div>
                      <span className="font-bold text-slate-900">{row.fileName}</span>
                    </div>
                  </td>
                  
                  {activeType === '发票' && (
                    <>
                      <td className="px-10 py-7 font-mono font-black text-slate-700 tracking-tighter">{(row as any).invoiceNo}</td>
                      <td className="px-10 py-7 font-bold text-slate-600 max-w-[200px] truncate">{(row as any).seller}</td>
                      <td className="px-10 py-7 font-black text-primary">{(row as any).amount}</td>
                      <td className="px-10 py-7 text-slate-400 font-bold tabular-nums">{(row as any).date}</td>
                    </>
                  )}

                  {activeType === '合同' && (
                    <>
                      <td className="px-10 py-7 font-black text-slate-700">{(row as any).title}</td>
                      <td className="px-10 py-7 font-bold text-slate-600 truncate max-w-[150px]">{(row as any).partyA}</td>
                      <td className="px-10 py-7 font-bold text-slate-600 truncate max-w-[150px]">{(row as any).partyB}</td>
                      <td className="px-10 py-7 text-slate-400 font-bold">{(row as any).signDate}</td>
                    </>
                  )}

                  {activeType === '营业执照' && (
                    <>
                      <td className="px-10 py-7 font-black text-slate-700">{(row as any).name}</td>
                      <td className="px-10 py-7 font-mono text-slate-500 font-bold">{(row as any).code}</td>
                      <td className="px-10 py-7 font-bold text-slate-600">{(row as any).legalRep}</td>
                      <td className="px-10 py-7 text-slate-400 font-black">{(row as any).type}</td>
                    </>
                  )}

                  <td className="px-10 py-7">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-[80px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${row.confidence < 90 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${row.confidence}%` }}></div>
                      </div>
                      <span className={`text-[11px] font-black tabular-nums ${row.confidence < 90 ? 'text-amber-500' : 'text-green-600'}`}>{row.confidence}%</span>
                    </div>
                  </td>

                  <td className="px-10 py-7 text-right">
                    <button 
                      onClick={() => onViewDoc(row.fileName)}
                      className="size-10 bg-slate-50 text-slate-400 hover:text-primary hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100 transition-all inline-flex items-center justify-center group-hover:scale-110"
                    >
                      <span className="material-symbols-outlined text-xl">open_in_new</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredData.length === 0 && (
            <div className="py-32 flex flex-col items-center justify-center text-slate-300">
               <span className="material-symbols-outlined text-7xl mb-4">database_off</span>
               <p className="text-sm font-black uppercase tracking-[0.2em]">没有匹配到相关结构化数据</p>
            </div>
          )}
        </div>

        {/* Table Footer / Pagination */}
        <div className="px-10 py-6 bg-slate-50/20 border-t border-slate-50 flex items-center justify-between">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
             已选择 {selectedIds.length} 项 / 总计记录: {filteredData.length} 条 | 正在按文档类型“{activeType}”展示
           </p>
           <div className="flex gap-2">
              <button className="size-10 rounded-xl border border-slate-100 flex items-center justify-center text-slate-300 hover:text-slate-600 transition-colors disabled:opacity-30" disabled>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <div className="flex gap-1.5">
                <button className="size-10 rounded-xl bg-primary text-white text-xs font-black shadow-lg shadow-primary/20">1</button>
                <button className="size-10 rounded-xl bg-white border border-slate-100 text-slate-400 text-xs font-bold hover:text-primary transition-all">2</button>
              </div>
              <button className="size-10 rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
           </div>
        </div>
      </div>

      {/* Quick Action Footer */}
      <footer className="bg-gradient-to-r from-slate-900 to-slate-800 p-10 rounded-[40px] text-white flex items-center justify-between relative overflow-hidden shadow-2xl">
         <div className="relative z-10 space-y-2">
            <h4 className="text-xl font-black tracking-tight">需要对结构化数据进行二次清洗？</h4>
            <p className="text-sm text-slate-400 font-medium">您可以将当前筛选后的数据一键转入“数据集管理”，进行进一步的标注或导出训练。</p>
         </div>
         <div className="relative z-10 flex gap-4">
            <button 
              onClick={() => setIsExportModalOpen(true)}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl text-xs font-black transition-all border border-white/10 uppercase tracking-widest"
            >
              导出数据包 (XLSX)
            </button>
            <button 
              onClick={() => setIsCreateDatasetModalOpen(true)}
              disabled={selectedIds.length === 0}
              className="px-12 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-xl shadow-primary/30 hover:bg-blue-600 transition-all active:scale-95 uppercase tracking-widest disabled:opacity-30"
            >
              创建新数据集
            </button>
         </div>
         <span className="absolute -right-10 -bottom-10 material-symbols-outlined text-[200px] text-white/[0.03] rotate-12 pointer-events-none">analytics</span>
      </footer>

      {isCreateDatasetModalOpen && (
        <CreateDatasetFromDataModal 
          selectedCount={selectedIds.length}
          docType={activeType}
          onClose={() => setIsCreateDatasetModalOpen(false)}
          onConfirm={() => {
            setIsCreateDatasetModalOpen(false);
            setSelectedIds([]);
          }}
        />
      )}

      {isExportModalOpen && (
        <ExportDataModal 
          selectedCount={selectedIds.length}
          docType={activeType}
          onClose={() => setIsExportModalOpen(false)}
          onExport={(config) => {
            console.log('Exporting with config:', config);
            setIsExportModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default DataCenter;
