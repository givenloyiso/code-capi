/**
 * Footer Component
 * Application footer with links and info
 * Technical assignment for [code]capi
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Countries Explorer</h3>
            <p className="text-sm text-gray-600">
              A modern web application for exploring countries worldwide using GraphQL, built with
              Next.js and TypeScript.
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Built With</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>Next.js 15 & React 19</li>
              <li>TypeScript</li>
              <li>GraphQL (Countries API)</li>
              <li>Tailwind CSS & shadcn/ui</li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Links</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>
                <a
                  href="https://github.com/trevorblades/countries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-900 transition-colors"
                >
                  Countries GraphQL API
                </a>
              </li>
              <li>
                <a
                  href="/docs/technical-assignment.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-900 transition-colors"
                >
                  Technical Assignment
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-sm text-gray-500">
            © {currentYear} Countries Explorer. Technical assignment for{' '}
            <span className="font-semibold">[code]capi</span>. Built by Given Loyiso.
          </p>
        </div>
      </div>
    </footer>
  );
}
