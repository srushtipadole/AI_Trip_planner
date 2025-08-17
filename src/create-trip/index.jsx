// src/create-trip/index.jsx

import React, { useState, useEffect } from 'react';
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SelectBudgetList, SelectTravelesList } from '@/constants/option';
import { generateTripPlan } from '@/lib/gemini.js';
import { toast, Toaster } from 'sonner';

function CreateTrip() {
  // ✅ Initialize formData with defaults to avoid uncontrolled inputs
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    budget: '',
    travelWith: ''
  });

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tripPlan, setTripPlan] = useState(null);

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    console.log('Form Data Updated:', formData);
  }, [formData]);

  const OnGenerateTrip = async () => {
    setLoading(true);
    try {
      const plan = await generateTripPlan(formData);
      setTripPlan(plan);
    } catch (err) {
      console.error('Error generating trip:', err);
      toast.error('Failed to generate trip. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="sm:px-10 md:px-32 lg:px-56 xl:px-10 px-6 mt-10 font-sans">
        <h2 className="font-bold text-3xl">Tell us your travel preference🌴</h2>
        <p className="mt-3 text-gray-500 text-xl">
          Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences
        </p>

        <div className="mt-20 space-y-10">
          {/* Destination Input */}
          <div>
            <h2 className="text-xl my-3 font-medium">What is your destination of choice?</h2>
            <GooglePlacesAutocomplete
              apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
              selectProps={{
                placeholder: 'Search for a location',
                value: place,
                onChange: (val) => {
                  setPlace(val);
                  handleInputChange('destination', val?.label || '');
                },
              }}
            />
          </div>

          {/* Number of Days Input */}
          <div>
            <h2 className="text-xl my-3 font-medium">How many days do you want to travel for?</h2>
            <Input
              type="number"
              placeholder="Enter number of days"
              value={formData.days}
              onChange={(e) => handleInputChange('days', e.target.value)}
            />
          </div>

          {/* Budget Options */}
          <div>
            <h2 className='text-xl my-3 font-medium'>What is your budget?</h2>
            <div className='grid grid-cols-3 gap-5 mt-5'>
              {SelectBudgetList.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleInputChange('budget', item.title)}
                  className={`p-4 border cursor-pointer hover:bg-gray-100 rounded-lg flex flex-col items-center justify-center text-center
                    ${formData.budget === item.title ? 'shadow-lg border-gray-500' : ''}`}
                >
                  <h2 className="text-4xl">{item.icon}</h2>
                  <h2 className="font-bold text-lg">{item.title}</h2>
                  <h2 className="text-sm text-gray-500">{item.desc}</h2>
                </div>
              ))}
            </div>
          </div>

          {/* Travel With Options */}
          <div>
            <h2 className='text-xl my-3 font-medium'>Who do you plan to travel with on your next adventure?</h2>
            <div className='grid grid-cols-3 gap-5 mt-5'>
              {SelectTravelesList.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleInputChange('travelWith', item.title)}
                  className={`p-4 border cursor-pointer hover:bg-gray-100 rounded-lg flex flex-col items-center justify-center text-center
                    ${formData.travelWith === item.title ? 'shadow-lg border-gray-500' : ''}`}
                >
                  <h2 className='text-4xl'>{item.icon}</h2>
                  <h2 className='font-bold text-lg'>{item.title}</h2>
                  <h2 className='text-sm text-gray-500'>{item.desc}</h2>
                </div>
              ))}
            </div>
          </div>

          {/* Generate Trip Button */}
          <div className="flex justify-end">
            <Button onClick={OnGenerateTrip} disabled={loading}>
              {loading ? 'Generating...' : 'Generate Trip'}
            </Button>
          </div>
        </div>
      </div>

      {/* Trip Plan Output */}
      {tripPlan && (
        <div className="mt-10 bg-gray-100 p-5 rounded-md">
          <h2 className="text-2xl font-bold mb-3">Your Trip Plan</h2>

          {/* Hotels */}
          <h3 className="text-xl font-semibold mt-4">Hotels</h3>
          <ul>
            {tripPlan.hotels?.map((hotel, index) => (
              <li key={index}>
                <p><strong>{hotel.name}</strong> — {hotel.address}</p>
                <p>Price: {hotel.price}, Rating: {hotel.rating}</p>
              </li>
            ))}
          </ul>

          {/* Itinerary */}
          <h3 className="text-xl font-semibold mt-6">Itinerary</h3>
          {tripPlan.itinerary?.map((day, index) => (
            <div key={index}>
              <h4 className="font-bold mt-4">Day {day.day}</h4>
              <ul>
                {day.places?.map((place, i) => (
                  <li key={i}>
                    <p><strong>{place.name}</strong>: {place.details}</p>
                    <p>Ticket: {place.ticket_price}, Best Time: {place.best_time}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <Toaster />
    </>
  );
}

export default CreateTrip;
