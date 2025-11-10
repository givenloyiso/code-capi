/**
 * Unit tests for Countries GraphQL service
 * Technical assignment for [code]capi
 */

import {
  searchCountries,
  filterCountriesByContinent,
  getUniqueContinents,
} from '@/services/countries';
import { Country } from '@/types/country';

describe('Countries Service', () => {
  const mockCountries: Country[] = [
    {
      code: 'US',
      name: 'United States',
      native: 'United States',
      phone: '1',
      capital: 'Washington D.C.',
      currency: 'USD',
      emoji: '🇺🇸',
      emojiU: 'U+1F1FA U+1F1F8',
      continent: { code: 'NA', name: 'North America' },
      languages: [{ code: 'en', name: 'English', native: 'English' }],
      states: [],
    },
    {
      code: 'GB',
      name: 'United Kingdom',
      native: 'United Kingdom',
      phone: '44',
      capital: 'London',
      currency: 'GBP',
      emoji: '🇬🇧',
      emojiU: 'U+1F1EC U+1F1E7',
      continent: { code: 'EU', name: 'Europe' },
      languages: [{ code: 'en', name: 'English', native: 'English' }],
      states: [],
    },
    {
      code: 'FR',
      name: 'France',
      native: 'France',
      phone: '33',
      capital: 'Paris',
      currency: 'EUR',
      emoji: '🇫🇷',
      emojiU: 'U+1F1EB U+1F1F7',
      continent: { code: 'EU', name: 'Europe' },
      languages: [{ code: 'fr', name: 'French', native: 'Français' }],
      states: [],
    },
  ];

  describe('searchCountries', () => {
    it('returns all countries when query is empty', () => {
      const result = searchCountries(mockCountries, '');
      expect(result).toEqual(mockCountries);
    });

    it('filters countries by name', () => {
      const result = searchCountries(mockCountries, 'France');
      expect(result).toHaveLength(1);
      expect(result[0].code).toBe('FR');
    });

    it('filters countries by code', () => {
      const result = searchCountries(mockCountries, 'US');
      expect(result).toHaveLength(1);
      expect(result[0].code).toBe('US');
    });

    it('is case insensitive', () => {
      const result = searchCountries(mockCountries, 'united');
      expect(result).toHaveLength(2);
    });

    it('returns empty array when no match', () => {
      const result = searchCountries(mockCountries, 'xyz123');
      expect(result).toEqual([]);
    });
  });

  describe('filterCountriesByContinent', () => {
    it('returns all countries when continentCode is "all"', () => {
      const result = filterCountriesByContinent(mockCountries, 'all');
      expect(result).toEqual(mockCountries);
    });

    it('filters countries by continent code', () => {
      const result = filterCountriesByContinent(mockCountries, 'EU');
      expect(result).toHaveLength(2);
      expect(result.every((c) => c.continent.code === 'EU')).toBe(true);
    });

    it('returns empty array when no countries match continent', () => {
      const result = filterCountriesByContinent(mockCountries, 'AS');
      expect(result).toEqual([]);
    });
  });

  describe('getUniqueContinents', () => {
    it('extracts unique continents from countries', () => {
      const result = getUniqueContinents(mockCountries);
      expect(result).toHaveLength(2);
      expect(result).toEqual([
        { code: 'EU', name: 'Europe' },
        { code: 'NA', name: 'North America' },
      ]);
    });

    it('sorts continents alphabetically by name', () => {
      const result = getUniqueContinents(mockCountries);
      expect(result[0].name).toBe('Europe');
      expect(result[1].name).toBe('North America');
    });

    it('returns empty array for empty input', () => {
      const result = getUniqueContinents([]);
      expect(result).toEqual([]);
    });
  });
});
