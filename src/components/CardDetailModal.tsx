import React, { useState } from 'react';
import { X, Paperclip, MessageSquare, FileText, Send, Upload } from 'lucide-react';
import { format } from 'date-fns';

interface CardDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  details: { label: string; value: string | React.ReactNode }[];
}

export default function CardDetailModal({ isOpen, onClose, title, subtitle, details }: CardDetailModalProps) {
  const [noteContent, setNoteContent] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'audit'>('details');
  const [notes, setNotes] = useState<{ id: string, text: string, date: Date, type: 'note' | 'file' | 'audit' }[]>([
    { id: '1', text: 'Initial consultation completed. Requirements gathered.', date: new Date(Date.now() - 86400000), type: 'note' },
    { id: 'a1', text: 'Deal moved to Proposal stage', date: new Date(Date.now() - 36000000), type: 'audit' }
  ]);

  if (!isOpen) return null;

  const handleAddNote = () => {
    if (noteContent.trim()) {
      setNotes([{ id: Date.now().toString(), text: noteContent.trim(), date: new Date(), type: 'note' }, ...notes]);
      setNoteContent('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNotes([{ id: Date.now().toString(), text: `Attached file: ${file.name}`, date: new Date(), type: 'file' }, ...notes]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-neutral-900/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col transform transition-transform animate-in slide-in-from-right-8 duration-300">
        
        {/* Header */}
        <div className="flex-none px-6 py-5 border-b border-neutral-200 bg-neutral-50 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-neutral-900">{title}</h2>
            <p className="text-sm font-medium text-neutral-500 mt-1">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
             <button
                onClick={() => setActiveTab('details')}
                className={`px-3 py-1.5 text-[13px] font-bold rounded-md transition-colors ${activeTab === 'details' ? 'bg-primary-100 text-primary-700' : 'text-neutral-500 hover:bg-neutral-100'}`}
              >
                Details
             </button>
             <button
                onClick={() => setActiveTab('audit')}
                className={`px-3 py-1.5 text-[13px] font-bold rounded-md transition-colors ${activeTab === 'audit' ? 'bg-indigo-100 text-indigo-700' : 'text-neutral-500 hover:bg-neutral-100'}`}
              >
                Audit Trail
             </button>
            <div className="h-6 w-[1px] bg-neutral-300 mx-1"></div>
            <button onClick={onClose} className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-200 rounded-lg transition-colors">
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
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-4 border-b border-neutral-200 pb-2">Details</h3>
            <div className="grid grid-cols-2 gap-4">
              {details.map((detail, index) => (
                <div key={index} className="bg-neutral-50 p-3 rounded-lg border border-neutral-100">
                  <span className="block text-xs font-semibold text-neutral-500 uppercase mb-1.5">{detail.label}</span>
                  <span className="block text-sm font-medium text-neutral-900">{detail.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Notes & Activity Section */}
          <section>
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-4 border-b border-neutral-200 pb-2">Remarks & Files</h3>
            
            {/* Input */ }
            <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 shadow-sm mb-6">
              <textarea
                className="w-full bg-white border border-neutral-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                rows={3}
                placeholder="Add notes, log activity, or mention someone..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
              />
              <div className="flex justify-between items-center mt-3">
                <div className="flex gap-2">
                  <label className="p-2 text-neutral-500 hover:text-primary-600 hover:bg-primary-50 rounded-md cursor-pointer transition-colors" title="Attach File">
                    <Paperclip className="h-4 w-4" />
                    <input type="file" className="hidden" onChange={handleFileUpload} />
                  </label>
                  <button className="p-2 text-neutral-500 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors" title="Add Note">
                    <FileText className="h-4 w-4" />
                  </button>
                </div>
                <button 
                  onClick={handleAddNote}
                  className="inline-flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors shadow-sm"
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
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center border border-primary-200">
                      {note.type === 'note' ? <MessageSquare className="h-4 w-4 text-primary-600" /> : <Upload className="h-4 w-4 text-emerald-600" />}
                    </div>
                  </div>
                  <div className="flex-1 bg-white border border-neutral-200 rounded-xl p-4 shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-neutral-900">Current User</span>
                      <span className="text-xs font-semibold text-neutral-400">{format(note.date, 'MMM d, h:mm a')}</span>
                    </div>
                    <p className="text-sm text-neutral-700 leading-relaxed">{note.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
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
                          <p className="text-[12px] text-neutral-600 font-medium">Modified by <span className="font-bold text-neutral-800">Current User</span></p>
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
