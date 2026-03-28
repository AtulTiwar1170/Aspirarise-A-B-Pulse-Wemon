import React, { useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import {
  LayoutDashboard,
  Flag,
  BarChart3,
  Settings,
  LogOut,
  Zap,
  ChevronRight,
  ChevronLeft,
  Book,
  Rocket,
  LifeBuoy
} from 'lucide-react';
import { CONFIG } from '../config';
import ProjectPicker from './ProjectPicker';
import Tooltip from './Tooltip';

const Sidebar: React.FC = () => {
  const { userId } = useParams();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { title: 'Dashboard', icon: LayoutDashboard, path: `/${userId}/Dashboard` },
    { title: 'Feature Flags', icon: Flag, path: `/${userId}/Flags` },
    { title: 'Analytics', icon: BarChart3, path: `/${userId}/Analytics` },
    { title: 'Settings', icon: Settings, path: `/${userId}/Settings` },
    { title: 'Documentation', icon: Book, path: `/${userId}/Docs` },
    { title: 'Pricing', icon: Rocket, path: `/${userId}/Pricing` },
    { title: 'Support', icon: LifeBuoy, path: `/${userId}/Support` },
  ];

  return (
    <aside className={`h-screen sticky top-0 bg-card border-r border-border transition-all duration-300 flex flex-col ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white shadow-lg shadow-accent/20">
          <Zap size={24} className="fill-white" />
        </div>
        {!isCollapsed && (
          <span className="font-bold text-xl tracking-tight text-foreground truncate">{CONFIG.APP_NAME}</span>
        )}
      </div>

      {!isCollapsed && (
        <div className="px-6 mb-4">
          <ProjectPicker />
        </div>
      )}

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <Tooltip key={item.path} text={item.title} position="right">
            <NavLink
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group w-full
                ${isActive ? 'bg-accent/10 text-accent font-semibold' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'}
              `}
            >
              <item.icon size={20} className="group-hover:text-foreground" />
              {!isCollapsed && <span className="text-sm">{item.title}</span>}
              {!isCollapsed && (
                <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </NavLink>
          </Tooltip>
        ))}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <Tooltip text={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"} position="right">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center justify-center p-3 rounded-xl bg-muted/30 hover:bg-muted transition-colors mb-2"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </Tooltip>

        <Tooltip text="Logout" position="right">
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = '/login';
            }}
            className="w-full flex items-center gap-3 p-3 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all group"
          >
            <LogOut size={20} className="group-hover:scale-110 transition-transform" />
            {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
          </button>
        </Tooltip>
      </div>
    </aside>
  );
};

export default Sidebar;
