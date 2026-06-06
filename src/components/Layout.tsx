import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, CheckSquare, MapPin, Package, Settings, BarChart2, Bell, Menu, X, Search, Contact, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Contacts', href: '/contacts', icon: Contact },
  { name: 'Leads', href: '/leads', icon: Users },
  { name: 'Deals', href: '/deals', icon: Briefcase },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Invoices & Quotes', href: '/documents', icon: FileText },
  { name: 'Site Visits', href: '/site-visits', icon: MapPin },
  { name: 'Inventory', href: '/inventory', icon: Package },
  { name: 'Reports', href: '/reports', icon: BarChart2 },
  { name: 'Admin', href: '/admin', icon: Settings },
];

const mobileNavItems = [
  { name: 'Home', href: '/', icon: LayoutDashboard },
  { name: 'Contacts', href: '/contacts', icon: Contact },
  { name: 'Deals', href: '/deals', icon: Briefcase },
  { name: 'Docs', href: '/documents', icon: FileText },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change for mobile
  React.useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-neutral-50 font-sans text-neutral-900 selection:bg-neutral-200 overflow-hidden pb-[60px] lg:pb-0">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-neutral-900/50 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-[260px] bg-white border-r border-neutral-200 flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex-shrink-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-[72px] flex items-center justify-between px-6 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-600 rounded-[8px] flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-xs tracking-wider">AV</span>
            </div>
            <h1 className="text-[17px] font-semibold tracking-tight text-neutral-900">Art Vanessa</h1>
          </div>
          <button 
            className="lg:hidden p-2 -mr-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-md"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-6">
          <nav className="space-y-1.5 px-4">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center px-3 py-2 text-[14px] font-medium rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-semibold'
                      : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={cn(
                        'flex-shrink-0 mr-3 h-[18px] w-[18px] transition-colors',
                        isActive ? 'text-primary-600' : 'text-neutral-400 group-hover:text-neutral-600'
                      )}
                      strokeWidth={isActive ? 2 : 1.5}
                    />
                    {item.name}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-neutral-200">
          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors">
            <img src="https://api.dicebear.com/9.x/initials/svg?seed=Admin" alt="Avatar" className="h-9 w-9 rounded-full bg-neutral-100 border border-neutral-200" />
            <div>
              <p className="text-[14px] font-semibold text-neutral-900 leading-tight">Admin User</p>
              <p className="text-[12px] text-neutral-500">System Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-neutral-50">
        <header className="h-[72px] bg-white border-b border-neutral-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 flex-shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.01)] z-10 transition-all gap-4">
          <div className="flex items-center min-w-0">
            <button 
              className="mr-3 p-2 -ml-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-md lg:hidden flex-shrink-0"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
          
          <div className="flex-1 max-w-xl flex items-center">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-neutral-400" />
              </div>
              <input
                type="text"
                placeholder="Global search..."
                className="block w-full pl-10 pr-3 py-2 border border-neutral-200 rounded-lg leading-5 bg-neutral-50 placeholder-neutral-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <button className="h-9 w-9 rounded-full flex items-center justify-center text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 transition-colors border border-transparent hover:border-neutral-200/60">
              <Bell strokeWidth={1.5} className="h-5 w-5" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto w-full p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1400px] mx-auto h-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-neutral-200 shadow-[0_-1px_3px_0_rgba(0,0,0,0.05)] z-40">
        <div className="flex items-center justify-around h-[60px] px-2">
          {mobileNavItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
                  isActive ? "text-primary-600" : "text-neutral-500 hover:text-neutral-900"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
                  <span className={cn("text-[10px] font-semibold", isActive ? "text-primary-600" : "")}>{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
          <button 
            onClick={() => setSidebarOpen(true)}
            className="flex flex-col items-center justify-center w-full h-full space-y-1 text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <Menu className="h-5 w-5" strokeWidth={2} />
            <span className="text-[10px] font-semibold">More</span>
          </button>
        </div>
      </div>
    </div>
  );
}
