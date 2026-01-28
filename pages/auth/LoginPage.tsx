
import React, { useState } from 'react';
import AuthLayout from '../../components/AuthLayout';

interface LoginPageProps {
  onLogin: () => void;
  onRegister: () => void;
  onForgot: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onRegister, onForgot }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate a brief network delay for better UX feel
    setTimeout(() => {
      onLogin();
      setIsLoading(false);
    }, 800);
  };

  return (
    <AuthLayout title="欢迎回来" subtitle="请登录您的管理账号以访问控制台">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">企业邮箱 / 用户名</label>
          <div className="relative group">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-300 group-focus-within:text-primary transition-colors">mail</span>
            <input 
              type="text"
              required
              disabled={isLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all focus:bg-white disabled:opacity-50"
              placeholder="name@company.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">登录密码</label>
            <button type="button" onClick={onForgot} className="text-[11px] font-black text-primary hover:underline">忘记密码?</button>
          </div>
          <div className="relative group">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-300 group-focus-within:text-primary transition-colors">lock</span>
            <input 
              type={showPass ? 'text' : 'password'}
              required
              disabled={isLoading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-14 pr-14 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all focus:bg-white disabled:opacity-50"
              placeholder="••••••••••••"
            />
            <button 
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">{showPass ? 'visibility_off' : 'visibility'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 px-1">
          <input type="checkbox" id="remember" className="rounded border-slate-200 text-primary focus:ring-primary/20 size-5" />
          <label htmlFor="remember" className="text-xs font-bold text-slate-600 cursor-pointer select-none">保持登录状态 (30天)</label>
        </div>

        <button 
          type="submit"
          disabled={isLoading}
          className={`w-full py-5 bg-primary text-white rounded-[24px] text-sm font-black shadow-xl shadow-primary/30 hover:bg-blue-600 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest ${isLoading ? 'opacity-80 cursor-wait' : ''}`}
        >
          {isLoading ? (
            <>
              正在身份验证...
              <span className="material-symbols-outlined text-xl animate-spin">sync</span>
            </>
          ) : (
            <>
              立即登录控制台
              <span className="material-symbols-outlined text-xl">login</span>
            </>
          )}
        </button>

        <div className="pt-4 text-center">
          <p className="text-xs font-bold text-slate-400">
            还没有账号? <button type="button" onClick={onRegister} className="text-primary hover:underline ml-1">申请试用与注册</button>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
