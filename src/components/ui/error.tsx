/**
 * Error Component
 * Shows error state when data fetching fails
 * Technical assignment for [code]capi
 */

'use client';

import { Button } from './button';

type ErrorDisplayProps = {
  message?: string;
  onRetry?: () => void;
};

function ErrorDisplay({ message = 'Something went wrong', onRetry }: ErrorDisplayProps) {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center max-w-md">
        <svg
          className="w-16 h-16 mx-auto text-red-500 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Oops! Something went wrong</h3>
        <p className="text-gray-600 mb-4">{message}</p>
        {onRetry && (
          <Button onClick={onRetry} variant="default">
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}

ErrorDisplay.displayName = 'ErrorDisplay';

export default ErrorDisplay;
