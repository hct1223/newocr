
import React, { useState } from 'react';
import EditBatchRulesModal from '../components/modals/EditBatchRulesModal';

interface BatchDetailProps {
  batchId: string;
  onBack: () => void;
  onViewFile?: (fileName: string) => void;
}

const BatchDetail: React.FC<BatchDetailProps> = ({ batchId, onBack, onViewFile }) => {
  const [isEditRulesModalOpen, setIsEditRulesModalOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const files = [
    { name: 'INV_20231024_001.pdf', size: '1.2 MB', status: '识别成功', color: 'green', accuracy: 99.8, type: 'success' },
    { name: 'INV_20231024_002.jpg', size: '850 KB', status: '存在告警', color: 'amber', accuracy: 85.4, type: 'warning' },
    { name: 'INV_20231024_003.png', size: '2.4 MB', status: '识别失败', color: 'red', accuracy: 0.0, type: 'error' },
  ];

  const handleSaveRules = (config: any) => {
    setIsEditRulesModalOpen(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto animate-in fade-in duration-500 relative">
      
      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-24 right-8 z-[130] bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-300 border border-white/10">
          <span className="material-symbols-outlined text-green-400">task_alt</span>
          <span className="text-sm font-black tracking-tight uppercase tracking-widest">规则配置已成功更新</span>
        </div>
      )}

      {/* Breadcrumb & Title */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-sm text-slate-400 font-medium">
          <button onClick={onBack} className="hover:text-primary transition-colors">批次管理</button>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-slate-900 font-bold">批次详情 {batchId}</span>
        </div>
      </div>

      {/* Summary Banner Card */}
      <div className="bg-white p-8 rounded-[24px] border border-slate-100 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-16">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">文档类型</p>
            <p className="text-base font-black text-slate-900">增值税发票</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">状态</p>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-green-500"></span>
              <p className="text-base font-black text-slate-900">处理完成</p>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">识别准确率</p>
            <p className="text-base font-black text-slate-900">98.5%</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">处理时间</p>
            <p className="text-base font-black text-slate-900">2023-10-24 14:20</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-6 py-3 border border-slate-200 rounded-xl text-sm font-black text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">refresh</span>
            重新处理
          </button>
          <button className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-black shadow-lg shadow-primary/20 hover:bg-blue-600 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">output</span>
            全部导出
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Main Content: File List */}
        <div className="flex-1 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input 
                className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-primary/20" 
                placeholder="搜索文件名..."
              />
            </div>
            <select className="bg-slate-50 border-none rounded-xl text-sm font-bold py-2.5 px-4 pr-10 focus:ring-primary/20">
              <option>所有状态</option>
              <option>成功</option>
              <option>告警</option>
              <option>失败</option>
            </select>
            <span className="text-xs font-bold text-slate-400 px-2 whitespace-nowrap tracking-tight">共 42 个文档</span>
          </div>

          <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                  <th className="px-8 py-4 w-12"><input type="checkbox" className="rounded border-slate-200 text-primary focus:ring-primary" /></th>
                  <th className="px-8 py-4">文件名</th>
                  <th className="px-8 py-4">预览图</th>
                  <th className="px-8 py-4">识别状态</th>
                  <th className="px-8 py-4">准确率</th>
                  <th className="px-8 py-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm">
                {files.map((file, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6"><input type="checkbox" className="rounded border-slate-200 text-primary focus:ring-primary" /></td>
                    <td className="px-8 py-6">
                      <button 
                        onClick={() => onViewFile && onViewFile(file.name)}
                        className="font-bold text-slate-900 hover:text-primary transition-colors text-left"
                      >
                        {file.name}
                      </button>
                      <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">{file.size}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`size-12 rounded-xl flex items-center justify-center ${file.type === 'error' ? 'bg-red-50 text-red-300' : 'bg-slate-100 text-slate-300'}`}>
                        <span className="material-symbols-outlined text-2xl">{file.type === 'error' ? 'broken_image' : 'image'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-full text-[10px] font-black border uppercase tracking-widest bg-${file.color}-50 text-${file.color}-600 border-${file.color}-100`}>
                        {file.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 font-black text-slate-900">{file.accuracy}%</td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => onViewFile && onViewFile(file.name)}
                          className="p-2 text-slate-400 hover:text-primary hover:bg-white rounded-lg transition-all"
                        >
                          <span className="material-symbols-outlined text-xl">visibility</span>
                        </button>
                        <button className="p-2 text-slate-400 hover:text-primary hover:bg-white rounded-lg transition-all"><span className="material-symbols-outlined text-xl">{file.type === 'error' ? 'history' : 'edit_square'}</span></button>
                        <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-lg transition-all"><span className="material-symbols-outlined text-xl">{file.type === 'error' ? 'delete' : 'download'}</span></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-8 py-4 border-t border-slate-50 flex items-center justify-between bg-slate-50/20">
              <p className="text-xs font-bold text-slate-400 tracking-tight">显示 1-10 共 42 个文档</p>
              <div className="flex gap-2">
                <button className="size-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 disabled:opacity-30" disabled>
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                <div className="flex gap-1.5">
                  <button className="size-8 rounded-lg bg-slate-900 text-white text-xs font-black">1</button>
                  <button className="size-8 rounded-lg text-slate-400 hover:bg-white text-xs font-bold border border-transparent hover:border-slate-200">2</button>
                  <button className="size-8 rounded-lg text-slate-400 hover:bg-white text-xs font-bold border border-transparent hover:border-slate-200">3</button>
                </div>
                <button className="size-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400">
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Details & Stats */}
        <div className="w-80 space-y-6 shrink-0">
          {/* Rules Panel */}
          <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">rule</span>
              应用提取规则
            </h3>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <p className="text-xs font-black text-slate-900">通用增值税发票 v2.1</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">最后更新: 2023-10-15</p>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">提取字段 (12)</p>
              <ul className="space-y-2.5">
                {['发票号码', '开票日期', '购买方识别号', '总金额 (含税)'].map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs font-bold text-slate-600">
                    <span className="size-1 rounded-full bg-primary"></span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">+ 更多字段...</button>
            </div>
            <button 
              onClick={() => setIsEditRulesModalOpen(true)}
              className="w-full py-3 bg-slate-50 text-slate-600 text-[11px] font-black rounded-xl hover:bg-slate-100 transition-colors uppercase tracking-widest"
            >
              修改规则配置
            </button>
          </div>

          {/* Stats Card */}
          <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">bar_chart</span>
              批次统计
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-black">
                <span className="text-slate-500">识别成功率</span>
                <span className="text-green-500">92.8%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: '92.8%' }}></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl text-center space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">成功</p>
                <p className="text-xl font-black text-slate-900">39</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-center space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">需人工</p>
                <p className="text-xl font-black text-red-500">3</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isEditRulesModalOpen && (
        <EditBatchRulesModal 
          onClose={() => setIsEditRulesModalOpen(false)}
          onSave={handleSaveRules}
        />
      )}
    </div>
  );
};

export default BatchDetail;
