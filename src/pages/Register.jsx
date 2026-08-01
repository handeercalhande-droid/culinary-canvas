import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [formStatus, setFormStatus] = useState('');
  const [errors, setErrors] = useState({});
  const [registeredUsers, setRegisteredUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/users');
      const data = await response.json();
      if (data.success) setRegisteredUsers(data.users);
    } catch (error) {
      console.error("Error fetching database records:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const validateForm = () => {
    let localErrors = {};
    if (formData.name.trim().length < 3) {
      localErrors.name = "Name must be at least 3 characters long.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      localErrors.email = "Please enter a valid email address structure.";
    }
    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setFormStatus('Synchronizing profile schema dynamic variables...');

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFormStatus('✨ Sync complete with server infrastructure instance.');
        setFormData({ name: '', email: '' });
        fetchUsers();
      } else {
        setFormStatus('❌ Schema initialization failure.');
      }
    } catch (error) {
      setFormStatus('❌ API endpoint access timeout.');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
    >
      {/* Registration Entry */}
      <section className="bg-white/[0.01] border border-white/[0.05] rounded-3xl p-8 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <h3 className="text-2xl font-bold mb-1">Secure Member Provisioning</h3>
        <p className="text-xs text-slate-400 mb-6">Initialize relational pattern constraints directly to core models.</p>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Full Legal Designation</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className={`w-full px-4 py-3 bg-slate-950/80 border ${errors.name ? 'border-red-500/40' : 'border-slate-800'} rounded-xl text-sm text-white placeholder-slate-700 focus:outline-none focus:border-blue-500/50 transition-colors`}
              placeholder="Your Name"
            />
            {errors.name && <p className="text-red-400 text-xs mt-1 font-medium">{errors.name}</p>}
          </div>
          
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">System Router Destination (Email)</label>
            <input 
              type="text" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className={`w-full px-4 py-3 bg-slate-950/80 border ${errors.email ? 'border-red-500/40' : 'border-slate-800'} rounded-xl text-sm text-white placeholder-slate-700 focus:outline-none focus:border-blue-500/50 transition-colors`}
              placeholder="you@domain.com"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1 font-medium">{errors.email}</p>}
          </div>

          <button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-blue-600/10">
            Push Instance Parameters
          </button>
        </form>
        {formStatus && <p className="mt-4 text-center text-xs font-bold text-slate-400 tracking-wide">{formStatus}</p>}
      </section>

      {/* Database Display */}
      <section className="bg-white/[0.01] border border-white/[0.05] rounded-3xl p-8 shadow-2xl max-h-[500px] overflow-y-auto backdrop-blur-md">
        <h3 className="text-2xl font-bold mb-1 flex items-center gap-2">
          Real-Time Cluster Records <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">{registeredUsers.length}</span>
        </h3>
        <p className="text-xs text-slate-400 mb-6">Live visual arrays drawing directly from data instances.</p>
        
        <div className="space-y-3">
          {registeredUsers.length === 0 ? (
            <p className="text-sm text-slate-600 italic text-center py-8">Zero user clusters successfully recorded.</p>
          ) : (
            registeredUsers.map((user) => (
              <motion.div 
                key={user._id} 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <h4 className="text-sm font-bold text-white">{user.name}</h4>
                  <p className="text-xs text-slate-400">{user.email}</p>
                </div>
                <span className="text-[10px] text-slate-600 font-mono tracking-tighter self-start sm:self-center">
                  {new Date(user.registeredAt).toLocaleTimeString()}
                </span>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </motion.div>
  );
}