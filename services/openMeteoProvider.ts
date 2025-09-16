import { Coordinates, WeatherData, WeatherProvider } from './types';

export const OpenMeteoProvider: WeatherProvider = {
  async searchCities(query: string): Promise<Coordinates[]> {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        query
      )}&count=5&language=en&format=json`
    );
    if (!res.ok) throw new Error('Open-Meteo city search failed');
    const data = await res.json();

    if (!data.results) return [];
    return data.results.map((item: any) => ({
      name: item.name,
      country: item.country,
      lat: item.latitude,
      lon: item.longitude,
    }));
  },

  async getCoordinates(city: string): Promise<Coordinates | null> {
    const results = await this.searchCities(city);
    return results.length > 0 ? results[0] : null;
  },

  async getWeather(coords: Coordinates): Promise<WeatherData> {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`
    );
    if (!res.ok) throw new Error('Open-Meteo weather fetch failed');
    const data = await res.json();

    return {
      temperature: data.current_weather.temperature,
      description: `Windspeed ${data.current_weather.windspeed} km/h`,
      icon: data.current_weather.weathercode,
    };
  },
  theme: {
    backgroundColor: '#E3F2FD',
    textColor: '#0D47A1',
    accentColor: '#0288D1',
  },
};
