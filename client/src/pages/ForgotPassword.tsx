import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { DataService } from '../services/dataService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const { data } = await DataService.forgotPassword(email);
      setMessage(data.message + ". Check console for reset token (demo purpose).");
      console.log("DEMO RESET TOKEN:", data.resetToken);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full p-8 bg-card border border-border rounded-[2.5rem] shadow-xl space-y-8"
      >
        <div className="text-center space-y-2">
          <Link to="/login" className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline mb-4">
            <ArrowLeft size={16} /> Back to Login
          </Link>
          <h1 className="text-3xl font-black italic tracking-tighter uppercase">Forgot Password?</h1>
          <p className="text-muted-foreground text-sm font-medium">No worries, it happens. We'll send you a signal to reset your access.</p>
        </div>

        {message ? (
          <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white mx-auto">
              <Send size={24} className="animate-pulse" />
            </div>
            <p className="text-sm font-bold text-emerald-500 italic">{message}</p>
            <p className="text-xs text-muted-foreground">In this demo, the token is also logged to the browser console.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-50 ml-1">Email Protocol</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-muted/30 border border-border rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all font-medium"
                />
              </div>
            </div>

            {error && <p className="text-xs font-bold text-rose-500 ml-1 italic">{error}</p>}

            <button
              disabled={loading}
              className="w-full bg-foreground text-background py-5 rounded-2xl font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-foreground/10 disabled:opacity-50"
            >
              {loading ? "Transmitting..." : "Send Reset Signals"}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
