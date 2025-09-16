import { OpenWeatherMapProvider } from '../../services/openWeatherMapProvider';

global.fetch = jest.fn();

describe('OpenWeatherMapProvider', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('searchCities returns mapped coordinates', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { name: 'Tokyo', country: 'JP', lat: 35.6895, lon: 139.6917 },
      ],
    });

    const result = await OpenWeatherMapProvider.searchCities('Tokyo');
    expect(result[0]).toMatchObject({
      name: 'Tokyo',
      country: 'JP',
      lat: 35.6895,
      lon: 139.6917,
    });
  });

  test('getWeather returns weather data', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        main: { temp: 22 },
        weather: [{ description: 'cloudy', icon: '02d' }],
      }),
    });

    const coords = {
      name: 'Osaka',
      country: 'JP',
      lat: 34.6937,
      lon: 135.5023,
    };
    const weather = await OpenWeatherMapProvider.getWeather(coords);
    expect(weather).toMatchObject({
      temperature: 22,
      description: 'cloudy',
      icon: '02d',
    });
  });
});
