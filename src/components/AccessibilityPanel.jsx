import React, { useState, useEffect } from 'react';
import { Gear, Sun, Moon, TextAa, Eye } from '@phosphor-icons/react';

const STORAGE_KEY = 'mdk5-accessibility';

const defaults = {
    theme: 'dark',
    fontSize: 'normal',
    highContrast: false,
};

const fontSizeClasses = {
    small: 'text-sm',
    normal: 'text-base',
    large: 'text-lg',
    xl: 'text-xl',
};

const AccessibilityPanel = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [settings, setSettings] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
        } catch {
            return defaults;
        }
    });

    // Apply settings to document
    useEffect(() => {
        const html = document.documentElement;

        // Theme
        if (settings.theme === 'light') {
            html.classList.add('light-mode');
        } else {
            html.classList.remove('light-mode');
        }

        // Font size
        html.classList.remove('font-small', 'font-normal', 'font-large', 'font-xl');
        html.classList.add(`font-${settings.fontSize}`);

        // High contrast
        if (settings.highContrast) {
            html.classList.add('high-contrast');
        } else {
            html.classList.remove('high-contrast');
        }

        // Save
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    }, [settings]);

    const update = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const fontSizes = ['small', 'normal', 'large', 'xl'];
    const fontLabels = { small: 'A-', normal: 'A', large: 'A+', xl: 'A++' };

    return (
        <div className="fixed bottom-6 right-6 z-[100]">
            {/* Toggle button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${isOpen
                        ? 'bg-safety-orange text-void-black rotate-90'
                        : 'bg-void-black border border-white/20 text-white/60 hover:text-safety-orange hover:border-safety-orange/50'
                    }`}
                aria-label="Panel dostępności"
                title="Panel dostępności"
            >
                <Gear size={24} weight="bold" />
            </button>

            {/* Panel */}
            {isOpen && (
                <div className="absolute bottom-16 right-0 w-72 bg-void-black border border-white/10 shadow-2xl p-6 space-y-6 animate-in">
                    <h3 className="font-display font-bold text-sm uppercase tracking-widest text-safety-orange">
                        Dostępność
                    </h3>

                    {/* Theme toggle */}
                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2 block">
                            Motyw
                        </label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => update('theme', 'dark')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 font-mono text-xs border transition-colors ${settings.theme === 'dark'
                                        ? 'border-safety-orange text-safety-orange bg-safety-orange/10'
                                        : 'border-white/10 text-white/40 hover:border-white/30'
                                    }`}
                            >
                                <Moon size={14} /> Ciemnia
                            </button>
                            <button
                                onClick={() => update('theme', 'light')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 font-mono text-xs border transition-colors ${settings.theme === 'light'
                                        ? 'border-safety-orange text-safety-orange bg-safety-orange/10'
                                        : 'border-white/10 text-white/40 hover:border-white/30'
                                    }`}
                            >
                                <Sun size={14} /> Światło
                            </button>
                        </div>
                    </div>

                    {/* Font size */}
                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2 flex items-center gap-2">
                            <TextAa size={12} /> Rozmiar czcionki
                        </label>
                        <div className="flex gap-1">
                            {fontSizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => update('fontSize', size)}
                                    className={`flex-1 py-2 font-mono text-xs border transition-colors ${settings.fontSize === size
                                            ? 'border-safety-orange text-safety-orange bg-safety-orange/10'
                                            : 'border-white/10 text-white/40 hover:border-white/30'
                                        }`}
                                >
                                    {fontLabels[size]}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* High contrast */}
                    <div>
                        <button
                            onClick={() => update('highContrast', !settings.highContrast)}
                            className={`w-full flex items-center justify-between py-3 px-4 font-mono text-xs border transition-colors ${settings.highContrast
                                    ? 'border-safety-orange text-safety-orange bg-safety-orange/10'
                                    : 'border-white/10 text-white/40 hover:border-white/30'
                                }`}
                        >
                            <span className="flex items-center gap-2">
                                <Eye size={14} /> Wysoki kontrast
                            </span>
                            <span>{settings.highContrast ? 'WŁ.' : 'WYŁ.'}</span>
                        </button>
                    </div>

                    {/* Reset */}
                    <button
                        onClick={() => setSettings(defaults)}
                        className="w-full py-2 font-mono text-[10px] uppercase tracking-widest text-white/30 hover:text-white/60 transition-colors border-t border-white/10 pt-4"
                    >
                        Przywróć domyślne
                    </button>
                </div>
            )}
        </div>
    );
};

export default AccessibilityPanel;
