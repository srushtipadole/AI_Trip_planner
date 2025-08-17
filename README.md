🌍 AI Trip Planner
📖 Overview

AI Trip Planner is a frontend-only web application that helps users generate customized travel itineraries using Google Maps Places Autocomplete and Google Gemini AI.

The application enables users to input their travel preferences—such as destination, duration, budget, and travel companions—and receive an AI-generated trip plan including suggested hotels and daily itineraries.

This project focuses solely on the frontend implementation without authentication or backend services.

✨ Features

Destination Search – Powered by Google Places Autocomplete

User Preferences Input – Days, budget, and travel companions

AI-Generated Trip Plan – Suggested hotels and itinerary details

Responsive UI – Built with React, Vite, and Tailwind CSS

Clean Design – Uses shadcn/ui for modern UI components

🛠️ Tech Stack

Frameworks & Tools

React (Vite)

Tailwind CSS

APIs & SDKs

Google Maps Places API

Google Gemini AI (Generative AI SDK)

Libraries

react-google-places-autocomplete

@google/generative-ai

shadcn/ui (UI components)

sonner (toast notifications)

📂 Project Structure
src/
 ├── assets/                # Static assets
 ├── components/            # UI and custom components
 │   ├── custom/            # Custom sections like Header, Hero
 │   └── ui/                # Buttons, Inputs, Toasts
 ├── constants/             # Constants (budget, travel options)
 ├── create-trip/           # Core CreateTrip functionality
 ├── lib/                   # Gemini AI integration and utilities
 ├── service/               # Helper functions for AI model
 ├── App.jsx                # Application entry point
 ├── main.jsx               # React DOM root
 └── index.css              # Global styles

🚀 Getting Started
1. Clone the repository
git clone https://github.com/your-username/trip-planner.git
cd trip-planner

2. Install dependencies
npm install

3. Configure Environment Variables

Create a .env.local file in the root directory and add:

VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
VITE_GOOGLE_GEMINI_AI_API_KEY=your_gemini_api_key

4. Run the development server
npm run dev


The application will be available at:
👉 http://localhost:5173/

📸 Screenshots (Optional)

Trip Preferences Form – Destination, days, budget, and companions.

AI Trip Plan – Hotels and detailed day-wise itinerary.

⚠️ Known Limitations

The application does not include authentication or data persistence.

Google AutocompleteService is being deprecated and may require migration to AutocompleteSuggestion.

The AI response format may vary slightly (e.g., ticket vs ticket_price).

📌 Future Enhancements

User authentication (Sign-in/Sign-up)

Backend integration for saving trip data

Maps integration to display hotels and places

Responsive Progressive Web App (PWA) support