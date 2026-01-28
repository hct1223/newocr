
import React, { useState } from 'react';
import AddUserModal from '../components/modals/AddUserModal';
import ChangePasswordModal from '../components/modals/ChangePasswordModal';

const SystemSettings: React.FC = () => {
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isChangePassModalOpen, setIsChangePassModalOpen] = useState(false);

  const users = [
    { name: '张明德', email: 'admin@zhishi-ocr.com', role: '管理员', roleTag: 'Admin', time: '2023-11-15 09:42:11', color: 'blue' },
    { name: '李华', email: 'audit01@zhishi-ocr.com', role: '审计员', roleTag: 'Auditor', time: '2023-11-14 15:20:05', color: 'purple' },
    { name: '王小波', email: 'op_wang@zhishi-ocr.com', role: '操作员', roleTag: 'Operator', time: '2023-11-15 11:05:48', color: 'green' },
  ];

  const logs = [
    { time: '11:02:14', user: '管理员', action: '更新了 API 密钥配置: ', meta: 'PROD_KEY_01', type: '配置变更', color: 'blue' },
    { time: '10:45:52', user: '李华', action: '导出年度审计报表 (PDF 格式)', meta: '', type: '数据读取', color: 'yellow' },
    { time: '09:12:33', user: '系统', action: '自动完成数据库增量备份', meta: '', type: '系统任务', color: 'green' },
    { time: '08:05:10', user: '王小波', action: '修改了批次 #40202310 的识别置信度阈值', meta: '', type: '策略调整', color: 'blue' },
  ];

  return (
    <div className="p-8 space-y-6 max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: '活跃 API 密钥', val: '12 / 20', icon: 'vpn_key', color: 'blue' },
          { label: '今日登录失败次数', val: '0', icon: 'gpp_good', color: 'green' },
          { label: '当前部署模式', val: '私有化本地部署', icon: 'dns', color: 'orange' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-border-soft shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{item.label}</p>
            <div className="flex items-center justify-between">
              <span className={`text-${item.val.length > 10 ? 'lg' : '2xl'} font-black text-slate-900 tracking-tight`}>{item.val}</span>
              <div className={`p-2 bg-${item.color}-50 text-${item.color}-600 rounded-xl`}>
                <span className="material-symbols-outlined text-2xl">{item.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Account Security Card */}
      <div className="bg-white rounded-2xl border border-border-soft shadow-sm p-8 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="size-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center border border-blue-100">
            <span className="material-symbols-outlined text-3xl">security</span>
          </div>
          <div>
             <h3 className="text-lg font-black text-slate-900 tracking-tight">账户安全设置</h3>
             <p className="text-sm text-slate-500 font-medium">定期修改密码有助于保障您的个人数据安全</p>
          </div>
        </div>
        <button 
          onClick={() => setIsChangePassModalOpen(true)}
          className="px-8 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black hover:bg-slate-50 transition-all shadow-sm active:scale-95 uppercase tracking-widest"
        >
          修改登录密码
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-border-soft shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-border-soft flex items-center justify-between bg-slate-50/50">
          <h3 className="font-black text-slate-900 tracking-tight">用户权限管理</h3>
          <button 
            onClick={() => setIsAddUserModalOpen(true)}
            className="px-5 py-2.5 bg-primary text-white text-xs font-black rounded-xl hover:bg-blue-600 transition-all flex items-center gap-2 shadow-lg shadow-primary/20 active:scale-95 uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-lg">person_add</span>
            添加系统用户
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100/50 border-b border-border-soft">
              <tr className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-8 py-4">用户名</th>
                <th className="px-8 py-4">角色</th>
                <th className="px-8 py-4">最后登录时间</th>
                <th className="px-8 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-5 flex items-center gap-4">
                    <div className="size-10 rounded-full border-2 border-slate-100 p-0.5 overflow-hidden shadow-sm transition-transform group-hover:scale-110">
                       <img src={`https://picsum.photos/id/${i+50}/100/100`} alt="" className="size-full rounded-full" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-slate-900">{user.name}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{user.email}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 bg-${user.color}-50 text-${user.color}-700 text-[10px] font-black rounded-full border border-${user.color}-100 uppercase tracking-widest`}>
                      {user.role} ({user.roleTag})
                    </span>
                  </td>
                  <td className="px-8 py-5 text-xs text-slate-500 font-medium">{user.time}</td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-slate-400 hover:text-primary transition-colors p-2 rounded-lg hover:bg-white"><span className="material-symbols-outlined">edit</span></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border-soft shadow-sm overflow-hidden mb-10">
        <div className="px-6 py-4 border-b border-border-soft bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-slate-400 text-xl">history</span>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">关键操作审计日志</h3>
          </div>
          <button className="text-[10px] text-primary font-black uppercase tracking-widest hover:underline">查看完整日志中心</button>
        </div>
        <div className="divide-y divide-slate-100 font-medium">
          {logs.map((log, i) => (
            <div key={i} className="px-8 py-4 flex items-center justify-between text-xs hover:bg-slate-50/80 transition-colors">
              <div className="flex items-center gap-6">
                <span className="text-slate-400 font-black tracking-widest">{log.time}</span>
                <span className="font-black text-slate-700 min-w-[60px]">{log.user}</span>
                <span className="text-slate-500">
                  {log.action}
                  {log.meta && <code className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-900 ml-1">{log.meta}</code>}
                </span>
              </div>
              <span className={`px-2 py-0.5 bg-${log.color}-50 text-${log.color}-700 rounded text-[10px] font-black border border-${log.color}-100 uppercase tracking-widest`}>
                {log.type}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <footer className="h-16 border-t border-border-soft px-6 flex items-center justify-between bg-white/50 backdrop-blur-sm rounded-t-3xl shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">安全审计状态:</span>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              <span className="text-[11px] text-slate-600 font-black">端到端加密 & 2FA 已启用</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-[10px] text-slate-400 font-black italic uppercase tracking-widest">Env: Production Cluster 10.0.4.15</p>
          <div className="h-4 w-px bg-slate-200"></div>
          <button className="flex items-center gap-2 text-primary text-sm font-black hover:text-blue-700 transition-colors uppercase tracking-widest">
            <span className="material-symbols-outlined text-lg">download</span>
            导出审计报告
          </button>
        </div>
      </footer>

      {isAddUserModalOpen && (
        <AddUserModal 
          onClose={() => setIsAddUserModalOpen(false)}
          onSave={() => setIsAddUserModalOpen(false)}
        />
      )}

      {isChangePassModalOpen && (
        <ChangePasswordModal 
          onClose={() => setIsChangePassModalOpen(false)}
          onSuccess={() => setIsChangePassModalOpen(false)}
        />
      )}
    </div>
  );
};

export default SystemSettings;
