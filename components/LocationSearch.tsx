import { useTheme } from '@/context/ThemeContext';
import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Coordinates } from '../services/types';
import { searchCities } from '../services/weatherService';
import { validateLocationInput } from '../utils/validateLocationInput';

interface Props {
  onSelect: (city: Coordinates) => void;
}

const LocationSearch: React.FC<Props> = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<Coordinates[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCity, setSelectedCity] = useState<Coordinates | null>(null);
  const theme = useTheme();

  const handleInputChange = async (text: string) => {
    setQuery(text);
    const validationError = validateLocationInput(text);
    setError(validationError);

    if (!validationError && text.length >= 2) {
      try {
        const cities = await searchCities(text);
        setSuggestions(cities);
        setShowDropdown(true);
      } catch (err) {
        console.error(err);
        setSuggestions([]);
        setShowDropdown(false);
      }
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  };

  const handleSelect = (city: Coordinates) => {
    setQuery(`${city.name}, ${city.country}`);
    setSuggestions([]);
    setSelectedCity(city);
    setShowDropdown(false);
  };

  const handleSearch = () => {
    if (selectedCity) {
      onSelect(selectedCity);
      setError(null);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder='Enter city name'
          placeholderTextColor='#999'
          value={query}
          onChangeText={handleInputChange}
        />
        <TouchableOpacity
          style={[styles.getWeatherBtn, { backgroundColor: theme.accentColor }]}
          onPress={handleSearch}
          disabled={!selectedCity}
        >
          <Text style={styles.getWeatherText}>Search</Text>
        </TouchableOpacity>
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
      {showDropdown && suggestions.length > 0 && (
        <View style={styles.dropdown}>
          <FlatList
            keyboardShouldPersistTaps='handled'
            data={suggestions}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.suggestionItem}
                onPress={() => handleSelect(item)}
              >
                <Text
                  style={[{ color: theme.textColor }]}
                >{`${item.name}, ${item.country}`}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    minWidth: 200,
    zIndex: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 2,
    borderRadius: 8,
  },
  input: {
    flex: 1,
    minWidth: 150,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    height: 40,
    paddingVertical: 10,
    fontSize: 16,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  error: {
    color: 'red',
    marginTop: 5,
  },
  dropdown: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    maxHeight: 150,
    zIndex: 1000,
  },
  suggestionItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  getWeatherBtn: {
    height: 40,
    padding: 10,
    backgroundColor: '#4A90E2',
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  getWeatherText: {
    color: '#fff',
    fontWeight: '600',
  },
  iconLeft: {
    paddingHorizontal: 4,
  },
  iconRight: {
    paddingHorizontal: 4,
  },
});

export default LocationSearch;
