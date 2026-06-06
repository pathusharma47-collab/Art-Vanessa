import React, { useMemo, useState } from 'react';
import { Download, Users, Target, CheckCircle, TrendingUp, Award, Search, Filter } from 'lucide-react';
import { dummyUsers, dummyDeals, dummyTasks, dummyLeads } from '../data';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function Reports() {
  const [searchTerm, setSearchTerm] = useState('');

  const userPerformance = useMemo(() => {
    return dummyUsers.map(user => {
      const userLeads = dummyLeads.filter(l => l.assignedTo === user.name);
      const userDeals = dummyDeals.filter(d => d.salesPerson === user.name);
      const userTasks = dummyTasks.filter(t => t.assignedUser === user.name);
      const tasksCompleted = userTasks.filter(t => ['Installation Completed', 'Project Closed'].includes(t.status)).length;
      const wonDeals = userDeals.filter(d => d.stage === 'Project Approved');
      const wonDealsValue = wonDeals.reduce((acc, curr) => acc + curr.dealValue, 0);
      
      const conversionRate = userLeads.length > 0 ? (wonDeals.length / userLeads.length) * 100 : 0;

      return {
        ...user,
        leadsCount: userLeads.length,
        dealsCount: userDeals.length,
        wonDealsValue,
        tasksAssigned: userTasks.length,
        tasksCompleted,
        taskProgress: userTasks.length > 0 ? Math.round((tasksCompleted / userTasks.length) * 100) : 0,
        conversionRate: Math.round(conversionRate)
      };
    }).sort((a, b) => b.wonDealsValue - a.wonDealsValue);
  }, []);

  const kpis = useMemo(() => {
    const totalLeads = userPerformance.reduce((acc, curr) => acc + curr.leadsCount, 0);
    const totalDealsValue = userPerformance.reduce((acc, curr) => acc + curr.wonDealsValue, 0);
    const totalTasksAssigned = userPerformance.reduce((acc, curr) => acc + curr.tasksAssigned, 0);
    const totalTasksCompleted = userPerformance.reduce((acc, curr) => acc + curr.tasksCompleted, 0);
    
    return [
      { name: 'Active Team Members', value: dummyUsers.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
      { name: 'Total Revenue Generated', value: `₹${(totalDealsValue / 100000).toFixed(1)}L`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { name: 'Avg. Conversion Rate', value: `${userPerformance.length > 0 ? Math.round(userPerformance.reduce((acc, curr) => acc + curr.conversionRate, 0) / userPerformance.length) : 0}%`, icon: Target, color: 'text-purple-600', bg: 'bg-purple-50' },
      { name: 'Team Task Completion', value: `${totalTasksAssigned > 0 ? Math.round((totalTasksCompleted / totalTasksAssigned) * 100) : 0}%`, icon: CheckCircle, color: 'text-amber-600', bg: 'bg-amber-50' }
    ];
  }, [userPerformance]);

  const filteredUsers = userPerformance.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // Chart data
  const taskCompletionData = userPerformance.map(u => ({
    name: u.name,
    Completed: u.tasksCompleted,
    Assigned: u.tasksAssigned
  }));

  const revenueData = userPerformance.map(u => ({
    name: u.name,
    Revenue: u.wonDealsValue
  })).filter(u => u.Revenue > 0);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">User Performance</h2>
          <p className="text-sm text-neutral-500 mt-1">Detailed reporting on team KPIs, deal conversions, and task completion.</p>
        </div>
        <button className="inline-flex items-center gap-x-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-neutral-700 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50 transition-colors">
          <Download className="h-4 w-4 text-neutral-500" />
          Export CSV
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.name} className="bg-white rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${kpi.bg}`}>
                <kpi.icon className={`h-6 w-6 ${kpi.color}`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-500">{kpi.name}</p>
                <p className="text-2xl font-black text-neutral-900 mt-0.5">{kpi.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Team Member */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-neutral-900 mb-6 flex items-center justify-between">
            Revenue Contribution
            <Award className="h-4 w-4 text-amber-500" />
          </h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f5f5f5" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#374151', fontWeight: 600 }} axisLine={false} tickLine={false} width={80} />
                <RechartsTooltip formatter={(value: number) => `₹${value.toLocaleString()}`} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} cursor={{ fill: '#f3f4f6' }} />
                <Bar dataKey="Revenue" radius={[0, 4, 4, 0]} barSize={24}>
                  {revenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Task Completion Rate */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-neutral-900 mb-6">Task Completion Output</h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={taskCompletionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                <Line type="monotone" dataKey="Assigned" stroke="#d1d5db" strokeWidth={3} dot={{ r: 4, fill: '#d1d5db', strokeWidth: 0 }} />
                <Line type="monotone" dataKey="Completed" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Comprehensive Data Table */}
      <div className="bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="text-lg font-bold text-neutral-900">User Performance Directory</h3>
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-neutral-50"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-neutral-200 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-50">
              <Filter className="h-4 w-4" /> Filter
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">User / Role</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Leads Handled</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Conv. Rate</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Revenue Won</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Task Progress</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold border border-primary-200">
                        {user.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-neutral-900">{user.name}</div>
                        <div className="text-xs text-neutral-500">{user.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-neutral-900">{user.leadsCount}</span>
                    <span className="text-xs text-neutral-400 ml-1">leads</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      user.conversionRate > 20 ? 'bg-emerald-100 text-emerald-800' :
                      user.conversionRate > 0 ? 'bg-amber-100 text-amber-800' : 'bg-neutral-100 text-neutral-800'
                    }`}>
                      {user.conversionRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-neutral-900">
                    {user.wonDealsValue > 0 ? `₹${user.wonDealsValue.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-full bg-neutral-200 rounded-full h-2 max-w-[120px]">
                        <div 
                          className={`h-2 rounded-full ${user.taskProgress === 100 ? 'bg-emerald-500' : 'bg-primary-500'}`} 
                          style={{ width: `${user.taskProgress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-neutral-700">{user.taskProgress}%</span>
                    </div>
                    <div className="text-[10px] text-neutral-500 mt-1">{user.tasksCompleted} / {user.tasksAssigned} completed</div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-neutral-500">
                    No users found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

