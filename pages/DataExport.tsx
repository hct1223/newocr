
import React, { useState } from 'react';

const DataExport: React.FC = () => {
  const [activeTab, setActiveTab] = useState('待导出批次');
  const [selectedBatchIds, setSelectedBatchIds] = useState<string[]>([]);
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const integrationStatus = [
    { name: 'ERP (SAP) 集成状态', status: '已连接', sub: '在线', icon: 'sync', color: 'orange' },
    { name: '金蝶 (Kingdee) 集成', status: '待授权', sub: '未激活', icon: 'corporate_fare', color: 'blue' },
    { name: 'OA系统流转', status: '自动同步', sub: '运行中', icon: 'account_tree', color: 'purple' },
  ];

  const exportBatches = [
    { id: '#4020231024', type: '增值税发票', count: '42 份', time: '2023-10-24 14:20', quality: '高 (98.5%)', status: '待导出', color: 'amber' },
    { id: '#4020231023', type: '通用合同', count: '12 份', time: '2023-10-23 09:15', quality: '高 (96.2%)', status: '已导出 (SAP)', color: 'blue' },
    { id: '#4020231022', type: '营业执照', count: '5 份', time: '2023-10-22 17:45', quality: '中 (84.1%)', status: '导出失败', color: 'red' },
  ];

  const [exportHistoryItems, setExportHistoryItems] = useState([
    { name: 'October_Invoices_Export.xlsx', type: 'XLSX', time: '2023-10-24 10:15', size: '4.2 MB', target: '本地下载', status: '已生成' },
    { name: 'Contract_Batch_882.json', type: 'JSON', time: '2023-10-23 16:40', size: '1.1 MB', target: 'SAP ERP', status: '同步成功' },
    { name: 'Full_Audit_Dump.csv', type: 'CSV', time: '2023-10-22 11:22', size: '12.8 MB', target: 'S3 Storage', status: '已归档' },
  ]);

  const integrationLogs = [
    { time: '15:30:12', system: 'SAP S/4HANA', action: '数据同步完成', detail: '已成功推送 42 份结构化发票数据至 OData 终端', level: 'success' },
    { time: '14:45:00', system: '邮件服务', action: '发送通知', detail: '批次 #4020231024 处理报告已发送至 admin@zhishi.com', level: 'info' },
    { time: '12:10:05', system: 'Oracle NetSuite', action: '连接超时', detail: '无法建立握手连接，系统将在 5 分钟后自动重试', level: 'error' },
    { time: '10:02:45', system: '金蝶 (Kingdee)', action: '鉴权更新', detail: '集成授权令牌已更新，有效期延长至 2024-01-01', level: 'info' },
    { time: '09:15:30', system: 'S3 Bucket', action: '归档成功', detail: '批次 #4020231023 原始图像已成功同步至冷存储节点', level: 'success' },
  ];

  const toggleBatchSelection = (id: string) => {
    setSelectedBatchIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleAllSelect = () => {
    if (selectedBatchIds.length === exportBatches.length) {
      setSelectedBatchIds([]);
    } else {
      setSelectedBatchIds(exportBatches.map(b => b.id));
    }
  };

  const startExport = () => {
    if (!selectedFormat || selectedBatchIds.length === 0) return;
    setIsExporting(true);
    setExportProgress(0);
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExporting(false);
            setShowSuccessToast(true);
            setExportHistoryItems(prevHistory => [
              { 
                name: `Export_${selectedFormat}_${new Date().getTime()}.zip`, 
                type: selectedFormat.split(' ')[0], 
                time: '刚刚', 
                size: '2.5 MB', 
                target: '本地下载', 
                status: '已生成' 
              },
              ...prevHistory
            ]);
            setTimeout(() => setShowSuccessToast(false), 3000);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const renderTableContent = () => {
    switch (activeTab) {
      case '待导出批次':
        return (
          <div className="overflow-x-auto animate-in fade-in duration-300">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                  <th className="px-8 py-5 w-12">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-200 text-primary focus:ring-primary/20" 
                      checked={selectedBatchIds.length === exportBatches.length && exportBatches.length > 0}
                      onChange={handleAllSelect}
                    />
                  </th>
                  <th className="px-8 py-5">批次 ID</th>
                  <th className="px-8 py-5">文档类型</th>
                  <th className="px-8 py-5">文件数量</th>
                  <th className="px-8 py-5">识别完成时间</th>
                  <th className="px-8 py-5">数据质量</th>
                  <th className="px-8 py-5">导出状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm">
                {exportBatches.map((batch, i) => (
                  <tr key={i} className={`hover:bg-slate-50/50 transition-colors group ${selectedBatchIds.includes(batch.id) ? 'bg-blue-50/30' : ''}`}>
                    <td className="px-8 py-6">
                      <input 
                        type="checkbox" 
                        className="rounded border-slate-200 text-primary focus:ring-primary/20" 
                        checked={selectedBatchIds.includes(batch.id)}
                        onChange={() => toggleBatchSelection(batch.id)}
                      />
                    </td>
                    <td className="px-8 py-6 font-black text-slate-900">{batch.id}</td>
                    <td className="px-8 py-6 text-slate-500 font-bold">{batch.type}</td>
                    <td className="px-8 py-6 text-slate-900 font-black">{batch.count}</td>
                    <td className="px-8 py-6 text-slate-400 font-bold">{batch.time}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <span className={`size-2 rounded-full ${batch.quality.startsWith('高') ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                        <span className="text-[11px] font-black text-slate-600">{batch.quality}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-full text-[9px] font-black border uppercase tracking-widest bg-${batch.color}-50 text-${batch.color}-600 border-${batch.color}-100`}>
                        {batch.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case '导出历史':
        return (
          <div className="overflow-x-auto animate-in fade-in duration-300">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                  <th className="px-8 py-5">文件名</th>
                  <th className="px-8 py-5">格式</th>
                  <th className="px-8 py-5">大小</th>
                  <th className="px-8 py-5">目标位置</th>
                  <th className="px-8 py-5">同步时间</th>
                  <th className="px-8 py-5">状态</th>
                  <th className="px-8 py-5 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm">
                {exportHistoryItems.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6 font-black text-slate-900">{item.name}</td>
                    <td className="px-8 py-6">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase tracking-widest">{item.type}</span>
                    </td>
                    <td className="px-8 py-6 text-slate-400 font-bold">{item.size}</td>
                    <td className="px-8 py-6 text-slate-600 font-black">{item.target}</td>
                    <td className="px-8 py-6 text-slate-400 font-bold">{item.time}</td>
                    <td className="px-8 py-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black border border-green-100">
                        <span className="size-1.5 bg-green-500 rounded-full"></span>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-primary hover:text-blue-700 transition-colors p-2 rounded-lg hover:bg-white shadow-sm">
                        <span className="material-symbols-outlined text-xl">download</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case '集成日志':
        return (
          <div className="p-10 space-y-8 animate-in fade-in duration-300">
            <div className="flex items-center justify-between mb-4">
               <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">系统运行详细日志</h4>
               <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest">导出全量日志</button>
            </div>
            {integrationLogs.map((log, i) => (
              <div key={i} className="flex gap-8 items-start group relative">
                <div className="text-[11px] font-black text-slate-300 uppercase tracking-widest pt-1 shrink-0 w-20 tabular-nums">{log.time}</div>
                <div className="flex-1 flex flex-col gap-2.5">
                  <div className="flex items-center gap-4">
                    <span className={`px-2.5 py-1 rounded text-[9px] font-black uppercase tracking-widest border ${
                      log.level === 'success' ? 'bg-green-50 text-green-600 border-green-100' :
                      log.level === 'error' ? 'bg-red-50 text-red-600 border-red-100' :
                      'bg-blue-50 text-blue-600 border-blue-100'
                    }`}>
                      {log.system}
                    </span>
                    <span className="text-sm font-black text-slate-900">{log.action}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-3xl">{log.detail}</p>
                </div>
                <button className="p-2 text-slate-200 hover:text-primary transition-all opacity-0 group-hover:opacity-100">
                  <span className="material-symbols-outlined">info</span>
                </button>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500 relative">
      
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 border border-white/10">
          <span className="material-symbols-outlined text-green-400">check_circle</span>
          <span className="text-sm font-black tracking-tight">导出任务已提交并完成生成</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">数据导出管理</h3>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-full border border-green-100">
            <span className="material-symbols-outlined text-sm">cloud_done</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">所有导出引擎运行正常</span>
          </div>
        </div>
        <div className="flex items-center bg-slate-100 rounded-2xl px-5 py-2.5 w-80 border border-transparent focus-within:border-primary/20 transition-all">
          <span className="material-symbols-outlined text-slate-400 text-xl mr-3">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400 font-medium" placeholder="搜索批次或文件名..." />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
          {['待导出批次', '导出历史', '集成日志'].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 text-xs font-black rounded-xl transition-all ${activeTab === tab ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {activeTab === '待导出批次' && (
            <span className="text-xs font-bold text-slate-400 mr-2 animate-in fade-in">已选择 {selectedBatchIds.length} 个批次</span>
          )}
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 text-xs font-black rounded-xl hover:bg-slate-50 transition-all shadow-sm">
            <span className="material-symbols-outlined text-lg">tune</span>
            导出参数预设
          </button>
        </div>
      </div>

      {/* Integration Status Cards - Only show on main batch view */}
      {activeTab === '待导出批次' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-top-4 duration-500">
          {integrationStatus.map((item, i) => (
            <div key={i} className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-primary/30 cursor-pointer transition-all">
              <div className="flex items-center gap-5">
                <div className={`size-16 bg-${item.color}-50 text-${item.color}-600 rounded-[22px] flex items-center justify-center border border-${item.color}-100 shadow-sm group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.name}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-base font-black text-slate-900">{item.status}</p>
                    <span className={`size-2 rounded-full ${item.sub === '在线' || item.sub === '运行中' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-slate-300'}`}></span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{item.sub}</span>
                  </div>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
            </div>
          ))}
        </div>
      )}

      {/* Main Content Area */}
      <div className={`bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden ${activeTab === '待导出批次' ? 'min-h-[450px]' : 'min-h-[600px]'}`}>
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
            <span className="size-2 bg-primary rounded-full"></span>
            {activeTab === '集成日志' ? '系统集成流转日志' : activeTab === '导出历史' ? '数据导出历史记录' : '文档处理就绪批次'}
          </h3>
          <div className="flex items-center gap-4">
             {activeTab === '待导出批次' && (
               <button 
                 disabled={selectedBatchIds.length === 0}
                 className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-[11px] font-black rounded-xl hover:bg-blue-600 transition-all shadow-xl shadow-primary/20 disabled:opacity-30 disabled:shadow-none"
               >
                 <span className="material-symbols-outlined text-lg">shortcut</span>
                 快速同步至 SAP
               </button>
             )}
          </div>
        </div>

        {renderTableContent()}

        {activeTab !== '集成日志' && (
          <div className="px-10 py-6 border-t border-slate-50 flex items-center justify-between bg-slate-50/10">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">显示当前查询结果 {activeTab === '导出历史' ? exportHistoryItems.length : exportBatches.length} 条</p>
             <div className="flex gap-2">
                <button className="size-8 rounded-lg border border-slate-100 flex items-center justify-center text-slate-300 hover:text-slate-600 transition-colors disabled:opacity-30" disabled>
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                <button className="size-8 rounded-lg bg-slate-900 text-white text-[10px] font-black">1</button>
                <button className="size-8 rounded-lg border border-slate-100 flex items-center justify-center text-slate-300 hover:text-slate-600 transition-colors">
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
             </div>
          </div>
        )}
      </div>

      {/* Local Export Config & History - Only show on main batch view to keep focus on other tabs */}
      {activeTab === '待导出批次' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-4 duration-500">
            {/* Local Format Export Selection */}
            <div className="lg:col-span-8 bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm space-y-10">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="size-14 bg-blue-50 text-primary rounded-[22px] flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-3xl">download_for_offline</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">本地格式导出 (Local Export)</h3>
                      <p className="text-xs text-slate-400 font-medium mt-1">导出选中的批次数据为标准结构化文件，支持自定义导出字段。</p>
                    </div>
                  </div>
               </div>
               
               <div className="grid grid-cols-4 gap-6">
                  {[
                    { label: 'Excel (XLSX)', sub: '财务报表标准', icon: 'table_view', color: 'green' },
                    { label: 'CSV 数据流', sub: '数据库极速导入', icon: 'view_list', color: 'blue' },
                    { label: 'JSON 结构体', sub: '系统底层对接', icon: 'code', color: 'orange' },
                    { label: 'PDF 凭证包', sub: '原始影像合集', icon: 'picture_as_pdf', color: 'red' },
                  ].map(format => (
                    <button 
                      key={format.label} 
                      onClick={() => setSelectedFormat(format.label)}
                      className={`p-8 rounded-[32px] border-2 flex flex-col items-center justify-center gap-5 transition-all group relative overflow-hidden ${
                        selectedFormat === format.label 
                        ? 'border-primary bg-primary/5 ring-8 ring-primary/5' 
                        : 'border-slate-50 bg-slate-50/30 hover:border-slate-100 hover:bg-white'
                      }`}
                    >
                       {selectedFormat === format.label && (
                         <div className="absolute top-4 right-4 animate-in zoom-in duration-300">
                            <span className="material-symbols-outlined text-primary font-black">check_circle</span>
                         </div>
                       )}
                       <div className={`size-14 rounded-2xl flex items-center justify-center bg-white shadow-sm text-${format.color}-500 group-hover:scale-110 transition-transform`}>
                         <span className="material-symbols-outlined text-3xl">{format.icon}</span>
                       </div>
                       <div className="text-center">
                         <p className="text-sm font-black text-slate-900">{format.label}</p>
                         <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">{format.sub}</p>
                       </div>
                    </button>
                  ))}
               </div>

               <div className={`p-8 rounded-[32px] border border-slate-100 bg-slate-50/50 transition-all duration-500 ${selectedFormat ? 'opacity-100 translate-y-0' : 'opacity-40 pointer-events-none'}`}>
                  <div className="grid grid-cols-2 gap-12">
                     <div className="space-y-6">
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">数据导出配置</p>
                        <div className="space-y-4">
                           <label className="flex items-center gap-3 cursor-pointer group">
                              <input type="checkbox" className="rounded border-slate-200 text-primary focus:ring-primary/20" defaultChecked />
                              <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">包含字段置信度 (Confidence Score)</span>
                           </label>
                           <label className="flex items-center gap-3 cursor-pointer group">
                              <input type="checkbox" className="rounded border-slate-200 text-primary focus:ring-primary/20" defaultChecked />
                              <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">导出对应的原始图像 URL</span>
                           </label>
                        </div>
                     </div>
                     <div className="flex flex-col justify-end gap-6">
                        {isExporting ? (
                          <div className="space-y-3 animate-in fade-in duration-300">
                             <div className="flex justify-between text-[11px] font-black text-primary uppercase tracking-widest">
                                <span>正在生成导出包...</span>
                                <span>{exportProgress}%</span>
                             </div>
                             <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
                                <div className="h-full bg-primary transition-all duration-200" style={{ width: `${exportProgress}%` }}></div>
                             </div>
                          </div>
                        ) : (
                          <button 
                            onClick={startExport}
                            disabled={selectedBatchIds.length === 0}
                            className="w-full py-5 bg-primary text-white rounded-[24px] text-sm font-black shadow-2xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all flex items-center justify-center gap-4 uppercase tracking-widest disabled:opacity-30"
                          >
                            <span className="material-symbols-outlined text-2xl">download</span>
                            立即执行导出任务 ({selectedBatchIds.length} 批次)
                          </button>
                        )}
                     </div>
                  </div>
               </div>
            </div>

            {/* Recent Export History Quick Sidebar */}
            <div className="lg:col-span-4 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <div className="size-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center border border-slate-100">
                       <span className="material-symbols-outlined text-2xl">history</span>
                     </div>
                     <h3 className="text-lg font-black text-slate-900">最近历史记录</h3>
                  </div>
               </div>
               
               <div className="space-y-4">
                 {exportHistoryItems.slice(0, 5).map((history, i) => (
                   <div key={i} className="p-5 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:shadow-lg hover:border-primary/20 transition-all animate-in slide-in-from-right-4" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="size-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary shrink-0 border border-slate-50">
                          <span className="material-symbols-outlined text-xl">{history.type === 'JSON' ? 'code' : history.type === 'XLSX' ? 'table_view' : 'description'}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-black text-slate-900 truncate group-hover:text-primary transition-colors">{history.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">{history.time} • {history.size}</p>
                        </div>
                      </div>
                      <button className="p-2.5 text-slate-300 hover:text-primary transition-colors hover:bg-blue-50 rounded-xl">
                        <span className="material-symbols-outlined text-xl">download</span>
                      </button>
                   </div>
                 ))}
               </div>

               <div className="p-6 bg-slate-900 rounded-[32px] text-white space-y-4 relative overflow-hidden group">
                  <div className="relative z-10">
                    <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em] mb-1">系统归档统计</p>
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-3xl font-black tracking-tight">1.8 TB</h4>
                      <span className="text-[10px] font-bold text-green-400">稳定运行</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-[120px] text-white/[0.03] group-hover:rotate-12 transition-transform duration-700">archive</span>
               </div>
            </div>
          </div>

          <footer className="flex items-center justify-between bg-slate-100/50 p-7 rounded-[32px] border border-slate-100">
            <div className="flex items-center gap-12">
               <div className="flex items-center gap-4">
                  <div className="size-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                     <span className="material-symbols-outlined text-2xl">monitoring</span>
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">本月导出统计</p>
                     <div className="flex items-center gap-4">
                        <span className="text-xl font-black text-slate-900 tracking-tight">128,402 项</span>
                        <span className="flex items-center text-[10px] font-black text-green-500 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                          ↑ 18.5%
                        </span>
                     </div>
                  </div>
               </div>
            </div>
            <div className="flex items-center gap-8">
               <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-bold italic tracking-tight">数据安全协议: AES-256 全流程加密</p>
               </div>
               <button className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white text-xs font-black rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 group">
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">analytics</span>
                  <span className="uppercase tracking-widest">导出全量审计报告</span>
               </button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default DataExport;
