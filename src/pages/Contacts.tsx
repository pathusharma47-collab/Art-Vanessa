import { useState } from 'react';
import { Search, Filter, Plus, UserPlus, MoreVertical, ChevronRight, X, User } from 'lucide-react';
import { dummyContacts } from '../data';
import { Contact } from '../types';
import { format, parseISO } from 'date-fns';
import ContactProfileModal from '../components/ContactProfileModal';

export default function Contacts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [contacts, setContacts] = useState<Contact[]>(dummyContacts);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newContact, setNewContact] = useState<Partial<Contact>>({});
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm)
  );

  const handleMarkAsLead = (id: string) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, type: 'Lead' } : c));
  };

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      const addedContact: Contact = {
        id: `c${Date.now()}`,
        name: newContact.name,
        company: newContact.company,
        email: newContact.email,
        phone: newContact.phone,
        type: newContact.type || 'Contact',
        createdAt: new Date().toISOString()
      };
      setContacts([addedContact, ...contacts]);
      setIsAddModalOpen(false);
      setNewContact({});
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
      <div className="flex-none p-5 border-b border-neutral-200 bg-neutral-50/50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-bold text-neutral-900 tracking-tight">Contacts Directory</h2>
            <p className="text-[13px] text-neutral-500 mt-0.5">Manage users, leads, and customer info.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <Search className="h-3.5 w-3.5 text-neutral-400" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="pl-8 pr-3 py-1.5 border border-neutral-200 rounded-md text-[13px] focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all w-full sm:w-56 bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="inline-flex items-center gap-x-1.5 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-[13px] font-medium text-neutral-600 shadow-sm hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all">
              <Filter className="-ml-0.5 h-3.5 w-3.5 text-neutral-400" />
              Filter
            </button>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-x-1.5 rounded-md bg-neutral-900 px-3 py-1.5 text-[13px] font-medium text-white shadow-sm hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-neutral-900 transition-all"
            >
              <Plus className="-ml-0.5 h-3.5 w-3.5" />
              New
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="min-w-full">
          <thead className="bg-neutral-50/50 sticky top-0 z-10 border-b border-neutral-200 backdrop-blur-sm">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Contact</th>
              <th scope="col" className="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Company</th>
              <th scope="col" className="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Phone / Email</th>
              <th scope="col" className="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Entity Type</th>
              <th scope="col" className="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Registration Date</th>
              <th scope="col" className="relative px-6 py-3 text-center text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-100">
            {filteredContacts.map((contact) => (
              <tr key={contact.id} onClick={() => setSelectedContact(contact)} className="hover:bg-neutral-50/80 transition-colors group cursor-pointer">
                <td className="px-6 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-neutral-100 rounded-full flex items-center justify-center text-[11px] font-bold text-neutral-600 border border-neutral-200/60">
                      {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </div>
                    <div className="ml-3">
                      <div className="text-[13px] font-semibold text-neutral-900">{contact.name}</div>
                      <div className="text-[10px] font-medium text-neutral-400 mt-0.5 uppercase tracking-wider">ID: {contact.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3 whitespace-nowrap">
                  <div className="text-[13px] font-medium text-neutral-600">{contact.company || '-'}</div>
                </td>
                <td className="px-6 py-3 whitespace-nowrap">
                  <div className="text-[13px] font-medium text-neutral-800">{contact.phone}</div>
                  <div className="text-[12px] text-neutral-500">{contact.email || '-'}</div>
                </td>
                <td className="px-6 py-3 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    contact.type === 'Lead' ? 'bg-blue-50 text-blue-700' :
                    contact.type === 'Customer' ? 'bg-emerald-50 text-emerald-700' :
                    'bg-neutral-100 text-neutral-600'
                  }`}>
                    {contact.type}
                  </span>
                </td>
                <td className="px-6 py-3 whitespace-nowrap text-[13px] font-medium text-neutral-500">
                  {format(parseISO(contact.createdAt), 'MMM d, yyyy')}
                </td>
                <td className="px-6 py-3 whitespace-nowrap text-right">
                  <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setOpenDropdown(openDropdown === contact.id ? null : contact.id); }} 
                      className="p-1 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100/80 transition-colors"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                    {openDropdown === contact.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={(e) => { e.stopPropagation(); setOpenDropdown(null); }}></div>
                        <div className="absolute right-8 top-0 mt-1 w-36 bg-white rounded-lg shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] border border-neutral-200/60 py-1 z-20 overflow-hidden text-left" onClick={(e) => e.stopPropagation()}>
                          {contact.type !== 'Lead' && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleMarkAsLead(contact.id); setOpenDropdown(null); }} 
                              className="w-full px-4 py-2 text-[12px] font-semibold text-primary-600 hover:bg-primary-50 transition-colors text-left"
                            >
                              Make Lead
                            </button>
                          )}
                          {contact.type === 'Lead' && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); setOpenDropdown(null); }} 
                              className="w-full px-4 py-2 text-[12px] font-semibold text-emerald-600 hover:bg-emerald-50 transition-colors text-left"
                            >
                              Add Deal
                            </button>
                          )}
                           <button 
                            onClick={(e) => { e.stopPropagation(); setOpenDropdown(null); }} 
                            className="w-full px-4 py-2 text-[12px] font-medium text-red-600 hover:bg-red-50 transition-colors text-left"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filteredContacts.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-neutral-500 text-[13px] font-medium">
                  No contacts found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-neutral-200 flex justify-between items-center bg-neutral-50">
              <h3 className="text-lg font-bold text-neutral-900">Add New Contact</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-400 hover:text-neutral-600 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">Full Name *</label>
                <input 
                  type="text" 
                  autoFocus
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newContact.name || ''}
                  onChange={e => setNewContact({...newContact, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">Phone Number *</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newContact.phone || ''}
                  onChange={e => setNewContact({...newContact, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newContact.email || ''}
                  onChange={e => setNewContact({...newContact, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">Company</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newContact.company || ''}
                  onChange={e => setNewContact({...newContact, company: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">Type</label>
                <select 
                  className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newContact.type || 'Contact'}
                  onChange={e => setNewContact({...newContact, type: e.target.value as any})}
                >
                  <option value="Contact">Standard Contact</option>
                  <option value="Lead">Sales Lead</option>
                  <option value="Customer">Active Customer</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex justify-end gap-3">
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddContact}
                disabled={!newContact.name || !newContact.phone}
                className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Contact
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedContact && (
        <ContactProfileModal 
          isOpen={!!selectedContact} 
          onClose={() => setSelectedContact(null)} 
          contact={selectedContact} 
        />
      )}
    </div>
  );
}
