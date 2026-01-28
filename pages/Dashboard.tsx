
import React from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  ComposedChart, Bar, Line, PieChart, Pie, Cell
} from 'recharts';

const dataTrend = [
  { name: '10-01', volume: 4000, accuracy: 92 },
  { name: '10-08', volume: 3000, accuracy: 94 },
  { name: '10-15', volume: 2000, accuracy: 98 },
  { name: '10-22', volume: 2780, accuracy: 95 },
  { name: '10-30', volume: 1890, accuracy: 99 },
  { name: '11-05', volume: 2390, accuracy: 97 },
  { name: '11-12', volume: 3490, accuracy: 99 },
];

const dataPie = [
  { name: '财务发票', value: 66800, color: '#3b82f6' },
  { name: '法律合同', value: 35900, color: '#10b981' },
  { name: '其他证照', value: 25700, color: '#f59e0b' },
];

const Dashboard: React.FC = () => {
  const summaries = [
    { label: '累计处理文档', value: '1,284,502', trend: '+12.5%', color: 'blue', icon: 'description' },
    { label: '平均识别准确率', value: '99.2%', trend: '稳定', color: 'purple', icon: 'verified' },
    { label: '预估节省成本', value: '¥425,800', trend: '累计', color: 'orange', icon: 'savings' },
    { label: '平均处理时延', value: '1.2s', trend: '毫秒级', color: 'emerald', icon: 'bolt' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 min-w-0">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaries.map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-border-soft shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-${s.color}-50 text-${s.color}-600`}>
                <span className="material-symbols-outlined">{s.icon}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${idx === 0 ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                {s.trend}
              </span>
            </div>
            <p className="text-sm font-medium text-slate-500">{s.label}</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{s.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-border-soft shadow-sm flex flex-col min-w-0">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-base font-bold text-slate-900">处理量与准确率趋势</h4>
              <p className="text-xs text-slate-400">处理总量（柱状）与平均准确率（折线）对比</p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                <span className="w-3 h-1.5 bg-blue-500 rounded-sm"></span> 处理量
                <span className="w-3 h-0.5 bg-emerald-500"></span> 准确率
              </div>
            </div>
          </div>
          
          {/* 显式设置高度并确保 overflow-visible 允许图表溢出渲染 */}
          <div className="w-full h-[320px] bg-slate-50/20 rounded-lg border border-slate-50 overflow-visible">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={dataTrend} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 700}} 
                  dy={10}
                />
                <YAxis 
                  yAxisId="left"
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: '#94a3b8'}}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 100]}
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: '#10b981'}}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px' }}
                />
                <Bar yAxisId="left" dataKey="volume" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} isAnimationActive={false} />
                <Line yAxisId="right" type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#fff', strokeWidth: 2 }} isAnimationActive={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-border-soft shadow-sm flex flex-col min-w-0">
          <h4 className="text-base font-bold text-slate-900 mb-6">文档类型占比分布</h4>
          <div className="flex-1 flex flex-col justify-center">
             <div className="w-full relative h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dataPie}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                      isAnimationActive={false}
                    >
                      {dataPie.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-black text-slate-900 leading-none">128k</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">总处理量</span>
                </div>
             </div>
             <div className="space-y-3 mt-6 px-4">
                {dataPie.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="size-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-xs font-bold text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-xs font-black text-slate-900">{((item.value / 128400) * 100).toFixed(1)}%</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-border-soft shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-border-soft flex items-center justify-between bg-slate-50/30">
            <h4 className="text-base font-bold text-slate-900">实时任务队列</h4>
            <button className="text-[10px] text-primary font-black uppercase tracking-widest hover:underline">VIEW ALL QUEUE</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-4">批次编号</th>
                <th className="px-6 py-4">类型</th>
                <th className="px-6 py-4">负载</th>
                <th className="px-6 py-4">状态</th>
                <th className="px-6 py-4 text-right">活跃时间</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {[
                { id: '#BATCH-1024', type: '电子发票', count: '50 份', status: '已完成', statusColor: 'green', time: '10分钟前' },
                { id: '#BATCH-1025', type: '通用合同', count: '12 份', status: '处理中', statusColor: 'blue', time: '2分钟前' },
                { id: '#BATCH-1022', type: '营业执照', count: '8 份', status: '待复核', statusColor: 'yellow', time: '1小时前' },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-black text-slate-700 group-hover:text-primary transition-colors">{row.id}</td>
                  <td className="px-6 py-4 text-slate-500 font-bold">{row.type}</td>
                  <td className="px-6 py-4 text-slate-500 font-bold">{row.count}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-${row.statusColor}-50 text-${row.statusColor}-600 text-[10px] font-black border border-${row.statusColor}-100`}>
                      <span className={`w-1.5 h-1.5 bg-${row.statusColor}-500 rounded-full ${row.status === '处理中' ? 'animate-pulse' : ''}`}></span>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-xs italic text-right font-medium">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white p-6 rounded-xl border border-border-soft shadow-sm flex flex-col">
          <h4 className="text-base font-bold text-slate-900 mb-6">计算节点资源</h4>
          <div className="space-y-6 flex-1">
            {[
              { label: 'GPU 推理集群', val: 68, color: 'blue' },
              { label: '存储 S3 Bucket', val: 75, color: 'orange' },
              { label: 'API 吞吐率', val: 24, color: 'emerald' },
            ].map((node, i) => (
              <div key={i}>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                  <span className="text-slate-400">{node.label}</span>
                  <span className={`text-${node.color}-600`}>{node.val}%</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div className={`bg-${node.color}-500 h-full transition-all duration-1000 shadow-sm`} style={{ width: `${node.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
