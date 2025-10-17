import React from 'react';
import { Plus, Trash2, Hotel, MapPin, Calendar } from 'lucide-react';

function HotelDetails({ hotels, setHotels }) {
  const addHotel = () => {
    const newHotel = {
      id: Date.now(),
      name: '',
      city: '',
      checkIn: '',
      checkOut: '',
      nights: '',
      roomType: ''
    };
    setHotels([...hotels, newHotel]);
  };

  const removeHotel = (id) => {
    if (hotels.length > 1) {
      setHotels(hotels.filter(hotel => hotel.id !== id));
    }
  };

  const updateHotel = (id, field, value) => {
    setHotels(hotels.map(hotel => 
      hotel.id === id ? { ...hotel, [field]: value } : hotel
    ));
  };

  // Calculate nights when check-in and check-out dates are provided
  const calculateNights = (id, checkIn, checkOut) => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      if (nights > 0) {
        updateHotel(id, 'nights', nights.toString());
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="section-title">Hotel Accommodations</h2>
          <p className="text-gray-600">Add details of hotels where guests will stay</p>
        </div>
        <button
          onClick={addHotel}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Hotel</span>
        </button>
      </div>

      {/* Table View */}
      <div className="card overflow-hidden p-0">
        <div className="grid grid-cols-6 gap-0">
          <div className="table-header-purple text-center">City</div>
          <div className="table-header-purple text-center">Check In</div>
          <div className="table-header-purple text-center">Check Out</div>
          <div className="table-header-purple text-center">Nights</div>
          <div className="table-header-purple text-center">Hotel Name</div>
          <div className="table-header-purple text-center">Actions</div>
        </div>

        {hotels.map((hotel, index) => (
          <div key={hotel.id} className="grid grid-cols-6 gap-0 border-b border-gray-200">

            <div className="table-row-purple p-3">
              <input
                type="text"
                className="input-field text-sm"
                placeholder="City"
                value={hotel.city}
                onChange={(e) => updateHotel(hotel.id, 'city', e.target.value)}
              />
            </div>
            <div className="table-row-purple p-3">
              <input
                type="date"
                className="input-field text-sm"
                value={hotel.checkIn}
                onChange={(e) => {
                  updateHotel(hotel.id, 'checkIn', e.target.value);
                  calculateNights(hotel.id, e.target.value, hotel.checkOut);
                }}
              />
            </div>
            <div className="table-row-purple p-3">
              <input
                type="date"
                className="input-field text-sm"
                value={hotel.checkOut}
                onChange={(e) => {
                  updateHotel(hotel.id, 'checkOut', e.target.value);
                  calculateNights(hotel.id, hotel.checkIn, e.target.value);
                }}
              />
            </div>
            <div className="table-row-purple p-3 text-center">
              <span className="font-semibold">{hotel.nights || '-'}</span>
            </div>
            <div className="table-row-purple p-3">
              <input
                type="text"
                className="input-field text-sm"
                placeholder="Hotel Name"
                value={hotel.name}
                onChange={(e) => updateHotel(hotel.id, 'name', e.target.value)}
              />
            </div>
            <div className="table-row-purple p-3 text-center">
              {hotels.length > 1 && (
                <button
                  onClick={() => removeHotel(hotel.id)}
                  className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors inline-flex"
                  title="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mt-6">
        <p className="text-sm text-primary font-medium">
          <strong>Note:</strong> Number of nights is automatically calculated from check-in and check-out dates.
        </p>
      </div>
    </div>
  );
}

export default HotelDetails;
