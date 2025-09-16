// ProviderContext.tsx
import { createContext, useContext } from 'react';

import { OpenWeatherMapProvider } from '@/services/openWeatherMapProvider';
import { WeatherProvider } from '@/services/types';

type ProviderContextType = {
  provider: WeatherProvider;
  setProvider: (p: WeatherProvider) => void;
};

export const ProviderContext = createContext<ProviderContextType>({
  provider: OpenWeatherMapProvider,
  setProvider: () => {},
});

export const useProviderContext = () => useContext(ProviderContext);
