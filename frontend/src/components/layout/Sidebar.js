import { NavLink } from 'react-router-dom';
import { LayoutGrid, Folder, Tent, Lightbulb, CalendarCheck, Download, Upload, Menu, X, PauseCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Button } from '../ui/button';
import { useState, useRef } from 'react';
import { toast } from 'sonner';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutGrid },
  { path: '/projects', label: 'Projects', icon: Folder },
  { path: '/life-areas', label: 'Life Areas', icon: Tent },
  { path: '/ideas', label: 'Ideas', icon: Lightbulb },
  { path: '/weekly-review', label: 'Weekly Review', icon: CalendarCheck },
  { path: '/not-now', label: 'Not Now', icon: PauseCircle },
];

export function Sidebar() {
  const { exportData, importData } = useData();
  const fileInputRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = importData(event.target?.result);
      if (result) {
        toast.success('Data imported successfully');
      } else {
        toast.error('Failed to import data');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExport = () => {
    exportData();
    toast.success('Data exported successfully');
  };

  const SidebarContent = () => (
    <>
      <div className="p-6">
        <h1 className="text-xl font-medium tracking-tight text-zinc-900">
          Life Command Center
        </h1>
      </div>

      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-all ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-900'
                      : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100/50'
                  }`
                }
                data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                <item.icon className="w-5 h-5" strokeWidth={1.5} />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-zinc-200">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-xs"
            onClick={handleExport}
            data-testid="export-btn"
          >
            <Download className="w-4 h-4 mr-1.5" strokeWidth={1.5} />
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-xs"
            onClick={() => fileInputRef.current?.click()}
            data-testid="import-btn"
          >
            <Upload className="w-4 h-4 mr-1.5" strokeWidth={1.5} />
            Import
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImport}
            accept=".json"
            className="hidden"
          />
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        data-testid="mobile-menu-btn"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex md:flex-col w-64 bg-neutral-50/50 border-r border-zinc-200 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Sidebar - Mobile */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-zinc-200 transform transition-transform duration-200 md:hidden flex flex-col ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
