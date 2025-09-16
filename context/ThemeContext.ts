import { WeatherTheme } from '@/services/types';
import { createContext, useContext } from 'react';

const defaultTheme: WeatherTheme = {
  backgroundColor: '#ffffff',
  textColor: '#000000',
  accentColor: '#007AFF',
};

export const ThemeContext = createContext<WeatherTheme>(defaultTheme);

export const useTheme = () => useContext(ThemeContext);
