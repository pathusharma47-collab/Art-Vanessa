import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { dummyLeads } from '../data';
import { Lead, LeadStatus } from '../types';
import { cn } from '../lib/utils';
import { Plus, Search, Filter, Phone, Mail, Flame, Settings } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import ManageStagesModal from '../components/ManageStagesModal';
import LeadDetailModal from '../components/LeadDetailModal';

const LEAD_STAGES: LeadStatus[] = [
  'Inquiry',
  'Contacted',
  'Qualified',
  'Site Visit Scheduled',
  'Site Visit Completed',
  'Proposal Preparation',
  'Proposal Sent',
  'Follow Up'
];

const INITIAL_STAGE_COLORS: Record<string, { headerBg: string, headerBorder: string, headerShadow: string, text: string }> = {
  'Inquiry': { headerBg: 'bg-blue-500', headerBorder: 'border-blue-600', headerShadow: 'shadow-[0_4px_0_0_#1d4ed8]', text: 'text-white' },
  'Contacted': { headerBg: 'bg-indigo-500', headerBorder: 'border-indigo-600', headerShadow: 'shadow-[0_4px_0_0_#3730a3]', text: 'text-white' },
  'Qualified': { headerBg: 'bg-purple-500', headerBorder: 'border-purple-600', headerShadow: 'shadow-[0_4px_0_0_#5b21b6]', text: 'text-white' },
  'Site Visit Scheduled': { headerBg: 'bg-fuchsia-500', headerBorder: 'border-fuchsia-600', headerShadow: 'shadow-[0_4px_0_0_#86198f]', text: 'text-white' },
  'Site Visit Completed': { headerBg: 'bg-pink-500', headerBorder: 'border-pink-600', headerShadow: 'shadow-[0_4px_0_0_#9d174d]', text: 'text-white' },
  'Proposal Preparation': { headerBg: 'bg-rose-500', headerBorder: 'border-rose-600', headerShadow: 'shadow-[0_4px_0_0_#9f1239]', text: 'text-white' },
  'Proposal Sent': { headerBg: 'bg-orange-500', headerBorder: 'border-orange-600', headerShadow: 'shadow-[0_4px_0_0_#c2410c]', text: 'text-white' },
  'Follow Up': { headerBg: 'bg-emerald-500', headerBorder: 'border-emerald-600', headerShadow: 'shadow-[0_4px_0_0_#047857]', text: 'text-white' }
};

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>(dummyLeads);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dynamic stages
  const [stages, setStages] = useState<string[]>(LEAD_STAGES);
  const [stageColors, setStageColors] = useState<Record<string, any>>(INITIAL_STAGE_COLORS);
  const [isManageStagesOpen, setIsManageStagesOpen] = useState(false);

  // Modal
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Group leads by stage
  const columns = stages.map(stage => {
    return {
      id: stage,
      title: stage,
      color: stageColors[stage] || { headerBg: 'bg-neutral-500', headerBorder: 'border-neutral-600', headerShadow: 'shadow-[0_4px_0_0_#737373]', text: 'text-white' },
      items: leads.filter(lead => lead.status === stage && (
        lead.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.mobileNumber.includes(searchTerm)
      ))
    };
  });

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const leadId = draggableId;
    const newStatus = destination.droppableId as LeadStatus;

    setLeads(prevLeads =>
      prevLeads.map(lead => (lead.id === leadId ? { ...lead, status: newStatus } : lead))
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[24px] font-semibold tracking-tight text-neutral-900">CRM - Leads</h2>
        <div className="flex space-x-3">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search leads..."
              className="block w-64 rounded-lg py-2 pl-10 pr-3 text-[14px] text-neutral-900 bg-white border border-neutral-200/80 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsManageStagesOpen(true)}
            className="inline-flex items-center gap-x-2 rounded-lg bg-white px-4 py-2 text-[14px] font-medium text-neutral-700 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] border border-neutral-200/80 hover:bg-neutral-50 hover:text-neutral-900 transition-all"
          >
            <Settings className="-ml-0.5 h-4 w-4 text-neutral-400" />
            Stages
          </button>
          <button className="inline-flex items-center gap-x-2 rounded-lg bg-white px-4 py-2 text-[14px] font-medium text-neutral-700 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] border border-neutral-200/80 hover:bg-neutral-50 hover:text-neutral-900 transition-all">
            <Filter className="-ml-0.5 h-4 w-4 text-neutral-400" />
            Filter
          </button>
          <button className="inline-flex items-center gap-x-2 rounded-lg bg-primary-600 px-4 py-2 text-[14px] font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-600 transition-all">
            <Plus className="-ml-0.5 h-4 w-4" />
            Add Lead
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex h-full items-start space-x-5">
            {columns.map(column => (
              <div key={column.id} className="flex-shrink-0 w-[320px] flex flex-col h-[calc(100%-1rem)] bg-neutral-100/50 rounded-2xl border border-neutral-200/60 shadow-[0_1px_2px_0_rgba(0,0,0,0.01)]">
                <div className={cn(
                  'px-4 py-3 border-2 rounded-xl flex justify-between items-center -mt-2 -mx-[1px]',
                  column.color.headerBg,
                  column.color.headerBorder,
                  column.color.headerShadow
                )}>
                  <h3 className={cn("text-[14px] font-bold uppercase tracking-wide", column.color.text)}>{column.title}</h3>
                  <span className="inline-flex items-center rounded-lg bg-black/20 px-2 py-0.5 text-[12px] font-bold text-white">
                    {column.items.length}
                  </span>
                </div>
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={cn('flex-1 overflow-y-auto p-3 space-y-4 mt-3', snapshot.isDraggingOver ? 'bg-neutral-200/40 rounded-b-2xl' : '')}
                    >
                      {column.items.map((lead, index) => (
                        // @ts-ignore
                        <Draggable key={lead.id} draggableId={lead.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              onClick={() => setSelectedLead(lead)}
                              className={cn(
                                'bg-white p-4 rounded-xl shadow-[0_4px_0_0_#d1d5db] border-2 border-neutral-200 cursor-grab active:cursor-grabbing transition-transform transition-shadow',
                                snapshot.isDragging ? 'rotate-2 scale-[1.02] shadow-[0_8px_0_0_#9ca3af]' : 'hover:-translate-y-1 hover:shadow-[0_6px_0_0_#d1d5db] active:translate-y-1 active:shadow-none'
                              )}
                            >
                              <div className="flex justify-between items-start mb-1.5">
                                <h4 className="text-[15px] font-bold text-neutral-900">{lead.customerName}</h4>
                                <div className="flex items-center gap-1.5">
                                  {lead.pulse && (
                                    <span className={cn(
                                      'inline-flex items-center rounded px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider border',
                                      lead.pulse === 'Hot' ? 'bg-red-50 text-red-600 border-red-200' :
                                      lead.pulse === 'Warm' ? 'bg-orange-50 text-orange-600 border-orange-200' :
                                      'bg-blue-50 text-blue-600 border-blue-200'
                                    )}>
                                      <Flame className="w-3 h-3 mr-0.5" /> {lead.pulse}
                                    </span>
                                  )}
                                  <span className={cn(
                                    'inline-flex items-center rounded-md px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider border',
                                    lead.source === 'Website' ? 'bg-blue-50 text-blue-700 border-blue-200/50' :
                                    lead.source === 'WhatsApp' ? 'bg-green-50 text-green-700 border-green-200/50' :
                                    lead.source === 'Walk-In' ? 'bg-purple-50 text-purple-700 border-purple-200/50' :
                                    'bg-neutral-50 text-neutral-600 border-neutral-200/50'
                                  )}>
                                    {lead.source}
                                  </span>
                                </div>
                              </div>
                              {lead.companyName && (
                                <p className="text-[13px] font-medium text-neutral-400 mb-2 truncate">{lead.companyName}</p>
                              )}
                              <p className="text-[13px] text-neutral-600 line-clamp-2 mb-4 leading-relaxed">{lead.requirement}</p>
                              <div className="flex justify-between items-center pt-3 border-t border-neutral-100/80">
                                <div className="flex items-center text-[12px] font-semibold text-neutral-500">
                                  <Phone className="h-3.5 w-3.5 mr-1.5 text-neutral-400" />
                                  {lead.mobileNumber}
                                </div>
                                <span className="text-[11px] font-bold text-neutral-400">
                                  {format(parseISO(lead.createdAt), 'MMM d')}
                                </span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>

      <ManageStagesModal 
        isOpen={isManageStagesOpen}
        onClose={() => setIsManageStagesOpen(false)}
        stages={stages}
        setStages={setStages}
        stageColors={stageColors}
        setStageColors={setStageColors}
        title="Lead"
      />

      {selectedLead && (
        <LeadDetailModal
          isOpen={!!selectedLead}
          onClose={() => setSelectedLead(null)}
          lead={selectedLead}
          onUpdateLead={(updatedLead) => {
            setLeads(leads.map(l => l.id === updatedLead.id ? updatedLead : l));
            setSelectedLead(updatedLead);
          }}
        />
      )}
    </div>
  );
}
