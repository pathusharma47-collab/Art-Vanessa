import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { dummyTasks } from '../data';
import { Task, TaskStatus } from '../types';
import { cn } from '../lib/utils';
import { Plus, Search, Filter, Calendar, Flag, Settings } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import ManageStagesModal from '../components/ManageStagesModal';
import CardDetailModal from '../components/CardDetailModal';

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

const INITIAL_STAGE_COLORS: Record<string, { headerBg: string, headerBorder: string, headerShadow: string, text: string }> = {
  'New Project': { headerBg: 'bg-indigo-500', headerBorder: 'border-indigo-600', headerShadow: 'shadow-[0_4px_0_0_#3730a3]', text: 'text-white' },
  'Design Planning': { headerBg: 'bg-purple-500', headerBorder: 'border-purple-600', headerShadow: 'shadow-[0_4px_0_0_#5b21b6]', text: 'text-white' },
  'Material Planning': { headerBg: 'bg-pink-500', headerBorder: 'border-pink-600', headerShadow: 'shadow-[0_4px_0_0_#9d174d]', text: 'text-white' },
  'Material Procurement': { headerBg: 'bg-rose-500', headerBorder: 'border-rose-600', headerShadow: 'shadow-[0_4px_0_0_#9f1239]', text: 'text-white' },
  'Work In Progress': { headerBg: 'bg-blue-500', headerBorder: 'border-blue-600', headerShadow: 'shadow-[0_4px_0_0_#1d4ed8]', text: 'text-white' },
  'Installation Scheduled': { headerBg: 'bg-orange-500', headerBorder: 'border-orange-600', headerShadow: 'shadow-[0_4px_0_0_#c2410c]', text: 'text-white' },
  'Installation Completed': { headerBg: 'bg-emerald-500', headerBorder: 'border-emerald-600', headerShadow: 'shadow-[0_4px_0_0_#047857]', text: 'text-white' },
  'Project Closed': { headerBg: 'bg-slate-500', headerBorder: 'border-slate-600', headerShadow: 'shadow-[0_4px_0_0_#334155]', text: 'text-white' }
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(dummyTasks);
  const [searchTerm, setSearchTerm] = useState('');

  // Stages State
  const [stages, setStages] = useState<string[]>(TASK_STATUSES);
  const [stageColors, setStageColors] = useState<Record<string, any>>(INITIAL_STAGE_COLORS);
  const [isManageStagesOpen, setIsManageStagesOpen] = useState(false);

  // Modal State
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Group tasks by status
  const columns = stages.map(status => {
    return {
      id: status,
      title: status,
      color: stageColors[status] || { headerBg: 'bg-neutral-500', headerBorder: 'border-neutral-600', headerShadow: 'shadow-[0_4px_0_0_#737373]', text: 'text-white' },
      items: tasks.filter(task => task.status === status && (
        task.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      ))
    };
  });

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const taskId = draggableId;
    const newStatus = destination.droppableId as TaskStatus;

    setTasks(prevTasks =>
      prevTasks.map(task => (task.id === taskId ? { ...task, status: newStatus } : task))
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[24px] font-semibold tracking-tight text-neutral-900">Task Management</h2>
        <div className="flex space-x-3">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search tasks..."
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
            Add Task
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
                      {column.items.map((task, index) => (
                        // @ts-ignore
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              onClick={() => setSelectedTask(task)}
                              className={cn(
                                'bg-white p-4 rounded-xl shadow-[0_4px_0_0_#d1d5db] border-2 border-neutral-200 cursor-grab active:cursor-grabbing transition-transform transition-shadow',
                                snapshot.isDragging ? 'rotate-2 scale-[1.02] shadow-[0_8px_0_0_#9ca3af]' : 'hover:-translate-y-1 hover:shadow-[0_6px_0_0_#d1d5db] active:translate-y-1 active:shadow-none'
                              )}
                            >
                              <div className="flex justify-between items-start mb-3">
                                <h4 className="text-[15px] font-bold text-neutral-900 leading-tight">{task.projectName}</h4>
                                <span title={task.priority} className={cn(
                                  'flex items-center justify-center p-1 rounded-md border',
                                  task.priority === 'High' ? 'text-red-600 bg-red-50 border-red-200' :
                                  task.priority === 'Medium' ? 'text-amber-600 bg-amber-50 border-amber-200' :
                                  'text-emerald-600 bg-emerald-50 border-emerald-200'
                                )}>
                                  <Flag className="h-3 w-3 fill-current" />
                                </span>
                              </div>
                              <p className="text-[13px] text-neutral-600 line-clamp-2 mb-4 leading-relaxed font-medium">{task.description}</p>
                              
                              <div className="flex justify-between items-center pt-3 border-t border-neutral-100/80">
                                <div className="flex items-center text-[12px] font-semibold text-neutral-500 bg-neutral-50 px-2 py-1 rounded-md border border-neutral-100" title={`Due: ${format(parseISO(task.dueDate), 'MMM d, yyyy')}`}>
                                  <Calendar className="h-3.5 w-3.5 mr-1.5 text-neutral-400" />
                                  {format(parseISO(task.dueDate), 'MMM d')}
                                </div>
                                <div className="flex items-center gap-3">
                                  <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">{task.id}</span>
                                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-primary-600 border border-primary-700/60 text-[10px] font-bold text-white shadow-sm" title={`Assignee: ${task.assignedUser}`}>
                                    {task.assignedUser.split(' ').map(n => n[0]).join('')}
                                  </span>
                                </div>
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
        title="Task"
      />

      {selectedTask && (
        <CardDetailModal
          isOpen={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          title={`Task: ${selectedTask.projectName}`}
          subtitle={`Task Priority: ${selectedTask.priority}`}
          details={[
            { label: 'Current Status', value: selectedTask.status },
            { label: 'Description', value: selectedTask.description },
            { label: 'Assigned User', value: selectedTask.assignedUser },
            { label: 'Due Date', value: format(parseISO(selectedTask.dueDate), 'PP') }
          ]}
        />
      )}
    </div>
  );
}
