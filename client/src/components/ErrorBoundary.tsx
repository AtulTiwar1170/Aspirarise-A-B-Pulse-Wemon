import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, AlertTriangle, Home } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full space-y-8 bg-card border border-border p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-3xl rounded-full" />
             
             <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                <AlertTriangle size={40} />
             </div>
             
             <div className="space-y-2">
                <h1 className="text-2xl font-black italic tracking-tight uppercase">System Interruption</h1>
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  The neural engine encountered an unexpected anomaly. Signal synchronization has been paused.
                </p>
             </div>

             <div className="flex flex-col gap-3 pt-6">
                <button 
                  onClick={() => window.location.reload()}
                  className="w-full py-4 bg-foreground text-background rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                >
                  <RefreshCw size={16} /> Reconnect Signal
                </button>
                <button 
                  onClick={() => window.location.href = '/'}
                  className="w-full py-4 bg-muted/30 text-muted-foreground rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-muted transition-all"
                >
                  <Home size={16} /> Return to Base
                </button>
             </div>

             <div className="mt-8 p-4 bg-black/5 rounded-xl text-[10px] font-mono text-left overflow-auto max-h-40 opacity-40 italic">
               {this.state.error?.toString()}
             </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
