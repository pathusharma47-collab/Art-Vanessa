import { Activity, Contact, Deal, InventoryItem, Lead, SiteVisitReport, Task, User } from './types';

export const dummyUsers: User[] = [
  { id: 'u1', name: 'Alice Admin', email: 'admin@artvanessa.com', role: 'Admin', status: 'Active', createdAt: '2023-01-10T10:00:00Z' },
  { id: 'u2', name: 'Bob Sales', email: 'sales@artvanessa.com', role: 'Sales', status: 'Active', createdAt: '2023-02-15T09:30:00Z' },
  { id: 'u3', name: 'Charlie Project', email: 'pm@artvanessa.com', role: 'Project Manager', status: 'Active', createdAt: '2023-03-20T11:15:00Z' },
  { id: 'u4', name: 'Diana Inventory', email: 'inventory@artvanessa.com', role: 'Inventory Manager', status: 'Active', createdAt: '2023-04-05T14:45:00Z' },
];

export const dummyLeads: Lead[] = Array.from({ length: 50 }).map((_, i) => ({
  id: `l${i + 1}`,
  customerName: `Customer ${i + 1}`,
  companyName: i % 3 === 0 ? `Company ${i + 1} Pvt Ltd` : undefined,
  mobileNumber: `+91 ${9000000000 + i}`,
  email: `customer${i + 1}@example.com`,
  city: ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad'][i % 5],
  state: ['Maharashtra', 'Delhi', 'Karnataka', 'Maharashtra', 'Telangana'][i % 5],
  requirement: `Looking for ${['Canvas Painting', 'Metal Mural', 'Wood Sculpture', 'Interior Execution', 'Custom Art Installation'][i % 5]}`,
  budget: (i % 10 + 1) * 50000,
  source: ['JustDial', 'IndiaMART', 'Website', 'WhatsApp', 'Referral', 'Walk-In', 'Facebook', 'Instagram', 'Other'][i % 9] as any,
  status: ['Inquiry', 'Contacted', 'Qualified', 'Site Visit Scheduled', 'Site Visit Completed', 'Proposal Preparation', 'Proposal Sent', 'Follow Up'][i % 8] as any,
  pulse: ['Hot', 'Warm', 'Cold'][i % 3] as any,
  assignedTo: dummyUsers[i % 4].name,
  createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
  lastFollowUp: new Date(Date.now() - Math.random() * 100000000).toISOString(),
}));

export const dummyContacts: Contact[] = Array.from({ length: 30 }).map((_, i) => ({
  id: `c${i + 1}`,
  name: `Contact ${i + 1}`,
  company: i % 4 === 0 ? `Business ${i + 1} LLC` : undefined,
  email: `contact${i + 1}@domain.com`,
  phone: `+91 ${8000000000 + i}`,
  type: ['Contact', 'Lead', 'Customer'][i % 3] as any,
  leadId: i % 3 === 1 ? `l${i + 1}` : undefined,
  createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
}));

export const dummyDeals: Deal[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `d${i + 1}`,
  leadId: `l${i + 1}`,
  customerName: `Customer ${i + 50}`, // some unique names for deals
  projectName: `${['Grand Hotel', 'Luxury Villa', 'Corporate Office', 'Retail Store', 'Resort'][i % 5]} Art Installation`,
  dealValue: (i % 5 + 2) * 100000,
  salesPerson: dummyUsers[1].name,
  expectedStartDate: new Date(Date.now() + Math.random() * 5000000000).toISOString(),
  stage: ['Proposal Sent', 'Negotiation', 'Advance Payment Pending', 'Advance Payment Received', 'Project Approved'][i % 5] as any,
  createdAt: new Date(Date.now() - Math.random() * 5000000000).toISOString(),
}));

export const dummyTasks: Task[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `t${i + 1}`,
  dealId: `d${i + 1}`,
  projectName: `${['Grand Hotel', 'Luxury Villa', 'Corporate Office'][i % 3]} Lobby`,
  customerName: `Client ${i + 1}`,
  assignedUser: dummyUsers[i % 4].name,
  startDate: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
  dueDate: new Date(Date.now() + Math.random() * 2000000000).toISOString(),
  priority: ['Low', 'Medium', 'High'][i % 3] as any,
  description: `Complete the ${['design draft', 'material sourcing', 'fabrication', 'installation'][i % 4]} phase.`,
  status: ['New Project', 'Design Planning', 'Material Planning', 'Material Procurement', 'Work In Progress', 'Installation Scheduled', 'Installation Completed', 'Project Closed'][i % 8] as any,
  createdAt: new Date(Date.now() - Math.random() * 2000000000).toISOString(),
}));

export const dummySiteVisits: SiteVisitReport[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `sv${i + 1}`,
  customerName: `Customer ${i + 20}`,
  visitDate: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
  siteAddress: `${100 + i} Main Street, City Center`,
  requirements: 'Complete wall mural and lobby sculpture',
  measurements: 'Lobby wall: 20ft x 15ft',
  budgetDiscussion: 'Budget looks okay, need final quote.',
  competitionInfo: 'They are also talking to Studio XYZ',
  challenges: 'Access to the 5th floor for large sculpture',
  recommendations: 'Propose modular sculpture design',
  submittedBy: dummyUsers[2].name,
  createdAt: new Date(Date.now() - Math.random() * 500000000).toISOString(),
}));

export const dummyInventory: InventoryItem[] = Array.from({ length: 25 }).map((_, i) => ({
  id: `i${i + 1}`,
  sku: `ART-${1000 + i}`,
  itemName: `${['Bronze Sculpture', 'Acoustic Panel', 'Walnut Wood Trim', 'Gold Leaf Pack', 'Resin Mix'][i % 5]} ${i + 1}`,
  category: ['Paintings', 'Murals', 'Metal Works', 'Sculptures', 'Interior Materials', 'Installation Materials'][i % 6],
  unitType: ['Sq Ft', 'Piece', 'Meter', 'Kg'][i % 4] as any,
  costPrice: (i % 10 + 1) * 100,
  sellingPrice: (i % 10 + 1) * 150,
  currentStock: Math.floor(Math.random() * 100),
  minimumStock: 20,
  supplier: `Supplier ${['A', 'B', 'C'][i % 3]}`,
  createdAt: new Date(Date.now() - Math.random() * 5000000000).toISOString(),
}));

export const dummyActivities: Activity[] = [
  { id: 'a1', type: 'New Lead', description: 'New lead "Customer 1" added via WhatsApp', date: new Date().toISOString() },
  { id: 'a2', type: 'Deal Won', description: 'Deal "Grand Hotel" moved to Project Approved', date: new Date(Date.now() - 3600000).toISOString() },
  { id: 'a3', type: 'Task Assigned', description: 'Design Planning assigned to Charlie Project', date: new Date(Date.now() - 7200000).toISOString() },
  { id: 'a4', type: 'Inventory Updated', description: 'Bronze Sculpture stock updated by 10 units', date: new Date(Date.now() - 86400000).toISOString() },
];
