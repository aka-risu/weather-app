import { OpenMeteoProvider } from './openMeteoProvider';
import { OpenWeatherMapProvider } from './openWeatherMapProvider';
import { WeatherProvider } from './types';

let activeProvider: WeatherProvider = OpenWeatherMapProvider;

export function setWeatherProvider(provider: 'openmeteo' | 'openweathermap') {
  switch (provider) {
    case 'openmeteo':
      activeProvider = OpenMeteoProvider;
      break;
    case 'openweathermap':
      activeProvider = OpenWeatherMapProvider;
      break;
  }
}

export const searchCities = (query: string) =>
  activeProvider.searchCities(query);
export const getCoordinates = (city: string) =>
  activeProvider.getCoordinates(city);
export const getWeather = (coords: any) => activeProvider.getWeather(coords);
