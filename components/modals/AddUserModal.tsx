
import React, { useState } from 'react';

interface AddUserModalProps {
  onClose: () => void;
  onSave?: (userData: any) => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ onClose, onSave }) => {
  const [passwordMode, setPasswordMode] = useState<'auto' | 'manual'>('auto');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
      <div className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="px-10 py-8 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-2xl">person_add</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">添加系统用户</h2>
              <p className="text-sm text-slate-400 font-medium mt-1">为您的团队成员创建一个新的访问账号</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="size-8 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Form Content */}
        <div className="px-10 pb-10 space-y-8 overflow-y-auto max-h-[70vh] no-scrollbar">
          
          {/* Row 1: Username & Name */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700">用户名 <span className="text-red-500">*</span></label>
              <input 
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                placeholder="英文或数字组合"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700">姓名 <span className="text-red-500">*</span></label>
              <input 
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                placeholder="请输入真实姓名"
              />
            </div>
          </div>

          {/* Row 2: Email */}
          <div className="space-y-2">
            <label className="text-sm font-black text-slate-700">电子邮箱 <span className="text-red-500">*</span></label>
            <input 
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
              placeholder="example@company.com"
            />
          </div>

          {/* Row 3: Dept & Role */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700">所属部门</label>
              <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-primary/20 transition-all text-slate-500">
                <option>请选择部门</option>
                <option>技术部</option>
                <option>财务部</option>
                <option>运营部</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700">系统角色</label>
              <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-primary/20 transition-all">
                <option>审核员</option>
                <option>管理员</option>
                <option>操作员</option>
              </select>
            </div>
          </div>

          {/* Permission Preview Box */}
          <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-2">
             <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-sm font-black">verified_user</span>
                <span className="text-xs font-black uppercase tracking-widest">审核员 权限概览</span>
             </div>
             <p className="text-[11px] leading-relaxed text-slate-500 font-medium">
                该角色拥有对基础业务文档的 <span className="text-primary font-bold underline underline-offset-2">查看、复核、标注</span> 以及 <span className="text-primary font-bold underline underline-offset-2">导出常规报表</span> 的权限。不涉及系统全局配置及敏感财务数据导出。
             </p>
          </div>

          {/* Security & Password Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 tracking-tight">安全与密码设置</h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setPasswordMode('auto')}
                className={`p-4 rounded-2xl border-2 text-left transition-all flex items-start gap-4 ${passwordMode === 'auto' ? 'border-primary bg-primary/5' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <div className={`mt-0.5 size-5 rounded-full border-2 flex items-center justify-center ${passwordMode === 'auto' ? 'border-primary' : 'border-slate-300'}`}>
                  {passwordMode === 'auto' && <div className="size-2.5 bg-primary rounded-full"></div>}
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">系统自动生成</p>
                   <p className="text-[10px] text-slate-400 font-bold mt-0.5 uppercase tracking-widest">密码将发送至用户邮箱</p>
                </div>
              </button>
              <button 
                onClick={() => setPasswordMode('manual')}
                className={`p-4 rounded-2xl border-2 text-left transition-all flex items-start gap-4 ${passwordMode === 'manual' ? 'border-primary bg-primary/5' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <div className={`mt-0.5 size-5 rounded-full border-2 flex items-center justify-center ${passwordMode === 'manual' ? 'border-primary' : 'border-slate-300'}`}>
                  {passwordMode === 'manual' && <div className="size-2.5 bg-primary rounded-full"></div>}
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">手动设置密码</p>
                   <p className="text-[10px] text-slate-400 font-bold mt-0.5 uppercase tracking-widest">立即指定初始密码</p>
                </div>
              </button>
            </div>
            
            <label className="flex items-center gap-3 cursor-pointer group pt-2">
              <input type="checkbox" className="size-5 rounded border-slate-200 text-primary focus:ring-primary" defaultChecked />
              <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">要求用户在首次登录时必须修改密码</span>
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-10 py-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-4">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-black text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-widest"
          >
            取消
          </button>
          <button 
            onClick={() => onSave?.({})}
            className="px-8 py-3 bg-primary text-white rounded-xl text-sm font-black shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all uppercase tracking-widest"
          >
            保存并创建
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddUserModal;
