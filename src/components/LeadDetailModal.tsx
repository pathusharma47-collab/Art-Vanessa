import React, { useState } from 'react';
import { X, Paperclip, MessageSquare, FileText, Send, Upload, ArrowRight, CheckSquare, Bell, Zap, Save } from 'lucide-react';
import { format } from 'date-fns';
import { Lead } from '../types';

interface LeadDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead;
  onUpdateLead: (lead: Lead) => void;
}

export default function LeadDetailModal({ isOpen, onClose, lead, onUpdateLead }: LeadDetailModalProps) {
  const [formData, setFormData] = useState<Lead>({ ...lead });
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'automation' | 'audit'>('details');

  const [noteContent, setNoteContent] = useState('');
  const [notes, setNotes] = useState<{ id: string, text: string, date: Date, type: 'note' | 'file' | 'audit' }[]>([
    { id: '1', text: 'Initial consultation completed. Requirements gathered.', date: new Date(Date.now() - 86400000), type: 'note' },
    { id: 'a1', text: 'Status changed from Inquiry to Contacted', date: new Date(Date.now() - 40000000), type: 'audit' },
    { id: 'a2', text: 'Budget updated to ₹1,500,000', date: new Date(Date.now() - 20000000), type: 'audit' }
  ]);

  if (!isOpen) return null;

  const handleAddNote = () => {
    if (noteContent.trim()) {
      setNotes([{ id: Date.now().toString(), text: noteContent.trim(), date: new Date(), type: 'note' }, ...notes]);
      setNoteContent('');
    }
  };

  const handleSave = () => {
    onUpdateLead(formData);
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-neutral-900/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col transform transition-transform animate-in slide-in-from-right-8 duration-300">
        
        {/* Header */}
        <div className="flex-none px-6 py-5 border-b border-neutral-200 bg-neutral-50 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-neutral-900 leading-tight">
              {isEditing ? (
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="bg-white border border-neutral-300 rounded px-2 py-1 block w-full text-lg shadow-sm"
                />
              ) : (
                `Lead: ${lead.customerName}`
              )}
            </h2>
            <p className="text-sm font-medium text-neutral-500 mt-1.5 flex items-center gap-2">
              Company:{' '}
              {isEditing ? (
                <input
                  type="text"
                  value={formData.companyName || ''}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="bg-white border border-neutral-300 rounded px-2 py-0.5 w-48"
                  placeholder="N/A"
                />
              ) : (
                lead.companyName || 'N/A'
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
             <button
                onClick={() => setActiveTab('details')}
                className={`px-3 py-1.5 text-[13px] font-bold rounded-md transition-colors ${activeTab === 'details' ? 'bg-primary-100 text-primary-700' : 'text-neutral-500 hover:bg-neutral-100'}`}
              >
                Details
              </button>
              <button
                onClick={() => setActiveTab('automation')}
                className={`px-3 py-1.5 text-[13px] font-bold rounded-md transition-colors flex items-center gap-1 ${activeTab === 'automation' ? 'bg-amber-100 text-amber-700' : 'text-neutral-500 hover:bg-neutral-100'}`}
              >
                <Zap className="w-3.5 h-3.5" /> Automations
              </button>
              <button
                onClick={() => setActiveTab('audit')}
                className={`px-3 py-1.5 text-[13px] font-bold rounded-md transition-colors ${activeTab === 'audit' ? 'bg-indigo-100 text-indigo-700' : 'text-neutral-500 hover:bg-neutral-100'}`}
              >
                Audit Trail
              </button>
            <div className="h-6 w-[1px] bg-neutral-300 mx-1"></div>
             {isEditing ? (
                <button onClick={handleSave} className="flex items-center gap-1 px-3 py-1.5 bg-neutral-900 text-white rounded-md text-sm font-bold shadow-sm hover:bg-neutral-800 transition-colors">
                  <Save className="w-4 h-4"/> Save
                </button>
              ) : (
                <button onClick={() => setIsEditing(true)} className="px-3 py-1.5 bg-white border border-neutral-200 text-neutral-700 rounded-md text-sm font-bold shadow-sm hover:bg-neutral-50 transition-colors">
                  Edit
                </button>
              )}
            <button onClick={onClose} className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-200 rounded-lg transition-colors ml-1">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-neutral-50/50">
          
          {activeTab === 'details' && (
            <div className="space-y-8 animate-in fade-in duration-200">
               {/* Details Section */}
              <section>
                <h3 className="text-[13px] font-bold text-neutral-900 uppercase tracking-wider mb-4 border-b border-neutral-200 pb-2">Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-3.5 rounded-xl border border-neutral-200/60 shadow-sm">
                    <span className="block text-[11px] font-bold text-neutral-400 uppercase mb-2 tracking-wider">Status</span>
                    {isEditing ? (
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                        className="w-full bg-neutral-50 border border-neutral-300 rounded p-1.5 text-sm font-medium focus:ring-2 focus:ring-primary-500"
                      >
                         {[
                          'Inquiry', 'Contacted', 'Qualified', 'Site Visit Scheduled', 
                          'Site Visit Completed', 'Proposal Preparation', 'Proposal Sent', 'Follow Up'
                        ].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    ) : (
                      <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[13px] font-bold bg-blue-50 text-blue-700 border border-blue-200/50">{formData.status}</span>
                    )}
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-neutral-200/60 shadow-sm">
                    <span className="block text-[11px] font-bold text-neutral-400 uppercase mb-2 tracking-wider">Pulse</span>
                    {isEditing ? (
                      <select
                        value={formData.pulse || ''}
                        onChange={(e) => setFormData({ ...formData, pulse: e.target.value as any })}
                        className="w-full bg-neutral-50 border border-neutral-300 rounded p-1.5 text-sm font-medium focus:ring-2 focus:ring-primary-500"
                      >
                         <option value="">Not Set</option>
                         <option value="Hot">Hot</option>
                         <option value="Warm">Warm</option>
                         <option value="Cold">Cold</option>
                      </select>
                    ) : (
                      <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[13px] font-bold bg-orange-50 text-orange-700 border border-orange-200/50">{formData.pulse || 'Not Set'}</span>
                    )}
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-neutral-200/60 shadow-sm">
                    <span className="block text-[11px] font-bold text-neutral-400 uppercase mb-2 tracking-wider">Phone</span>
                    {isEditing ? (
                      <input type="text" value={formData.mobileNumber} onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})} className="w-full bg-neutral-50 border border-neutral-300 rounded p-1.5 text-sm" />
                    ) : (
                       <span className="block text-[14px] font-medium text-neutral-900">{formData.mobileNumber}</span>
                    )}
                  </div>

                   <div className="bg-white p-3.5 rounded-xl border border-neutral-200/60 shadow-sm">
                    <span className="block text-[11px] font-bold text-neutral-400 uppercase mb-2 tracking-wider">Email</span>
                    {isEditing ? (
                      <input type="email" value={formData.email || ''} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-neutral-50 border border-neutral-300 rounded p-1.5 text-sm" placeholder="N/A" />
                    ) : (
                       <span className="block text-[14px] font-medium text-neutral-900">{formData.email || 'N/A'}</span>
                    )}
                  </div>
                  
                  <div className="bg-white p-3.5 rounded-xl border border-neutral-200/60 shadow-sm">
                    <span className="block text-[11px] font-bold text-neutral-400 uppercase mb-2 tracking-wider">Budget</span>
                    {isEditing ? (
                      <input type="number" value={formData.budget || ''} onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})} className="w-full bg-neutral-50 border border-neutral-300 rounded p-1.5 text-sm" />
                    ) : (
                       <span className="block text-[14px] font-medium text-neutral-900">₹{(formData.budget || 0).toLocaleString()}</span>
                    )}
                  </div>

                   <div className="bg-white p-3.5 rounded-xl border border-neutral-200/60 shadow-sm col-span-2">
                    <span className="block text-[11px] font-bold text-neutral-400 uppercase mb-2 tracking-wider">Requirement</span>
                    {isEditing ? (
                      <textarea rows={3} value={formData.requirement} onChange={(e) => setFormData({...formData, requirement: e.target.value})} className="w-full bg-neutral-50 border border-neutral-300 rounded p-1.5 text-sm resize-none" />
                    ) : (
                       <p className="text-[14px] text-neutral-700 leading-relaxed">{formData.requirement}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Notes & Activity Section */}
              <section>
                <h3 className="text-[13px] font-bold text-neutral-900 uppercase tracking-wider mb-4 border-b border-neutral-200 pb-2">Remarks & Logs</h3>
                
                {/* Input */ }
                <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-[0_2px_4px_0_rgba(0,0,0,0.02)] mb-6">
                  <textarea
                    className="w-full bg-neutral-50/50 border border-neutral-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    rows={3}
                    placeholder="Add notes, log activity, or mention someone..."
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                  />
                  <div className="flex justify-between items-center mt-3">
                    <div className="flex gap-2">
                      <label className="p-2 text-neutral-500 hover:text-primary-600 hover:bg-primary-50 rounded-md cursor-pointer transition-colors" title="Attach File">
                        <Paperclip className="h-4 w-4" />
                        <input type="file" className="hidden" onChange={() => {}} />
                      </label>
                      <button className="p-2 text-neutral-500 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors" title="Add Note">
                        <FileText className="h-4 w-4" />
                      </button>
                    </div>
                    <button 
                      onClick={handleAddNote}
                      className="inline-flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg text-[13px] font-bold hover:bg-primary-700 transition-colors shadow-[0_2px_0_0_rgba(0,0,0,0.1)]"
                    >
                      <Send className="h-4 w-4" /> Post
                    </button>
                  </div>
                </div>

                {/* Timeline */ }
                <div className="space-y-4">
                  {notes.filter(n => n.type !== 'audit').map((note) => (
                    <div key={note.id} className="flex gap-4">
                      <div className="flex-none">
                        <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center border border-primary-100 shadow-sm">
                          {note.type === 'note' ? <MessageSquare className="h-4 w-4 text-primary-600" /> : <Upload className="h-4 w-4 text-emerald-600" />}
                        </div>
                      </div>
                      <div className="flex-1 bg-white border border-neutral-200 rounded-xl p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[13px] font-bold text-neutral-900">Current User</span>
                          <span className="text-[11px] font-bold text-neutral-400">{format(note.date, 'MMM d, h:mm a')}</span>
                        </div>
                        <p className="text-[13px] text-neutral-600 leading-relaxed">{note.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'automation' && (
             <div className="space-y-6 animate-in fade-in duration-200">
               <div className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-amber-900 flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-amber-600"/> Draft Workflow Automation
                  </h3>
                  <p className="text-[13px] text-amber-700/80 mb-5">Set up automatic actions when this lead reaches specific conditions or statuses.</p>

                  <div className="space-y-6">
                    {/* Action 1 */}
                    <div className="relative pl-6 border-l-2 border-neutral-200 pb-2">
                       <span className="absolute -left-[11px] top-0 h-5 w-5 rounded-full bg-white border-2 border-neutral-300 flex items-center justify-center text-[10px] font-bold">1</span>
                       <h4 className="text-[13px] font-bold text-neutral-900 mb-3">When event occurs:</h4>
                       <select className="w-full max-w-sm bg-neutral-50 border border-neutral-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500">
                         <option>Status changes to Proposal Sent</option>
                         <option>Pulse changes to Hot</option>
                         <option>New Remark added</option>
                       </select>
                    </div>

                    {/* Action 2 */}
                    <div className="relative pl-6 border-l-2 border-neutral-200 pb-2">
                       <span className="absolute -left-[11px] top-0 h-5 w-5 rounded-full bg-white border-2 border-neutral-300 flex items-center justify-center text-[10px] font-bold">2</span>
                       <h4 className="text-[13px] font-bold text-neutral-900 mb-3">Then trigger consequence(s):</h4>
                       
                       <div className="space-y-3">
                         <label className="flex items-start gap-3 p-3 bg-neutral-50 rounded-lg border border-neutral-200 cursor-pointer hover:bg-neutral-100 transition-colors">
                           <input type="checkbox" className="mt-1" defaultChecked />
                           <div>
                             <p className="text-[13px] font-bold text-neutral-900 flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-primary-600"/> Move to Deals</p>
                             <p className="text-[12px] text-neutral-500">Automatically creates a deal with default values in Proposal Sent stage.</p>
                           </div>
                         </label>

                         <label className="flex items-start gap-3 p-3 bg-neutral-50 rounded-lg border border-neutral-200 cursor-pointer hover:bg-neutral-100 transition-colors">
                           <input type="checkbox" className="mt-1" defaultChecked />
                           <div>
                             <p className="text-[13px] font-bold text-neutral-900 flex items-center gap-1.5"><CheckSquare className="w-3.5 h-3.5 text-amber-600"/> Create a Task</p>
                             <p className="text-[12px] text-neutral-500">Creates a task assigned to you in the Tasks dashboard.</p>
                           </div>
                         </label>

                         <label className="flex items-start gap-3 p-3 bg-neutral-50 rounded-lg border border-neutral-200 cursor-pointer hover:bg-neutral-100 transition-colors">
                           <input type="checkbox" className="mt-1" />
                           <div>
                             <p className="text-[13px] font-bold text-neutral-900 flex items-center gap-1.5"><Bell className="w-3.5 h-3.5 text-blue-600"/> Send Notification</p>
                             <p className="text-[12px] text-neutral-500">Pushes a notification message to the Activity Feed.</p>
                           </div>
                         </label>
                       </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-amber-100 flex justify-end">
                    <button className="bg-amber-600 text-white px-5 py-2 rounded-lg text-[13px] font-bold shadow-sm hover:bg-amber-700 transition-colors">
                      Save Automation
                    </button>
                  </div>
               </div>
             </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-6 animate-in fade-in duration-200">
               <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
                  <h3 className="text-sm font-bold text-neutral-900 mb-6 border-b border-neutral-100 pb-3">Change History</h3>
                  
                  <div className="space-y-6 pl-2">
                    {notes.filter(n => n.type === 'audit').map((note, index, filteredNotes) => (
                      <div key={note.id} className="relative">
                        {/* Vertical line connecting timeline items */}
                        {index !== filteredNotes.length - 1 && (
                          <div className="absolute top-6 left-[11px] bottom-[-24px] w-[2px] bg-neutral-100"></div>
                        )}
                        
                        <div className="flex gap-4">
                          <div className="flex-none pt-1 relative z-10">
                            <div className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center shadow-sm">
                              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                              <span className="text-[13px] font-bold text-neutral-900">{note.text}</span>
                              <span className="text-[11px] font-semibold text-neutral-400 mt-1 sm:mt-0">{format(note.date, 'MMM d, yyyy h:mm a')}</span>
                            </div>
                            <p className="text-[12px] text-neutral-600 font-medium">Modified by <span className="font-bold text-neutral-800">System Admin</span></p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {notes.filter(n => n.type === 'audit').length === 0 && (
                      <p className="text-sm text-neutral-500">No recent changes recorded.</p>
                    )}
                  </div>
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
