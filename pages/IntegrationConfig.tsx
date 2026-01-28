
import React, { useState } from 'react';
import AddIntegrationModal from '../components/modals/AddIntegrationModal';

const IntegrationConfig: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const integrations = [
    { name: 'SAP S/4HANA', type: 'ERP 系统', status: 'connected', icon: 'storage', color: 'blue' },
    { name: 'Oracle NetSuite', type: '云端 ERP', status: 'unconfigured', icon: 'cloud_queue', color: 'slate' },
    { name: '金蝶 (Kingdee)', type: '财务云集成', status: 'connected', icon: 'account_balance_wallet', color: 'cyan' },
    { name: '用友 (Yonyou)', type: 'BIP 平台', status: 'unconfigured', icon: 'apartment', color: 'slate' },
    { name: '飞书 (Feishu)', type: '协作与机器人', status: 'connected', icon: 'rocket_launch', color: 'blue' },
    { name: '钉钉 (DingTalk)', type: '办公自动化', status: 'connected', icon: 'quickreply', color: 'blue' },
  ];

  return (
    <div className="p-8 space-y-8 no-scrollbar">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'ERP 系统连接', status: '良好', val: 'SAP ERP', meta: '延迟: 124ms', icon: 'account_balance', color: 'blue' },
          { title: 'CRM 系统连接', status: '良好', val: 'Oracle CRM', meta: '延迟: 89ms', icon: 'group', color: 'orange' },
          { title: 'OA 系统连接', status: '良好', val: '致远 OA', meta: '延迟: 52ms', icon: 'corporate_fare', color: 'purple' },
        ].map((c, i) => (
          <div key={i} className="bg-white border border-border-soft p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{c.title}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${c.status === '良好' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-yellow-50 text-yellow-600 border-yellow-100'}`}>
                {c.status}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className={`p-2.5 rounded-xl bg-${c.color}-50 text-${c.color}-600 border border-${c.color}-100`}>
                <span className="material-symbols-outlined text-2xl">{c.icon}</span>
              </div>
              <div>
                <p className="text-xl font-black text-slate-900 leading-tight">{c.val}</p>
                <p className="text-[11px] text-slate-500 font-medium mt-1">{c.meta}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">第三方集成库</h3>
            <p className="text-sm text-slate-500 font-medium mt-1">管理系统之间的数据同步与流转协议</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            添加新集成
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((item, i) => (
            <div key={i} className={`bg-white border rounded-xl p-6 shadow-sm relative transition-all group ${item.status === 'connected' ? 'border-primary ring-4 ring-primary/5' : 'border-border-soft hover:border-primary/40'}`}>
              <div className="absolute top-4 right-4 flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${item.status === 'connected' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-slate-300'}`}></div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.status === 'connected' ? '已连接' : '未配置'}</span>
              </div>
              <div className="flex items-center gap-4 mb-8">
                <div className={`size-14 rounded-2xl bg-${item.color}-50 flex items-center justify-center border border-${item.color}-100 group-hover:scale-110 transition-transform`}>
                  <span className={`material-symbols-outlined text-${item.color}-600 text-3xl`}>{item.icon}</span>
                </div>
                <div>
                  <h4 className="font-black text-slate-900 leading-tight">{item.name}</h4>
                  <p className="text-[11px] text-slate-500 font-bold mt-1 uppercase tracking-widest">{item.type}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {item.status === 'connected' ? (
                  <>
                    <button className="flex-1 py-2.5 bg-primary/10 text-primary text-xs font-black rounded-xl hover:bg-primary/20 transition-colors uppercase tracking-widest">管理连接</button>
                    <button className="px-3.5 py-2.5 border border-border-soft text-slate-400 hover:text-slate-600 rounded-xl transition-colors">
                      <span className="material-symbols-outlined text-xl">settings</span>
                    </button>
                  </>
                ) : (
                  <button className="w-full py-2.5 bg-slate-50 text-slate-500 text-xs font-black rounded-xl hover:bg-primary hover:text-white transition-all uppercase tracking-widest">立即配置</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-white border border-border-soft rounded-2xl shadow-sm overflow-hidden mb-10">
        <div className="px-8 py-5 border-b border-border-soft flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-2xl">settings_input_component</span>
            </div>
            <div>
              <h3 className="font-black text-slate-900 tracking-tight">SAP S/4HANA 详细同步规则</h3>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Last Sync: 2023-11-05 14:20</p>
            </div>
          </div>
          <button className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-black text-slate-600 hover:bg-white transition-all uppercase tracking-widest">查看完整日志</button>
        </div>
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-black text-slate-400 block mb-2.5 uppercase tracking-widest">API 端点 (Endpoint)</label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 text-slate-400">
                    <span className="material-symbols-outlined text-lg">link</span>
                  </span>
                  <input className="flex-1 border-slate-200 rounded-r-xl text-sm font-bold focus:ring-primary/20 focus:border-primary px-4 py-3" type="text" value="https://api.sap-tenant.com/v1/odata"/>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-800 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">account_tree</span>
                  字段映射逻辑
                </h4>
                <div className="bg-slate-50/80 rounded-2xl border border-slate-100 overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100/50 text-slate-500 font-black uppercase tracking-widest">
                      <tr>
                        <th className="px-6 py-4">OCR 提取字段</th>
                        <th className="px-6 py-4 text-center">映射</th>
                        <th className="px-6 py-4">目标系统字段</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/40 font-bold text-slate-700">
                      {[
                        ['Invoice_No', 'VBRK-VBELN'],
                        ['Total_Amount', 'VBRK-NETWR'],
                        ['Vendor_Name', 'LFA1-NAME1'],
                      ].map(([ocr, sys], i) => (
                        <tr key={i}>
                          <td className="px-6 py-4">{ocr}</td>
                          <td className="px-6 py-4 text-center text-primary"><span className="material-symbols-outlined">double_arrow</span></td>
                          <td className="px-6 py-4 italic text-slate-500">{sys}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-black text-slate-400 block mb-2.5 uppercase tracking-widest">认证方式与密钥</label>
                <div className="space-y-3">
                  <select className="w-full border-slate-200 rounded-xl text-sm font-bold focus:ring-primary/20 py-3 pr-10">
                    <option>OAuth 2.0 (Bearer Token)</option>
                    <option>API Key Auth</option>
                  </select>
                  <div className="relative">
                    <input className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm font-bold py-3 px-4 pr-12" type="password" value="********************************"/>
                    <button className="absolute right-4 top-3 text-slate-400 hover:text-primary"><span className="material-symbols-outlined">visibility</span></button>
                  </div>
                </div>
              </div>
              <div className="p-5 bg-blue-50/30 rounded-2xl border border-blue-100/50">
                 <h4 className="text-xs font-black text-primary uppercase tracking-widest mb-3 flex items-center gap-2">
                   <span className="material-symbols-outlined text-lg">sync</span>
                   自动化同步策略
                 </h4>
                 <p className="text-xs text-slate-600 leading-relaxed font-medium">
                   当前已启用 <span className="font-black text-primary">实时 Webhook 触发</span>。每当批次识别准确率超过 <span className="font-black text-primary">95%</span> 时，系统将自动将结构化数据推送至 SAP BAPI 接口。
                 </p>
                 <div className="mt-4 flex gap-2">
                    <span className="px-2 py-1 bg-white rounded border border-blue-100 text-[10px] font-bold text-blue-500">Retry on Failure (3x)</span>
                    <span className="px-2 py-1 bg-white rounded border border-blue-100 text-[10px] font-bold text-blue-500">Encrypted Tunnel</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-8 py-5 border-t border-border-soft bg-slate-50/50 flex justify-end gap-3">
          <button className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 text-sm font-black rounded-xl hover:shadow-sm transition-all uppercase tracking-widest">重置所有配置</button>
          <button className="px-8 py-2.5 bg-primary text-white text-sm font-black rounded-xl hover:bg-blue-600 shadow-lg shadow-primary/20 transition-all active:scale-95 uppercase tracking-widest">保存并应用设置</button>
        </div>
      </div>

      {isAddModalOpen && (
        <AddIntegrationModal 
          onClose={() => setIsAddModalOpen(false)}
          onSuccess={() => setIsAddModalOpen(false)}
        />
      )}
    </div>
  );
};

export default IntegrationConfig;
