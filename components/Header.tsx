import React from 'react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
}

const Header: React.FC<HeaderProps> = ({ currentPage }) => {
  // Add missing enum values to satisfy Record<Page, string>
  const pageTitles: Record<Page, string> = {
    [Page.Dashboard]: '数字化办公总览',
    [Page.Batch]: '批次管理',
    [Page.BatchDetail]: '批次详情内容',
    [Page.FileDetail]: '工作区 - 文档识别详情',
    [Page.DocCenter]: '文档中心',
    [Page.DocDetail]: '文档详情',
    [Page.DataCenter]: '结构化数据中心',
    [Page.Dataset]: '数据集列表',
    [Page.DatasetDetail]: '数据集详情',
    [Page.Training]: '模型训练列表',
    [Page.TrainingDetail]: '模型训练任务详情',
    [Page.Integration]: '系统集成配置',
    [Page.Settings]: '系统设置',
    [Page.Labeling]: '标注工作区',
    // Fix: Added missing knowledge_graph and knowledge_graph_detail titles to satisfy Record<Page, string>
    [Page.KnowledgeGraph]: '知识图谱管理',
    [Page.KnowledgeGraphDetail]: '知识图谱详情',
    // Auth Pages (Required for Record completeness)
    [Page.Login]: '登录',
    [Page.Register]: '注册',
    [Page.ForgotPassword]: '找回密码',
    [Page.LogoutSuccess]: '登出成功',
  };

  return (
    <header className="h-16 flex items-center justify-between border-b border-border-soft px-8 bg-white sticky top-0 z-10 shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-bold text-slate-900">{pageTitles[currentPage]}</h2>
        <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-blue-50 text-primary rounded-full text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          正在运行: Zhishi-LLM-v2.4
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden lg:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 w-64 border border-transparent focus-within:border-primary/30 transition-all">
          <span className="material-symbols-outlined text-slate-400 text-lg">search</span>
          <input 
            className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400 text-slate-600" 
            placeholder="搜索文档或报表..." 
            type="text"
          />
        </div>
        
        <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg relative transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
        </button>
        
        <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
          <span className="material-symbols-outlined">help</span>
        </button>
        
        <div className="h-8 w-px bg-slate-200"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none">张明德</p>
            <p className="text-[10px] text-slate-500 mt-1">系统管理员</p>
          </div>
          <div 
            className="size-9 rounded-full bg-slate-200 border border-slate-100 overflow-hidden shadow-sm" 
            style={{ 
              backgroundImage: "url('https://picsum.photos/id/64/100/100')", 
              backgroundSize: 'cover' 
            }}
          ></div>
        </div>
      </div>
    </header>
  );
};

export default Header;