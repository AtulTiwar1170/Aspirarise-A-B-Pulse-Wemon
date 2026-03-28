import React, { useState } from 'react';
import { Search, Bell, HelpCircle, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import Tooltip from './Tooltip';
import NotificationDropdown from './NotificationDropdown';

interface NavbarProps {
  onCreateFlag: () => void;
  onOpenNotifications: () => void;
  unreadCount: number;
  onCountRefresh: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onCreateFlag, 
  onOpenNotifications, 
  unreadCount,
  onCountRefresh 
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('activeProjectId');
    navigate('/login');
    window.location.reload(); // Ensure all states are reset
  };
  const dropdownTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
      dropdownTimeoutRef.current = setTimeout(() => {
        setIsDropdownOpen(false);
      }, 300);
    };
  
    return (
      <header className="h-16 border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between">
        <div className="flex-1 max-w-md relative">
          <Tooltip text="Search across all your experiments and feature flags" position="bottom">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="Search experiments..."
                className="w-full bg-muted/30 border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
          </Tooltip>
        </div>
        <div className="flex items-center gap-4 relative">
          <Tooltip text="Toggle between light and dark mode" position="bottom">
            <div>
              <ThemeToggle />
            </div>
          </Tooltip>
          
          <Tooltip text="Logout Session" position="bottom">
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-red-500 transition-all active:scale-95"
            >
              <LogOut size={20} />
            </button>
          </Tooltip>
  
          <Tooltip text="Access help center and documentation" position="bottom">
            <Link to="/help" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted/50">
              <HelpCircle size={20} />
            </Link>
          </Tooltip>
  
          <div 
            className="relative" 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Tooltip text="Hover for Today | Click for History" position="bottom">
              <button 
                onClick={() => {
                  onOpenNotifications();
                  setIsDropdownOpen(false);
                }}
                className={`text-muted-foreground hover:text-primary transition-colors relative p-2 rounded-lg hover:bg-muted/50 ${(isDropdownOpen) ? 'bg-muted/50 text-primary' : ''}`}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border border-background shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
                )}
              </button>
            </Tooltip>
  
            {isDropdownOpen && (
              <div className="absolute top-full right-0 pt-2 animate-in fade-in slide-in-from-top-1 duration-200 z-50">
                <NotificationDropdown 
                  onClose={() => setIsDropdownOpen(false)} 
                  onUnreadCountChange={onCountRefresh} 
                  onViewAll={() => {
                    onOpenNotifications();
                    setIsDropdownOpen(false);
                  }}
                />
              </div>
            )}
          </div>

        <Tooltip text="Quickly create a new feature flag" position="bottom">
          <button 
            onClick={onCreateFlag}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Create Flag
          </button>
        </Tooltip>
      </div>
    </header>
  );
};

export default Navbar;
