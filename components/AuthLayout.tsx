
import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen w-full flex bg-white overflow-hidden">
      {/* Left: Interactive Branding & Illustration */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none chart-grid"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full -ml-48 -mb-48"></div>
        
        <div className="relative z-10 w-full max-w-lg space-y-12">
          <div className="flex items-center gap-4">
            <div className="bg-primary size-14 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-primary/40">
              <span className="material-symbols-outlined text-4xl font-bold">visibility</span>
            </div>
            <h1 className="text-white text-3xl font-black tracking-tight">智识OCR</h1>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-5xl font-black text-white leading-tight">
              释放文档中的<br />
              <span className="text-primary italic underline decoration-blue-500/30">数据潜能</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed font-medium">
              智识OCR 为企业提供一站式、高性能的文档 AI 解决方案。从自动分类到复杂结构化提取，助力数字化转型每一个环节。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-10">
             <div className="space-y-2">
                <p className="text-3xl font-black text-white">99.9%</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">服务可用性保障</p>
             </div>
             <div className="space-y-2">
                <p className="text-3xl font-black text-white">10M+</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">月处理文档峰值</p>
             </div>
          </div>
        </div>

        {/* Floating Element Mock */}
        <div className="absolute bottom-20 right-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-1000">
           <div className="flex items-center gap-3">
              <div className="size-10 bg-green-500/20 rounded-xl flex items-center justify-center text-green-400">
                 <span className="material-symbols-outlined">verified</span>
              </div>
              <div>
                <p className="text-white text-xs font-black">AI 识别引擎已就绪</p>
                <p className="text-slate-500 text-[9px] uppercase font-bold tracking-widest mt-0.5">Systems Healthy</p>
              </div>
           </div>
        </div>
      </div>

      {/* Right: Auth Content Area */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 sm:p-20 bg-slate-50/50">
        <div className="w-full max-w-md space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="space-y-3">
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{title}</h3>
            <p className="text-slate-400 font-medium">{subtitle}</p>
          </div>
          
          <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden">
             {children}
          </div>

          <div className="text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
              © 2026 ZHISHI AI CLOUD • 企业级文档处理平台
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
