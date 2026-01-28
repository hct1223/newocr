
import React from 'react';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  onCreateClick: () => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange, onCreateClick, onLogout }) => {
  const isLabeling = currentPage === Page.Labeling;

  const navItems = [
    { id: Page.Dashboard, label: '总览看板', icon: 'grid_view' },
    { id: Page.Batch, label: '批次管理', icon: 'layers' },
    { id: Page.DocCenter, label: '文档中心', icon: 'folder_open' },
    { id: Page.DataCenter, label: '数据中心', icon: 'analytics' },
    { id: Page.KnowledgeGraph, label: '知识图谱', icon: 'hub' },
    { id: Page.Dataset, label: '数据集管理', icon: 'database' },
    { id: Page.Training, label: '模型训练', icon: 'model_training' },
    { id: Page.Integration, label: '集成配置', icon: 'hub' },
    { id: Page.Settings, label: '系统设置', icon: 'settings' },
  ];

  const getActiveId = (id: Page) => {
    if (id === Page.BatchDetail || id === Page.FileDetail) return Page.Batch;
    if (id === Page.DatasetDetail || id === Page.Labeling) return Page.Dataset;
    if (id === Page.TrainingDetail) return Page.Training;
    if (id === Page.DocDetail) return Page.DocCenter;
    if (id === Page.KnowledgeGraphDetail) return Page.KnowledgeGraph;
    return id;
  };

  const activeId = getActiveId(currentPage);

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-100 bg-white flex flex-col justify-between z-40">
      <div className="flex flex-col flex-1 overflow-y-auto no-scrollbar">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary size-10 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-2xl font-bold">visibility</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 text-lg font-black leading-tight tracking-tight">智识OCR</h1>
              <p className="text-slate-400 text-[10px] uppercase font-black tracking-widest">{isLabeling ? '标注控制台' : '企业级文档处理平台'}</p>
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-1 px-4 py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all group ${
                activeId === item.id
                ? 'bg-blue-50 text-primary font-black shadow-sm ring-1 ring-primary/5' 
                : 'text-slate-500 hover:bg-slate-50 font-bold'
              }`}
            >
              <span className={`material-symbols-outlined text-[22px] ${activeId === item.id ? 'fill-1' : ''}`}>
                {item.icon}
              </span>
              <span className="text-[13px]">{item.label}</span>
              {activeId === item.id && <div className="ml-auto w-1 h-5 bg-primary rounded-full"></div>}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 space-y-4">
        {isLabeling && (
          <div className="px-6 py-5 bg-blue-50/40 rounded-2xl border border-blue-50 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-slate-500">
              <span>当前任务进度</span>
              <span className="text-primary">12 <span className="text-slate-300">/ 100</span></span>
            </div>
            <div className="w-full bg-slate-200/50 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full transition-all duration-1000 shadow-[0_0_8px_rgba(59,130,246,0.3)]" style={{ width: '12%' }}></div>
            </div>
          </div>
        )}

        {!isLabeling && (
           <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">系统运行状态</span>
                 <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-50 text-green-600 rounded-full text-[9px] font-black border border-green-100">
                    <span className="size-1 bg-green-500 rounded-full animate-pulse"></span>
                    HEALTHY
                 </div>
              </div>
              <div className="flex items-baseline gap-1">
                 <span className="text-xl font-black text-slate-900 tracking-tight">99.98%</span>
                 <span className="text-[9px] font-bold text-slate-400 uppercase">Uptime Last 30d</span>
              </div>
           </div>
        )}

        <div className="flex flex-col gap-4">
           <button 
             onClick={onLogout}
             className="flex items-center gap-3 px-6 py-4 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all group font-black text-xs uppercase tracking-widest"
           >
              <span className="material-symbols-outlined text-xl">logout</span>
              <span>退出管理后台</span>
           </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
