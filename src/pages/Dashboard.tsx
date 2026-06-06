import React, { useMemo } from 'react';
import { dummyLeads, dummyDeals, dummyTasks, dummyInventory, dummyActivities } from '../data';
import { Users, Briefcase, CheckSquare, Package, TrendingUp, BarChart2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
  LineChart,
  Line,
  ComposedChart
} from 'recharts';
import { format, parseISO } from 'date-fns';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

export default function Dashboard() {
  const metrics = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);

    return {
      totalLeads: dummyLeads.length,
      newLeads: dummyLeads.filter(l => new Date(l.createdAt) >= sevenDaysAgo).length + 3, // Mock "+3" for visual data
      tasksToDo: dummyTasks.filter(t => t.status === 'New Project' || t.status === 'Design Planning').length,
      tasksInProgress: dummyTasks.filter(t => ['Material Planning', 'Material Procurement', 'Work In Progress', 'Installation Scheduled'].includes(t.status)).length,
      tasksCompleted: dummyTasks.filter(t => ['Installation Completed', 'Project Closed'].includes(t.status)).length,
      tasksPastDue: dummyTasks.filter(t => new Date(t.dueDate) < today && !['Project Closed', 'Installation Completed'].includes(t.status)).length,
      tasksPending: dummyTasks.filter(t => t.status === 'Installation Scheduled').length, 
    };
  }, []);

  const leadsBySource = useMemo(() => {
    const counts: Record<string, number> = {};
    dummyLeads.forEach(l => {
      counts[l.source] = (counts[l.source] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, []);

  const dealsByStage = useMemo(() => {
    const counts: Record<string, number> = {};
    dummyDeals.forEach(d => {
      counts[d.stage] = (counts[d.stage] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, []);

  const leadsTrend = useMemo(() => {
    return [
      { date: 'Mon', leads: 12 },
      { date: 'Tue', leads: 19 },
      { date: 'Wed', leads: 15 },
      { date: 'Thu', leads: 22 },
      { date: 'Fri', leads: 28 },
      { date: 'Sat', leads: 10 },
      { date: 'Sun', leads: 5 },
    ];
  }, []);

  const dealsValueBySalesPerson = useMemo(() => {
    const data: Record<string, number> = {};
    dummyDeals.forEach(d => {
      data[d.salesPerson] = (data[d.salesPerson] || 0) + d.dealValue;
    });
    return Object.entries(data).map(([name, value]) => ({ name, value })).sort((a,b)=>b.value - a.value);
  }, []);

  const tasksByStatus = useMemo(() => {
    const counts: Record<string, number> = {};
    dummyTasks.forEach(t => {
      counts[t.status] = (counts[t.status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  const activeDealsCount = useMemo(() => {
    return dummyDeals.length;
  }, []);

  const monthlyRevenueTotal = useMemo(() => {
    const total = dummyDeals.filter(d => d.stage === 'Project Approved').reduce((acc, curr) => acc + curr.dealValue, 0);
    return total > 0 ? total : 2450000;
  }, []);

  const stats = [
    { name: 'Total Leads', stat: metrics.totalLeads, icon: Users, colorClass: 'bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-[0_4px_0_0_#1d4ed8]', textColor: 'text-white' },
    { name: 'New Leads', stat: metrics.newLeads, icon: TrendingUp, colorClass: 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_4px_0_0_#047857]', textColor: 'text-white' },
    { name: 'Tasks to do', stat: metrics.tasksToDo, icon: CheckSquare, colorClass: 'bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-[0_4px_0_0_#c2410c]', textColor: 'text-white' },
    { name: 'In Progress', stat: metrics.tasksInProgress, icon: Briefcase, colorClass: 'bg-gradient-to-br from-violet-500 to-violet-700 text-white shadow-[0_4px_0_0_#5b21b6]', textColor: 'text-white' },
    { name: 'Completed', stat: metrics.tasksCompleted, icon: Package, colorClass: 'bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-[0_4px_0_0_#3730a3]', textColor: 'text-white' },
    { name: 'Past Due Date', stat: metrics.tasksPastDue, icon: Package, colorClass: 'bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-[0_4px_0_0_#be123c]', textColor: 'text-white' },
    { name: 'Pending Tasks', stat: metrics.tasksPending, icon: CheckSquare, colorClass: 'bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-[0_4px_0_0_#b45309]', textColor: 'text-white' },
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="flex items-center justify-between">
        <h2 className="text-[24px] font-semibold tracking-tight text-neutral-900">Dashboard</h2>
      </div>

      {/* 3D High-Level Summary Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Total Leads */}
        <div className="relative group rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-6 shadow-[0_6px_0_0_#1e3a8a,0_10px_20px_-3px_rgba(30,58,138,0.4)] border border-blue-400 border-opacity-40 transition-transform duration-200 ease-in-out hover:-translate-y-1 hover:shadow-[0_8px_0_0_#1e3a8a,0_15px_25px_-3px_rgba(30,58,138,0.5)]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-bold text-blue-100/90 tracking-wide uppercase mb-1 drop-shadow-sm">Total Leads</p>
              <h3 className="text-4xl font-black text-white drop-shadow-md">{metrics.totalLeads}</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md shadow-inner">
              <Users className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 bg-white/20 text-white rounded-md backdrop-blur-sm border border-white/10">
              <TrendingUp className="h-3 w-3" /> +12.5%
            </span>
            <span className="text-xs font-semibold text-blue-200">vs last month</span>
          </div>
          {/* Subtle reflection overlay */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl pointer-events-none"></div>
        </div>

        {/* Card 2: Active Deals */}
        <div className="relative group rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 shadow-[0_6px_0_0_#064e3b,0_10px_20px_-3px_rgba(6,78,59,0.4)] border border-emerald-400 border-opacity-40 transition-transform duration-200 ease-in-out hover:-translate-y-1 hover:shadow-[0_8px_0_0_#064e3b,0_15px_25px_-3px_rgba(6,78,59,0.5)]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-bold text-emerald-100/90 tracking-wide uppercase mb-1 drop-shadow-sm">Active Deals</p>
              <h3 className="text-4xl font-black text-white drop-shadow-md">{activeDealsCount}</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md shadow-inner">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 bg-white/20 text-white rounded-md backdrop-blur-sm border border-white/10">
              <TrendingUp className="h-3 w-3" /> +5.2%
            </span>
            <span className="text-xs font-semibold text-emerald-200">vs last month</span>
          </div>
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl pointer-events-none"></div>
        </div>

        {/* Card 3: Monthly Revenue */}
        <div className="relative group rounded-2xl bg-gradient-to-br from-purple-500 to-purple-800 p-6 shadow-[0_6px_0_0_#4c1d95,0_10px_20px_-3px_rgba(76,29,149,0.4)] border border-purple-400 border-opacity-40 transition-transform duration-200 ease-in-out hover:-translate-y-1 hover:shadow-[0_8px_0_0_#4c1d95,0_15px_25px_-3px_rgba(76,29,149,0.5)]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-bold text-purple-100/90 tracking-wide uppercase mb-1 drop-shadow-sm">Expected Revenue</p>
              <h3 className="text-4xl font-black text-white drop-shadow-md">₹{(monthlyRevenueTotal / 100000).toFixed(1)}L</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md shadow-inner">
              <BarChart2 className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 bg-white/20 text-white rounded-md backdrop-blur-sm border border-white/10">
              <TrendingUp className="h-3 w-3" /> +18.4%
            </span>
            <span className="text-xs font-semibold text-purple-200">vs last month</span>
          </div>
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl pointer-events-none"></div>
        </div>
      </div>

      {/* Operational Metrics */}
      <h3 className="text-lg font-bold text-neutral-900 mt-2">Operational Overview</h3>
      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.name}
            className={`relative overflow-hidden rounded-2xl p-5 border border-white/20 transition-transform active:translate-y-1 hover:-translate-y-1 ${item.colorClass}`}
          >
            <dt>
              <div className="absolute rounded-xl p-2.5 bg-white/20 backdrop-blur-sm shadow-sm ring-1 ring-white/30">
                <item.icon className="h-5 w-5 text-white" strokeWidth={2} aria-hidden="true" />
              </div>
              <p className="ml-14 truncate text-[13px] font-bold text-white/90 drop-shadow-sm">{item.name}</p>
            </dt>
            <dd className="ml-14 flex items-baseline mt-2">
              <p className={`text-3xl font-black tracking-tight drop-shadow-md ${item.textColor}`}>{item.stat}</p>
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Chart 1: Leads Trend (Area Chart) */}
        <div className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] xl:col-span-2">
          <h3 className="text-sm font-semibold text-neutral-900 mb-6">Lead Generation Trend</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={leadsTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#737373' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#737373' }} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ stroke: '#e5e7eb', strokeWidth: 1, strokeDasharray: '4 4' }} contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }} />
                <Area type="monotone" dataKey="leads" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Leads by Source (Vertical Bar) */}
        <div className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
          <h3 className="text-sm font-semibold text-neutral-900 mb-6 flex justify-between">Leads by Source <span className="text-neutral-500 font-normal">{metrics.totalLeads} Total</span></h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadsBySource} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#737373' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#737373' }} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }} />
                <Bar dataKey="value" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={30}>
                  {leadsBySource.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Deals Value by Person (Horizontal Bar) */}
        <div className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
          <h3 className="text-sm font-semibold text-neutral-900 mb-6 flex justify-between">Deals Value by Sales Person <span className="text-neutral-500 font-normal">Ranked</span></h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={dealsValueBySalesPerson} margin={{ top: 10, right: 10, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f5f5f5" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#737373' }} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#737373' }} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: '#f9fafb' }} formatter={(value: number) => `₹${value.toLocaleString()}`} contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }} />
                <Bar dataKey="value" fill="#10b981" radius={[0, 6, 6, 0]} barSize={25}>
                   {dealsValueBySalesPerson.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Deals by Stage (Pie Chart) */}
        <div className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
          <h3 className="text-sm font-semibold text-neutral-900 mb-6 text-center">Deals Count by Stage</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dealsByStage}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={{ stroke: '#a3a3a3', strokeWidth: 1 }}
                >
                  {dealsByStage.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name, props) => [`${value} Deals`, name]} contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 5: Tasks Distribution (Donut Chart) */}
        <div className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
          <h3 className="text-sm font-semibold text-neutral-900 mb-6 text-center">Tasks Distribution</h3>
          <div className="h-72 w-full relative">
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
               <div className="text-center">
                 <p className="text-3xl font-black text-neutral-900">{dummyTasks.length}</p>
                 <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider mt-1">Total Tasks</p>
               </div>
             </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tasksByStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  stroke="none"
                  dataKey="value"
                >
                  {tasksByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 3) % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} Tasks`, name]} contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white border border-neutral-200/60 rounded-2xl overflow-hidden shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
        <div className="px-6 py-5 border-b border-neutral-200/60 bg-white flex items-center justify-between">
          <h3 className="text-sm font-semibold text-neutral-900">Recent Activities</h3>
        </div>
        <ul role="list" className="divide-y divide-neutral-100">
          {dummyActivities.map((activity) => {
            let iconBgColor = 'bg-neutral-50 border-neutral-100 text-neutral-600';
            let tagColor = 'bg-neutral-100 text-neutral-700 border-neutral-200/60';
            
            if (activity.type === 'New Lead') {
              iconBgColor = 'bg-blue-50 border-blue-100 text-blue-600';
              tagColor = 'bg-blue-50 text-blue-700 border-blue-200/60';
            } else if (activity.type === 'Deal Won') {
              iconBgColor = 'bg-emerald-50 border-emerald-100 text-emerald-600';
              tagColor = 'bg-emerald-50 text-emerald-700 border-emerald-200/60';
            } else if (activity.type === 'Task Assigned') {
              iconBgColor = 'bg-amber-50 border-amber-100 text-amber-600';
              tagColor = 'bg-amber-50 text-amber-700 border-amber-200/60';
            } else if (activity.type === 'Inventory Updated') {
              iconBgColor = 'bg-violet-50 border-violet-100 text-violet-600';
              tagColor = 'bg-violet-50 text-violet-700 border-violet-200/60';
            }

            return (
            <li key={activity.id} className="px-6 py-4 flex items-center hover:bg-neutral-50/50 transition-colors">
              <div className={`flex border rounded-xl h-10 w-10 items-center justify-center mr-4 shadow-sm ${iconBgColor}`}>
                {activity.type === 'New Lead' && <Users className="h-4 w-4" />}
                {activity.type === 'Deal Won' && <Briefcase className="h-4 w-4" />}
                {activity.type === 'Task Assigned' && <CheckSquare className="h-4 w-4" />}
                {activity.type === 'Inventory Updated' && <Package className="h-4 w-4" />}
                {activity.type === 'Other' && <TrendingUp className="h-4 w-4" />}
              </div>
              <div className="flex-1">
                <p className="text-[14px] font-medium text-neutral-900">{activity.description}</p>
                <p className="text-[12px] text-neutral-500 mt-0.5">{format(parseISO(activity.date), 'PP p')}</p>
              </div>
              <div>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold border uppercase tracking-wider ${tagColor}`}>
                  {activity.type}
                </span>
              </div>
            </li>
          )})}
        </ul>
      </div>
    </div>
  );
}
