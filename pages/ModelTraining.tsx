
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

interface ModelTrainingProps {
  taskId?: string;
  onBack?: () => void;
}

const trainingData = [
  { epoch: 1, acc: 20, loss: 80 },
  { epoch: 5, acc: 45, loss: 60 },
  { epoch: 10, acc: 70, loss: 30 },
  { epoch: 15, acc: 92, loss: 10 },
  { epoch: 20, acc: 98, loss: 5 },
];

const ModelTraining: React.FC<ModelTrainingProps> = ({ taskId, onBack }) => {
  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      {/* Detail Header */}
      <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">
        <button onClick={onBack} className="hover:text-primary transition-colors">模型训练列表</button>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-slate-900 font-black">训练详情: {taskId || 'Finance-OCR-v2.1-FT'}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '当前任务进度', val: '72.5%', sub: 'Epoch 15/20', progress: 72 },
          { label: '训练精确率 (PRECISION)', val: '99.12%', trend: '↑ 0.4%', color: 'green' },
          { label: '训练召回率 (RECALL)', val: '98.45%', trend: '↑ 1.2%', color: 'green' },
          { label: '剩余预估时间', val: '02:45:12', sub: 'ETA' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 border border-border-soft rounded-xl shadow-sm">
            <p className="text-[10px] text-slate-400 font-black mb-1 uppercase tracking-widest">{item.label}</p>
            <div className="flex justify-between items-end">
              <h3 className="text-2xl font-black text-slate-900">{item.val}</h3>
              {item.sub && <span className="text-xs text-slate-500 font-bold mb-1">{item.sub}</span>}
              {item.trend && <span className={`text-xs text-${item.color}-600 font-black mb-1`}>{item.trend}</span>}
            </div>
            {item.progress !== undefined && (
              <div className="mt-3 w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div className="bg-primary h-full rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${item.progress}%` }}></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col bg-white rounded-xl border border-border-soft overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border-soft bg-slate-50/50">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">show_chart</span>
              <span className="text-sm font-bold text-slate-900">训练实时监控 (Loss & Accuracy)</span>
            </div>
          </div>
          <div className="flex-1 p-8 h-[450px] relative m-4 rounded-xl border border-slate-100 chart-grid">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={trainingData} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="epoch" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                 <Tooltip />
                 <Line type="monotone" dataKey="acc" stroke="#3b82f6" strokeWidth={4} isAnimationActive={false} dot={{r: 4, strokeWidth: 2, fill: '#fff'}} />
                 <Line type="monotone" dataKey="loss" stroke="#f59e0b" strokeWidth={4} isAnimationActive={false} dot={{r: 4, strokeWidth: 2, fill: '#fff'}} />
               </LineChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-border-soft shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-5 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">cloud_upload</span> 样本集上传
            </h3>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-all cursor-pointer bg-slate-50/50 group">
              <div className="size-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl text-slate-400 group-hover:text-primary transition-colors">upload_file</span>
              </div>
              <p className="text-sm font-bold text-slate-700">点击或拖拽上传训练集</p>
              <p className="text-[10px] text-slate-400 font-medium mt-1">支持 JPG, PNG, PDF</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelTraining;
