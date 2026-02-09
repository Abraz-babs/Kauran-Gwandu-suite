
import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Save, AlertCircle } from 'lucide-react';
import { ThemeType } from '../types';

interface ContextEvent {
    id: string;
    date: string;
    description: string;
    impactLevel: 'HIGH' | 'MEDIUM' | 'LOW';
    category: 'SECURITY' | 'INFRASTRUCTURE' | 'POLITICAL' | 'ECONOMIC';
}

interface ContextManagerProps {
    theme: ThemeType;
    isOpen: boolean;
    onClose: () => void;
}

const STORAGE_KEY = 'kauran_live_context';

const ContextManager: React.FC<ContextManagerProps> = ({ theme, isOpen, onClose }) => {
    const [events, setEvents] = useState<ContextEvent[]>([]);
    const [newEvent, setNewEvent] = useState('');
    const [category, setCategory] = useState<ContextEvent['category']>('POLITICAL');

    const isDark = theme === 'NAVY_CRYSTAL';
    const bgColor = isDark ? 'bg-navy-900' : 'bg-white';
    const textColor = isDark ? 'text-gray-100' : 'text-gray-900';
    const borderColor = isDark ? 'border-white/10' : 'border-gray-200';

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setEvents(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse context events", e);
            }
        }
    }, []);

    const handleAdd = () => {
        if (!newEvent.trim()) return;

        const event: ContextEvent = {
            id: Date.now().toString(),
            date: new Date().toISOString().split('T')[0],
            description: newEvent,
            impactLevel: 'HIGH',
            category: category
        };

        const updated = [event, ...events];
        setEvents(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        setNewEvent('');
    };

    const handleDelete = (id: string) => {
        const updated = events.filter(e => e.id !== id);
        setEvents(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
            <div className={`${bgColor} ${textColor} w-full max-w-2xl rounded-xl shadow-2xl border ${borderColor} flex flex-col max-h-[80vh]`}>

                {/* Header */}
                <div className={`p-6 border-b ${borderColor} flex justify-between items-center`}>
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <AlertCircle className="text-amber-500" /> Live Political Context Engine
                        </h2>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            Inject real-time field reports to update AI strategic models.
                        </p>
                    </div>
                    <button onClick={onClose} className={`p-2 rounded-full ${isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    {/* Input Area */}
                    <div className={`p-4 rounded-lg border ${borderColor} ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                        <label className="block text-xs font-bold uppercase tracking-wide mb-2 opacity-70">
                            New Field Report / Breaking News
                        </label>
                        <div className="flex gap-2 mb-3">
                            <textarea
                                className={`flex-1 p-3 rounded-lg border bg-transparent resize-none focus:ring-2 ring-emerald-500 outline-none ${borderColor}`}
                                rows={2}
                                placeholder="e.g., Governor commissions new 50km road in Zuru..."
                                value={newEvent}
                                onChange={(e) => setNewEvent(e.target.value)}
                            />
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex gap-2">
                                {(['POLITICAL', 'SECURITY', 'INFRASTRUCTURE', 'ECONOMIC'] as const).map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setCategory(cat)}
                                        className={`text-[10px] px-3 py-1 rounded-full font-bold border transition-all ${category === cat
                                                ? (isDark ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-emerald-100 border-emerald-500 text-emerald-700')
                                                : (isDark ? 'border-white/10 text-gray-500 hover:text-gray-300' : 'border-gray-200 text-gray-500 hover:text-gray-700')
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={handleAdd}
                                disabled={!newEvent.trim()}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <Plus size={16} /> Add to Context
                            </button>
                        </div>
                    </div>

                    {/* List Area */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-bold opacity-70 uppercase tracking-wide">Active Context Nodes ({events.length})</h3>

                        {events.length === 0 && (
                            <div className="text-center py-8 opacity-40 italic">
                                No active context. AI is running on baseline historical data only.
                            </div>
                        )}

                        {events.map(event => (
                            <div key={event.id} className={`p-3 rounded-lg border flex items-start justify-between group ${borderColor} ${isDark ? 'bg-white/5' : 'bg-white'}`}>
                                <div className="flex-1 mr-4">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${event.category === 'SECURITY' ? 'bg-red-500/20 text-red-500' :
                                                event.category === 'INFRASTRUCTURE' ? 'bg-blue-500/20 text-blue-500' :
                                                    event.category === 'ECONOMIC' ? 'bg-green-500/20 text-green-500' :
                                                        'bg-purple-500/20 text-purple-500'
                                            }`}>
                                            {event.category}
                                        </span>
                                        <span className="text-[10px] opacity-50">{event.date}</span>
                                    </div>
                                    <p className="text-sm leading-snug">{event.description}</p>
                                </div>
                                <button
                                    onClick={() => handleDelete(event.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Footer */}
                <div className={`p-4 border-t ${borderColor} text-center`}>
                    <p className="text-xs opacity-50">
                        These events are stored locally and will be injected into all AI strategic prompts.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default ContextManager;
