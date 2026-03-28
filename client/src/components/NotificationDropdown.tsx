import React, { useEffect, useState } from 'react';
import { Bell, Check, Info, AlertTriangle, XCircle, Clock, X, Filter } from 'lucide-react';
import { DataService } from '../services/dataService';
import { formatDistanceToNow, isToday } from 'date-fns';

interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

interface NotificationDropdownProps {
  onClose: () => void;
  onUnreadCountChange: (count: number) => void;
  onViewAll: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ onClose, onUnreadCountChange, onViewAll }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async (signal?: AbortSignal) => {
    try {
      const { data } = await DataService.getNotifications(signal);
      // Filter for today
      const todaysNotifications = data.filter((n: Notification) => isToday(new Date(n.createdAt)));
      setNotifications(todaysNotifications);
      onUnreadCountChange(data.filter((n: Notification) => !n.read).length);
    } catch (err: any) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') return;
      console.error('Failed to fetch notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchNotifications(controller.signal);
    return () => controller.abort();
  }, []);

  const markAsRead = async (id: string) => {
    try {
      await DataService.markNotificationRead(id);
      setNotifications(prev => 
        prev.map(n => n._id === id ? { ...n, read: true } : n)
      );
      onUnreadCountChange(notifications.filter(n => !n.read && n._id !== id).length);
    } catch (err) {
      console.error('Failed to mark read:', err);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success': return <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-full"><Check size={14} /></div>;
      case 'warning': return <div className="p-2 bg-amber-500/10 text-amber-500 rounded-full"><AlertTriangle size={14} /></div>;
      case 'error': return <div className="p-2 bg-red-500/10 text-red-500 rounded-full"><XCircle size={14} /></div>;
      default: return <div className="p-2 bg-blue-500/10 text-blue-500 rounded-full"><Info size={14} /></div>;
    }
  };

  const markAllRead = async () => {
    try {
      await Promise.all(notifications.filter(n => !n.read).map(n => DataService.markNotificationRead(n._id)));
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      onUnreadCountChange(0);
    } catch (err) {
      console.error('Failed to mark all read:', err);
    }
  };

  return (
    <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-sm">Notifications</h3>
          <span className="text-[10px] bg-accent/20 text-accent px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
            {notifications.filter(n => !n.read).length} New
          </span>
        </div>
        <button 
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors p-1 hover:bg-muted rounded-md"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="max-h-[400px] overflow-auto">
        {loading ? (
          <div className="p-8 text-center text-muted-foreground text-xs italic">Scanning frequencies...</div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto opacity-20">
              <Bell size={20} />
            </div>
            <p className="text-muted-foreground text-xs">All quiet on the digital front.</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {notifications.map((n) => (
              <div 
                key={n._id} 
                className={`p-4 transition-colors cursor-pointer hover:bg-muted/30 ${!n.read ? 'bg-accent/[0.03]' : ''}`}
                onClick={() => !n.read && markAsRead(n._id)}
              >
                <div className="flex gap-3">
                  {getTypeIcon(n.type)}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className={`text-xs font-bold ${!n.read ? 'text-foreground' : 'text-muted-foreground'}`}>{n.title}</p>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Clock size={10} />
                        {n.createdAt ? formatDistanceToNow(new Date(n.createdAt), { addSuffix: true }) : 'just now'}
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                      {n.message}
                    </p>
                    {!n.read && (
                      <div className="flex justify-end pt-1">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {notifications.length > 0 && (
        <div className="p-3 bg-muted/20 border-t border-border flex flex-col gap-2 px-4">
          <div className="flex justify-between items-center">
            <button 
              className="text-[10px] font-bold text-accent uppercase tracking-widest hover:underline"
              onClick={() => fetchNotifications()}
            >
              Refresh Logs
            </button>
            {notifications.some(n => !n.read) && (
              <button 
                className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors"
                onClick={markAllRead}
              >
                Clear All
              </button>
            )}
          </div>
          <button 
            onClick={() => {
              onViewAll();
              onClose();
            }}
            className="w-full py-2.5 bg-foreground text-background text-[10px] font-bold uppercase tracking-widest rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            View All History <Filter size={12} />
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
