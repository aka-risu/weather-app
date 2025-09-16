import { validateLocationInput } from '../../utils/validateLocationInput';

describe('validateLocationInput', () => {
  test('returns error for empty or whitespace strings', () => {
    expect(validateLocationInput('')).toBe('Location cannot be empty.');
    expect(validateLocationInput('   ')).toBe('Location cannot be empty.');
  });

  test('returns error for invalid characters', () => {
    expect(validateLocationInput('Paris!')).toBe(
      'Location can only contain letters, spaces, and commas.'
    );
    expect(validateLocationInput('123')).toBe(
      'Location can only contain letters, spaces, and commas.'
    );
    expect(validateLocationInput('Tokyo@')).toBe(
      'Location can only contain letters, spaces, and commas.'
    );
  });

  test('returns error for too short location', () => {
    expect(validateLocationInput('A')).toBe('Location name is too short.');
  });

  test('returns null for valid city names', () => {
    expect(validateLocationInput('London')).toBeNull();
    expect(validateLocationInput('New York')).toBeNull();
    expect(validateLocationInput('São Paulo')).toBe(
      'Location can only contain letters, spaces, and commas.'
    );
    expect(validateLocationInput('Los Angeles')).toBeNull();
    expect(validateLocationInput('Rio de Janeiro')).toBeNull();
    expect(validateLocationInput('Paris, France')).toBeNull();
  });
});
