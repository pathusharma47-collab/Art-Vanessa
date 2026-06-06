import React, { useState, useEffect } from 'react';
import { X, Paperclip, MessageSquare, Save } from 'lucide-react';
import { Task, TaskStatus } from '../types';
import { format } from 'date-fns';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
  defaultCustomerName?: string;
  onSave: (task: Task) => void;
}

const TASK_STATUSES: TaskStatus[] = [
  'New Project',
  'Design Planning',
  'Material Planning',
  'Material Procurement',
  'Work In Progress',
  'Installation Scheduled',
  'Installation Completed',
  'Project Closed'
];

export default function TaskModal({ isOpen, onClose, task, defaultCustomerName, onSave }: TaskModalProps) {
  const isEditing = !!task;
  
  const [formData, setFormData] = useState<Partial<Task>>({
    id: `t${Date.now()}`,
    customerName: defaultCustomerName || '',
    projectName: '',
    description: '',
    priority: 'Medium',
    status: 'New Project',
    assignedUser: '',
    startDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
  });

  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<{ id: string, text: string, date: Date }[]>([]);

  useEffect(() => {
    if (isOpen) {
      if (task) {
        setFormData(task);
      } else {
        setFormData({
          id: `t${Date.now()}`,
          customerName: defaultCustomerName || '',
          projectName: '',
          description: '',
          priority: 'Medium',
          status: 'New Project',
          assignedUser: '',
          startDate: new Date().toISOString().split('T')[0],
          dueDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
        });
      }
      setComments([]);
      setComment('');
    }
  }, [isOpen, task, defaultCustomerName]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!formData.projectName || !formData.customerName) return;
    
    // In a real app, comments would be added to the task object if supported
    onSave(formData as Task);
    onClose();
  };

  const handleAddComment = () => {
    if (comment.trim()) {
      setComments([...comments, { id: Date.now().toString(), text: comment, date: new Date() }]);
      setComment('');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-neutral-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50 flex-none">
          <h2 className="text-lg font-bold text-neutral-900">{isEditing ? 'Edit Task' : 'Add New Task'}</h2>
          <button onClick={onClose} className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-200 rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Task ID</label>
                <input type="text" readOnly value={formData.id} className="w-full px-3 py-2 bg-neutral-100 border border-neutral-200 rounded-lg text-sm text-neutral-500 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Status</label>
                <select 
                  value={formData.status} 
                  onChange={(e) => setFormData({...formData, status: e.target.value as TaskStatus})}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-white"
                >
                  {TASK_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Project Name *</label>
              <input 
                type="text" 
                value={formData.projectName} 
                onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                placeholder="E.g. Kitchen Renovation"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Customer Name *</label>
              <input 
                type="text" 
                value={formData.customerName} 
                onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Assigned User</label>
              <input 
                type="text" 
                value={formData.assignedUser} 
                onChange={(e) => setFormData({...formData, assignedUser: e.target.value})}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                placeholder="E.g. John Doe"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Start Date</label>
                <input 
                  type="date" 
                  value={formData.startDate ? new Date(formData.startDate).toISOString().split('T')[0] : ''} 
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Due Date</label>
                <input 
                  type="date" 
                  value={formData.dueDate ? new Date(formData.dueDate).toISOString().split('T')[0] : ''} 
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Priority</label>
                  <select 
                    value={formData.priority} 
                    onChange={(e) => setFormData({...formData, priority: e.target.value as 'High' | 'Medium' | 'Low'})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-white"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
               </div>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-neutral-700 mb-1">Description</label>
              <textarea 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm min-h-[100px] resize-y"
              />
            </div>
          </div>

          <div className="flex-1 border-t md:border-t-0 md:border-l border-neutral-200 pt-6 md:pt-0 md:pl-8 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-neutral-900 mb-3">Attachments</h3>
              <div className="border-2 border-dashed border-neutral-300 rounded-xl p-6 text-center hover:bg-neutral-50 transition-colors cursor-pointer">
                <Paperclip className="h-6 w-6 text-neutral-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-neutral-700">Click to upload or drag and drop</p>
                <p className="text-xs text-neutral-500 mt-1">SVG, PNG, JPG or PDF (max. 10MB)</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-neutral-900 mb-3">Comments</h3>
              <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-200 mb-4">
                <textarea
                  className="w-full bg-white border border-neutral-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none min-h-[80px]"
                  placeholder="Add a comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <div className="flex justify-end mt-2">
                  <button 
                    onClick={handleAddComment}
                    className="px-3 py-1.5 bg-primary-600 text-white rounded-md text-xs font-bold hover:bg-primary-700 transition-colors"
                  >
                    Post Comment
                  </button>
                </div>
              </div>

              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2">
                {comments.map((c) => (
                  <div key={c.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center border border-primary-200 flex-shrink-0">
                      <MessageSquare className="h-4 w-4 text-primary-600" />
                    </div>
                    <div className="bg-white border border-neutral-200 rounded-lg p-3 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-neutral-900">Current User</span>
                        <span className="text-[10px] font-semibold text-neutral-400">{format(c.date, 'MMM d, h:mm a')}</span>
                      </div>
                      <p className="text-xs text-neutral-700">{c.text}</p>
                    </div>
                  </div>
                ))}
                {comments.length === 0 && (
                  <p className="text-sm text-neutral-500 text-center py-4">No comments yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex justify-end gap-3 flex-none">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={!formData.projectName || !formData.customerName}
            className="px-4 py-2 text-sm font-bold text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2 shadow-sm"
          >
            <Save className="h-4 w-4" /> {isEditing ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </div>
    </div>
  );
}
