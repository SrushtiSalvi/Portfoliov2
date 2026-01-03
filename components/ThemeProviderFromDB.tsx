'use client';
import { useEffect } from 'react';

export default function ThemeLoader({ theme }: { theme: { primaryColor?: string; darkMode?: boolean } }) {
  useEffect(() => {
    if (!theme) return;
    if (theme.darkMode) document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark');
    if (theme.primaryColor) document.documentElement.style.setProperty('--primary', theme.primaryColor);
  }, [theme]);

  return null;
}
