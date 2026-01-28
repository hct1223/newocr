
import React, { useState, useRef, useEffect, useMemo } from 'react';

type FieldType = 'text' | 'date' | 'amount' | 'id' | 'other';

interface Annotation {
  id: string;
  fieldId: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage
  height: number; // percentage
  isPending?: boolean; // New flag for unconfigured boxes
}

interface ExtractionField {
  id: string;
  label: string;
  internalKey: string;
  type: FieldType;
  value: string;
  status: 'required' | 'editing' | 'empty' | 'normal';
  confidence: string | null;
  isRequired: boolean;
}

interface LabelingWorkspaceProps {
  datasetName: string;
  onBack: () => void;
}

const LabelingWorkspace: React.FC<LabelingWorkspaceProps> = ({ datasetName, onBack }) => {
  // --- View State ---
  const [selectedTool, setSelectedTool] = useState('rect');
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  
  // --- Modal & Editing State ---
  const [isFieldModalOpen, setIsFieldModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<ExtractionField | null>(null);
  const [pendingAnnoId, setPendingAnnoId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  
  // --- Data State ---
  const [fields, setFields] = useState<ExtractionField[]>([
    { id: 'f1', label: '甲方名称', internalKey: 'PARTY_A', type: 'text', value: '北京智能物联科技有限公司', status: 'normal', confidence: '0.99', isRequired: true },
    { id: 'f2', label: '签署日期', internalKey: 'DATE', type: 'date', value: '2023年11月20日', status: 'normal', confidence: '0.98', isRequired: true },
    { id: 'f3', label: '合同总金额', internalKey: 'AMOUNT', type: 'amount', value: '¥ 120,000.00', status: 'normal', confidence: null, isRequired: false },
    { id: 'f4', label: '乙方名称', internalKey: 'PARTY_B', type: 'text', value: '上海科创软件有限公司', status: 'normal', confidence: null, isRequired: false },
  ]);

  const [annotations, setAnnotations] = useState<Annotation[]>([
    { id: 'a1', fieldId: 'f1', x: 10, y: 22, width: 35, height: 9 },
    { id: 'a2', fieldId: 'f2', x: 55, y: 62, width: 25, height: 7 },
  ]);

  // --- History State ---
  const [history, setHistory] = useState<Annotation[][]>([[...annotations]]);
  const [historyStep, setHistoryStep] = useState(0);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDrawingNew, setIsDrawingNew] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialRect, setInitialRect] = useState<Annotation | null>(null);

  // --- Helpers ---
  const pushHistory = (newAnnos: Annotation[]) => {
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push([...newAnnos]);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  };

  const undo = () => {
    if (historyStep > 0) {
      const prevStep = historyStep - 1;
      setHistoryStep(prevStep);
      setAnnotations([...history[prevStep]]);
    }
  };

  const redo = () => {
    if (historyStep < history.length - 1) {
      const nextStep = historyStep + 1;
      setHistoryStep(nextStep);
      setAnnotations([...history[nextStep]]);
    }
  };

  const getMousePos = (e: React.MouseEvent | MouseEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (selectedTool === 'pan') {
      setIsPanning(true);
      setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
      return;
    }

    const pos = getMousePos(e);
    
    if (selectedId) {
      const target = e.target as HTMLElement;
      const handleDir = target.getAttribute('data-handle');
      if (handleDir) {
        setIsResizing(handleDir);
        setDragStart(pos);
        const anno = annotations.find(a => a.id === selectedId);
        if (anno) setInitialRect({ ...anno });
        return;
      }
    }

    const clickedAnno = [...annotations].reverse().find(a => 
      pos.x >= a.x && pos.x <= a.x + a.width &&
      pos.y >= a.y && pos.y <= a.y + a.height
    );

    if (clickedAnno) {
      setSelectedId(clickedAnno.id);
      setIsDragging(true);
      setDragStart(pos);
      setInitialRect({ ...clickedAnno });
      setFields(prev => prev.map(f => ({
        ...f,
        status: f.id === clickedAnno.fieldId ? 'editing' : (f.isRequired && !f.value ? 'empty' : 'normal')
      })));
    } else {
      if (selectedTool === 'rect') {
        const newId = `a${Date.now()}`;
        const newAnno: Annotation = { id: newId, fieldId: '', x: pos.x, y: pos.y, width: 0, height: 0, isPending: true };
        setAnnotations([...annotations, newAnno]);
        setSelectedId(newId);
        setIsDrawingNew(true);
        setIsResizing('se');
        setDragStart(pos);
        setInitialRect(newAnno);
      } else {
        setSelectedId(null);
      }
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isPanning) {
      setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
      return;
    }

    if (!isDragging && !isResizing) return;
    const pos = getMousePos(e);
    const dx = pos.x - dragStart.x;
    const dy = pos.y - dragStart.y;

    setAnnotations(prev => prev.map(a => {
      if (a.id !== selectedId || !initialRect) return a;

      if (isDragging) {
        return {
          ...a,
          x: Math.max(0, Math.min(100 - initialRect.width, initialRect.x + dx)),
          y: Math.max(0, Math.min(100 - initialRect.height, initialRect.y + dy)),
        };
      }

      if (isResizing) {
        let { x, y, width, height } = initialRect;
        if (isResizing.includes('e')) width = Math.max(0.1, initialRect.width + dx);
        if (isResizing.includes('s')) height = Math.max(0.1, initialRect.height + dy);
        if (isResizing.includes('w')) {
          const nextWidth = Math.max(0.1, initialRect.width - dx);
          x = initialRect.x + (initialRect.width - nextWidth);
          width = nextWidth;
        }
        if (isResizing.includes('n')) {
          const nextHeight = Math.max(0.1, initialRect.height - dy);
          y = initialRect.y + (initialRect.height - nextHeight);
          height = nextHeight;
        }
        return { ...a, x, y, width, height };
      }
      return a;
    }));
  };

  const handleMouseUp = () => {
    if (isDrawingNew) {
      const currentAnno = annotations.find(a => a.id === selectedId);
      // Only prompt if the box has a minimum size
      if (currentAnno && currentAnno.width > 1 && currentAnno.height > 1) {
        setPendingAnnoId(currentAnno.id);
        setEditingField(null);
        setIsFieldModalOpen(true);
      } else {
        // Cleanup tiny unintentional clicks
        setAnnotations(annotations.filter(a => a.id !== selectedId));
        setSelectedId(null);
      }
      setIsDrawingNew(false);
    } else if (isDragging || isResizing) {
      pushHistory(annotations);
    }
    setIsDragging(false);
    setIsResizing(null);
    setIsPanning(false);
    setInitialRect(null);
  };

  const handleDeleteSelected = () => {
    if (selectedId) {
      const newAnnos = annotations.filter(a => a.id !== selectedId);
      setAnnotations(newAnnos);
      pushHistory(newAnnos);
      setSelectedId(null);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (document.activeElement?.tagName !== 'INPUT') {
          handleDeleteSelected();
        }
      }
      if (e.ctrlKey && e.key === 'z') undo();
      if (e.ctrlKey && e.key === 'y') redo();
    };
    window.addEventListener('keydown', handleKeyDown);
    if (isDragging || isResizing || isPanning) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, isPanning, selectedId, annotations, historyStep, history]);

  const activeFieldId = useMemo(() => {
    const selectedAnno = annotations.find(a => a.id === selectedId);
    return selectedAnno?.fieldId || null;
  }, [selectedId, annotations]);

  const handleAddField = (fieldData: any) => {
    const newFieldId = `f${Date.now()}`;
    const newField: ExtractionField = { ...fieldData, id: newFieldId, value: '', status: 'normal', confidence: null };
    
    // Case 1: Created from canvas drawing
    if (pendingAnnoId) {
      setFields([...fields, newField]);
      const newAnnos = annotations.map(a => 
        a.id === pendingAnnoId ? { ...a, fieldId: newFieldId, isPending: false } : a
      );
      setAnnotations(newAnnos);
      pushHistory(newAnnos);
      setPendingAnnoId(null);
    } 
    // Case 2: Created via "Add Field" button in sidebar
    else {
      setFields([...fields, newField]);
      const newAnnoId = `a${Date.now()}`;
      const newAnno: Annotation = { id: newAnnoId, fieldId: newFieldId, x: 40, y: 40, width: 20, height: 10 };
      const newAnnos = [...annotations, newAnno];
      setAnnotations(newAnnos);
      pushHistory(newAnnos);
      setSelectedId(newAnnoId);
    }
    setIsFieldModalOpen(false);
  };

  const handleUpdateField = (fieldData: any) => {
    setFields(fields.map(f => f.id === editingField?.id ? { ...f, ...fieldData } : f));
    setEditingField(null);
    setIsFieldModalOpen(false);
  };

  const handleModalClose = () => {
    // If we were creating a field from a new drawing and cancelled, remove the pending box
    if (pendingAnnoId) {
      setAnnotations(annotations.filter(a => a.id !== pendingAnnoId));
      setSelectedId(null);
      setPendingAnnoId(null);
    }
    setIsFieldModalOpen(false);
    setEditingField(null);
  };

  const handleDeleteField = (id: string) => {
    const newAnnos = annotations.filter(a => a.fieldId !== id);
    setFields(fields.filter(f => f.id !== id));
    setAnnotations(newAnnos);
    pushHistory(newAnnos);
    if (activeFieldId === id) setSelectedId(null);
  };

  const tools = [
    { id: 'rect', icon: 'rectangle', label: '矩形框', type: 'tool' },
    { id: 'poly', icon: 'pentagon', label: '多边形', type: 'tool' },
    { id: 'zoom_in', icon: 'zoom_in', label: '放大', type: 'action', onClick: () => setZoom(z => Math.min(z + 0.2, 3)) },
    { id: 'zoom_out', icon: 'zoom_out', label: '缩小', type: 'action', onClick: () => setZoom(z => Math.max(z - 0.2, 0.5)) },
    { id: 'pan', icon: 'pan_tool', label: '平移', type: 'tool' },
    { id: 'rotate_left', icon: 'rotate_left', label: '左旋', type: 'action', onClick: () => setRotation(r => r - 90) },
    { id: 'rotate_right', icon: 'rotate_right', label: '右旋', type: 'action', onClick: () => setRotation(r => r + 90) },
    { id: 'undo', icon: 'undo', label: '撤销', type: 'action', onClick: undo, disabled: historyStep <= 0 },
    { id: 'redo', icon: 'redo', label: '重做', type: 'action', onClick: redo, disabled: historyStep >= history.length - 1 },
    { id: 'delete', icon: 'delete', label: '删除', type: 'action', onClick: handleDeleteSelected, disabled: !selectedId },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-100 overflow-hidden select-none relative">
      {isFieldModalOpen && (
        <FieldConfigModal 
          field={editingField}
          onClose={handleModalClose}
          onSave={editingField ? handleUpdateField : handleAddField}
        />
      )}

      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-30 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors" onClick={onBack}>
            <span className="material-symbols-outlined text-slate-400">arrow_back</span>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">返回详情</span>
              <span className="text-[13px] font-black text-slate-900 tracking-tight">{datasetName}</span>
            </div>
          </div>
          <div className="h-4 w-px bg-slate-200"></div>
          <div className="flex items-center gap-8">
             <button className="flex items-center gap-2 text-slate-400 hover:text-slate-600 font-black text-[11px] transition-all group uppercase tracking-widest">
                <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">chevron_left</span>
                上一个
             </button>
             <div className="px-5 py-1.5 bg-slate-50 border border-slate-100 rounded-full text-[11px] font-black text-slate-900 shadow-sm flex items-center gap-2">
               文档 12 <span className="text-slate-300">/ 100</span>
             </div>
             <button className="flex items-center gap-2 text-primary font-black text-[11px] transition-all group uppercase tracking-widest">
                下一个
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">chevron_right</span>
             </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-6 py-2.5 text-[11px] font-black text-slate-500 hover:bg-slate-50 rounded-xl border border-slate-100 transition-all uppercase tracking-widest">暂存</button>
          <button className="px-10 py-3 bg-primary text-white text-[11px] font-black rounded-xl shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all active:scale-95 flex items-center gap-3 uppercase tracking-widest">
            保存并继续
            <span className="material-symbols-outlined text-xl">send</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Canvas Area */}
        <div className="flex-1 relative flex items-center justify-center bg-slate-100/50 overflow-hidden">
           <div className="absolute left-8 top-1/2 -translate-y-1/2 w-16 bg-white rounded-[28px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 py-5 flex flex-col items-center gap-2 z-20">
              {tools.map((tool, i) => (
                <React.Fragment key={tool.id}>
                  <button 
                    disabled={(tool as any).disabled}
                    onClick={() => tool.type === 'tool' ? setSelectedTool(tool.id) : (tool as any).onClick?.()}
                    className={`size-11 rounded-[20px] flex items-center justify-center transition-all disabled:opacity-30 disabled:pointer-events-none ${
                      selectedTool === tool.id ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-400 hover:bg-slate-50'
                    }`}
                    title={tool.label}
                  >
                    <span className="material-symbols-outlined text-[24px]">{tool.icon}</span>
                  </button>
                  {(i === 1 || i === 4 || i === 6 || i === 8) && <div className="w-8 h-px bg-slate-100 my-1"></div>}
                </React.Fragment>
              ))}
           </div>

           {/* Viewport Wrapper for Transformations */}
           <div 
             className="relative flex items-center justify-center transition-transform duration-300 ease-out"
             style={{ 
               transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom}) rotate(${rotation}deg)`,
               cursor: selectedTool === 'pan' ? (isPanning ? 'grabbing' : 'grab') : 'crosshair'
             }}
           >
             <div 
               ref={canvasRef}
               onMouseDown={handleMouseDown}
               className="relative w-[600px] aspect-[1.25] bg-gradient-to-br from-[#b46d45] to-[#8d4f2e] rounded-sm shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] border border-white/10 overflow-hidden"
             >
                {annotations.map((a) => {
                  const isSelected = a.id === selectedId;
                  const field = fields.find(f => f.id === a.fieldId);
                  return (
                    <div 
                      key={a.id}
                      className={`absolute border-2 transition-shadow group ${
                        isSelected 
                        ? 'border-emerald-400 bg-emerald-400/20 z-10 shadow-[0_0_20px_rgba(52,211,153,0.4)]' 
                        : 'border-primary bg-primary/10 hover:bg-primary/20 z-0'
                      } ${a.isPending ? 'animate-pulse border-white bg-white/30' : ''}`}
                      style={{ 
                        left: `${a.x}%`, 
                        top: `${a.y}%`, 
                        width: `${a.width}%`, 
                        height: `${a.height}%`,
                        transform: `rotate(${-rotation}deg)`,
                        transformOrigin: 'center center'
                      }}
                    >
                      <div className={`absolute -top-6 left-0 text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-widest shadow-lg whitespace-nowrap pointer-events-none ${
                        isSelected ? 'bg-emerald-500 text-white' : 'bg-primary text-white opacity-80'
                      }`}>
                        {a.isPending ? '正在配置...' : (field?.label || '未分配字段')}
                      </div>

                      {isSelected && !a.isPending && (
                        <>
                          <div data-handle="nw" className="absolute -top-1.5 -left-1.5 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-nw-resize"></div>
                          <div data-handle="ne" className="absolute -top-1.5 -right-1.5 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-ne-resize"></div>
                          <div data-handle="sw" className="absolute -bottom-1.5 -left-1.5 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-sw-resize"></div>
                          <div data-handle="se" className="absolute -bottom-1.5 -right-1.5 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-se-resize"></div>
                          <div data-handle="n" className="absolute -top-1.5 left-1/2 -translate-x-1/2 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-n-resize"></div>
                          <div data-handle="s" className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-s-resize"></div>
                          <div data-handle="w" className="absolute top-1/2 -translate-y-1/2 -left-1.5 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-w-resize"></div>
                          <div data-handle="e" className="absolute top-1/2 -translate-y-1/2 -right-1.5 size-3 bg-white border-2 border-emerald-500 rounded-full cursor-e-resize"></div>
                        </>
                      )}
                    </div>
                  );
                })}
             </div>
           </div>
        </div>

        {/* Right Extraction Panel */}
        <aside className="w-[440px] bg-white border-l border-slate-200 flex flex-col shrink-0">
          <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between shrink-0">
             <div className="flex flex-col">
               <h3 className="text-[13px] font-black text-slate-900 uppercase tracking-widest">提取字段配置</h3>
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-1">Extraction Fields List</p>
             </div>
             <button 
               onClick={() => { setEditingField(null); setPendingAnnoId(null); setIsFieldModalOpen(true); }}
               className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all flex items-center gap-2"
             >
               <span className="material-symbols-outlined text-sm font-black">add</span>
               新增提取项
             </button>
          </div>

          <div className="flex-1 overflow-y-auto px-10 pt-10 space-y-8 no-scrollbar">
             {fields.map((f) => (
               <div key={f.id} className="space-y-3 group/field">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-3">
                      <div className={`size-2 rounded-full ${f.id === activeFieldId ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{f.label}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => { setEditingField(f); setPendingAnnoId(null); setIsFieldModalOpen(true); }}
                        className="opacity-0 group-hover/field:opacity-100 text-slate-300 hover:text-primary transition-all p-1"
                      >
                        <span className="material-symbols-outlined text-sm">settings</span>
                      </button>
                      <button 
                        onClick={() => handleDeleteField(f.id)}
                        className="opacity-0 group-hover/field:opacity-100 text-slate-300 hover:text-red-500 transition-all p-1"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                      {f.isRequired && <span className="text-[9px] font-black text-red-400 uppercase tracking-widest ml-1">必填</span>}
                    </div>
                  </div>
                  
                  <div 
                    onClick={() => {
                      const anno = annotations.find(a => a.fieldId === f.id);
                      if (anno) setSelectedId(anno.id);
                    }}
                    className={`relative transition-all cursor-pointer ${f.id === activeFieldId ? 'ring-8 ring-emerald-50 rounded-[22px]' : ''}`}
                  >
                    <div className={`w-full flex items-center justify-between rounded-2xl px-6 py-4 text-[13px] font-black border transition-all ${
                      f.id === activeFieldId ? 'bg-white border-emerald-500 text-slate-900 shadow-md' : 'bg-slate-50 border-slate-100 text-slate-500'
                    }`}>
                      <input 
                        className="bg-transparent border-none p-0 focus:ring-0 w-full" 
                        value={f.value} 
                        placeholder={`请输入${f.label}...`}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFields(fields.map(field => field.id === f.id ? { ...field, value: val } : field));
                        }}
                      />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (selectedId) {
                            const newAnnos = annotations.map(a => 
                              a.id === selectedId ? { ...a, fieldId: f.id, isPending: false } : 
                              (a.fieldId === f.id ? { ...a, fieldId: '' } : a)
                            );
                            setAnnotations(newAnnos);
                            pushHistory(newAnnos);
                          }
                        }}
                        className={`material-symbols-outlined text-[20px] hover:text-primary transition-colors ${
                          annotations.find(a => a.fieldId === f.id) ? 'text-emerald-500' : 'text-slate-300'
                        }`}
                        title={annotations.find(a => a.fieldId === f.id) ? '已绑定坐标' : '点击绑定当前选中的框'}
                      >
                        {annotations.find(a => a.fieldId === f.id) ? 'link' : 'link_off'}
                      </button>
                    </div>
                  </div>
               </div>
             ))}
             <div className="pb-10"></div>
          </div>

          <div className="p-10 border-t border-slate-100 bg-slate-50/50 space-y-6 shrink-0">
             <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 px-1">
               <span>当前任务进度</span>
               <span className="text-slate-900">12 / 100 <span className="text-slate-300 ml-1">已完成</span></span>
             </div>
             <button className="w-full py-5 bg-slate-900 text-white rounded-[24px] flex items-center justify-center gap-4 text-xs font-black shadow-2xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95 uppercase tracking-widest">
               <span className="material-symbols-outlined text-xl">cloud_upload</span>
               完成当前文档标注
             </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

