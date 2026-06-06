import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { dummyDeals } from '../data';
import { Deal, DealStage } from '../types';
import { cn } from '../lib/utils';
import { Plus, Search, Filter, Calendar, Settings } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import ManageStagesModal from '../components/ManageStagesModal';
import CardDetailModal from '../components/CardDetailModal';

const DEAL_STAGES: DealStage[] = [
  'Proposal Sent',
  'Negotiation',
  'Advance Payment Pending',
  'Advance Payment Received',
  'Project Approved'
];

const INITIAL_STAGE_COLORS: Record<string, { headerBg: string, headerBorder: string, headerShadow: string, text: string }> = {
  'Proposal Sent': { headerBg: 'bg-orange-500', headerBorder: 'border-orange-600', headerShadow: 'shadow-[0_4px_0_0_#c2410c]', text: 'text-white' },
  'Negotiation': { headerBg: 'bg-amber-500', headerBorder: 'border-amber-600', headerShadow: 'shadow-[0_4px_0_0_#b45309]', text: 'text-white' },
  'Advance Payment Pending': { headerBg: 'bg-yellow-500', headerBorder: 'border-yellow-600', headerShadow: 'shadow-[0_4px_0_0_#ca8a04]', text: 'text-white' },
  'Advance Payment Received': { headerBg: 'bg-lime-500', headerBorder: 'border-lime-600', headerShadow: 'shadow-[0_4px_0_0_#4d7c0f]', text: 'text-white' },
  'Project Approved': { headerBg: 'bg-emerald-500', headerBorder: 'border-emerald-600', headerShadow: 'shadow-[0_4px_0_0_#047857]', text: 'text-white' }
};

export default function Deals() {
  const [deals, setDeals] = useState<Deal[]>(dummyDeals);
  const [searchTerm, setSearchTerm] = useState('');

  // Stages State
  const [stages, setStages] = useState<string[]>(DEAL_STAGES);
  const [stageColors, setStageColors] = useState<Record<string, any>>(INITIAL_STAGE_COLORS);
  const [isManageStagesOpen, setIsManageStagesOpen] = useState(false);

  // Modal State
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

  // Group deals by stage
  const columns = stages.map(stage => {
    return {
      id: stage,
      title: stage,
      color: stageColors[stage] || { headerBg: 'bg-neutral-500', headerBorder: 'border-neutral-600', headerShadow: 'shadow-[0_4px_0_0_#737373]', text: 'text-white' },
      items: deals.filter(deal => deal.stage === stage && (
        deal.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        deal.customerName.toLowerCase().includes(searchTerm.toLowerCase())
      ))
    };
  });

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const dealId = draggableId;
    const newStage = destination.droppableId as DealStage;

    setDeals(prevDeals =>
      prevDeals.map(deal => (deal.id === dealId ? { ...deal, stage: newStage } : deal))
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[24px] font-semibold tracking-tight text-neutral-900">Deals Pipeline</h2>
        <div className="flex space-x-3">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search deals..."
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
            Add Deal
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
                <div className="px-4 py-2 mt-3 bg-white/50 border-b border-t border-neutral-200/60 text-[12px] text-neutral-500 flex justify-between">
                  <span>Total Value</span>
                  <span className="font-bold text-neutral-900">
                    ₹{column.items.reduce((sum, item) => sum + item.dealValue, 0).toLocaleString()}
                  </span>
                </div>
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={cn('flex-1 overflow-y-auto p-3 space-y-4', snapshot.isDraggingOver ? 'bg-neutral-200/40 rounded-b-2xl' : '')}
                    >
                      {column.items.map((deal, index) => (
                        // @ts-ignore
                        <Draggable key={deal.id} draggableId={deal.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              onClick={() => setSelectedDeal(deal)}
                              className={cn(
                                'bg-white p-4 rounded-xl shadow-[0_4px_0_0_#d1d5db] border-2 border-neutral-200 cursor-grab active:cursor-grabbing transition-transform transition-shadow',
                                snapshot.isDragging ? 'rotate-2 scale-[1.02] shadow-[0_8px_0_0_#9ca3af]' : 'hover:-translate-y-1 hover:shadow-[0_6px_0_0_#d1d5db] active:translate-y-1 active:shadow-none'
                              )}
                            >
                              <div className="flex justify-between items-start mb-1.5">
                                <h4 className="text-[15px] font-bold text-neutral-900 line-clamp-1" title={deal.projectName}>
                                  {deal.projectName}
                                </h4>
                              </div>
                              <p className="text-[13px] text-neutral-500 mb-4 font-medium">{deal.customerName}</p>
                              <div className="flex items-center space-x-3 text-[12px] text-neutral-500 mb-3 font-medium">
                                <div className="flex items-center bg-neutral-50 px-2 py-1 rounded-md border border-neutral-100" title="Expected Start Date">
                                  <Calendar className="h-3.5 w-3.5 mr-1.5 text-neutral-400" />
                                  {format(parseISO(deal.expectedStartDate), 'MMM d, yyyy')}
                                </div>
                              </div>
                              <div className="flex justify-between items-center pt-3 border-t border-neutral-100/80">
                                <span className="text-[15px] font-bold text-neutral-900">
                                  ₹{deal.dealValue.toLocaleString()}
                                </span>
                                <span className="flex items-center justify-center h-6 w-6 rounded-full bg-primary-600 border border-primary-700/60 text-[10px] font-bold text-white shadow-sm" title={`Sales: ${deal.salesPerson}`}>
                                  {deal.salesPerson.split(' ').map(n => n[0]).join('')}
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
        title="Deal"
      />

      {selectedDeal && (
        <CardDetailModal
          isOpen={!!selectedDeal}
          onClose={() => setSelectedDeal(null)}
          title={`Deal: ${selectedDeal.projectName}`}
          subtitle={`Customer: ${selectedDeal.customerName}`}
          details={[
            { label: 'Current Stage', value: selectedDeal.stage },
            { label: 'Deal Value', value: `₹${selectedDeal.dealValue.toLocaleString()}` },
            { label: 'Sales Person', value: selectedDeal.salesPerson },
            { label: 'Expected Start', value: format(parseISO(selectedDeal.expectedStartDate), 'PP') }
          ]}
        />
      )}
    </div>
  );
}
