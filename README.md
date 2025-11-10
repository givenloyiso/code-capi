# Countries Explorer 🌍

A modern, responsive web application for exploring countries worldwide using **GraphQL**. Built with Next.js, TypeScript, and the Countries GraphQL API.

**Technical assignment for [code]capi**

## Features

- **GraphQL Integration**: Fetches data using GraphQL queries
- **Real-time Search**: Search for countries by name, native name, or code
- **Continent Filtering**: Filter countries by continent
- **Detailed View**: Click on any country to see comprehensive details including languages, states, and more
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Server-Side Rendering**: Fast initial page loads with Next.js SSR
- **Type Safety**: Full TypeScript implementation for robust code
- **Tested**: Unit tests with Jest and React Testing Library

## Tech Stack

- **Framework**: Next.js 15 (React 19)
- **Language**: TypeScript
- **Data Layer**: GraphQL (graphql-request)
- **API**: Countries GraphQL API by Trevor Blades
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Testing**: Jest + React Testing Library
- **Code Quality**: ESLint + Prettier

## Requirements Met

✅ **Required Features**:

- JavaScript framework (Next.js/React)
- At least 2 pages with routing (Home + Country Details with dynamic `/countries/[code]`)
- Works on latest Chrome (desktop)
- TypeScript throughout
- **Data fetched via GraphQL** ⭐

✅ **Bonus Features**:

- Server-side rendering (Next.js)
- Unit tests (20 passing tests with Jest)

## Project Structure

```
src/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page (countries explorer)
│   ├── layout.tsx           # Root layout
│   └── countries/[code]/    # Dynamic country details pages
│       └── page.tsx
├── components/              # React components
│   ├── countries/          # Country-specific components
│   │   ├── CountryCard.tsx
│   │   └── CountriesGrid.tsx
│   └── ui/                 # Reusable UI components
├── services/               # GraphQL services
│   └── countries.ts       # Countries GraphQL client
├── types/                 # TypeScript type definitions
│   └── country.ts
├── utils/                 # Utility functions
└── __tests__/            # Unit tests
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd code-capi
```

2. Install dependencies:

```bash
pnpm install
```

3. Run the development server:

```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier
- `pnpm test` - Run unit tests
- `pnpm test:watch` - Run tests in watch mode
- `pnpm test:coverage` - Run tests with coverage report

## GraphQL Implementation

### API Endpoint

```
https://countries.trevorblades.com/graphql
```

### Example Queries

**Fetch all countries:**

```graphql
query GetCountries {
  countries {
    code
    name
    native
    phone
    capital
    currency
    emoji
    continent {
      code
      name
    }
    languages {
      code
      name
      native
    }
  }
}
```

**Fetch single country:**

```graphql
query GetCountry($code: ID!) {
  country(code: $code) {
    code
    name
    native
    capital
    currency
    continent {
      name
    }
    languages {
      name
      native
    }
    states {
      name
      code
    }
  }
}
```

## Features Breakdown

### Search Functionality

- Search by country name
- Search by native name
- Search by country code
- Case-insensitive matching

### Filtering

- Filter by continent (Africa, Asia, Europe, North America, Oceania, South America)
- Clear filters button
- Combined search and filter

### Country Details Page

- Flag emoji display
- Capital city
- Currency information
- Official languages with native names
- States/provinces list
- Continent information
- Phone codes

## Code Quality

### Type Safety

All components and functions are fully typed with TypeScript. We use `type` instead of `interface` for simple type definitions following modern TypeScript conventions.

### Testing

Unit tests cover:

- Component rendering and interactions
- GraphQL service utility functions
- Filtering and search logic
- Error handling and edge cases

Run tests:

```bash
pnpm test
```

### Code Formatting

The project uses Prettier and ESLint to maintain consistent code style:

```bash
pnpm format
pnpm lint
```

## GraphQL Client

This application uses `graphql-request`, a minimal GraphQL client for making queries. Benefits:

- Lightweight and simple
- Full TypeScript support
- Promise-based API
- Perfect for client-side apps

## Design Decisions

### Why Countries GraphQL API?

- Free and publicly accessible
- Well-maintained and documented
- Rich dataset (250+ countries)
- Perfect for demonstrating GraphQL capabilities
- No authentication required

### Component Architecture

- **Separation of Concerns**: Business logic separated from presentation
- **Reusable Components**: Modular UI components
- **Type Safety**: Strong typing prevents runtime errors
- **GraphQL Integration**: Clean service layer for all GraphQL operations

### State Management

- React hooks (`useState`, `useEffect`, `useCallback`) for local state
- No global state management needed for this scope
- Client-side filtering for optimal performance

### Styling Approach

- Tailwind CSS for utility-first styling
- Radix UI for accessible component primitives
- Custom design with flag emojis
- Fully responsive with mobile-first approach

## Performance Optimizations

- **Server-Side Rendering**: Initial HTML rendered on server
- **Code Splitting**: Automatic code splitting with Next.js
- **Client-side Filtering**: Fast filtering without additional API calls
- **Efficient Queries**: GraphQL queries fetch only needed data
- **Memoization**: Proper use of React hooks to prevent unnecessary re-renders

## Browser Support

- Chrome (latest) ✅
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Tested primarily on Chrome desktop as per requirements.

## Future Enhancements

Potential improvements:

- Add GraphQL caching (Apollo Client/URQL)
- Implement pagination for large datasets
- Add comparison feature (compare multiple countries)
- Add favorite countries functionality
- Implement GraphQL subscriptions for real-time updates
- Add map visualization
- Export country data to CSV/JSON

## What Makes This Special

- ✨ **GraphQL First**: Built entirely with GraphQL queries
- 🎯 **Type-Safe**: Full TypeScript coverage
- 🧪 **Well Tested**: Comprehensive unit tests
- 📱 **Responsive**: Works beautifully on all devices
- ⚡ **Fast**: SSR + optimized builds
- 🎨 **Clean Code**: Modular, maintainable architecture
- 🌍 **Rich Data**: 250+ countries with detailed information

## Author

**Given Loyiso**

Technical assessment for [code]capi

## License

This project was created as a technical assessment and is not licensed for commercial use.
