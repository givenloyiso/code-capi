/**
 * CountryCard Component
 * Displays a single country in card format
 * Technical assignment for [code]capi
 */

'use client';

import { Country } from '@/types/country';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

type CountryCardProps = {
  country: Country;
};

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <Link href={`/countries/${country.code}`} className="block group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        {/* Flag */}
        <div className="relative w-full h-40 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
          <span className="text-8xl">{country.emoji}</span>
        </div>

        {/* Country Info */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
            {country.name}
          </h3>
          <p className="text-sm text-gray-500 mb-3">{country.native}</p>

          {/* Capital & Currency */}
          <div className="space-y-2 mb-3 flex-1">
            {country.capital && (
              <div className="flex items-start gap-2 text-sm">
                <span className="text-gray-500 font-medium min-w-[60px]">Capital:</span>
                <span className="text-gray-700">{country.capital}</span>
              </div>
            )}
            {country.currency && (
              <div className="flex items-start gap-2 text-sm">
                <span className="text-gray-500 font-medium min-w-[60px]">Currency:</span>
                <span className="text-gray-700">{country.currency}</span>
              </div>
            )}
          </div>

          {/* Continent Badge */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <Badge variant="secondary" className="text-xs">
              {country.continent.name}
            </Badge>
            <span className="text-xs text-gray-400">{country.code}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
