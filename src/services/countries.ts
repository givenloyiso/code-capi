/**
 * Countries GraphQL Service
 * Handles all GraphQL queries to the Countries API
 * Technical assignment for [code]capi
 */

import { GraphQLClient, gql } from 'graphql-request';
import { Country, Continent } from '@/types/country';

const endpoint = 'https://countries.trevorblades.com/graphql';
const client = new GraphQLClient(endpoint);

/**
 * Fetch all countries
 */
export async function fetchCountries(): Promise<Country[]> {
  const query = gql`
    query GetCountries {
      countries {
        code
        name
        native
        phone
        capital
        currency
        emoji
        emojiU
        continent {
          code
          name
        }
        languages {
          code
          name
          native
        }
        states {
          code
          name
        }
      }
    }
  `;

  const data = await client.request<{ countries: Country[] }>(query);
  return data.countries;
}

/**
 * Get a single country by code
 */
export async function fetchCountryByCode(code: string): Promise<Country> {
  const query = gql`
    query GetCountry($code: ID!) {
      country(code: $code) {
        code
        name
        native
        phone
        capital
        currency
        emoji
        emojiU
        continent {
          code
          name
        }
        languages {
          code
          name
          native
        }
        states {
          code
          name
        }
      }
    }
  `;

  const data = await client.request<{ country: Country }>(query, { code });
  return data.country;
}

/**
 * Fetch all continents with their countries
 */
export async function fetchContinents(): Promise<Continent[]> {
  const query = gql`
    query GetContinents {
      continents {
        code
        name
        countries {
          code
          name
          emoji
          capital
        }
      }
    }
  `;

  const data = await client.request<{ continents: Continent[] }>(query);
  return data.continents;
}

/**
 * Search countries by name
 */
export function searchCountries(countries: Country[], query: string): Country[] {
  if (!query.trim()) {
    return countries;
  }

  const lowerQuery = query.toLowerCase();
  return countries.filter(
    (country) =>
      country.name.toLowerCase().includes(lowerQuery) ||
      country.native.toLowerCase().includes(lowerQuery) ||
      country.code.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Filter countries by continent
 */
export function filterCountriesByContinent(countries: Country[], continentCode: string): Country[] {
  if (!continentCode || continentCode === 'all') {
    return countries;
  }

  return countries.filter((country) => country.continent.code === continentCode);
}

/**
 * Get unique continents from countries
 */
export function getUniqueContinents(countries: Country[]): Array<{ code: string; name: string }> {
  const continentsMap = new Map<string, string>();

  countries.forEach((country) => {
    if (country.continent) {
      continentsMap.set(country.continent.code, country.continent.name);
    }
  });

  return Array.from(continentsMap.entries())
    .map(([code, name]) => ({ code, name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
