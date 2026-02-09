
import React, { useState } from 'react';
import { User, ThemeType } from '../types';
import { ShieldCheck, User as UserIcon, Lock, ChevronRight, HelpCircle } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
  theme: ThemeType;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, theme }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Robust normalization
    const u = username.trim().toLowerCase();
    const p = password.trim().toLowerCase();

    setTimeout(() => {
      // Logic for Administrator
      if (u === 'admin' && p === 'admin2027') {
        onLogin({ username: 'admin', role: 'ADMIN', displayName: 'Administrator' });
      } 
      // Logic for His Excellency (Allowing both variants of the title for ease of use)
      else if (u === 'nasir_idris' && (p === 'kauran_gwandu' || p === 'kaura_gwandu')) {
        onLogin({ username: 'nasir_idris', role: 'GOVERNOR', displayName: 'Dr. Nasir Idris' });
      } 
      else {
        setError('Verification Failed: Access denied for these credentials.');
        setLoading(false);
      }
    }, 600);
  };

  const isDark = theme === 'NAVY_CRYSTAL';

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-all duration-500 ${isDark ? 'navy-crystal-bg text-white' : 'bg-gray-100 text-gray-900'}`}>
      <div className={`w-full max-w-md p-8 rounded-2xl shadow-2xl transform transition-all duration-500 ${isDark ? 'crystal-card' : 'bg-white'}`}>
        <div className="text-center mb-8">
          <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 transition-colors ${isDark ? 'bg-crystal-gold/20 text-crystal-gold' : 'bg-emerald-600 text-white'}`}>
            <ShieldCheck size={32} />
          </div>
          <h1 className={`text-2xl font-bold american-header ${isDark ? 'text-white' : 'text-emerald-900'}`}>
            KAURAN GWANDU <span className={isDark ? 'text-crystal-gold' : 'text-emerald-600'}>2027</span>
          </h1>
          <p className={`text-sm mt-1 font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Strategic Intelligence Gateway</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Username</label>
            <div className="relative">
              <UserIcon className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-400'}`} size={18} />
              <input 
                type="text" 
                value={username}
                autoComplete="username"
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-xl outline-none border font-semibold transition-all ${
                  isDark 
                    ? 'bg-navy-900/50 border-white/10 text-white placeholder-white/20 focus:border-crystal-gold focus:bg-navy-900' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
                }`}
                placeholder="Enter identity..."
                required
              />
            </div>
          </div>

          <div>
            <label className={`block text-xs font-bold uppercase tracking-widest mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Access Code</label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-400'}`} size={18} />
              <input 
                type="password" 
                value={password}
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-xl outline-none border font-semibold transition-all ${
                  isDark 
                    ? 'bg-navy-900/50 border-white/10 text-white placeholder-white/20 focus:border-crystal-gold focus:bg-navy-900' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
                }`}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <div className={`p-4 rounded-xl text-xs font-bold text-center border animate-pulse ${isDark ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-red-50 border-red-100 text-red-600'}`}>
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 ${
              isDark 
                ? 'bg-crystal-gold text-navy-900 shadow-xl shadow-crystal-gold/20 hover:brightness-110' 
                : 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/20 hover:bg-emerald-700'
            }`}
          >
            {loading ? 'Authenticating...' : (
              <>
                Initialize Strategic Suite <ChevronRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center gap-3">
          <p className={`text-[10px] uppercase tracking-widest font-bold ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Classified Information System • Kebbi State 2027
          </p>
          <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-500/60 uppercase">
             <HelpCircle size={10} />
             Protocol: Secure-Login-V2
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
