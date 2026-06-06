export type LeadSource = 'JustDial' | 'IndiaMART' | 'Website' | 'WhatsApp' | 'Referral' | 'Walk-In' | 'Facebook' | 'Instagram' | 'Other';
export type LeadStatus = 'Inquiry' | 'Contacted' | 'Qualified' | 'Site Visit Scheduled' | 'Site Visit Completed' | 'Proposal Preparation' | 'Proposal Sent' | 'Follow Up';
export type LeadPulse = 'Hot' | 'Warm' | 'Cold';
export type DealStage = 'Proposal Sent' | 'Negotiation' | 'Advance Payment Pending' | 'Advance Payment Received' | 'Project Approved';
export type TaskStatus = 'New Project' | 'Design Planning' | 'Material Planning' | 'Material Procurement' | 'Work In Progress' | 'Installation Scheduled' | 'Installation Completed' | 'Project Closed';
export type Role = 'Admin' | 'Sales' | 'Project Manager' | 'Inventory Manager';

export interface Contact {
  id: string;
  name: string;
  company?: string;
  email?: string;
  phone: string;
  type: 'Contact' | 'Lead' | 'Customer';
  leadId?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'Active' | 'Inactive';
  createdAt: string;
}

export interface Lead {
  id: string;
  customerName: string;
  companyName?: string;
  mobileNumber: string;
  alternateNumber?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  requirement: string;
  notes?: string;
  budget?: number;
  source: LeadSource;
  status: LeadStatus;
  pulse?: LeadPulse;
  assignedTo: string;
  createdAt: string;
  lastFollowUp?: string;
  nextFollowUp?: string;
}

export interface Deal {
  id: string;
  leadId: string;
  customerName: string;
  projectName: string;
  dealValue: number;
  salesPerson: string;
  expectedStartDate: string;
  notes?: string;
  stage: DealStage;
  createdAt: string;
}

export interface Task {
  id: string;
  dealId?: string;
  projectName: string;
  customerName: string;
  assignedUser: string;
  startDate: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  description: string;
  status: TaskStatus;
  createdAt: string;
}

export interface SiteVisitReport {
  id: string;
  customerName: string;
  visitDate: string;
  siteAddress: string;
  requirements: string;
  measurements: string;
  budgetDiscussion: string;
  competitionInfo?: string;
  challenges?: string;
  recommendations?: string;
  additionalNotes?: string;
  submittedBy: string;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  sku: string;
  itemName: string;
  category: string;
  unitType: 'Sq Ft' | 'Piece' | 'Meter' | 'Kg';
  costPrice: number;
  sellingPrice: number;
  currentStock: number;
  minimumStock: number;
  supplier: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'New Lead' | 'Deal Won' | 'Task Assigned' | 'Inventory Updated' | 'Other';
  description: string;
  date: string;
}
