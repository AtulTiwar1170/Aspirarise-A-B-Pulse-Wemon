import React, { useEffect, useState } from 'react';
import { X, Bell, Clock, CheckCheck, Filter, Calendar } from 'lucide-react';
import { DataService } from '../services/dataService';
import { formatDistanceToNow, isAfter, subDays } from 'date-fns';

interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshUnread: () => void;
}

const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose, onRefreshUnread }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      const { data } = await DataService.getNotifications(signal);
      // Filter for last 7 days
      const sevenDaysAgo = subDays(new Date(), 7);
      const history = data.filter((n: Notification) => isAfter(new Date(n.createdAt), sevenDaysAgo));
      setNotifications(history);
    } catch (err: any) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') return;
      console.error('Failed to fetch history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let controller: AbortController | null = null;
    if (isOpen) {
      controller = new AbortController();
      fetchHistory(controller.signal);
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { 
      if (controller) controller.abort();
      document.body.style.overflow = 'unset'; 
    };
  }, [isOpen]);

  const markAllAsRead = async () => {
    try {
      const unread = notifications.filter(n => !n.read);
      await Promise.all(unread.map(n => DataService.markNotificationRead(n._id)));
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      onRefreshUnread();
    } catch (err) {
      console.error('Failed to clear notifications:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300" 
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="relative w-full max-w-lg bg-card border-l border-border h-full shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col animate-in slide-in-from-right duration-500">
        <div className="p-8 border-b border-border flex items-center justify-between bg-muted/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-2xl flex items-center justify-center shadow-inner">
              <Bell size={24} className="animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">Activity Pulse</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black opacity-60">Historical Log | 7-Day Window</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 hover:bg-muted rounded-2xl transition-all text-muted-foreground hover:text-foreground hover:rotate-90 duration-300"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-2">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4 opacity-50">
              <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Syncing historical logs...</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-12 text-center space-y-6">
              <div className="w-24 h-24 bg-muted/50 rounded-[2rem] flex items-center justify-center text-muted-foreground/20">
                <Calendar size={48} />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-lg">No Recent Transmissions</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Your activity log for the last 7 days is currently empty. Start taking actions to see them tracked here.
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map((n) => (
                <div 
                  key={n._id} 
                  className={`p-6 space-y-3 transition-all hover:bg-muted/30 relative overflow-hidden ${!n.read ? 'bg-accent/[0.02]' : ''}`}
                >
                  {!n.read && <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent shadow-[0_0_10px_rgba(245,158,11,0.5)]" />}
                  
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className={`text-sm font-bold ${!n.read ? 'text-foreground' : 'text-muted-foreground'}`}>{n.title}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
                        <Clock size={10} />
                        {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest border ${
                      n.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                      n.type === 'warning' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                      n.type === 'info' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                      'bg-red-500/10 text-red-500 border-red-500/20'
                    }`}>
                      {n.type}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {n.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {notifications.length > 0 && (
          <div className="p-6 border-t border-border bg-muted/10 space-y-4">
            <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              <span>Total Entries: {notifications.length}</span>
              <button 
                onClick={() => fetchHistory()}
                className="hover:text-accent transition-colors flex items-center gap-1"
              >
                <Filter size={12} /> Sync
              </button>
            </div>
            <button 
              disabled={!notifications.some(n => !n.read)}
              onClick={markAllAsRead}
              className="w-full py-4 bg-foreground text-background font-bold rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed text-xs uppercase tracking-widest"
            >
              <CheckCheck size={16} /> Mark All as Read
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationDrawer;
