import React from 'react';
import { Plus, Trash2, Circle, Utensils, Plane, Car, Image as ImageIcon } from 'lucide-react';

function ItineraryBuilder({ itinerary, setItinerary }) {
  const addDay = () => {
    const newDay = {
      id: Date.now(),
      day: itinerary.length + 1,
      title: '',
      morning: '',
      afternoon: '',
      evening: '',
      meals: '',
      flights: '',
      transfers: ''
    };
    setItinerary([...itinerary, newDay]);
  };

  const removeDay = (id) => {
    if (itinerary.length > 1) {
      const filtered = itinerary.filter(day => day.id !== id);
      // Renumber the days
      const renumbered = filtered.map((day, index) => ({
        ...day,
        day: index + 1
      }));
      setItinerary(renumbered);
    }
  };

  const updateDay = (id, field, value) => {
    setItinerary(itinerary.map(day => 
      day.id === id ? { ...day, [field]: value } : day
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="section-title">Daily Itinerary</h2>
          <p className="text-gray-600">Plan activities for each day of the tour</p>
        </div>
        <button
          onClick={addDay}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Day</span>
        </button>
      </div>

      {itinerary.map((day, index) => (
        <div key={day.id} className="card">
          <div className="flex gap-6">
            {/* Day Badge */}
            <div className="flex-shrink-0">
              <div className="bg-purple-900 text-white rounded-full w-20 h-20 flex items-center justify-center flex-col shadow-lg">
                <div className="text-xs font-semibold">Day</div>
                <div className="text-2xl font-bold">{day.day}</div>
              </div>
              {itinerary.length > 1 && (
                <button
                  onClick={() => removeDay(day.id)}
                  className="mt-2 w-full p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-xs"
                  title="Remove this day"
                >
                  <Trash2 className="h-4 w-4 mx-auto" />
                </button>
              )}
            </div>

            {/* Day Image Placeholder */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-200 to-blue-200 flex items-center justify-center shadow-md">
                <ImageIcon className="h-12 w-12 text-white" />
              </div>
            </div>

            {/* Timeline and Content */}
            <div className="flex-1">

          <div className="space-y-6">
            {/* Day Title */}
            <div>
              <label className="label">Day Title *</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g., Arrival in Srinagar - Dal Lake Shikara Ride"
                value={day.title}
                onChange={(e) => updateDay(day.id, 'title', e.target.value)}
              />
            </div>

            {/* Timeline View */}
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-2 top-8 bottom-8 w-0.5 bg-blue-400"></div>
              
              {/* Morning */}
              <div className="flex items-start gap-4 mb-6">
                <Circle className="h-5 w-5 text-blue-500 fill-blue-500 flex-shrink-0 relative z-10 bg-white" />
                <div className="flex-1">
                  <label className="label text-sm font-bold">Morning</label>
                  <textarea
                    className="input-field text-sm"
                    rows="2"
                    placeholder="• Arrive in Singapore. Transfer From Airport To Hotel."
                    value={day.morning}
                    onChange={(e) => updateDay(day.id, 'morning', e.target.value)}
                  />
                </div>
              </div>

              {/* Afternoon */}
              <div className="flex items-start gap-4 mb-6">
                <Circle className="h-5 w-5 text-blue-500 fill-blue-500 flex-shrink-0 relative z-10 bg-white" />
                <div className="flex-1">
                  <label className="label text-sm font-bold">Afternoon</label>
                  <textarea
                    className="input-field text-sm"
                    rows="2"
                    placeholder="• Check Into Your Hotel.\n• Visit Marina Bay Sands Sky Park (2-3 Hours)."
                    value={day.afternoon}
                    onChange={(e) => updateDay(day.id, 'afternoon', e.target.value)}
                  />
                </div>
              </div>

              {/* Evening */}
              <div className="flex items-start gap-4">
                <Circle className="h-5 w-5 text-blue-500 fill-blue-500 flex-shrink-0 relative z-10 bg-white" />
                <div className="flex-1">
                  <label className="label text-sm font-bold">Evening</label>
                  <textarea
                    className="input-field text-sm"
                    rows="2"
                    placeholder="• Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)"
                    value={day.evening}
                    onChange={(e) => updateDay(day.id, 'evening', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Meals */}
              <div>
                <label className="label">
                  <Utensils className="inline h-4 w-4 mr-2" />
                  Meals Included
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., Breakfast, Lunch, Dinner"
                  value={day.meals}
                  onChange={(e) => updateDay(day.id, 'meals', e.target.value)}
                />
              </div>

              {/* Flights */}
              <div>
                <label className="label">
                  <Plane className="inline h-4 w-4 mr-2" />
                  Flight Details
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., DEL-SXR 6E-123"
                  value={day.flights}
                  onChange={(e) => updateDay(day.id, 'flights', e.target.value)}
                />
              </div>

              {/* Transfers */}
              <div>
                <label className="label">
                  <Car className="inline h-4 w-4 mr-2" />
                  Transfers/Transport
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., Airport pickup, Private cab"
                  value={day.transfers}
                  onChange={(e) => updateDay(day.id, 'transfers', e.target.value)}
                />
              </div>
            </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-primary font-medium">
          <strong>Total Days:</strong> {itinerary.length} day{itinerary.length > 1 ? 's' : ''}
        </p>
      </div>
    </div>
  );
}

export default ItineraryBuilder;
