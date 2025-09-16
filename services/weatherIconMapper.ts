import SunIcon from '../assets/icons/sun.svg';

const openWeatherMapCodeMap: Record<string, React.FC<any>> = {
  '01d': SunIcon,
  '01n': SunIcon,
  //   '02d': CloudIcon,
  //   '02n': CloudIcon,
  //   '03d': CloudIcon,
  //   '03n': SunIcon,
  //   '04d': CloudIcon,
  //   '04n': CloudIcon,
  //   '09d': DrizzleIcon,
  //   '09n': DrizzleIcon,
  //   '10d': RainIcon,
  //   '10n': RainIcon,
  //   '11d': ThunderIcon,
  //   '11n': ThunderIcon,
  //   '13d': SnowIcon,
  //   '13n': SnowIcon,
  //   '50d': MistIcon,
  //   '50n': MistIcon,
};

const openMeteoCodeMap: Record<number, React.FC<any>> = {
  0: SunIcon, // clear sky
  1: SunIcon,
  //   2: CloudIcon, // partly cloudy
  //   3: CloudIcon, // overcast
  //   45: FogIcon,
  //   48: FogIcon,
  //   51: DrizzleIcon,
  //   53: DrizzleIcon,
  //   55: DrizzleIcon,
  //   56: DrizzleIcon,
  //   57: DrizzleIcon,
  //   61: RainIcon,
  //   63: RainIcon,
  //   65: RainIcon,
  //   66: RainIcon,
  //   67: RainIcon,
  //   71: SnowIcon,
  //   73: SnowIcon,
  //   75: SnowIcon,
  //   77: SnowIcon,
  //   80: RainIcon, // rain showers
  //   81: RainIcon,
  //   82: RainIcon,
  //   85: SnowIcon, // snow showers
  //   86: SnowIcon,
  //   95: ThunderIcon, // thunderstorms
  //   96: ThunderIcon,
  //   99: ThunderIcon,
};

export function getWeatherIconForOpenWeatherMap(code: string) {
  if (!code) return SunIcon;
  return openWeatherMapCodeMap[code] || SunIcon;
}

export function getWeatherIconForOpenMeteo(code: number) {
  if (!code) return SunIcon;
  return openMeteoCodeMap[code] || SunIcon;
}
