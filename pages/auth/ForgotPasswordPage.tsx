
import React, { useState } from 'react';
import AuthLayout from '../../components/AuthLayout';

interface ForgotPasswordPageProps {
  onBackToLogin: () => void;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onBackToLogin }) => {
  const [isSent, setIsSent] = useState(false);

  return (
    <AuthLayout title="找回密码" subtitle="系统将通过邮箱协助您重置安全访问密码">
      <div className="space-y-8">
        {!isSent ? (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-start gap-4">
               <span className="material-symbols-outlined text-primary">info</span>
               <p className="text-xs text-slate-600 leading-relaxed font-medium">请输入您注册时使用的企业邮箱地址。我们将向该地址发送一封包含临时重置链接的邮件。</p>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">企业邮箱地址</label>
              <input className="w-full bg-slate-50 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20" placeholder="admin@yourcompany.com" />
            </div>
            <button onClick={() => setIsSent(true)} className="w-full py-5 bg-slate-900 text-white rounded-[24px] text-xs font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
              发送重置邮件
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-in zoom-in duration-500 text-center py-4">
             <div className="size-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-xl shadow-green-100">
                <span className="material-symbols-outlined text-4xl font-bold">mark_email_read</span>
             </div>
             <div className="space-y-2">
                <h4 className="text-xl font-black text-slate-900">邮件已发送成功</h4>
                <p className="text-sm text-slate-400 font-medium">重置链接有效期为 10 分钟，请尽快查收并完成操作。如果没有收到，请检查垃圾邮件夹。</p>
             </div>
             <button onClick={onBackToLogin} className="w-full py-5 bg-primary text-white rounded-[24px] text-xs font-black shadow-xl shadow-primary/30 hover:bg-blue-600 transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
               返回登录界面
               <span className="material-symbols-outlined text-lg">arrow_back</span>
             </button>
          </div>
        )}

        <div className="pt-4 text-center border-t border-slate-50">
          <button onClick={onBackToLogin} className="text-xs font-bold text-slate-400 hover:text-primary transition-colors">
            记起密码了? <span className="font-black">直接登录</span>
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
