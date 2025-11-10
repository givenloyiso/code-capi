/**
 * Loading Component
 * Shows loading state while fetching data
 * Technical assignment for [code]capi
 */

export default function Loading() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
        <p className="mt-4 text-gray-600">Loading shows...</p>
      </div>
    </div>
  );
}
