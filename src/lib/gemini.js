import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY);

export const generateTripPlan = async (formData) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
    
    const prompt = `Generate a detailed ${formData.days}-day travel plan for a couple going to ${formData.destination}.
The budget is ${formData.budget}, and they are traveling with ${formData.travelWith}.

Please provide the response in the following JSON format:
{
  "hotels": [
    {
      "name": "Hotel Name",
      "address": "Full Address",
      "price": "$XX per night",
      "imageUrl": "https://example.com/image.jpg",
      "rating": 4.5,
      "coordinates": {"lat": 0.0, "lng": 0.0},
      "contactLink": "https://hotel-website.com"
    }
  ],
  "itinerary": [
    {
      "day": 1,
      "places": [
        {
          "name": "Place Name",
          "details": "Description of the place",
          "imageUrl": "https://example.com/image.jpg",
          "coordinates": {"lat": 0.0, "lng": 0.0},
          "ticketPrice": "$XX",
          "rating": 4.5,
          "bestTime": "Morning/Afternoon/Evening",
          "travelTime": "XX minutes from previous location"
        }
      ]
    }
  ]
}

Return ONLY valid JSON without any markdown formatting, code blocks, or explanations.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    let text = response.text();
    
    // Clean the response more thoroughly
    text = text.trim();
    
    // Remove markdown code blocks if present
    text = text.replace(/^json\s*/i, '').replace(/^\s*/, '').replace(/```\s*$/, '');
    
    // Find the first { and last } to extract just the JSON
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    
    if (firstBrace === -1 || lastBrace === -1 || firstBrace >= lastBrace) {
      throw new Error('No valid JSON structure found in response');
    }
    
    text = text.slice(firstBrace, lastBrace + 1);
    
    // Parse the JSON
    const jsonData = JSON.parse(text);
    
    // Validate the structure
    if (!jsonData.hotels || !jsonData.itinerary) {
      throw new Error('Invalid JSON structure: missing required fields');
    }
    
    return jsonData;
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    
    // More specific error handling
    if (error.message?.includes('JSON')) {
      console.error("JSON parsing failed. Raw response might be malformed.");
    } else if (error.message?.includes('API')) {
      console.error("API request failed. Check your API key and network connection.");
    }
    
    return null;
  }
};