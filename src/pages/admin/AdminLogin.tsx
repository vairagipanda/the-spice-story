import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { adminLogin } from '../../services/sheetsApi';

const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAdmin();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const token = await adminLogin(password);
    if (token) {
      login(token);
      navigate('/admin/dashboard');
    } else {
      setError('Incorrect password. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-spice-gradient flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img src="/logo.png" alt="TSS" className="h-20 w-20 object-contain rounded-full ring-2 ring-spice-gold/40 mx-auto mb-4 shadow-2xl shadow-spice-gold/20" />
          <h1 className="font-display font-black text-spice-gold text-3xl">Admin Panel</h1>
          <p className="font-body text-white/40 text-sm mt-1">The Spice Story · Management</p>
        </div>

        {/* Card */}
        <div className="bg-spice-darkbrown/80 backdrop-blur-sm border border-spice-gold/15 rounded-3xl p-8 shadow-2xl shadow-black/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-spice-red/20 flex items-center justify-center">
              <Lock size={18} className="text-spice-gold" />
            </div>
            <div>
              <p className="font-body font-semibold text-white">Secure Login</p>
              <p className="font-body text-white/30 text-xs">Enter your admin password</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Admin Password"
                className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3.5 font-body text-sm outline-none transition-colors pr-12"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-spice-gold transition-colors"
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-900/30 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm font-body">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full bg-spice-gold hover:bg-spice-amber disabled:opacity-50 disabled:cursor-not-allowed text-spice-darkbrown font-body font-bold py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-spice-gold/30 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
              {loading ? 'Verifying...' : 'Login to Admin'}
            </button>
          </form>

          <p className="text-center font-body text-white/20 text-xs mt-6">
            Authorized personnel only
          </p>
        </div>

        <div className="text-center mt-6">
          <a href="/" className="font-body text-white/30 hover:text-spice-gold text-sm transition-colors">
            ← Back to Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
