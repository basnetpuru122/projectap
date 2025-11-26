# A.P. Enterprises Frontend

This is the frontend for the A.P. Enterprises e-commerce website built with React and TypeScript.

## Features

- Responsive design for mobile, tablet, and desktop
- User authentication (login/register)
- Product browsing and search
- Shopping cart functionality
- Checkout process
- User profile management
- Order tracking
- Refund request system

## Tech Stack

- **Framework**: React with TypeScript
- **Routing**: React Router
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Axios

## Installation

1. Clone the repository
2. Navigate to the frontend directory:
   ```
   cd frontend/ap-enterprises-frontend
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```

## Folder Structure

```
src/
├── components/        # Reusable UI components
├── pages/             # Page components
├── services/          # API service functions
├── utils/             # Utility functions
├── hooks/             # Custom React hooks
├── context/           # React context providers
├── assets/            # Images, icons, and other assets
└── styles/            # Global styles and Tailwind config
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects the app from Create React App

## Design System

### Colors
- Primary: Dark Green (#2e7d32)
- Secondary: Light Gray (#f9f9f9)
- Accent: Yellow (#fdd835)
- Text: Dark Gray (#333333)

### Typography
- Primary Font: System UI fonts
- Font Sizes: Responsive sizing using Tailwind classes

### Components
- Header with navigation
- Footer with company information
- Product cards with hover effects
- Form components with validation
- Responsive grid layouts

## Responsive Breakpoints

- Mobile: Up to 768px
- Tablet: 769px to 1024px
- Desktop: 1025px and above

## API Integration

The frontend communicates with the Django backend through RESTful API endpoints. All API calls are handled through service functions in the `src/services` directory.

## License

This project is proprietary to A.P. Enterprises.