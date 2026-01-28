
import React, { useState, useRef, useEffect, useMemo } from 'react';

interface KGNode {
  id: string;
  name: string;
  type: string;
  x: number;
  y: number;
  icon: string;
  color: string;
  properties: string;
}

interface KGLink {
  id: string;
  source: string;
  target: string;
  type: string;
}

interface KnowledgeGraphDetailProps {
  graphName: string;
  onBack: () => void;
}

const KnowledgeGraphDetail: React.FC<KnowledgeGraphDetailProps> = ({ graphName, onBack }) => {
  const [activeTab, setActiveTab] = useState('entity');
  
  // 画布状态
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 }); // 实时记录鼠标在画布中的物理坐标

  // 节点与连线数据
  const [nodes, setNodes] = useState<KGNode[]>([
    { id: 'n1', name: '北京智能物联科技有限公司', type: '公司/组织', properties: '统一社会代码: 9111...', icon: 'apartment', color: 'blue', x: 400, y: 300 },
    { id: 'n2', name: '张明德', type: '自然人', properties: '职位: 执行董事, 股份: 45%', icon: 'person', color: 'emerald', x: 200, y: 150 },
    { id: 'n3', name: '采购框架协议_2024_01', type: '文档/合约', properties: '金额: 1.2M, 状态: 已签署', icon: 'description', color: 'indigo', x: 600, y: 150 },
    { id: 'n4', name: '上海宏达精密设备', type: '公司/组织', properties: '主要供应商, 关联度: 高', icon: 'business', color: 'orange', x: 600, y: 450 },
  ]);

  const [links, setLinks] = useState<KGLink[]>([
    { id: 'l1', source: 'n2', target: 'n1', type: '法人代表' },
    { id: 'l2', source: 'n1', target: 'n3', type: '签署主体' },
    { id: 'l4', source: 'n4', target: 'n3', type: '供应商' },
  ]);

  // 交互状态
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [linkingSourceId, setLinkingSourceId] = useState<string | null>(null);
  const [isLinkingMode, setIsLinkingMode] = useState(false);
  const [showAddNodeModal, setShowAddNodeModal] = useState(false);
  const [draftNode, setDraftNode] = useState<Partial<KGNode> | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // 辅助函数：获取鼠标在画布中的逻辑坐标（考虑缩放和平移）
  const getCanvasCoords = (e: React.MouseEvent | MouseEvent) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left - offset.x) / zoom,
      y: (e.clientY - rect.top - offset.y) / zoom,
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const nodeId = target.closest('[data-node-id]')?.getAttribute('data-node-id');

    if (nodeId) {
      if (isLinkingMode) {
        if (!linkingSourceId) {
          setLinkingSourceId(nodeId);
        } else if (linkingSourceId !== nodeId) {
          // 创建新连线并允许编辑文本
          const relationType = prompt('请输入关系名称（如：合作、持股、签署）', '关联');
          if (relationType !== null) {
            const newLink: KGLink = {
              id: `l${Date.now()}`,
              source: linkingSourceId,
              target: nodeId,
              type: relationType || '关联'
            };
            setLinks([...links, newLink]);
          }
          setLinkingSourceId(null);
          setIsLinkingMode(false);
        }
      } else {
        setDraggingNodeId(nodeId);
        setSelectedNodeId(nodeId);
        const coords = getCanvasCoords(e);
        const node = nodes.find(n => n.id === nodeId);
        if (node) {
          setDragStart({ x: coords.x - node.x, y: coords.y - node.y });
        }
      }
      e.stopPropagation();
      return;
    }

    // 点击空白处
    setIsPanning(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    setSelectedNodeId(null);
    setLinkingSourceId(null);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // 始终记录鼠标当前的逻辑坐标，用于连线预览
      const coords = getCanvasCoords(e);
      setMousePos(coords);

      if (draggingNodeId) {
        setNodes(prev => prev.map(n => 
          n.id === draggingNodeId ? { ...n, x: coords.x - dragStart.x, y: coords.y - dragStart.y } : n
        ));
      } else if (isPanning) {
        setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
      }
    };

    const handleMouseUp = () => {
      setDraggingNodeId(null);
      setIsPanning(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingNodeId, isPanning, dragStart, zoom, offset]);

  const selectedNode = useMemo(() => nodes.find(n => n.id === selectedNodeId), [nodes, selectedNodeId]);

  // 编辑已有连线文本
  const handleEditLinkType = (linkId: string, currentType: string) => {
    const newType = prompt('修改关系名称', currentType);
    if (newType !== null && newType !== currentType) {
      setLinks(prev => prev.map(l => l.id === linkId ? { ...l, type: newType } : l));
    }
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in duration-500 overflow-hidden">
      {/* Header */}
      <div className="px-8 py-4 border-b border-slate-100 flex items-center justify-between shrink-0 bg-white shadow-sm relative z-20">
        <div className="flex items-center gap-4 text-[13px] font-bold text-slate-400">
          <button 
            onClick={onBack} 
            className="group flex items-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all text-slate-900 ring-1 ring-slate-200"
          >
             <span className="material-symbols-outlined text-xl transition-transform group-hover:-translate-x-1">arrow_back</span>
             <span className="font-black">返回列表</span>
          </button>
          <span className="text-slate-200">/</span>
          <span className="text-slate-900 font-black">{graphName}</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              // 计算当前画布可视区域的中心点（逻辑坐标）并打开创建对话框
              const rect = containerRef.current?.getBoundingClientRect();
              const centerX = rect ? (rect.width / 2 - offset.x) / zoom : 400;
              const centerY = rect ? (rect.height / 2 - offset.y) / zoom : 300;
              setDraftNode({
                name: '',
                type: '自定义实体',
                properties: '',
                icon: 'category',
                color: 'blue',
                x: centerX,
                y: centerY,
              });
              setShowAddNodeModal(true);
            }}
            className="px-5 py-2.5 bg-primary/10 text-primary border border-primary/20 rounded-xl text-xs font-black hover:bg-primary hover:text-white transition-all flex items-center gap-2 uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-lg">person_add</span>
            添加实体
          </button>
          <button 
            onClick={() => {
              setIsLinkingMode(!isLinkingMode);
              setLinkingSourceId(null);
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 uppercase tracking-widest ${
              isLinkingMode ? 'bg-amber-500 text-white shadow-lg ring-4 ring-amber-500/20' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-lg">{isLinkingMode ? 'link_off' : 'share'}</span>
            {isLinkingMode ? '退出连线模式' : '进入连线模式'}
          </button>
          <button className="px-8 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center gap-2 uppercase tracking-widest">
            <span className="material-symbols-outlined text-lg">save</span>
            保存更改
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Visualization Workspace */}
        <div 
          ref={containerRef}
          onMouseDown={handleMouseDown}
          className={`flex-1 bg-slate-50/50 relative overflow-hidden select-none ${isPanning ? 'cursor-grabbing' : isLinkingMode ? 'cursor-crosshair' : 'cursor-default'}`}
        >
           <div className="absolute inset-0 chart-grid opacity-20 pointer-events-none"></div>
           
           <div 
             className="absolute inset-0 transition-transform duration-75 ease-out origin-top-left"
             style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}
           >
              {/* SVG Links Layer */}
              <svg className="absolute inset-0 w-[10000px] h-[10000px] pointer-events-none overflow-visible">
                {links.map((link) => {
                  const sourceNode = nodes.find(n => n.id === link.source);
                  const targetNode = nodes.find(n => n.id === link.target);
                  if (!sourceNode || !targetNode) return null;
                  
                  const midX = (sourceNode.x + targetNode.x) / 2;
                  const midY = (sourceNode.y + targetNode.y) / 2;

                  return (
                    <g key={link.id} className="group/link pointer-events-auto cursor-pointer">
                        <line 
                        x1={sourceNode.x} y1={sourceNode.y} 
                        x2={targetNode.x} y2={targetNode.y} 
                        stroke="#cbd5e1" strokeWidth="2"
                        className="group-hover/link:stroke-primary group-hover/link:stroke-[3px] transition-all"
                      />
                      <g onClick={(e) => { e.stopPropagation(); handleEditLinkType(link.id, link.type); }}>
                        <rect 
                          x={midX - 30} 
                          y={midY - 12} 
                          width="60" height="24" rx="12" fill="white" 
                          stroke="#f1f5f9" className="shadow-sm group-hover/link:stroke-primary transition-all"
                        />
                        <text 
                          x={midX} 
                          y={midY + 4} 
                          fontSize="9" fontWeight="900" textAnchor="middle" fill="#64748b"
                          className="group-hover/link:fill-primary"
                        >
                          {link.type}
                        </text>
                      </g>
                    </g>
                  );
                })}
                
                {/* 连线过程中的预览线 */}
                {linkingSourceId && (
                  <line 
                    x1={nodes.find(n => n.id === linkingSourceId)?.x} 
                    y1={nodes.find(n => n.id === linkingSourceId)?.y}
                    x2={mousePos.x} 
                    y2={mousePos.y}
                    stroke="#3b82f6" strokeWidth="2" strokeDasharray="8,5"
                    className="animate-[dash_1s_linear_infinite]"
                  />
                )}
              </svg>

              {/* Nodes Layer */}
              {nodes.map((node) => (
                <div 
                  key={node.id}
                  data-node-id={node.id}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing transition-shadow ${
                    selectedNodeId === node.id ? 'z-50' : 'z-10'
                  }`}
                  style={{ left: node.x, top: node.y }}
                  onDoubleClick={(e) => { e.stopPropagation(); setDraftNode({ ...node }); setShowAddNodeModal(true); }}
                >
                  <div className={`
                    size-20 rounded-[28px] bg-white border-2 flex flex-col items-center justify-center shadow-lg transition-all
                    ${selectedNodeId === node.id ? 'border-primary ring-8 ring-primary/10 scale-110' : 'border-slate-100 hover:border-primary/40'}
                    ${linkingSourceId === node.id ? 'border-amber-500 animate-pulse' : ''}
                    ${isLinkingMode && linkingSourceId !== node.id ? 'hover:border-amber-400 hover:scale-105' : ''}
                  `}>
                    <div className={`size-10 rounded-2xl bg-${node.color}-50 text-${node.color}-600 flex items-center justify-center mb-1`}>
                      <span className="material-symbols-outlined text-2xl">{node.icon}</span>
                    </div>
                    <span className="text-[9px] font-black text-slate-900 truncate w-16 text-center px-1">{node.name}</span>
                    
                    {isLinkingMode && (
                      <div className={`absolute -top-1 -right-1 size-5 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white transition-colors ${linkingSourceId === node.id ? 'bg-amber-500' : 'bg-slate-300 group-hover:bg-amber-400'}`}>
                        <span className="material-symbols-outlined text-[12px] font-black">{linkingSourceId === node.id ? 'check' : 'add'}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
           </div>

           {/* Viewport Control Panel */}
           <div className="absolute left-8 bottom-8 flex flex-col gap-4">
              {isLinkingMode && (
                <div className="bg-amber-50 border border-amber-200 px-6 py-4 rounded-3xl shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
                  <div className="flex items-center gap-4">
                     <div className="size-10 bg-amber-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                        <span className="material-symbols-outlined">share</span>
                     </div>
                     <div>
                        <p className="text-[11px] font-black text-amber-900 uppercase tracking-widest leading-tight">
                          {!linkingSourceId ? '第一步：请选择一个起始实体' : '第二步：请选择一个目标实体'}
                        </p>
                        <p className="text-[10px] text-amber-700 font-medium mt-0.5">选择完成后将进入关系命名</p>
                     </div>
                  </div>
                </div>
              )}
              <div className="bg-white/80 backdrop-blur p-4 rounded-[32px] border border-slate-100 shadow-xl space-y-3">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">操作控制</p>
                 <div className="flex gap-2">
                    <button onClick={() => setZoom(z => Math.min(z + 0.1, 2))} className="size-11 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-sm"><span className="material-symbols-outlined">zoom_in</span></button>
                    <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.5))} className="size-11 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-sm"><span className="material-symbols-outlined">zoom_out</span></button>
                    <button onClick={() => { setZoom(1); setOffset({x:0, y:0}); }} className="size-11 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-sm"><span className="material-symbols-outlined">center_focus_weak</span></button>
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Info Panel */}
        <aside className="w-[480px] border-l border-slate-100 flex flex-col bg-white overflow-hidden shadow-2xl z-30">
           <div className="flex items-center px-6 border-b border-slate-50 shrink-0 bg-slate-50/30">
            {['entity', 'relation'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-5 text-xs font-black transition-all relative uppercase tracking-widest ${
                  activeTab === tab ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab === 'entity' ? '实体属性' : '关系列表'}
                {activeTab === tab && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.4)]"></div>}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
             {activeTab === 'entity' && (
               <div className="space-y-8 animate-in fade-in duration-300">
                  {selectedNode ? (
                    <>
                      <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-5">
                           <div className={`size-16 rounded-[22px] bg-${selectedNode.color}-50 text-${selectedNode.color}-600 flex items-center justify-center shadow-sm`}>
                              <span className="material-symbols-outlined text-3xl">{selectedNode.icon}</span>
                           </div>
                           <div className="flex-1">
                              <input 
                                className="text-xl font-black text-slate-900 bg-transparent border-none focus:ring-0 w-full p-0"
                                value={selectedNode.name}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setNodes(nodes.map(n => n.id === selectedNode.id ? { ...n, name: val } : n));
                                }}
                              />
                              <div className="flex gap-2 mt-1">
                                <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">{selectedNode.type}</span>
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">ID: {selectedNode.id}</span>
                              </div>
                           </div>
                        </div>
                        <div className="h-px bg-slate-100"></div>
                        <div className="space-y-4">
                           <div className="flex items-center justify-between">
                              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">属性信息 (Properties)</p>
                              <button className="text-[10px] font-black text-primary hover:underline">+ 新增字段</button>
                           </div>
                           <textarea 
                             className="w-full bg-slate-50 border-none rounded-2xl p-4 text-xs font-medium text-slate-600 leading-relaxed min-h-[120px] focus:ring-primary/20"
                             value={selectedNode.properties}
                             onChange={(e) => {
                               const val = e.target.value;
                               setNodes(nodes.map(n => n.id === selectedNode.id ? { ...n, properties: val } : n));
                             }}
                           />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">关联拓扑分析</h4>
                        <div className="space-y-3">
                           {links.filter(l => l.source === selectedNode.id || l.target === selectedNode.id).map(l => {
                             const target = nodes.find(n => n.id === (l.source === selectedNode.id ? l.target : l.source));
                             return (
                               <div key={l.id} className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center justify-between hover:border-primary/20 transition-all shadow-sm">
                                  <div className="flex items-center gap-3">
                                     <div className={`size-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400`}>
                                        <span className="material-symbols-outlined text-lg">{target?.icon}</span>
                                     </div>
                                     <div>
                                        <p className="text-xs font-black text-slate-700">{target?.name}</p>
                                        <p className="text-[9px] text-slate-400 font-bold uppercase">{l.source === selectedNode.id ? 'OUTGOING' : 'INCOMING'}</p>
                                     </div>
                                  </div>
                                  <button 
                                    onClick={() => handleEditLinkType(l.id, l.type)}
                                    className="px-2 py-1 bg-slate-50 hover:bg-primary/10 hover:text-primary rounded-lg text-[9px] font-black text-slate-500 border border-slate-100 transition-all"
                                  >
                                    {l.type}
                                  </button>
                               </div>
                             );
                           })}
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => {
                           if(confirm('确定删除该实体吗？这会同时移除所有相关的连线。')) {
                             setNodes(nodes.filter(n => n.id !== selectedNodeId));
                             setLinks(links.filter(l => l.source !== selectedNodeId && l.target !== selectedNodeId));
                             setSelectedNodeId(null);
                           }
                        }}
                        className="w-full py-4 text-xs font-black text-red-400 border-2 border-dashed border-red-100 rounded-3xl hover:bg-red-50 transition-all uppercase tracking-widest"
                      >
                         删除选中的实体节点
                      </button>
                    </>
                  ) : (
                    <div className="py-24 flex flex-col items-center justify-center text-center space-y-6">
                       <div className="size-28 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                          <span className="material-symbols-outlined text-6xl">insights</span>
                       </div>
                       <div className="space-y-2">
                          <p className="text-sm font-black text-slate-900">图谱工作区就绪</p>
                          <p className="text-xs text-slate-400 max-w-[280px]">点击画布上的任意实体查看详细属性，或者使用顶部的“连线模式”构建实体间的逻辑关联。</p>
                       </div>
                    </div>
                  )}
               </div>
             )}

             {activeTab === 'relation' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                   <div className="flex items-center justify-between px-1">
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">全量关联矩阵 ({links.length})</h3>
                      <button 
                        onClick={() => setIsLinkingMode(true)}
                        className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline"
                      >
                        + 快速建连
                      </button>
                   </div>
                   <div className="space-y-4">
                      {links.map((r) => (
                        <div key={r.id} className="p-6 bg-white border border-slate-100 rounded-[32px] shadow-sm hover:shadow-md transition-all group">
                           <div className="flex items-center justify-between mb-5">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black text-slate-300 uppercase">关系编号: {r.id}</span>
                              </div>
                              <button 
                                onClick={() => { if(confirm('删除此关联吗？')) setLinks(links.filter(l => l.id !== r.id)) }}
                                className="size-8 rounded-full flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                              >
                                <span className="material-symbols-outlined text-lg">close</span>
                              </button>
                           </div>
                           <div className="flex items-center gap-3">
                              <div className="flex-1 min-w-0">
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">源节点</p>
                                 <p className="text-xs font-black text-slate-800 truncate">{nodes.find(n => n.id === r.source)?.name}</p>
                              </div>
                              <div className="flex flex-col items-center px-4 shrink-0">
                                 <input 
                                   className="text-[10px] font-black text-primary text-center bg-blue-50 border border-blue-100 rounded-xl py-1.5 w-24 focus:ring-primary/20 transition-all" 
                                   value={r.type}
                                   onChange={(e) => {
                                      const val = e.target.value;
                                      setLinks(links.map(l => l.id === r.id ? { ...l, type: val } : l));
                                   }}
                                 />
                                 <div className="w-16 h-px bg-slate-100 mt-2 relative">
                                    <div className="absolute -right-1 -top-0.5 size-1.5 bg-slate-300 rounded-full"></div>
                                 </div>
                              </div>
                              <div className="flex-1 min-w-0 text-right">
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">目标节点</p>
                                 <p className="text-xs font-black text-slate-800 truncate">{nodes.find(n => n.id === r.target)?.name}</p>
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             )}
          </div>
          
          <div className="p-8 border-t border-slate-50 bg-slate-50/30 flex flex-col gap-4">
             <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                <span>实时运算引擎: ZHISHI-KG-V1</span>
                <span className="flex items-center gap-1.5 text-green-500">
                   <span className="size-1.5 bg-green-500 rounded-full animate-pulse"></span>
                   SYNCED
                </span>
             </div>
             <button 
               onClick={() => {
                  const centerX = 500;
                  const centerY = 400;
                  const radius = 250;
                  setNodes(nodes.map((n, i) => ({
                    ...n,
                    x: centerX + radius * Math.cos((2 * Math.PI * i) / nodes.length),
                    y: centerY + radius * Math.sin((2 * Math.PI * i) / nodes.length),
                  })));
               }}
               className="w-full py-4 bg-slate-900 text-white rounded-2xl text-xs font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-3 uppercase tracking-widest"
             >
               <span className="material-symbols-outlined text-xl">auto_fix</span>
               执行力导向布局规整
             </button>
          </div>
        </aside>
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
      {/* Add Node Modal */}
      {showAddNodeModal && draftNode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => { setShowAddNodeModal(false); setDraftNode(null); }} />
          <div className="relative w-[520px] bg-white rounded-2xl shadow-2xl p-6 z-10">
            <h3 className="text-lg font-black mb-4">添加节点 - 自定义实体</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">名称</label>
                <input className="w-full mt-2 p-3 border rounded-xl" value={draftNode.name || ''} onChange={(e) => setDraftNode({ ...draftNode, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">图标 (material)</label>
                  <input className="w-full mt-2 p-3 border rounded-xl" value={draftNode.icon || ''} onChange={(e) => setDraftNode({ ...draftNode, icon: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">颜色</label>
                  <select className="w-full mt-2 p-3 border rounded-xl" value={draftNode.color || 'blue'} onChange={(e) => setDraftNode({ ...draftNode, color: e.target.value })}>
                    <option value="blue">Blue</option>
                    <option value="emerald">Emerald</option>
                    <option value="indigo">Indigo</option>
                    <option value="orange">Orange</option>
                    <option value="rose">Rose</option>
                    <option value="slate">Slate</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">类型</label>
                  <input className="w-full mt-2 p-3 border rounded-xl" value={draftNode.type || ''} onChange={(e) => setDraftNode({ ...draftNode, type: e.target.value })} />
                </div>
              </div>

              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">属性描述</label>
                <textarea className="w-full mt-2 p-3 border rounded-xl min-h-[100px]" value={draftNode.properties || ''} onChange={(e) => setDraftNode({ ...draftNode, properties: e.target.value })} />
              </div>

              <div className="flex items-center gap-4">
                <div className={`size-14 rounded-xl bg-${draftNode.color}-50 text-${draftNode.color}-600 flex items-center justify-center shadow-sm`}> 
                  <span className="material-symbols-outlined text-3xl">{draftNode.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-black">位置</p>
                  <p className="text-xs text-slate-400">x: {Math.round(draftNode.x || 0)}, y: {Math.round(draftNode.y || 0)}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-6">
              <button className="px-4 py-2 rounded-xl border" onClick={() => { setShowAddNodeModal(false); setDraftNode(null); }}>取消</button>
              <button className="px-4 py-2 rounded-xl bg-primary text-white font-black" onClick={() => {
                const name = draftNode.name?.trim();
                if (!name) { alert('请输入实体名称'); return; }
                const newNode: KGNode = {
                  id: `n${Date.now()}`,
                  name: draftNode.name || '新实体',
                  type: draftNode.type || '自定义实体',
                  properties: draftNode.properties || '手动添加',
                  icon: draftNode.icon || 'category',
                  color: draftNode.color || 'blue',
                  x: draftNode.x || 0,
                  y: draftNode.y || 0,
                };
                setNodes(prev => [...prev, newNode]);
                setSelectedNodeId(newNode.id);
                setShowAddNodeModal(false);
                setDraftNode(null);
              }}>创建并选择</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeGraphDetail;
