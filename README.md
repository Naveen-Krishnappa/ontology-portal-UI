# Ontology Portal - Frontend

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

## Prerequisites

Install the following:

- Node.js
- npm

Verify the installation:

    node --version
    npm --version

## Project Setup

### 1. Navigate to the frontend directory

    cd C:\Project\ontology-portal\ontology-frontend

### 2. Install dependencies

    npm install

### 3. Start the application

    npm run dev

### 4. Open the application

    http://localhost:5173

## Backend Integration

The frontend retrieves ontology concepts from the FastAPI backend.

API endpoint:

    GET http://127.0.0.1:8000/api/parent-concepts

Ensure the backend is running before testing API integration.

For local development, Vite can proxy requests beginning with `/api`
to the backend at `http://127.0.0.1:8000`.



## Development Commands

Start development server:

    npm run dev

Create production build:

    npm run build

Run lint checks:

    npm run lint

Preview production build:

    npm run preview

## Troubleshooting

### Frontend does not start

Run:

    npm install

Then:

    npm run dev

### API request fails

Verify the backend is running:

    http://127.0.0.1:8000/health


### Concepts are not displayed

Check:

1. Backend is running.
2. PostgreSQL is running.
3. API returns data.
4. Browser console does not contain errors.
