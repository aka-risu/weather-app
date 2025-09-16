import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import LocationSearch from '@/components/LocationSearch';
import { useProviderContext } from '@/context/ProviderContext';
import { useTheme } from '@/context/ThemeContext';
import { Coordinates, WeatherData } from '@/services/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OpenMeteoProvider } from '../../services/openMeteoProvider';
import { OpenWeatherMapProvider } from '../../services/openWeatherMapProvider';
import { setWeatherProvider } from '../../services/weatherService';
import { validateLocationInput } from '../../utils/validateLocationInput';

const services = {
  A: OpenWeatherMapProvider,
  B: OpenMeteoProvider,
};

const HomeScreen = () => {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [service, setService] = useState<'A' | 'B'>('A');
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const { setProvider } = useProviderContext();

  const fetchWeather = async () => {
    if (!location) {
      Alert.alert('Validation Error', 'Please select a location');
      return;
    }

    const validationError = validateLocationInput(location?.name);
    if (validationError) {
      Alert.alert('Validation Error', validationError);
      return;
    }

    setLoading(true);
    Keyboard.dismiss();

    try {
      const data = await services[service].getWeather(location);
      setWeather(data);
    } catch (e) {
      Alert.alert('Error', (e as Error).message || 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location) {
      fetchWeather();
    }
  }, [service, location]);

  const toggleService = () => {
    setService((prev) => {
      const newService = prev === 'A' ? 'B' : 'A';
      if (newService === 'A') {
        setProvider(OpenWeatherMapProvider);
        setWeatherProvider('openweathermap');
      } else {
        setWeatherProvider('openmeteo');
        setProvider(OpenMeteoProvider);
      }
      return newService;
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.backgroundColor }]}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Pressable onPress={() => Keyboard.dismiss()}>
          <View style={styles.searchSection}>
            <LocationSearch onSelect={(coords) => setLocation(coords)} />
            <TouchableOpacity style={styles.switchBtn} onPress={toggleService}>
              <Text style={[styles.switchText, { color: theme.textColor }]}>
                Switch to Service {service === 'A' ? 'B' : 'A'}
              </Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator
              size='large'
              color={theme.accentColor}
              style={styles.loader}
            />
          ) : (
            weather && (
              <View style={styles.weatherSection}>
                <Text
                  style={[styles.temperature, { color: theme.accentColor }]}
                >
                  {Math.round(weather.temperature)}°C
                </Text>

                <Text style={[styles.description, { color: theme.textColor }]}>
                  {weather.description}
                </Text>

                {location && (
                  <Text style={[styles.city, { color: theme.textColor }]}>
                    {location.name}, {location.country}
                  </Text>
                )}
              </View>
            )
          )}
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 40,
  },
  weatherSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  icon: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#333',
  },
  description: {
    fontSize: 24,
    color: '#666',
    marginVertical: 10,
  },
  city: {
    fontSize: 20,
    fontWeight: '600',
    color: '#444',
  },
  searchSection: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  switchBtn: {
    backgroundColor: 'none',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  switchText: {
    color: '#444',
    fontWeight: '400',
  },
  loader: {
    marginTop: 100,
  },
});

export default HomeScreen;
