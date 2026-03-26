import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { SOCIAL_LINKS } from '../constants';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: 'anonymous', // Contact form is public
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
}

function encodeFormData(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    const firestorePath = 'messages';

    try {
      if (import.meta.env.PROD) {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeFormData({
            'form-name': 'portfolio-contact',
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        });

        if (!response.ok) {
          throw new Error(`Netlify form submission failed with status ${response.status}`);
        }
      } else if (db) {
        await addDoc(collection(db, firestorePath), {
          ...formData,
          createdAt: serverTimestamp()
        });
      } else {
        throw new Error('No submission provider is configured for this environment.');
      }

      if (import.meta.env.PROD && db) {
        try {
          await addDoc(collection(db, firestorePath), {
            ...formData,
            createdAt: serverTimestamp()
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, firestorePath);
        }
      }

      setStatus('success');
      setErrorMessage('');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try email or LinkedIn if the issue continues.');
      console.error('Contact form submission failed:', error);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="glass-card p-12 md:p-20 overflow-hidden relative">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4"
              >
                Get in Touch
              </motion.h2>
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
              >
                Let's build <br />
                impactful <span className="text-gradient">systems</span> <br />
                together.
              </motion.h3>
              
              <div className="space-y-6">
                {SOCIAL_LINKS.map((social) => (
                  <a 
                    key={social.name}
                    href={social.href} 
                    target={social.name === 'Email' ? undefined : "_blank"}
                    rel={social.name === 'Email' ? undefined : "noopener noreferrer"}
                    className="flex items-center gap-4 text-slate-400 hover:text-accent transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                      <social.icon className="w-5 h-5" />
                    </div>
                    <span className="text-lg">
                      {social.name === 'Email' ? social.href.replace('mailto:', '') : `${social.name} Profile`}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
              onSubmit={handleSubmit}
            >
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">Message Sent!</h4>
                  <p className="text-slate-400">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                  <button 
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-accent font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <div className="rounded-2xl border border-accent/20 bg-accent/10 px-4 py-3 text-sm text-slate-300">
                    Messages are sent directly through the website. If delivery ever fails, you can still reach out by email or LinkedIn below.
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-slate-500 ml-1">Name</label>
                      <motion.input 
                        whileFocus={{ scale: 1.01 }}
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-6 py-4 rounded-2xl glass-card border-none focus:ring-2 focus:ring-accent outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-slate-500 ml-1">Email</label>
                      <motion.input 
                        whileFocus={{ scale: 1.01 }}
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-6 py-4 rounded-2xl glass-card border-none focus:ring-2 focus:ring-accent outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-slate-500 ml-1">Message</label>
                    <motion.textarea 
                      whileFocus={{ scale: 1.01 }}
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project..."
                      className="w-full px-6 py-4 rounded-2xl glass-card border-none focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
                    />
                  </div>
                  
                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-500 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <motion.button 
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(14,165,233,0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    disabled={status === 'submitting'}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-5 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                </>
              )}
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
