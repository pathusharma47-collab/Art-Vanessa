import React, { useState } from 'react';
import { dummyUsers } from '../data';
import { User, Plus, Search, CheckCircle, XCircle, Link2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const INTEGRATIONS = [
  { id: 'justdial', name: 'JustDial Integration', status: 'Disconnected' },
  { id: 'indiamart', name: 'IndiaMART Integration', status: 'Disconnected' },
  { id: 'whatsapp', name: 'WhatsApp Business API', status: 'Disconnected' },
  { id: 'website', name: 'Website Contact Form', status: 'Connected' }
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'users' | 'integrations'>('users');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[24px] font-semibold tracking-tight text-neutral-900">Admin Settings</h2>
      </div>

      <div className="border-b border-neutral-200/80">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('users')}
            className={`${
              activeTab === 'users'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700'
            } whitespace-nowrap border-b-2 py-4 px-1 text-[14px] font-medium transition-colors`}
          >
            User Management
          </button>
          <button
            onClick={() => setActiveTab('integrations')}
            className={`${
              activeTab === 'integrations'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700'
            } whitespace-nowrap border-b-2 py-4 px-1 text-[14px] font-medium transition-colors`}
          >
            Integrations
          </button>
        </nav>
      </div>

      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-[16px] font-semibold text-neutral-900">System Users</h3>
            <button className="inline-flex items-center gap-x-2 rounded-lg bg-primary-600 px-4 py-2 text-[14px] font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-600 transition-all">
              <Plus className="-ml-0.5 h-4 w-4" />
              Add User
            </button>
          </div>
          <div className="bg-white border border-neutral-200/80 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] rounded-2xl overflow-hidden">
            <table className="min-w-full divide-y divide-neutral-200/60">
              <thead className="bg-neutral-50/50">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Role</th>
                  <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Joined</th>
                  <th scope="col" className="px-6 py-4 text-right text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-neutral-100">
                {dummyUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-9 w-9 bg-primary-600 rounded-full flex items-center justify-center text-[12px] font-bold text-white shadow-sm">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="ml-4">
                          <div className="text-[14px] font-medium text-neutral-900">{user.name}</div>
                          <div className="text-[13px] text-neutral-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-[14px] font-medium text-neutral-700">{user.role}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wider ${user.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-200/50' : 'bg-neutral-50 text-neutral-600 border border-neutral-200/50'}`}>
                        {user.status === 'Active' ? <CheckCircle className="mr-1 h-3.5 w-3.5" /> : <XCircle className="mr-1 h-3.5 w-3.5" />}
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[14px] text-neutral-500">
                      {format(parseISO(user.createdAt), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-[14px] font-medium">
                      <button className="text-neutral-500 hover:text-neutral-900 transition-colors">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'integrations' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-neutral-900">External Integrations</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {INTEGRATIONS.map((integration) => (
              <div key={integration.id} className="bg-white border border-neutral-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-neutral-100 rounded-md flex items-center justify-center mr-3">
                      <Link2 className="h-5 w-5 text-neutral-500" />
                    </div>
                    <div>
                      <h4 className="text-base font-medium text-neutral-900">{integration.name}</h4>
                      <p className={`text-xs ${integration.status === 'Connected' ? 'text-green-600' : 'text-neutral-500'}`}>
                        {integration.status}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor={`${integration.id}-key`} className="block text-sm font-medium text-neutral-700">API Key / Token</label>
                    <div className="mt-1">
                      <input
                        type="password"
                        name="apiKey"
                        id={`${integration.id}-key`}
                        className="block w-full rounded-md border-0 py-1.5 text-neutral-900 ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-900 sm:text-sm sm:leading-6"
                        placeholder="Enter API Key"
                        defaultValue={integration.status === 'Connected' ? '************************' : ''}
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-2">
                    <button className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50">
                      Test Connection
                    </button>
                    <button className="inline-flex items-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
                      Save Settings
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
