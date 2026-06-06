import React, { useState, useMemo } from 'react';
import { X, Phone, Mail, MapPin, Briefcase, Calendar, CheckSquare, Package, FileText, Download, Plus, Clock, FileCheck } from 'lucide-react';
import { Contact, Task, Deal } from '../types';
import { format, parseISO } from 'date-fns';
import { dummyTasks, dummyDeals } from '../data';
import TaskModal from './TaskModal';

interface ContactProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  contact: Contact;
}

export default function ContactProfileModal({ isOpen, onClose, contact }: ContactProfileModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'deals' | 'files'>('overview');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [localTasks, setLocalTasks] = useState<Task[]>([]);

  // Filter deals and tasks based on contact name (in a real app, it would be by contact ID or lead ID)
  const contactDeals = useMemo(() => dummyDeals.filter(d => d.customerName === contact.name), [contact.name]);
  const contactTasks = useMemo(() => [...dummyTasks.filter(t => t.customerName === contact.name), ...localTasks], [contact.name, localTasks]);

  if (!isOpen) return null;

  const handleCreateTask = (newTask: Task) => {
    setLocalTasks([newTask, ...localTasks]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden animate-in fade-in duration-200">
        
        {/* Header - Profile Summary */}
        <div className="bg-neutral-900 px-8 py-6 text-white flex-none relative">
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-start gap-6">
            <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-3xl font-black shadow-lg border border-white/20">
              {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">{contact.name}</h2>
              <p className="text-neutral-400 font-medium mb-3">{contact.company || 'Individual / No Company'}</p>
              
              <div className="flex flex-wrap gap-4 text-sm font-medium text-neutral-300">
                <div className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-neutral-400" /> {contact.phone}</div>
                <div className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-neutral-400" /> {contact.email || 'No email provided'}</div>
                <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-neutral-400" /> India</div>
              </div>
            </div>
            
            <div className="ml-auto mt-auto flex gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  contact.type === 'Lead' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                  contact.type === 'Customer' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                  'bg-neutral-500/20 text-neutral-300 border border-neutral-500/30'
                }`}>
                  {contact.type}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20">
                  ID: {contact.id}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex px-8 border-b border-neutral-200 bg-neutral-50/50 flex-none overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: Clock },
            { id: 'tasks', label: 'Tasks', icon: CheckSquare },
            { id: 'deals', label: 'Purchase History', icon: Briefcase },
            { id: 'files', label: 'Invoices & Files', icon: FileCheck },
            { id: 'audit', label: 'Audit Trail', icon: Clock },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'border-primary-600 text-primary-700' 
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
              {tab.id === 'tasks' && contactTasks.length > 0 && <span className="ml-1 bg-neutral-200 text-neutral-700 py-0.5 px-2 rounded-full text-[10px]">{contactTasks.length}</span>}
              {tab.id === 'deals' && contactDeals.length > 0 && <span className="ml-1 bg-neutral-200 text-neutral-700 py-0.5 px-2 rounded-full text-[10px]">{contactDeals.length}</span>}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-neutral-50/30 p-8">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="col-span-2 space-y-6">
                 {/* Internal Notes / History */}
                 <div className="bg-white rounded-xl border border-neutral-200 p-6 shadow-sm">
                   <h3 className="text-sm font-bold text-neutral-900 mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-primary-500" /> Recent Notes</h3>
                   <div className="space-y-4">
                     <div className="border-l-2 border-neutral-200 pl-4 py-1">
                       <p className="text-xs text-neutral-500 font-bold mb-1">{format(parseISO(contact.createdAt), 'PPpp')} - System</p>
                       <p className="text-sm text-neutral-700 leading-relaxed">Contact created in the system as a {contact.type}.</p>
                     </div>
                     <div className="border-l-2 border-primary-200 pl-4 py-1">
                       <p className="text-xs text-neutral-500 font-bold mb-1">2 days ago - Sales Team</p>
                       <p className="text-sm text-neutral-700 leading-relaxed">Discussed initial requirements with the customer. They are looking for a complete kitchen remodel within the next 3 months. Budget is flexible but values quality materials.</p>
                     </div>
                   </div>
                   
                   <div className="mt-6">
                     <textarea 
                       className="w-full border border-neutral-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none bg-neutral-50"
                       placeholder="Add a new note..."
                       rows={2}
                     />
                     <div className="flex justify-end mt-2">
                       <button className="bg-primary-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm hover:bg-primary-700">Add Note</button>
                     </div>
                   </div>
                 </div>
              </div>

              <div className="space-y-6">
                {/* Stats Card */}
                <div className="bg-white rounded-xl border border-neutral-200 p-6 shadow-sm">
                   <h3 className="text-sm font-bold text-neutral-900 mb-4">Summary</h3>
                   <div className="space-y-4">
                     <div className="flex justify-between items-center pb-3 border-b border-neutral-100">
                       <span className="text-xs font-medium text-neutral-500">Total Deals Value</span>
                       <span className="text-sm font-bold text-emerald-600">
                         ₹{contactDeals.reduce((sum, d) => sum + d.dealValue, 0).toLocaleString()}
                       </span>
                     </div>
                     <div className="flex justify-between items-center pb-3 border-b border-neutral-100">
                       <span className="text-xs font-medium text-neutral-500">Active Tasks</span>
                       <span className="text-sm font-bold text-neutral-900">{contactTasks.filter(t => t.status !== 'Project Closed').length}</span>
                     </div>
                      <div className="flex justify-between items-center pb-3 border-b border-neutral-100">
                       <span className="text-xs font-medium text-neutral-500">Registration Date</span>
                       <span className="text-sm font-bold text-neutral-900">{format(parseISO(contact.createdAt), 'MMM d, yyyy')}</span>
                     </div>
                   </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl border border-neutral-200 p-6 shadow-sm">
                  <h3 className="text-sm font-bold text-neutral-900 mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <button 
                      onClick={() => setIsTaskModalOpen(true)}
                      className="w-full flex items-center gap-2 justify-center py-2 bg-neutral-900 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-neutral-800 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Add New Task
                    </button>
                    <button className="w-full flex items-center gap-2 justify-center py-2 bg-white text-neutral-700 border border-neutral-300 rounded-lg text-sm font-bold shadow-sm hover:bg-neutral-50 transition-colors">
                      <FileText className="w-4 h-4" /> Create Quotation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TASKS TAB */}
          {activeTab === 'tasks' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-neutral-900">Tasks associated with {contact.name}</h3>
                <button 
                  onClick={() => setIsTaskModalOpen(true)}
                  className="flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-primary-700 transition-colors"
                >
                  <Plus className="w-4 h-4" /> New Task
                </button>
              </div>

              {contactTasks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {contactTasks.map(task => (
                    <div key={task.id} className="bg-white border border-neutral-200 p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex justify-between items-start mb-3">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                          task.priority === 'High' ? 'bg-red-50 text-red-700 border border-red-200' :
                          task.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}>{task.priority} Priority</span>
                        <span className="text-[10px] text-neutral-500 font-bold bg-neutral-100 px-2 py-1 rounded">{task.status}</span>
                      </div>
                      <h4 className="text-sm font-bold text-neutral-900 mb-1">{task.projectName}</h4>
                      <p className="text-[13px] text-neutral-500 line-clamp-2 mb-4 h-10">{task.description}</p>
                      
                      <div className="flex items-center justify-between text-xs font-semibold text-neutral-500 bg-neutral-50 p-2 rounded-lg border border-neutral-100">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Due: {format(new Date(task.dueDate), 'MMM d')}</span>
                        <span>{task.assignedUser}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white border border-neutral-200 border-dashed rounded-xl">
                  <CheckSquare className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                  <h4 className="text-neutral-900 font-bold text-lg">No tasks found</h4>
                  <p className="text-neutral-500 text-sm mt-1 mb-4">There are no tasks assigned for this contact yet.</p>
                  <button 
                    onClick={() => setIsTaskModalOpen(true)}
                    className="inline-flex items-center gap-2 py-2 px-4 bg-primary-600 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-primary-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Create First Task
                  </button>
                </div>
              )}
            </div>
          )}

          {/* DEALS TAB */}
          {activeTab === 'deals' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h3 className="text-lg font-bold text-neutral-900 mb-6">Purchase & Deal History</h3>
              
              {contactDeals.length > 0 ? (
                <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
                  <table className="w-full">
                    <thead className="bg-neutral-50 border-b border-neutral-200">
                      <tr>
                        <th className="text-left py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Project Name</th>
                        <th className="text-left py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Sales Person</th>
                        <th className="text-left py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Stage</th>
                        <th className="text-right py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Value</th>
                        <th className="text-right py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {contactDeals.map(deal => (
                        <tr key={deal.id} className="hover:bg-neutral-50/50 transition-colors group cursor-pointer">
                          <td className="py-4 px-5">
                            <span className="block text-sm font-bold text-neutral-900">{deal.projectName}</span>
                            <span className="block text-[11px] text-neutral-400 font-medium">ID: {deal.id}</span>
                          </td>
                          <td className="py-4 px-5 text-sm font-medium text-neutral-600">{deal.salesPerson}</td>
                          <td className="py-4 px-5">
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-neutral-100 text-neutral-700 border border-neutral-200">
                              {deal.stage}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-right text-sm font-bold text-emerald-600">₹{deal.dealValue.toLocaleString()}</td>
                          <td className="py-4 px-5 text-right text-sm font-medium text-neutral-500">{format(parseISO(deal.expectedStartDate), 'MMM d, yyyy')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-16 bg-white border border-neutral-200 border-dashed rounded-xl">
                  <Briefcase className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                  <h4 className="text-neutral-900 font-bold text-lg">No deals found</h4>
                  <p className="text-neutral-500 text-sm mt-1 mb-4">This contact has no active or past deals.</p>
                </div>
              )}
            </div>
          )}

          {/* FILES TAB */}
          {activeTab === 'files' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-neutral-900">Invoices, Quotations & Files</h3>
                <button className="flex items-center gap-2 py-2 px-4 bg-white border border-neutral-300 text-neutral-700 rounded-lg text-sm font-bold shadow-sm hover:bg-neutral-50 transition-colors">
                  <Plus className="w-4 h-4" /> Upload File
                </button>
              </div>

               <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
                  <table className="w-full">
                    <thead className="bg-neutral-50 border-b border-neutral-200">
                      <tr>
                        <th className="text-left py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Document Name</th>
                        <th className="text-left py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Type</th>
                        <th className="text-left py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Added By</th>
                        <th className="text-right py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Date</th>
                        <th className="text-right py-3 px-5 text-xs font-bold text-neutral-500 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {/* Dummy Data for Files */}
                      <tr className="hover:bg-neutral-50/50 transition-colors group">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center border border-red-100">
                              <FileText className="w-4 h-4 text-red-500" />
                            </div>
                            <div>
                               <span className="block text-sm font-bold text-neutral-900 group-hover:text-primary-600 transition-colors cursor-pointer">Quotation_QT-2026-001.pdf</span>
                               <span className="block text-[11px] text-neutral-400 font-medium">1.2 MB</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className="px-2 py-1 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 uppercase tracking-wider">Quotation</span>
                        </td>
                        <td className="py-4 px-5 text-sm font-medium text-neutral-600">Sales Admin</td>
                        <td className="py-4 px-5 text-right text-sm font-medium text-neutral-500">{format(new Date(Date.now() - 86400000 * 2), 'MMM d, yyyy')}</td>
                        <td className="py-4 px-5 text-right">
                          <button className="p-2 text-neutral-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                      
                      <tr className="hover:bg-neutral-50/50 transition-colors group">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center border border-blue-100">
                              <Package className="w-4 h-4 text-blue-500" />
                            </div>
                            <div>
                               <span className="block text-sm font-bold text-neutral-900 group-hover:text-primary-600 transition-colors cursor-pointer">Invoice_INV-2026-042.pdf</span>
                               <span className="block text-[11px] text-neutral-400 font-medium">0.8 MB</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className="px-2 py-1 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wider">Invoice</span>
                        </td>
                        <td className="py-4 px-5 text-sm font-medium text-neutral-600">Finance Dept</td>
                        <td className="py-4 px-5 text-right text-sm font-medium text-neutral-500">{format(new Date(), 'MMM d, yyyy')}</td>
                        <td className="py-4 px-5 text-right">
                          <button className="p-2 text-neutral-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
            </div>
          )}

          {/* AUDIT TRAIL TAB */}
          {activeTab === 'audit' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
               <h3 className="text-lg font-bold text-neutral-900 mb-6">Audit Trail & History</h3>
               <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
                  <div className="space-y-6 pl-2">
                    {[
                      { id: 'a1', text: 'Contact profile updated', date: new Date(Date.now() - 3600000) },
                      { id: 'a2', text: 'New deal "Villa Interior" added', date: new Date(Date.now() - 86400000) },
                      { id: 'a3', text: 'Contact created', date: parseISO(contact.createdAt) }
                    ].map((note, index, filteredNotes) => (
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
                  </div>
               </div>
            </div>
          )}

        </div>
      </div>

       <TaskModal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)}
        defaultCustomerName={contact.name}
        onSave={handleCreateTask}
      />
    </div>
  );
}
