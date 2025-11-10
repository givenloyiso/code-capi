/**
 * Countries Context
 * Global state management for countries data using Context API + Reducer pattern
 * Technical assignment for [code]capi
 */

'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Country } from '@/types/country';
import {
  fetchCountries,
  searchCountries,
  filterCountriesByContinent,
  getUniqueContinents,
} from '@/services/countries';

// State type
type CountriesState = {
  countries: Country[];
  filteredCountries: Country[];
  paginatedCountries: Country[];
  continents: Array<{ code: string; name: string }>;
  searchQuery: string;
  selectedContinent: string;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
};

// Action types
type CountriesAction =
  | { type: 'FETCH_COUNTRIES_START' }
  | { type: 'FETCH_COUNTRIES_SUCCESS'; payload: Country[] }
  | { type: 'FETCH_COUNTRIES_ERROR'; payload: string }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SELECTED_CONTINENT'; payload: string }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_ITEMS_PER_PAGE'; payload: number }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'APPLY_FILTERS' }
  | { type: 'APPLY_PAGINATION' };

// Initial state
const initialState: CountriesState = {
  countries: [],
  filteredCountries: [],
  paginatedCountries: [],
  continents: [],
  searchQuery: '',
  selectedContinent: 'all',
  currentPage: 1,
  itemsPerPage: 12,
  totalPages: 0,
  loading: true,
  error: null,
};

// Reducer function
function countriesReducer(state: CountriesState, action: CountriesAction): CountriesState {
  switch (action.type) {
    case 'FETCH_COUNTRIES_START':
      return {
        ...state,
        loading: true,
        error: null,
      };

    case 'FETCH_COUNTRIES_SUCCESS': {
      const countries = action.payload;
      const continents = getUniqueContinents(countries);
      const totalPages = Math.ceil(countries.length / state.itemsPerPage);
      return {
        ...state,
        countries,
        filteredCountries: countries,
        paginatedCountries: countries.slice(0, state.itemsPerPage),
        continents,
        totalPages,
        currentPage: 1,
        loading: false,
        error: null,
      };
    }

    case 'FETCH_COUNTRIES_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload,
      };

    case 'SET_SELECTED_CONTINENT':
      return {
        ...state,
        selectedContinent: action.payload,
        currentPage: 1,
      };

    case 'SET_PAGE':
      return {
        ...state,
        currentPage: action.payload,
      };

    case 'SET_ITEMS_PER_PAGE': {
      const totalPages = Math.ceil(state.filteredCountries.length / action.payload);
      return {
        ...state,
        itemsPerPage: action.payload,
        totalPages,
        currentPage: 1,
      };
    }

    case 'CLEAR_FILTERS': {
      const totalPages = Math.ceil(state.countries.length / state.itemsPerPage);
      return {
        ...state,
        searchQuery: '',
        selectedContinent: 'all',
        filteredCountries: state.countries,
        paginatedCountries: state.countries.slice(0, state.itemsPerPage),
        totalPages,
        currentPage: 1,
      };
    }

    case 'APPLY_FILTERS': {
      let filtered = state.countries;

      // Apply search filter
      if (state.searchQuery.trim()) {
        filtered = searchCountries(filtered, state.searchQuery);
      }

      // Apply continent filter
      if (state.selectedContinent !== 'all') {
        filtered = filterCountriesByContinent(filtered, state.selectedContinent);
      }

      const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
      const startIndex = 0;
      const endIndex = state.itemsPerPage;

      return {
        ...state,
        filteredCountries: filtered,
        paginatedCountries: filtered.slice(startIndex, endIndex),
        totalPages,
        currentPage: 1,
      };
    }

    case 'APPLY_PAGINATION': {
      const startIndex = (state.currentPage - 1) * state.itemsPerPage;
      const endIndex = startIndex + state.itemsPerPage;

      return {
        ...state,
        paginatedCountries: state.filteredCountries.slice(startIndex, endIndex),
      };
    }

    default:
      return state;
  }
}

// Context type
type CountriesContextType = {
  state: CountriesState;
  dispatch: React.Dispatch<CountriesAction>;
  loadCountries: () => Promise<void>;
};

// Create context
const CountriesContext = createContext<CountriesContextType | undefined>(undefined);

// Provider component
export function CountriesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(countriesReducer, initialState);

  // Load countries function
  const loadCountries = async () => {
    dispatch({ type: 'FETCH_COUNTRIES_START' });
    try {
      const data = await fetchCountries();
      dispatch({ type: 'FETCH_COUNTRIES_SUCCESS', payload: data });
    } catch (err) {
      dispatch({
        type: 'FETCH_COUNTRIES_ERROR',
        payload: err instanceof Error ? err.message : 'Failed to load countries',
      });
    }
  };

  // Load countries on mount
  useEffect(() => {
    loadCountries();
  }, []);

  // Apply filters whenever search query or continent changes
  useEffect(() => {
    if (state.countries.length > 0) {
      dispatch({ type: 'APPLY_FILTERS' });
    }
  }, [state.searchQuery, state.selectedContinent, state.countries.length]);

  // Apply pagination whenever page or items per page changes
  useEffect(() => {
    if (state.filteredCountries.length > 0) {
      dispatch({ type: 'APPLY_PAGINATION' });
    }
  }, [state.currentPage, state.itemsPerPage, state.filteredCountries.length]);

  return (
    <CountriesContext.Provider value={{ state, dispatch, loadCountries }}>
      {children}
    </CountriesContext.Provider>
  );
}

// Custom hook to use the context
export function useCountries() {
  const context = useContext(CountriesContext);
  if (context === undefined) {
    throw new Error('useCountries must be used within a CountriesProvider');
  }
  return context;
}
