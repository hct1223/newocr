
import React, { useState } from 'react';
import AuthLayout from '../../components/AuthLayout';

interface RegisterPageProps {
  onBackToLogin: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onBackToLogin }) => {
  const [step, setStep] = useState(1);

  return (
    <AuthLayout title="创建新账号" subtitle="开启您的智能文档处理之旅">
      <div className="space-y-8">
        {step === 1 ? (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">企业全称</label>
              <input className="w-full bg-slate-50 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all" placeholder="例如: 智识全球科技服务有限公司" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">所属行业</label>
              <select className="w-full bg-slate-50 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 appearance-none">
                <option>财务与会计服务</option>
                <option>法律与合规咨询</option>
                <option>物流与供应链</option>
                <option>政府与公共事务</option>
              </select>
            </div>
            <button onClick={() => setStep(2)} className="w-full py-5 bg-slate-900 text-white rounded-[24px] text-xs font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
              下一步: 配置管理员账号
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">管理员邮箱</label>
              <input className="w-full bg-slate-50 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20" placeholder="admin@yourcompany.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">设置密码</label>
              <input type="password" className="w-full bg-slate-50 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20" placeholder="需包含字母、数字及特殊符号" />
            </div>
            <div className="flex items-start gap-3 px-1">
              <input type="checkbox" id="terms" className="rounded border-slate-200 text-primary focus:ring-primary/20 size-5 mt-0.5" />
              <label htmlFor="terms" className="text-[10px] font-bold text-slate-500 leading-relaxed">
                我已阅读并同意 <span className="text-primary underline cursor-pointer">《智识OCR 平台服务协议》</span> 与 <span className="text-primary underline cursor-pointer">《隐私政策》</span>。
              </label>
            </div>
            <button onClick={onBackToLogin} className="w-full py-5 bg-primary text-white rounded-[24px] text-xs font-black shadow-xl shadow-primary/30 hover:bg-blue-600 transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
              完成注册并返回登录
              <span className="material-symbols-outlined text-lg">check_circle</span>
            </button>
            <button onClick={() => setStep(1)} className="w-full text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors">返回修改企业信息</button>
          </div>
        )}

        <div className="pt-4 text-center border-t border-slate-50">
          <button onClick={onBackToLogin} className="text-xs font-bold text-slate-400 hover:text-primary transition-colors">
            已有账号? <span className="font-black">返回登录</span>
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
