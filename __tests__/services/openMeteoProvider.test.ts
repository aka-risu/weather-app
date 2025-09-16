import { OpenMeteoProvider } from '../../services/openMeteoProvider';

global.fetch = jest.fn();

describe('OpenMeteoProvider', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('searchCities returns mapped coordinates', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          {
            name: 'Paris',
            country: 'FR',
            latitude: 48.8566,
            longitude: 2.3522,
          },
        ],
      }),
    });

    const result = await OpenMeteoProvider.searchCities('Paris');
    expect(result[0]).toMatchObject({
      name: 'Paris',
      country: 'FR',
      lat: 48.8566,
      lon: 2.3522,
    });
  });

  test('searchCities returns empty array if no results', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ results: null }),
    });

    const result = await OpenMeteoProvider.searchCities('Unknown');
    expect(result).toEqual([]);
  });

  test('getWeather returns weather data', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current_weather: {
          temperature: 15,
          windspeed: 10,
          weathercode: '01d',
        },
      }),
    });

    const coords = { name: 'Berlin', country: 'DE', lat: 52.52, lon: 13.405 };
    const weather = await OpenMeteoProvider.getWeather(coords);
    expect(weather).toMatchObject({
      temperature: 15,
      description: expect.stringContaining('Windspeed'),
      icon: '01d',
    });
  });
});
