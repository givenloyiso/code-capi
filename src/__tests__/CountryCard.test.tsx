/**
 * Unit tests for CountryCard component
 * Technical assignment for [code]capi
 */

import { render, screen } from '@testing-library/react';
import CountryCard from '@/components/countries/CountryCard';
import { Country } from '@/types/country';

// Mock Next.js Link component
jest.mock('next/link', () => {
  const MockLink = ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
  MockLink.displayName = 'MockLink';
  return MockLink;
});

describe('CountryCard', () => {
  const mockCountry: Country = {
    code: 'US',
    name: 'United States',
    native: 'United States',
    phone: '1',
    capital: 'Washington D.C.',
    currency: 'USD,USN,USS',
    emoji: '🇺🇸',
    emojiU: 'U+1F1FA U+1F1F8',
    continent: {
      code: 'NA',
      name: 'North America',
    },
    languages: [
      {
        code: 'en',
        name: 'English',
        native: 'English',
      },
    ],
    states: [],
  };

  it('renders country name', () => {
    render(<CountryCard country={mockCountry} />);
    expect(screen.getAllByText('United States')).toHaveLength(2);
  });

  it('renders capital', () => {
    render(<CountryCard country={mockCountry} />);
    expect(screen.getByText('Washington D.C.')).toBeInTheDocument();
  });

  it('renders currency', () => {
    render(<CountryCard country={mockCountry} />);
    expect(screen.getByText('USD,USN,USS')).toBeInTheDocument();
  });

  it('renders continent', () => {
    render(<CountryCard country={mockCountry} />);
    expect(screen.getByText('North America')).toBeInTheDocument();
  });

  it('renders country code', () => {
    render(<CountryCard country={mockCountry} />);
    expect(screen.getByText('US')).toBeInTheDocument();
  });

  it('links to country details page', () => {
    render(<CountryCard country={mockCountry} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/countries/US');
  });

  it('renders flag emoji', () => {
    render(<CountryCard country={mockCountry} />);
    expect(screen.getByText('🇺🇸')).toBeInTheDocument();
  });

  it('handles missing capital gracefully', () => {
    const countryWithoutCapital = { ...mockCountry, capital: null };
    render(<CountryCard country={countryWithoutCapital} />);
    expect(screen.queryByText('Capital:')).not.toBeInTheDocument();
  });

  it('handles missing currency gracefully', () => {
    const countryWithoutCurrency = { ...mockCountry, currency: null };
    render(<CountryCard country={countryWithoutCurrency} />);
    expect(screen.queryByText('Currency:')).not.toBeInTheDocument();
  });
});
