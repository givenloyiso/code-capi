/**
 * Home Page - Countries Explorer
 *
 * Displays a searchable and filterable grid of countries using GraphQL
 * Technical assignment for [code]capi
 */

'use client';

import { useCountries } from '@/contexts/CountriesContext';
import CountriesGrid from '@/components/countries/CountriesGrid';
import SearchBar from '@/components/countries/SearchBar';
import Loading from '@/components/ui/loading';
import ErrorDisplay from '@/components/ui/error';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

export default function Home() {
  const { state, dispatch, loadCountries } = useCountries();
  const {
    paginatedCountries,
    filteredCountries,
    continents,
    loading,
    error,
    searchQuery,
    selectedContinent,
    currentPage,
    totalPages,
  } = state;

  const handleSearch = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const handleContinentChange = (value: string) => {
    dispatch({ type: 'SET_SELECTED_CONTINENT', payload: value });
  };

  const handleClearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  const handlePageChange = (page: number) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            🌍 Countries Explorer
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-4">
            Discover countries from around the world using GraphQL. Search by name or filter by
            continent.
          </p>
          <a
            href="/docs/technical-assignment.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-700 underline"
          >
            View Technical Assignment
          </a>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <SearchBar onSearch={handleSearch} placeholder="Search countries..." />

          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm font-medium text-gray-700">Filter by continent:</span>
            <Select value={selectedContinent} onValueChange={handleContinentChange}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="All Continents" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Continents</SelectItem>
                {continents.map((continent) => (
                  <SelectItem key={continent.code} value={continent.code}>
                    {continent.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(selectedContinent !== 'all' || searchQuery) && (
              <Button variant="outline" size="sm" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            )}
          </div>

          {!loading && (
            <p className="text-sm text-gray-500">
              Showing {filteredCountries.length} countr
              {filteredCountries.length !== 1 ? 'ies' : 'y'}
            </p>
          )}
        </div>

        {/* Content */}
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorDisplay message={error} onRetry={loadCountries} />
        ) : (
          <>
            <CountriesGrid countries={paginatedCountries} />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                        className={
                          currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'
                        }
                      />
                    </PaginationItem>

                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1;
                      // Show first page, last page, current page, and pages around current
                      if (
                        page === 1 ||
                        page === totalPages ||
                        (page >= currentPage - 1 && page <= currentPage + 1)
                      ) {
                        return (
                          <PaginationItem key={page}>
                            <PaginationLink
                              onClick={() => handlePageChange(page)}
                              isActive={currentPage === page}
                              className="cursor-pointer"
                            >
                              {page}
                            </PaginationLink>
                          </PaginationItem>
                        );
                      } else if (page === currentPage - 2 || page === currentPage + 2) {
                        return (
                          <PaginationItem key={page}>
                            <PaginationEllipsis />
                          </PaginationItem>
                        );
                      }
                      return null;
                    })}

                    <PaginationItem>
                      <PaginationNext
                        onClick={() =>
                          currentPage < totalPages && handlePageChange(currentPage + 1)
                        }
                        className={
                          currentPage === totalPages
                            ? 'pointer-events-none opacity-50'
                            : 'cursor-pointer'
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
