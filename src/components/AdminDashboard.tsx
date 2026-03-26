import React, { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  Timestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { 
  Trash2, 
  Mail, 
  User, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  LogOut, 
  ArrowLeft,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  createdAt: Timestamp;
}

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const { user, isAdmin, logout, loading: authLoading } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdmin || !db) {
      if (!db) {
        setLoading(false);
        setError('Firebase is not configured for message storage yet.');
      }
      return;
    }

    const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Message[];
      setMessages(msgs);
      setLoading(false);
    }, (err) => {
      console.error('Error fetching messages:', err);
      setError('Failed to load messages. Check your permissions.');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [isAdmin]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    if (!db) return;
    
    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (err) {
      console.error('Error deleting message:', err);
      alert('Failed to delete message.');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center p-6">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
          <p className="text-slate-400 mb-8">
            You do not have permission to access this dashboard. 
            Please log in with an authorized administrator account.
          </p>
          <div className="flex flex-col gap-4">
            <button onClick={onBack} className="btn-secondary flex items-center justify-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </button>
            <button onClick={logout} className="text-slate-400 hover:text-white transition-colors">
              Log Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <MessageSquare className="text-accent" />
              Admin Dashboard
            </h1>
            <p className="text-slate-400">Manage your portfolio inquiries and messages</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Portfolio
            </button>
            <button onClick={logout} className="btn-primary flex items-center gap-2 bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white">
              <LogOut className="w-4 h-4" /> Log Out
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6">
            <p className="text-slate-400 text-sm mb-1">Total Messages</p>
            <p className="text-3xl font-bold text-white">{messages.length}</p>
          </div>
          <div className="glass-card p-6">
            <p className="text-slate-400 text-sm mb-1">Recent (24h)</p>
            <p className="text-3xl font-bold text-accent">
              {messages.filter(m => {
                const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
                return m.createdAt.toMillis() > dayAgo;
              }).length}
            </p>
          </div>
          <div className="glass-card p-6">
            <p className="text-slate-400 text-sm mb-1">Admin Status</p>
            <div className="flex items-center gap-2 text-green-500">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Verified</span>
            </div>
          </div>
        </div>

        {/* Messages List */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent"></div>
          </div>
        ) : error ? (
          <div className="glass-card p-12 text-center text-red-500">
            <p>{error}</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Mail className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No messages yet. They will appear here when someone contacts you.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-6 group"
                >
                  <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <div className="flex items-center gap-2 text-accent bg-accent/10 px-3 py-1 rounded-full text-sm">
                          <User className="w-4 h-4" />
                          {msg.name}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <Mail className="w-4 h-4" />
                          {msg.email}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <Calendar className="w-4 h-4" />
                          {msg.createdAt.toDate().toLocaleString()}
                        </div>
                      </div>
                      
                      {msg.subject && (
                        <h3 className="text-white font-bold mb-2">Subject: {msg.subject}</h3>
                      )}
                      
                      <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {msg.message}
                      </p>
                    </div>
                    
                    <div className="flex md:flex-col justify-end gap-2">
                      <button
                        onClick={() => handleDelete(msg.id)}
                        className="p-3 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
                        title="Delete Message"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
