export interface Coordinates {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface WeatherData {
  temperature: number;
  description: string;
  icon?: string | number; // string URL or Open-Meteo weathercode
}

export interface WeatherProvider {
  searchCities(query: string): Promise<Coordinates[]>;
  getCoordinates(city: string): Promise<Coordinates | null>;
  getWeather(coords: Coordinates): Promise<WeatherData>;
  theme: WeatherTheme;
}

export interface WeatherTheme {
  backgroundColor: string;
  textColor: string;
  accentColor?: string;
}
