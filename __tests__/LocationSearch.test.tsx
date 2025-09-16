import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import LocationSearch from '../components/LocationSearch';

// Mocks
jest.mock('../utils/validateLocationInput', () => ({
  validateLocationInput: jest.fn(() => null),
}));
jest.mock('../services/weatherService', () => ({
  searchCities: jest.fn(async (query: string) => [
    { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
    { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
  ]),
}));
jest.mock('@/context/ThemeContext', () => ({
  useTheme: () => ({
    backgroundColor: '#fff',
    textColor: '#000',
    accentColor: '#2196f3',
  }),
}));

describe('LocationSearch', () => {
  it('renders input and button', () => {
    const { getByPlaceholderText, getByText } = render(
      <LocationSearch onSelect={jest.fn()} />
    );
    expect(getByPlaceholderText('Enter city name')).toBeTruthy();
    expect(getByText('Search')).toBeTruthy();
  });

  it('shows suggestions when typing valid input', async () => {
    const { getByPlaceholderText, findByText } = render(
      <LocationSearch onSelect={jest.fn()} />
    );
    fireEvent.changeText(getByPlaceholderText('Enter city name'), 'Lon');
    expect(await findByText('London, GB')).toBeTruthy();
    expect(await findByText('Paris, FR')).toBeTruthy();
  });

  it('calls onSelect when a suggestion is tapped and Search is pressed', async () => {
    const onSelect = jest.fn();
    const { getByPlaceholderText, findByText, getByText } = render(
      <LocationSearch onSelect={onSelect} />
    );
    fireEvent.changeText(getByPlaceholderText('Enter city name'), 'Lon');
    const suggestion = await findByText('London, GB');
    fireEvent.press(suggestion);
    fireEvent.press(getByText('Search'));
    expect(onSelect).toHaveBeenCalledWith({
      name: 'London',
      country: 'GB',
      lat: 51.5074,
      lon: -0.1278,
    });
  });

  it('shows error if validateLocationInput returns error', async () => {
    const validateLocationInput =
      require('../utils/validateLocationInput').validateLocationInput;
    validateLocationInput.mockImplementation(() => 'Location cannot be empty.');
    const { getByPlaceholderText, getByText } = render(
      <LocationSearch onSelect={jest.fn()} />
    );
    fireEvent.changeText(getByPlaceholderText('Enter city name'), '');
    expect(getByText('Location cannot be empty.')).toBeTruthy();
  });
});
