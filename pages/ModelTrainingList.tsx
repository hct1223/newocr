
import React, { useState } from 'react';
import CreateTrainingTaskModal from '../components/modals/CreateTrainingTaskModal';

interface TrainingTask {
  id: string;
  name: string;
  baseModel: string;
  dataset: string;
  status: 'training' | 'completed' | 'cancelled';
  progress?: number;
  accuracy?: string;
  trend?: string;
  startTime: string;
}

interface ModelTrainingListProps {
  onViewDetail: (id: string) => void;
}

const ModelTrainingList: React.FC<ModelTrainingListProps> = ({ onViewDetail }) => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const tasks: TrainingTask[] = [
    {
      id: 'TRN-20241024-001',
      name: 'Finance-OCR-v2.1-FT',
      baseModel: 'Zhishi-OCR-v2.0',
      dataset: '财务报表混合合集_v3',
      status: 'training',
      progress: 65,
      startTime: '2024-10-24 14:20'
    },
    {
      id: 'TRN-20241022-045',
      name: 'Invoice-Recognition-v4',
      baseModel: 'Zhishi-OCR-v2.0',
      dataset: '通用增值税发票集',
      status: 'completed',
      accuracy: '98.4%',
      trend: '+0.8%',
      startTime: '2024-10-22 09:15'
    },
    {
      id: 'TRN-20241020-012',
      name: 'Layout-Analyzer-Base',
      baseModel: 'Zhishi-Layout-v1.5',
      dataset: '多模态文档布局集',
      status: 'cancelled',
      startTime: '2024-10-20 16:40'
    },
    {
      id: 'TRN-20241018-088',
      name: 'Legal-Contract-Model-2024',
      baseModel: 'Zhishi-OCR-v2.0',
      dataset: '合同文本数据集_20w',
      status: 'completed',
      accuracy: '96.7%',
      trend: '+1.2%',
      startTime: '2024-10-18 11:22'
    }
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Search and Action Bar */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">模型训练</h3>
        <div className="flex items-center gap-4">
          <div className="relative w-96">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              className="w-full pl-12 pr-4 py-3 bg-slate-100/50 border-none rounded-2xl text-sm font-medium focus:ring-primary/20 placeholder:text-slate-400 transition-all" 
              placeholder="搜索训练任务..."
            />
          </div>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="px-6 py-3 bg-primary text-white rounded-2xl text-sm font-black shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all active:scale-95 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span>新建训练任务</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <select className="bg-white border border-slate-100 rounded-xl px-4 py-2 text-xs font-bold text-slate-500 focus:ring-primary/20 pr-10 min-w-[160px]">
          <option>所有基础模型</option>
          <option>Zhishi-OCR-v2.0</option>
          <option>Zhishi-Layout-v1.5</option>
        </select>
        <select className="bg-white border border-slate-100 rounded-xl px-4 py-2 text-xs font-bold text-slate-500 focus:ring-primary/20 pr-10 min-w-[140px]">
          <option>训练状态</option>
          <option>训练中</option>
          <option>已完成</option>
          <option>已取消</option>
        </select>
      </div>

      {/* Task Table */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
              <th className="px-8 py-5">任务名称</th>
              <th className="px-8 py-5">基础模型</th>
              <th className="px-8 py-5">训练数据集</th>
              <th className="px-8 py-5">训练状态</th>
              <th className="px-8 py-5">精度 (MAP/ACC)</th>
              <th className="px-8 py-5">开始时间</th>
              <th className="px-8 py-5 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-sm">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col gap-1">
                    <button 
                      onClick={() => onViewDetail(task.id)}
                      className="font-black text-slate-900 hover:text-primary text-left transition-colors"
                    >
                      {task.name}
                    </button>
                    <span className="text-[10px] text-slate-300 font-bold tracking-tight uppercase">ID: {task.id}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-slate-600 font-bold">{task.baseModel}</span>
                </td>
                <td className="px-8 py-6">
                  <span className="text-slate-600 font-bold">{task.dataset}</span>
                </td>
                <td className="px-8 py-6">
                  {task.status === 'training' ? (
                    <div className="flex items-center gap-3 min-w-[140px]">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-primary text-[10px] font-black rounded-full border border-blue-100 uppercase tracking-widest">
                        <span className="size-1 bg-primary rounded-full animate-pulse"></span>
                        训练中
                      </div>
                      <div className="flex-1 space-y-1">
                         <div className="w-full h-1 bg-blue-100 rounded-full overflow-hidden">
                            <div className="bg-primary h-full rounded-full shadow-[0_0_8px_rgba(59,130,246,0.3)]" style={{ width: `${task.progress}%` }}></div>
                         </div>
                         <p className="text-[9px] font-black text-slate-400">{task.progress}%</p>
                      </div>
                    </div>
                  ) : task.status === 'completed' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-600 text-[10px] font-black rounded-full border border-green-100 uppercase tracking-widest">
                      <span className="size-1 bg-green-500 rounded-full"></span>
                      已完成
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-400 text-[10px] font-black rounded-full border border-slate-100 uppercase tracking-widest">
                      <span className="size-1 bg-slate-300 rounded-full"></span>
                      已取消
                    </span>
                  )}
                </td>
                <td className="px-8 py-6">
                  {task.accuracy ? (
                    <div className="flex flex-col">
                      <span className="font-black text-slate-900">{task.accuracy}</span>
                      <span className="text-[10px] font-black text-green-500">{task.trend}</span>
                    </div>
                  ) : (
                    <span className="text-slate-300 font-black">--</span>
                  )}
                </td>
                <td className="px-8 py-6">
                  <span className="text-slate-400 font-bold">{task.startTime}</span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    {task.status === 'completed' && (
                      <button className="flex items-center gap-1.5 text-primary hover:text-blue-700 transition-colors">
                        <span className="material-symbols-outlined text-lg">rocket_launch</span>
                        <span className="text-[11px] font-black uppercase tracking-widest">部署</span>
                      </button>
                    )}
                    {task.status === 'training' && (
                      <button className="size-8 bg-slate-100 text-slate-400 hover:text-slate-600 rounded-lg flex items-center justify-center transition-all">
                        <span className="material-symbols-outlined text-xl">stop_circle</span>
                      </button>
                    )}
                    {task.status === 'cancelled' && (
                       <button className="size-8 text-slate-300 hover:text-slate-600 transition-colors">
                          <span className="material-symbols-outlined text-xl">refresh</span>
                       </button>
                    )}
                    <button 
                      onClick={() => onViewDetail(task.id)}
                      className="text-primary hover:underline text-[11px] font-black uppercase tracking-widest ml-1"
                    >
                      详情
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Pagination Footer */}
        <div className="px-8 py-5 border-t border-slate-50 flex items-center justify-between bg-slate-50/20">
          <p className="text-[11px] font-black text-slate-400 tracking-tight uppercase">显示第 1 到 10 条，共 42 条记录</p>
          <div className="flex gap-4">
            <button className="text-slate-300 hover:text-slate-600 transition-colors disabled:opacity-30" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <div className="flex gap-2">
              <button className="size-8 rounded-lg bg-primary text-white text-xs font-black shadow-lg shadow-primary/20">1</button>
              <button className="size-8 rounded-lg text-slate-400 hover:bg-white hover:border-slate-100 text-xs font-bold border border-transparent transition-all">2</button>
              <button className="size-8 rounded-lg text-slate-400 hover:bg-white hover:border-slate-100 text-xs font-bold border border-transparent transition-all">3</button>
            </div>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Global Footer */}
      <footer className="pt-4 flex items-center justify-between">
         <div className="flex items-center gap-6">
            <p className="text-[10px] text-slate-400 font-medium">© 2026 蚁群科技. 企业级文档识别与管理专家。</p>
         </div>
         <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <button className="hover:text-primary transition-colors">技术支持</button>
            <span className="size-1 bg-slate-200 rounded-full"></span>
            <button className="hover:text-primary transition-colors">API文档</button>
         </div>
      </footer>

      {isCreateModalOpen && (
        <CreateTrainingTaskModal 
          onClose={() => setIsCreateModalOpen(false)}
          onStart={(config) => {
            console.log('Starting training with config:', config);
            setIsCreateModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default ModelTrainingList;
