
import React from 'react';
import { ViewState, ThemeType, User } from '../types';
import { LayoutDashboard, Vote, Map, MessageCircle, BrainCircuit, X, User as UserIcon } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  theme: ThemeType;
  user: User;
  onOpenContext: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, setIsOpen, theme, user, onOpenContext }) => {
  const navItems = [
    { id: 'DASHBOARD', label: 'Overview', icon: LayoutDashboard },
    { id: 'ELECTION_ANALYSIS', label: 'Election Product', icon: Vote },
    { id: 'DEMOGRAPHICS', label: 'Demographics', icon: Map },
    { id: 'SOCIAL_INTELLIGENCE', label: 'Social Intelligence', icon: MessageCircle },
    { id: 'AI_ADVISOR', label: 'AI Strategist', icon: BrainCircuit },
  ];

  const isDark = theme === 'NAVY_CRYSTAL';

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 ease-in-out border-r
        ${isDark ? 'bg-navy-900 border-white/5 text-white' : 'bg-emerald-900 border-emerald-800 text-white'}
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className={`p-6 flex justify-between items-center border-b ${isDark ? 'border-white/5' : 'border-emerald-800'}`}>
          <div>
            <h1 className="text-xl font-bold tracking-tight american-header leading-tight">KAURAN GWANDU 2027</h1>
            <p className={`text-xs ${isDark ? 'text-crystal-gold' : 'text-emerald-300'}`}>Strategic Suite</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id as ViewState);
                  setIsOpen(false);
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all group
                  ${isActive
                    ? (isDark ? 'bg-crystal-gold text-navy-900 shadow-lg' : 'bg-emerald-700 text-white shadow-lg')
                    : (isDark ? 'text-gray-400 hover:bg-white/5 hover:text-white' : 'text-emerald-100 hover:bg-emerald-800')}
                `}
              >
                <Icon size={20} className={isActive ? '' : 'group-hover:scale-110 transition-transform'} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}

          <button
            onClick={() => {
              onOpenContext();
              setIsOpen(false);
            }}
            className={`
              w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all group mt-4 border border-dashed
              ${isDark ? 'border-white/20 text-gray-400 hover:bg-white/5 hover:text-white' : 'border-emerald-700 text-emerald-100 hover:bg-emerald-800'}
            `}
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">Live Context</span>
          </button>
        </nav>

        <div className={`absolute bottom-0 w-full p-6 border-t ${isDark ? 'border-white/5 bg-navy-800/30' : 'border-emerald-800'}`}>
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold transition-colors ${isDark ? 'bg-navy-700' : 'bg-emerald-500'}`}>
              {user.displayName.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">{user.displayName}</p>
              <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-crystal-gold' : 'text-emerald-300'}`}>{user.role}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
