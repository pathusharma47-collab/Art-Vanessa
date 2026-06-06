import React, { useState } from 'react';
import { dummySiteVisits } from '../data';
import { Plus, Search, MapPin, Calendar, User } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { SiteVisitReport } from '../types';

export default function SiteVisits() {
  const [reports, setReports] = useState<SiteVisitReport[]>(dummySiteVisits);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState<SiteVisitReport | null>(null);

  const filteredReports = reports.filter(r => 
    r.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.siteAddress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[24px] font-semibold tracking-tight text-neutral-900">Site Visit Reports</h2>
        <div className="flex space-x-3">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search reports..."
              className="block w-64 rounded-lg py-2 pl-10 pr-3 text-[14px] text-neutral-900 bg-white border border-neutral-200/80 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="inline-flex items-center gap-x-2 rounded-lg bg-primary-600 px-4 py-2 text-[14px] font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-600 transition-all">
            <Plus className="-ml-0.5 h-4 w-4" />
            New Report
          </button>
        </div>
      </div>

      <div className="bg-white border border-neutral-200/80 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] rounded-2xl overflow-hidden flex min-h-[500px]">
        {/* Table/List */}
        <div className={`flex-1 overflow-x-auto ${selectedReport ? 'hidden md:block md:w-1/2 md:flex-none border-r border-neutral-200/60' : 'w-full'}`}>
          <table className="min-w-full divide-y divide-neutral-200/60">
            <thead className="bg-neutral-50/50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Customer</th>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Address</th>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Exec</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-100">
              {filteredReports.map((report) => (
                <tr 
                  key={report.id} 
                  className={`hover:bg-neutral-50/80 cursor-pointer transition-colors ${selectedReport?.id === report.id ? 'bg-neutral-50 ring-1 ring-inset ring-neutral-200' : ''}`}
                  onClick={() => setSelectedReport(report)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-[14px] font-medium text-neutral-900">{report.customerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-[14px] text-neutral-500">{format(parseISO(report.visitDate), 'MMM d, yyyy')}</td>
                  <td className="px-6 py-4 text-[14px] text-neutral-500 max-w-[200px] truncate">{report.siteAddress}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-[14px] font-medium text-neutral-700">{report.submittedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detail View Pane */}
        {selectedReport && (
          <div className="flex-1 bg-white p-6 overflow-y-auto max-h-[calc(100vh-12rem)]">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-semibold text-neutral-900">{selectedReport.customerName}</h3>
                <p className="text-sm text-neutral-500 mt-1 flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {selectedReport.siteAddress}
                </p>
              </div>
              <button 
                className="md:hidden text-neutral-400 hover:text-neutral-500"
                onClick={() => setSelectedReport(null)}
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-neutral-50 p-3 rounded-md">
                <span className="block text-xs text-neutral-500 mb-1 flex items-center"><Calendar className="h-3 w-3 mr-1"/> Visit Date</span>
                <span className="text-sm font-medium text-neutral-900">{format(parseISO(selectedReport.visitDate), 'PPP')}</span>
              </div>
              <div className="bg-neutral-50 p-3 rounded-md">
                <span className="block text-xs text-neutral-500 mb-1 flex items-center"><User className="h-3 w-3 mr-1"/> Submitted By</span>
                <span className="text-sm font-medium text-neutral-900">{selectedReport.submittedBy}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-neutral-900 border-b border-neutral-200 pb-2 mb-3">Requirements</h4>
                <p className="text-sm text-neutral-600 whitespace-pre-wrap">{selectedReport.requirements}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-neutral-900 border-b border-neutral-200 pb-2 mb-3">Measurements</h4>
                <p className="text-sm text-neutral-600 whitespace-pre-wrap">{selectedReport.measurements}</p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-neutral-900 border-b border-neutral-200 pb-2 mb-3">Budget Discussion</h4>
                <p className="text-sm text-neutral-600 whitespace-pre-wrap">{selectedReport.budgetDiscussion}</p>
              </div>

              {selectedReport.competitionInfo && (
                <div>
                  <h4 className="text-sm font-medium text-neutral-900 border-b border-neutral-200 pb-2 mb-3">Competition Info</h4>
                  <p className="text-sm text-neutral-600 whitespace-pre-wrap">{selectedReport.competitionInfo}</p>
                </div>
              )}

              {selectedReport.challenges && (
                <div>
                  <h4 className="text-sm font-medium text-neutral-900 border-b border-neutral-200 pb-2 mb-3">Challenges Observed</h4>
                  <p className="text-sm text-neutral-600 whitespace-pre-wrap">{selectedReport.challenges}</p>
                </div>
              )}

              {selectedReport.recommendations && (
                <div>
                  <h4 className="text-sm font-medium text-neutral-900 border-b border-neutral-200 pb-2 mb-3">Recommendations</h4>
                  <p className="text-sm text-neutral-600 whitespace-pre-wrap">{selectedReport.recommendations}</p>
                </div>
              )}
            </div>
            
            <div className="mt-8 pt-4 border-t border-neutral-200 flex justify-end space-x-3">
              <button className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50">
                Edit Report
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
