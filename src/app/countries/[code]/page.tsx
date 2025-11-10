/**
 * Country Details Page
 *
 * Displays detailed information about a specific country using GraphQL
 * Technical assignment for [code]capi
 */

'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Country } from '@/types/country';
import { fetchCountryByCode } from '@/services/countries';
import Loading from '@/components/ui/loading';
import ErrorDisplay from '@/components/ui/error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function CountryDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCountry();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.code]);

  const loadCountry = async () => {
    try {
      setLoading(true);
      setError(null);
      const code = (params.code as string).toUpperCase();
      const data = await fetchCountryByCode(code);
      setCountry(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load country details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Loading />
        </div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ErrorDisplay message={error || 'Country not found'} onRetry={loadCountry} />
          <div className="text-center mt-4">
            <Button onClick={() => router.push('/')} variant="outline">
              Back to Countries
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button onClick={() => router.push('/')} variant="ghost" className="mb-6">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Countries
        </Button>

        {/* Country Details */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Flag Header */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-12 text-center">
            <span className="text-9xl">{country.emoji}</span>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Title */}
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{country.name}</h1>
              <p className="text-xl text-gray-600">{country.native}</p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="default">{country.continent.name}</Badge>
              <Badge variant="outline">Code: {country.code}</Badge>
              {country.phone && <Badge variant="outline">+{country.phone}</Badge>}
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {country.capital && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Capital</h3>
                  <p className="text-lg text-gray-900">{country.capital}</p>
                </div>
              )}
              {country.currency && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Currency</h3>
                  <p className="text-lg text-gray-900">{country.currency}</p>
                </div>
              )}
            </div>

            {/* Languages */}
            {country.languages.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Languages</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {country.languages.map((lang) => (
                    <div key={lang.code} className="bg-gray-50 rounded-lg p-4">
                      <p className="font-medium text-gray-900">{lang.name}</p>
                      <p className="text-sm text-gray-600">{lang.native}</p>
                      <p className="text-xs text-gray-400 mt-1">Code: {lang.code}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* States */}
            {country.states.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  States / Provinces ({country.states.length})
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-96 overflow-y-auto">
                  {country.states.map((state) => (
                    <div key={state.code} className="bg-gray-50 rounded px-3 py-2">
                      <p className="text-sm text-gray-900">{state.name}</p>
                      <p className="text-xs text-gray-500">{state.code}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
