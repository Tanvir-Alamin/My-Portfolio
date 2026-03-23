import { useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Palette, Moon, Sun, Monitor, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useClickOutside } from '../hooks/useClickOutside';

const PRESET_COLORS = [
  '#ff4d6d', // Default pink/red
  '#3b82f6', // Blue
  '#10b981', // Emerald
  '#8b5cf6', // Violet
  '#f59e0b', // Amber
  '#ec4899', // Pink
];

const ThemeSwitcher = () => {
  const { themePref, activeTheme, setPreference, primaryColor, updatePrimaryColor } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [customColor, setCustomColor] = useState(primaryColor);
  const containerRef = useRef(null);

  useClickOutside(containerRef, () => setIsOpen(false));

  const handleColorChange = (e) => {
    setCustomColor(e.target.value);
    updatePrimaryColor(e.target.value);
  };

  return (
    <div className="relative" ref={containerRef}>
      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            if (themePref === 'system') setPreference('light');
            else if (themePref === 'light') setPreference('dark');
            else setPreference('system');
          }}
          className="p-2 rounded-full hover:bg-surface-hover transition-colors text-foreground"
          aria-label="Toggle Theme"
        >
          {themePref === 'system' ? <Monitor size={20} /> : activeTheme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-full hover:bg-surface-hover transition-colors relative"
          aria-label="Theme Settings"
        >
          <Palette size={20} className="text-foreground" />
          <span 
            className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border border-background"
            style={{ backgroundColor: primaryColor }}
          />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="absolute right-0 top-full mt-2 w-64 glass-card p-4 z-50 origin-top-right border border-border bg-surface backdrop-blur-xl"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-foreground">Theme Settings</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-muted hover:text-foreground transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted font-medium mb-2 block uppercase tracking-wider">Mode</label>
                <div className="flex items-center justify-between bg-background/50 p-1 rounded-lg border border-border">
                  <button
                    onClick={() => setPreference('light')}
                    className={`flex-1 flex flex-col items-center justify-center gap-1.5 py-2 rounded-md transition-all ${
                      themePref === 'light' ? 'bg-surface shadow text-foreground' : 'text-muted hover:text-foreground'
                    }`}
                  >
                    <Sun size={14} /> <span className="text-[10px] font-bold">Light</span>
                  </button>
                  <button
                    onClick={() => setPreference('dark')}
                    className={`flex-1 flex flex-col items-center justify-center gap-1.5 py-2 rounded-md transition-all ${
                      themePref === 'dark' ? 'bg-surface shadow text-foreground' : 'text-muted hover:text-foreground'
                    }`}
                  >
                    <Moon size={14} /> <span className="text-[10px] font-bold">Dark</span>
                  </button>
                  <button
                    onClick={() => setPreference('system')}
                    className={`flex-1 flex flex-col items-center justify-center gap-1.5 py-2 rounded-md transition-all ${
                      themePref === 'system' ? 'bg-surface shadow text-foreground' : 'text-muted hover:text-foreground'
                    }`}
                  >
                    <Monitor size={14} /> <span className="text-[10px] font-bold">System</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-muted font-medium mb-2 block uppercase tracking-wider">Accent Color</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {PRESET_COLORS.map(color => (
                    <button
                      key={color}
                      onClick={() => {
                        setCustomColor(color);
                        updatePrimaryColor(color);
                      }}
                      className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${primaryColor === color ? 'ring-2 ring-foreground ring-offset-2 ring-offset-surface' : ''}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex-1 w-full h-8 rounded-md overflow-hidden border border-border relative">
                    <input
                      type="color"
                      value={customColor}
                      onChange={handleColorChange}
                      className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] cursor-pointer"
                    />
                  </div>
                  <span className="text-xs font-mono text-muted w-16 uppercase">{customColor}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSwitcher;
