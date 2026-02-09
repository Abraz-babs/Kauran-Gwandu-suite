
import React, { useState, useEffect, useMemo } from 'react';
import { ViewState, ThemeType, User, LGAData } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ElectionAnalysis from './components/ElectionAnalysis';
import Demographics from './components/Demographics';
import AiAdvisor from './components/AiAdvisor';
import SocialMediaAnalysis from './components/SocialMediaAnalysis';
import LoginPage from './components/LoginPage';
import ContextManager from './components/ContextManager';
import { Menu, Sun, Moon, LogOut } from 'lucide-react';
import { KEBBI_LGAS as INITIAL_LGAS } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeType>('LIGHT');
  const [dynamicLGAs, setDynamicLGAs] = useState<LGAData[]>(INITIAL_LGAS);
  const [isContextOpen, setIsContextOpen] = useState(false);

  // Simulate "Live" political dynamics shifting every 10 seconds
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      setDynamicLGAs(prev => prev.map(lga => {
        // Subtle jitters to sentiment and support levels
        const sentimentChange = (Math.random() - 0.5) * 1.5;
        const supportChange = (Math.random() - 0.5) * 0.8;

        return {
          ...lga,
          socialSentimentScore: Math.min(100, Math.max(0, lga.socialSentimentScore + sentimentChange)),
          pastSupportLevel: Math.min(100, Math.max(0, lga.pastSupportLevel + supportChange))
        };
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, [user]);

  const toggleTheme = () => {
    const newTheme = theme === 'LIGHT' ? 'NAVY_CRYSTAL' : 'LIGHT';
    setTheme(newTheme);
    if (newTheme === 'NAVY_CRYSTAL') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('kauran_auth');
  };

  const renderContent = () => {
    const props = { lgaData: dynamicLGAs, theme };
    switch (currentView) {
      case 'DASHBOARD': return <Dashboard {...props} />;
      case 'ELECTION_ANALYSIS': return <ElectionAnalysis {...props} />;
      case 'DEMOGRAPHICS': return <Demographics {...props} />;
      case 'SOCIAL_INTELLIGENCE': return <SocialMediaAnalysis {...props} />;
      case 'AI_ADVISOR': return <AiAdvisor {...props} />;
      default: return <Dashboard {...props} />;
    }
  };

  if (!user) {
    return <LoginPage onLogin={setUser} theme={theme} />;
  }

  const themeClasses = theme === 'NAVY_CRYSTAL'
    ? 'navy-crystal-bg text-gray-100'
    : 'bg-gray-50 text-gray-900';

  return (
    <div className={`flex h-screen overflow-hidden ${themeClasses} transition-colors duration-500`}>
      <ContextManager
        isOpen={isContextOpen}
        onClose={() => setIsContextOpen(false)}
        theme={theme}
      />

      <Sidebar
        currentView={currentView}
        setView={setCurrentView}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        theme={theme}
        user={user}
        onOpenContext={() => setIsContextOpen(true)}
      />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className={`${theme === 'NAVY_CRYSTAL' ? 'bg-navy-800/50 backdrop-blur-md border-white/10' : 'bg-white border-gray-200'} border-b p-4 flex items-center justify-between z-10 sticky top-0`}>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-gray-500 dark:text-gray-300">
              <Menu size={24} />
            </button>
            <h1 className={`text-xl font-bold american-header ${theme === 'NAVY_CRYSTAL' ? 'text-white' : 'text-emerald-900'}`}>
              KAURAN GWANDU <span className={theme === 'NAVY_CRYSTAL' ? 'text-crystal-gold' : 'text-emerald-600'}>2027</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Indicator */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Live Data
            </div>

            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all ${theme === 'NAVY_CRYSTAL' ? 'bg-navy-700 hover:bg-navy-600 text-yellow-400' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'}`}
              title="Toggle Theme"
            >
              {theme === 'LIGHT' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button
              onClick={handleLogout}
              className={`flex items-center gap-2 p-2 rounded-lg transition-all ${theme === 'NAVY_CRYSTAL' ? 'hover:bg-red-500/20 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
              title="Logout"
            >
              <LogOut size={20} />
              <span className="hidden md:inline text-sm font-medium">Exit</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          <div className="max-w-7xl mx-auto pb-12">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
