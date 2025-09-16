import { Coordinates, WeatherData, WeatherProvider } from './types';

const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHERMAP_API_URL;

export const OpenWeatherMapProvider: WeatherProvider = {
  async searchCities(query: string): Promise<Coordinates[]> {
    const res = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        query
      )}&limit=5&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error('OpenWeatherMap city search failed');
    const data = await res.json();

    return data.map((item: any) => ({
      name: item.name,
      country: item.country,
      lat: item.lat,
      lon: item.lon,
    }));
  },

  async getCoordinates(city: string): Promise<Coordinates | null> {
    const results = await this.searchCities(city);
    return results.length > 0 ? results[0] : null;
  },
  async getWeather(coords: Coordinates): Promise<WeatherData> {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&units=metric&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error('OpenWeatherMap weather fetch failed');
    const data = await res.json();
    console.log(data, 'data');
    return {
      temperature: data.main.temp,
      description: data.weather[0]?.description || 'No description',
      icon: data.weather[0]?.icon || undefined,
    };
  },
  theme: {
    backgroundColor: '#FFF3E0',
    textColor: '#4E342E',
    accentColor: '#FB8C00',
  },
};
