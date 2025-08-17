// src/service/AIModel.jsx

import { GoogleGenAI } from '@google/genai';

// ✅ Directly hardcode your API key here (NOT recommended for production)
const apiKey = 'AIzaSyD2foZo2DvUwyyynJ3NuiYvN-4gD8G8CnU';

const ai = new GoogleGenAI({ apiKey });

/**
 * Generates a trip plan using Gemini
 * @param {string} location - Destination like 'Las Vegas'
 * @param {number} days - Number of days
 * @param {string} travelWith - 'Solo', 'Couple', etc.
 * @param {string} budget - 'Cheap', 'Luxury', etc.
 */
