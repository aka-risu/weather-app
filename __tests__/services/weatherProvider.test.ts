import {
  Coordinates,
  WeatherData,
  WeatherProvider,
  WeatherTheme,
} from '../../services/types';

const mockCoordinates: Coordinates = {
  name: 'London',
  country: 'GB',
  lat: 51.5074,
  lon: -0.1278,
};

const mockWeatherData: WeatherData = {
  temperature: 20,
  description: 'Clear sky',
  icon: '01d',
};

const mockTheme: WeatherTheme = {
  backgroundColor: '#fff',
  textColor: '#000',
  accentColor: '#2196f3',
};

const mockProvider: WeatherProvider = {
  async searchCities(query: string): Promise<Coordinates[]> {
    if (query === 'London') return [mockCoordinates];
    return [];
  },
  async getCoordinates(city: string): Promise<Coordinates | null> {
    if (city === 'London') return mockCoordinates;
    return null;
  },
  async getWeather(coords: Coordinates): Promise<WeatherData> {
    if (coords.name === 'London') return mockWeatherData;
    return { temperature: 0, description: 'Unknown' };
  },
  theme: mockTheme,
};

describe('WeatherProvider interface', () => {
  test('searchCities returns array of Coordinates', async () => {
    const result = await mockProvider.searchCities('London');
    expect(Array.isArray(result)).toBe(true);
    expect(result[0]).toMatchObject(mockCoordinates);
  });

  test('getCoordinates returns Coordinates or null', async () => {
    const found = await mockProvider.getCoordinates('London');
    expect(found).toMatchObject(mockCoordinates);

    const notFound = await mockProvider.getCoordinates('Unknown');
    expect(notFound).toBeNull();
  });

  test('getWeather returns WeatherData', async () => {
    const weather = await mockProvider.getWeather(mockCoordinates);
    expect(weather).toMatchObject(mockWeatherData);
  });

  test('theme property matches WeatherTheme', () => {
    expect(mockProvider.theme).toMatchObject(mockTheme);
  });
});
