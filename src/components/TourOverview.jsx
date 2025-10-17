import React from 'react';
import { MapPin, Calendar, Users, Plane, Hotel } from 'lucide-react';

function TourOverview({ data, setData }) {
  const handleChange = (field, value) => {
    setData({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Gradient Header Card */}
      <div className="vigovia-gradient rounded-2xl p-8 text-white text-center shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Hi, Traveler!</h1>
        <h2 className="text-4xl font-bold mb-2">{data.tripTitle || 'Your Itinerary'}</h2>
        <p className="text-xl">{data.duration || 'Plan Your Trip'}</p>
        <div className="flex justify-center items-center space-x-4 mt-4">
          <Plane className="h-6 w-6" />
          <Hotel className="h-6 w-6" />
          <Calendar className="h-6 w-6" />
          <MapPin className="h-6 w-6" />
          <Users className="h-6 w-6" />
        </div>
      </div>

      {/* Trip Details */}
      <div className="card">
        <h2 className="section-title">Tour Overview</h2>
        <p className="text-gray-600 mb-6">Enter the basic details of your tour package</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Trip Title */}
          <div className="md:col-span-2">
            <label className="label">
              <MapPin className="inline h-4 w-4 mr-2" />
              Trip Title *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Magical Kashmir - 7 Days Tour"
              value={data.tripTitle}
              onChange={(e) => handleChange('tripTitle', e.target.value)}
            />
          </div>

          {/* Destination */}
          <div>
            <label className="label">
              <MapPin className="inline h-4 w-4 mr-2" />
              Destination *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Kashmir, India"
              value={data.destination}
              onChange={(e) => handleChange('destination', e.target.value)}
            />
          </div>

          {/* Duration */}
          <div>
            <label className="label">
              <Calendar className="inline h-4 w-4 mr-2" />
              Duration *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., 7 Days / 6 Nights"
              value={data.duration}
              onChange={(e) => handleChange('duration', e.target.value)}
            />
          </div>

          {/* Number of Travelers */}
          <div>
            <label className="label">
              <Users className="inline h-4 w-4 mr-2" />
              Number of Travelers *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., 2 Adults, 1 Child"
              value={data.travelers}
              onChange={(e) => handleChange('travelers', e.target.value)}
            />
          </div>

          {/* Tour Type */}
          <div>
            <label className="label">Tour Type</label>
            <select
              className="input-field"
              value={data.tourType}
              onChange={(e) => handleChange('tourType', e.target.value)}
            >
              <option value="">Select tour type</option>
              <option value="Adventure">Adventure</option>
              <option value="Leisure">Leisure</option>
              <option value="Cultural">Cultural</option>
              <option value="Wildlife">Wildlife</option>
              <option value="Pilgrimage">Pilgrimage</option>
              <option value="Beach">Beach</option>
              <option value="Honeymoon">Honeymoon</option>
            </select>
          </div>

          {/* Departure Date */}
          <div>
            <label className="label">
              <Calendar className="inline h-4 w-4 mr-2" />
              Departure Date *
            </label>
            <input
              type="date"
              className="input-field"
              value={data.departureDate}
              onChange={(e) => handleChange('departureDate', e.target.value)}
            />
          </div>

          {/* Arrival Date */}
          <div>
            <label className="label">
              <Calendar className="inline h-4 w-4 mr-2" />
              Arrival Date *
            </label>
            <input
              type="date"
              className="input-field"
              value={data.arrivalDate}
              onChange={(e) => handleChange('arrivalDate', e.target.value)}
            />
          </div>

          {/* Departure City */}
          <div>
            <label className="label">
              <Plane className="inline h-4 w-4 mr-2" />
              Departure City
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Delhi"
              value={data.departureCity}
              onChange={(e) => handleChange('departureCity', e.target.value)}
            />
          </div>

          {/* Arrival City */}
          <div>
            <label className="label">
              <Plane className="inline h-4 w-4 mr-2" />
              Arrival City
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Srinagar"
              value={data.arrivalCity}
              onChange={(e) => handleChange('arrivalCity', e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="label">Tour Description</label>
            <textarea
              className="input-field"
              rows="4"
              placeholder="Brief description of the tour package..."
              value={data.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-primary font-medium">
          <strong>Tip:</strong> Fill in all required fields marked with * to generate a complete itinerary PDF.
        </p>
      </div>
    </div>
  );
}

export default TourOverview;
