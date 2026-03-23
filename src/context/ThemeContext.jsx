import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [themePref, setThemePref] = useState(() => {
    const savedTheme = localStorage.getItem('themePref');
    // Default to 'system'
    return savedTheme || 'system';
  });

  const [activeTheme, setActiveTheme] = useState('light');

  const [primaryColor, setPrimaryColor] = useState(() => {
    const savedColor = localStorage.getItem('primaryColor');
    return savedColor || '#ff4d6d';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const isDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    const applyTheme = () => {
      let resolvedTheme = themePref;
      if (themePref === 'system') {
        resolvedTheme = isDark.matches ? 'dark' : 'light';
      }
      setActiveTheme(resolvedTheme);
      
      root.classList.remove('light', 'dark');
      root.classList.add(resolvedTheme);
      localStorage.setItem('themePref', themePref);
    };

    applyTheme();

    const listener = (e) => {
      if (themePref === 'system') {
        const newResolved = e.matches ? 'dark' : 'light';
        setActiveTheme(newResolved);
        root.classList.remove('light', 'dark');
        root.classList.add(newResolved);
      }
    };

    isDark.addEventListener('change', listener);
    return () => isDark.removeEventListener('change', listener);
  }, [themePref]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.style.setProperty('--primary-color', primaryColor);
    
    // Calculate an approximate RGB value for the glow effects
    const hex = primaryColor.replace('#', '');
    if (hex.length === 6) {
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      root.style.setProperty('--primary-color-rgb', `${r}, ${g}, ${b}`);
    }
    
    localStorage.setItem('primaryColor', primaryColor);
  }, [primaryColor]);

  // Dynamic Favicon Update
  useEffect(() => {
    const updateFavicon = () => {
      // Background always matches primary accent color
      const bgColor = primaryColor;
      // Use white for text to ensure contrast against vibrant accent colors
      const textColor = '#ffffff';

      const svg = `
        <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>
          <rect width='100' height='100' rx='25' fill='${bgColor}' />
          <text 
            x='50%' 
            y='50%' 
            dominant-baseline='central' 
            text-anchor='middle' 
            font-family='Outfit, sans-serif' 
            font-size='55' 
            font-weight='800' 
            fill='${textColor}'
          >
            TA
          </text>
        </svg>
      `.trim();

      const encodedSvg = btoa(svg);
      const dataUrl = `data:image/svg+xml;base64,${encodedSvg}`;

      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = dataUrl;
      link.type = 'image/svg+xml';
    };

    updateFavicon();
  }, [activeTheme, primaryColor]);

  const setPreference = (pref) => {
    setThemePref(pref);
  };

  const updatePrimaryColor = (color) => {
    setPrimaryColor(color);
  };

  return (
    <ThemeContext.Provider value={{ themePref, activeTheme, setPreference, primaryColor, updatePrimaryColor }}>
      {children}
    </ThemeContext.Provider>
  );
};
