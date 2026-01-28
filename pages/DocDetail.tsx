
import React, { useState } from 'react';

interface DocDetailProps {
  fileName: string;
  onBack: () => void;
}

const DocDetail: React.FC<DocDetailProps> = ({ fileName, onBack }) => {
  const [activeTab, setActiveTab] = useState('关键信息');
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const totalPages = 4;

  const [extractionResults, setExtractionResults] = useState([
    { id: '1', label: '合同名称', value: '2023年度零配件采购框架协议', confidence: 99 },
    { id: '2', label: '合同编号', value: 'PUR-2023-CN102', confidence: 100 },
    { id: '3', label: '签署日期', value: '2023-11-15', confidence: 98, isHalf: true },
    { id: '4', label: '失效日期', value: '2024-11-14', confidence: 82, isHalf: true },
    { id: '5', label: '甲方 ( 采购方 )', value: '智慧科技有限公司', confidence: 100 },
    { id: '6', label: '乙方 ( 供应商 )', value: '宏达精密机械制造有限公司', confidence: 100 },
    { id: '7', label: '合同金额', value: '¥ 1,280,000.00', confidence: 97 },
  ]);

  const [editBuffer, setEditBuffer] = useState([...extractionResults]);

  const logs = [
    { title: '系统流程完成', desc: 'OCR 识别引擎已完成结构化提取。', user: 'System (Zhishi-LLM)', time: '2023-11-20 14:30:12', status: 'completed', icon: 'check_circle' },
    { title: '自动分类匹配', desc: '文档被识别为“通用商业合同”，并应用规则 V2.1。', user: 'Workflow engine', time: '2023-11-20 14:29:55', status: 'completed', icon: 'schema' },
    { title: '数据清洗告警', desc: '发现“失效日期”字段置信度低于阈值，已标记为待复核。', user: 'System Validator', time: '2023-11-20 14:29:58', status: 'warning', icon: 'warning' },
    { title: '归档存储', desc: '原始影像已同步至 S3 Bucket (Region: SH)。', user: 'Li Jianguo', time: '2023-11-20 14:31:05', status: 'completed', icon: 'archive' },
    { title: '待复核', desc: '当前状态为人工复核中。', user: 'Current State', time: '正在等待人工校验...', status: 'current', icon: 'rate_review' },
  ];

  const handleEditClick = () => {
    setEditBuffer([...extractionResults]);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setExtractionResults([...editBuffer]);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleFieldChange = (id: string, newValue: string) => {
    setEditBuffer(prev => prev.map(field => field.id === id ? { ...field, value: newValue } : field));
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in duration-500 overflow-hidden">
      {/* Detail Header / Nav */}
      <div className="px-8 py-4 border-b border-slate-100 flex items-center justify-between shrink-0 bg-white shadow-sm relative z-20">
        <div className="flex items-center gap-4 text-[13px] font-bold text-slate-400">
          <button 
            onClick={onBack} 
            className="group flex items-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all text-slate-900 ring-1 ring-slate-200"
          >
             <span className="material-symbols-outlined text-xl transition-transform group-hover:-translate-x-1">arrow_back</span>
             <span className="font-black">返回上一步</span>
          </button>
          <span className="text-slate-200">/</span>
          <span className="text-slate-400 truncate max-w-[200px]">{fileName}</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-5 py-2.5 border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2 uppercase tracking-widest">
            <span className="material-symbols-outlined text-lg">refresh</span>
            重新识别
          </button>
          <button className="px-8 py-2.5 bg-primary text-white rounded-xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all flex items-center gap-2 uppercase tracking-widest">
            <span className="material-symbols-outlined text-lg">output</span>
            导出数据
          </button>
        </div>
      </div>

      {/* Main Split Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Document Workspace */}
        <div className="flex-1 bg-slate-100/40 flex overflow-hidden relative">
          
          {/* Thumbnail Sidebar */}
          <aside className="w-48 bg-white/50 border-r border-slate-200/60 flex flex-col shrink-0">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">页面缩略图</span>
              <span className="text-[10px] font-black text-primary bg-blue-50 px-1.5 py-0.5 rounded">{totalPages} 页</span>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6">
              {Array.from({ length: totalPages }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group">
                  <button 
                    onClick={() => setCurrentPage(i + 1)}
                    className={`relative w-32 aspect-[3/4] rounded-lg border-2 transition-all overflow-hidden bg-white shadow-sm flex flex-col ${
                      currentPage === i + 1 
                      ? 'border-primary ring-4 ring-primary/10 scale-105' 
                      : 'border-slate-100 hover:border-primary/40'
                    }`}
                  >
                    <div className="flex-1 p-2 space-y-1 opacity-20 group-hover:opacity-40 transition-opacity">
                      <div className="h-2 w-3/4 bg-slate-900 rounded-full"></div>
                      <div className="h-1 w-full bg-slate-400 rounded-full"></div>
                      <div className="pt-2 grid grid-cols-2 gap-1">
                        <div className="h-8 bg-slate-100 rounded"></div>
                        <div className="h-8 bg-slate-100 rounded"></div>
                      </div>
                    </div>
                  </button>
                  <span className={`text-[10px] font-black tracking-widest uppercase ${currentPage === i + 1 ? 'text-primary' : 'text-slate-400'}`}>
                    Page {i + 1}
                  </span>
                </div>
              ))}
            </div>
          </aside>

          {/* Preview Area */}
          <div className="flex-1 flex flex-col overflow-hidden relative p-8">
            {/* Sheet */}
            <div className="flex-1 overflow-auto p-4 flex justify-center no-scrollbar">
                <div className="w-[850px] min-h-[1150px] bg-white shadow-2xl rounded-sm p-32 relative overflow-hidden flex flex-col gap-16 border border-slate-100/50 animate-in zoom-in-95 duration-500">
                  <div className="absolute top-8 right-8 text-[10px] font-black text-slate-200 tracking-[0.2em] uppercase">P. {currentPage} / {totalPages}</div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45 pointer-events-none opacity-[0.035]">
                    <h1 className="text-[120px] font-black tracking-tighter text-slate-900 select-none uppercase">ZHISHI OCR</h1>
                  </div>
                  
                  <div className="space-y-4">
                      <div className="h-10 w-64 bg-slate-100 rounded-md"></div>
                      <div className="h-5 w-96 bg-slate-50 rounded-md"></div>
                  </div>
                  <div className="space-y-10 flex-1 pt-12">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} className={`h-4 bg-slate-50/80 rounded-md ${i % 3 === 0 ? 'w-full' : i % 3 === 1 ? 'w-[90%]' : 'w-3/4'}`}></div>
                    ))}
                  </div>
                </div>
            </div>
          </div>
        </div>

        {/* Right: Info Panels */}
        <div className="w-[520px] shrink-0 border-l border-slate-100 flex flex-col overflow-hidden bg-white">
          <div className="flex items-center px-6 border-b border-slate-50 shrink-0 bg-slate-50/30">
            {['关键信息', '处理日志', '元数据'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-5 text-xs font-black transition-all relative ${activeTab === tab ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.4)]"></div>}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar p-10 space-y-12">
            {activeTab === '关键信息' && (
              <div className="animate-in fade-in duration-300 space-y-12">
                {!isEditing && (
                  <div className="bg-gradient-to-br from-blue-50/50 to-indigo-50/50 border border-blue-100 rounded-[32px] p-8 flex items-center justify-between shadow-sm">
                    <div className="space-y-1.5">
                        <p className="text-[11px] font-black text-primary uppercase tracking-widest">识别置信度 (AI Confidence)</p>
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight">98.4%</h3>
                    </div>
                    <div className="bg-green-500 text-white px-4 py-1.5 rounded-full text-[11px] font-black shadow-lg">高精度</div>
                  </div>
                )}

                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                     <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-2xl">assignment_turned_in</span>
                        关键信息提取
                     </h4>
                     {!isEditing && (
                      <button onClick={handleEditClick} className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 px-3 py-1 bg-blue-50 rounded-lg hover:underline transition-all">
                        <span className="material-symbols-outlined text-sm">edit</span> 编辑
                      </button>
                     )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-x-8 gap-y-8">
                    {(isEditing ? editBuffer : extractionResults).map((field, i) => (
                      <div key={i} className={`${field.isHalf ? 'col-span-1' : 'col-span-2'} space-y-3`}>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">{field.label}</p>
                        <div className="relative group">
                           <input 
                              readOnly={!isEditing}
                              onChange={(e) => handleFieldChange(field.id, e.target.value)}
                              className={`w-full transition-all outline-none rounded-2xl px-6 py-4 text-[13px] font-black ${
                                isEditing 
                                ? 'bg-white border-primary ring-4 ring-primary/5 text-slate-900' 
                                : 'bg-slate-50/80 border-slate-100 text-slate-900 group-hover:border-primary/30'
                              }`}
                              value={field.value}
                           />
                           {field.confidence < 90 && !isEditing && (
                             <div className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500">
                               <span className="material-symbols-outlined text-xl">warning</span>
                             </div>
                           )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === '处理日志' && (
              <div className="animate-in fade-in slide-in-from-right-2 duration-400 space-y-10 py-2">
                <div className="relative space-y-10 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                  {logs.map((log, i) => (
                    <div key={i} className="flex gap-8 relative group">
                      <div className={`size-6 rounded-full border-4 border-white shadow-md shrink-0 z-10 transition-transform group-hover:scale-110 flex items-center justify-center ${
                        log.status === 'completed' ? 'bg-green-500' : 
                        log.status === 'warning' ? 'bg-amber-500' : 
                        log.status === 'current' ? 'bg-primary ring-4 ring-primary/10' : 'bg-slate-300'
                      }`}>
                         <span className="material-symbols-outlined text-white text-[14px]">{log.icon}</span>
                      </div>
                      <div className="space-y-2 flex-1">
                        <div className="flex justify-between items-start">
                           <h5 className="text-sm font-black text-slate-900 tracking-tight">{log.title}</h5>
                           <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{log.time}</span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">{log.desc}</p>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                           <span className="material-symbols-outlined text-sm">person</span>
                           {log.user}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">平均处理时效</p>
                      <p className="text-lg font-black text-slate-900">0.85s</p>
                   </div>
                   <div className="space-y-1 text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">节点覆盖</p>
                      <p className="text-lg font-black text-primary">CN-East-1</p>
                   </div>
                </div>
              </div>
            )}
            
            {activeTab === '元数据' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                {[{k:'FILE_SIZE', v:'2.4MB'}, {k:'PAGES', v:'4'}, {k:'ENGINE', v:'LLM-v2.4'}, {k:'MIME_TYPE', v:'application/pdf'}].map((item, i) => (
                  <div key={i} className="flex justify-between p-5 bg-slate-50/50 border border-slate-100 rounded-2xl">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.k}</span>
                     <span className="text-xs font-black text-slate-900 font-mono">{item.v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-10 border-t border-slate-50 shrink-0 flex gap-6 bg-slate-50/30">
             {isEditing ? (
               <>
                <button onClick={handleCancelEdit} className="flex-1 py-4 bg-white border border-slate-200 text-slate-500 text-xs font-black rounded-2xl hover:bg-slate-50 transition-all uppercase tracking-widest">取消修改</button>
                <button onClick={handleSaveEdit} className="flex-1 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all uppercase tracking-widest">保存修改</button>
               </>
             ) : (
               <>
                <button className="flex-1 py-4 bg-white border border-slate-200 text-slate-500 text-xs font-black rounded-2xl hover:text-red-500 transition-all uppercase tracking-widest">驳回重审</button>
                <button className="flex-1 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all uppercase tracking-widest">确认复核</button>
               </>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocDetail;