/* --- Internal Modal Component for Field Config --- */

interface FieldConfigModalProps {
  field?: ExtractionField | null;
  onClose: () => void;
  onSave: (data: any) => void;
}

const FieldConfigModal: React.FC<FieldConfigModalProps> = ({ field, onClose, onSave }) => {
  const [label, setLabel] = useState(field?.label || '');
  const [internalKey, setInternalKey] = useState(field?.internalKey || '');
  const [type, setType] = useState<FieldType>(field?.type || 'text');
  const [isRequired, setIsRequired] = useState(field?.isRequired || false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label || !internalKey) return;
    onSave({ label, internalKey, type, isRequired });
  };

  return (
    <div className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 tracking-tight">{field ? '编辑提取字段' : '新增提取字段'}</h2>
          <button onClick={onClose} className="text-slate-300 hover:text-slate-600 transition-colors"><span className="material-symbols-outlined">close</span></button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">字段显示名称</label>
            <input required className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-primary/20" placeholder="例如: 甲方名称" value={label} onChange={(e) => setLabel(e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">标识符 (Internal Key)</label>
            <input required className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-mono font-bold focus:ring-primary/20 uppercase" placeholder="例如: PARTY_A" value={internalKey} onChange={(e) => setInternalKey(e.target.value.toUpperCase())} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">数据类型</label>
              <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" value={type} onChange={(e) => setType(e.target.value as FieldType)}>
                <option value="text">纯文本 (Text)</option>
                <option value="date">日期 (Date)</option>
                <option value="amount">金额 (Amount)</option>
                <option value="id">标识符 (ID/Key)</option>
                <option value="other">其他 (Other)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">是否必填</label>
              <button type="button" onClick={() => setIsRequired(!isRequired)} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${isRequired ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                <span className="text-sm font-bold">{isRequired ? '是 (Required)' : '否 (Optional)'}</span>
                <span className={`material-symbols-outlined text-lg ${isRequired ? 'fill-1' : ''}`}>{isRequired ? 'star' : 'star_outline'}</span>
              </button>
            </div>
          </div>
          <div className="pt-4 flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 text-xs font-black text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest">取消</button>
            <button type="submit" className="flex-1 py-3 bg-primary text-white rounded-xl text-xs font-black shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all uppercase tracking-widest">{field ? '更新配置' : '确认新增'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LabelingWorkspace;
