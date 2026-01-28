
import React, { useState } from 'react';

interface ChangePasswordModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ onClose, onSuccess }) => {
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess?.();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="size-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-100">
                <span className="material-symbols-outlined text-2xl font-bold">lock_reset</span>
             </div>
             <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">修改登录密码</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Change Account Password</p>
             </div>
          </div>
          <button onClick={onClose} className="size-10 flex items-center justify-center text-slate-300 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-50">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          <div className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">当前密码</label>
            <input 
              type="password"
              required
              value={oldPass}
              onChange={(e) => setOldPass(e.target.value)}
              className="w-full bg-slate-50 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all"
              placeholder="请输入当前使用的密码"
            />
          </div>

          <div className="h-px bg-slate-50"></div>

          <div className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">新密码</label>
            <input 
              type="password"
              required
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full bg-slate-50 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 focus:border-primary transition-all"
              placeholder="最少 8 位字符"
            />
            <div className="flex gap-1.5 px-1 pt-1">
               {[1, 2, 3, 4].map(i => (
                 <div key={i} className={`h-1 flex-1 rounded-full ${newPass.length > i * 2 ? 'bg-green-500' : 'bg-slate-100'}`}></div>
               ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">确认新密码</label>
            <input 
              type="password"
              required
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              className={`w-full bg-slate-50 border rounded-2xl px-6 py-4 text-sm font-bold focus:ring-primary/20 transition-all ${confirmPass && confirmPass !== newPass ? 'border-red-400 text-red-500' : 'border-slate-100 text-slate-900'}`}
              placeholder="请再次输入新密码"
            />
          </div>

          <div className="pt-4 flex gap-4">
             <button type="button" onClick={onClose} className="flex-1 py-4 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">取消</button>
             <button type="submit" className="flex-1 py-4 bg-slate-900 text-white rounded-2xl text-xs font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95 uppercase tracking-widest">保存新密码</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
