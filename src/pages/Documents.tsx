import React, { useState } from 'react';
import { Search, Filter, Download, FileText, Eye, FileCheck } from 'lucide-react';
import { format } from 'date-fns';

const dummyDocuments = [
  { id: 'INV-2026-001', type: 'Invoice', customerName: 'Rajesh Kumar', projectName: 'Villa Interior', amount: 450000, date: '2026-06-01', status: 'Paid' },
  { id: 'QT-2026-042', type: 'Quotation', customerName: 'Anita Singh', projectName: 'Office Renovation', amount: 1200000, date: '2026-06-05', status: 'Pending' },
  { id: 'INV-2026-002', type: 'Invoice', customerName: 'Meera Reddy', projectName: 'Kitchen Setup', amount: 85000, date: '2026-06-03', status: 'Unpaid' },
  { id: 'QT-2026-043', type: 'Quotation', customerName: 'Vikram Gupta', projectName: 'Living Room Design', amount: 250000, date: '2026-06-06', status: 'Approved' },
  { id: 'INV-2026-003', type: 'Invoice', customerName: 'Sneha Patel', projectName: 'Bedroom Wardrobes', amount: 120000, date: '2026-05-28', status: 'Paid' },
];

export default function Documents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | 'Invoices' | 'Quotations'>('All');

  const filteredDocs = dummyDocuments.filter(doc => {
    const matchesSearch = doc.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || doc.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'All' || (activeTab === 'Invoices' && doc.type === 'Invoice') || (activeTab === 'Quotations' && doc.type === 'Quotation');
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6 pb-24 lg:pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Invoices & Quotations</h2>
          <p className="text-sm text-neutral-500 mt-1">Manage and track all customer billing documents and estimates.</p>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex bg-neutral-100 p-1 rounded-lg w-full sm:w-auto">
            {['All', 'Invoices', 'Quotations'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`flex-1 sm:flex-none px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                  activeTab === tab ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search doc ID or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-neutral-50"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-neutral-200 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-50">
              <Filter className="h-4 w-4" /> <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Document ID</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Type / Status</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Customer / Project</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-neutral-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-100">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${doc.type === 'Invoice' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                        {doc.type === 'Invoice' ? <FileCheck className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                      </div>
                      <span className="text-sm font-bold text-neutral-900">{doc.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-neutral-700 font-medium">{doc.type}</span>
                      <span className={`inline-flex w-fit items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        doc.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' :
                        doc.status === 'Approved' ? 'bg-blue-100 text-blue-800' :
                        doc.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-neutral-900">{doc.customerName}</div>
                    <div className="text-xs text-neutral-500">{doc.projectName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-neutral-900">
                    ₹{doc.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">
                    {format(new Date(doc.date), 'MMM d, yyyy')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-2">
                       <button className="p-2 text-neutral-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="View Document">
                          <Eye className="w-4 h-4" />
                       </button>
                       <button className="p-2 text-neutral-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Download PDF">
                          <Download className="w-4 h-4" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredDocs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-neutral-500">
                    No documents found matching "{searchTerm}"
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
