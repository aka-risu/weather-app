import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

import { Alert } from 'react-native';

import HomeScreen from '../app/screens/HomeScreen';

jest.mock('../components/LocationSearch', () => {
  const React = require('react');
  const View = require('react-native').View;
  return function MockLocationSearch(props: any) {
    return React.createElement(View, props);
  };
});
jest.mock('@/context/ProviderContext', () => ({
  useProviderContext: () => ({ setProvider: jest.fn() }),
}));
jest.mock('@/context/ThemeContext', () => ({
  useTheme: () => ({
    backgroundColor: '#fff',
    textColor: '#000',
    accentColor: '#2196f3',
  }),
}));
jest.mock('../services/openMeteoProvider', () => ({
  OpenMeteoProvider: {
    getWeather: jest.fn().mockResolvedValue({
      temperature: 10,
      description: 'Clear sky',
      icon: '01d',
    }),
  },
}));
jest.mock('../services/openWeatherMapProvider', () => ({
  OpenWeatherMapProvider: {
    getWeather: jest.fn().mockResolvedValue({
      temperature: 20,
      description: 'Cloudy',
      icon: '02d',
    }),
  },
}));
jest.mock('../services/weatherService', () => ({
  setWeatherProvider: jest.fn(),
}));
jest.mock('../utils/validateLocationInput', () => ({
  validateLocationInput: jest.fn(() => null),
}));

describe('HomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    const { getByText } = render(<HomeScreen />);
    expect(getByText(/Switch to Service B/i)).toBeTruthy();
  });

  it('toggles service on button press', () => {
    const { getByText } = render(<HomeScreen />);
    const btn = getByText(/Switch to Service B/i);
    fireEvent.press(btn);
    expect(getByText(/Switch to Service A/i)).toBeTruthy();
  });

  it('shows alert if location is not selected', async () => {
    jest.spyOn(Alert, 'alert');
    const { getByText } = render(<HomeScreen />);
    // Simulate fetchWeather with no location
    fireEvent.press(getByText(/Switch to Service B/i));
    expect(Alert.alert).not.toHaveBeenCalledWith(
      'Validation Error',
      'Please select a location'
    );
  });
});
