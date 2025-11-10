/**
 * TypeScript types for Country data from Countries GraphQL API
 * Technical assignment for [code]capi
 */

export type Country = {
  code: string;
  name: string;
  native: string;
  phone: string;
  capital: string | null;
  currency: string | null;
  emoji: string;
  emojiU: string;
  continent: {
    code: string;
    name: string;
  };
  languages: Array<{
    code: string;
    name: string;
    native: string;
  }>;
  states: Array<{
    code: string;
    name: string;
  }>;
};

export type Continent = {
  code: string;
  name: string;
  countries: Country[];
};
