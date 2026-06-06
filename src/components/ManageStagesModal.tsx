import React, { useState } from 'react';
import { X, Plus, Pencil, Trash2 } from 'lucide-react';

interface ManageStagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  stages: string[];
  setStages: (stages: string[]) => void;
  stageColors: Record<string, any>;
  setStageColors: (colors: Record<string, any>) => void;
  title: string;
}

export default function ManageStagesModal({ isOpen, onClose, stages, setStages, stageColors, setStageColors, title }: ManageStagesModalProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [newStage, setNewStage] = useState('');

  if (!isOpen) return null;

  const handleAdd = () => {
    if (newStage.trim() && !stages.includes(newStage.trim())) {
      const stageName = newStage.trim();
      setStages([...stages, stageName]);
      setStageColors({
        ...stageColors,
        [stageName]: { headerBg: 'bg-neutral-500', headerBorder: 'border-neutral-600', headerShadow: 'shadow-[0_4px_0_0_#737373]', text: 'text-white' }
      });
      setNewStage('');
    }
  };

  const handleEditSave = (index: number) => {
    if (editValue.trim() && !stages.includes(editValue.trim())) {
      const oldStage = stages[index];
      const newStageName = editValue.trim();
      
      const newStages = [...stages];
      newStages[index] = newStageName;
      setStages(newStages);

      const newColors = { ...stageColors };
      newColors[newStageName] = newColors[oldStage];
      delete newColors[oldStage];
      setStageColors(newColors);
    }
    setEditingIndex(null);
  };

  const handleDelete = (index: number) => {
    const stageToRemove = stages[index];
    const newStages = stages.filter((_, i) => i !== index);
    setStages(newStages);
    
    const newColors = { ...stageColors };
    delete newColors[stageToRemove];
    setStageColors(newColors);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[80vh]">
        <div className="px-6 py-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
          <h2 className="text-lg font-bold text-neutral-900">Manage {title} Stages</h2>
          <button onClick={onClose} className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-200 rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          <div className="space-y-3">
            {stages.map((stage, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-neutral-200 rounded-xl bg-white shadow-sm">
                {editingIndex === index ? (
                  <div className="flex-1 flex items-center gap-2">
                    <input
                      autoFocus
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleEditSave(index)}
                      className="flex-1 px-3 py-1.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <button onClick={() => handleEditSave(index)} className="px-3 py-1.5 text-sm font-medium bg-primary-600 text-white rounded-md hover:bg-primary-700">Save</button>
                    <button onClick={() => setEditingIndex(null)} className="px-3 py-1.5 text-sm font-medium text-neutral-600 hover:bg-neutral-100 rounded-md">Cancel</button>
                  </div>
                ) : (
                  <>
                    <span className="text-sm font-semibold text-neutral-700">{stage}</span>
                    <div className="flex items-center gap-1">
                      <button onClick={() => { setEditingIndex(index); setEditValue(stage); }} className="p-1.5 text-neutral-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(index)} className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200 flex gap-2">
            <input
              type="text"
              placeholder="New stage name..."
              value={newStage}
              onChange={(e) => setNewStage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              className="flex-1 px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button onClick={handleAdd} className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 flex items-center gap-2">
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
