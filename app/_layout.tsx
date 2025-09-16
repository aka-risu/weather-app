import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { ProviderContext } from '@/context/ProviderContext';
import { ThemeContext } from '@/context/ThemeContext';
import { OpenWeatherMapProvider } from '@/services/openWeatherMapProvider';
import { useState } from 'react';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const [provider, setProvider] = useState(OpenWeatherMapProvider);

  return (
    <ProviderContext.Provider value={{ provider, setProvider }}>
      <ThemeContext.Provider value={provider.theme}>
        <Stack>
          <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
        </Stack>
        <StatusBar style='auto' />
      </ThemeContext.Provider>
    </ProviderContext.Provider>
  );
}
