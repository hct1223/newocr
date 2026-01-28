
import React from 'react';
import AuthLayout from '../../components/AuthLayout';

interface LogoutSuccessPageProps {
  onLogin: () => void;
}

const LogoutSuccessPage: React.FC<LogoutSuccessPageProps> = ({ onLogin }) => {
  return (
    <AuthLayout title="退出成功" subtitle="您已安全退出管理后台">
      <div className="space-y-10 text-center py-6">
        <div className="relative inline-block">
          <div className="size-24 bg-slate-900 text-white rounded-[32px] flex items-center justify-center shadow-2xl relative z-10">
            <span className="material-symbols-outlined text-5xl">logout</span>
          </div>
          <div className="absolute -inset-4 bg-slate-100 rounded-[40px] animate-pulse -z-0"></div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xl font-black text-slate-900">感谢您的使用</h4>
          <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-xs mx-auto">
            为了确保您的账号安全，我们已清除了当前会话缓存。如需重新管理文档，请重新登录。
          </p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={onLogin}
            className="w-full py-5 bg-primary text-white rounded-[24px] text-xs font-black shadow-xl shadow-primary/30 hover:bg-blue-600 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-[0.2em]"
          >
            重新进入工作区
            <span className="material-symbols-outlined text-lg">login</span>
          </button>
          
          <div className="flex items-center gap-2 justify-center text-[10px] text-slate-300 font-black uppercase tracking-widest">
            <span className="size-1.5 bg-slate-200 rounded-full"></span>
            Session Securely Terminated
            <span className="size-1.5 bg-slate-200 rounded-full"></span>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default LogoutSuccessPage;
