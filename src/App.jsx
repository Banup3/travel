import React, { useState } from 'react';
import TourOverview from './components/TourOverview';
import ItineraryBuilder from './components/ItineraryBuilder';
import HotelDetails from './components/HotelDetails';
import PaymentPlan from './components/PaymentPlan';
import InclusionsExclusions from './components/InclusionsExclusions';
import PDFGenerator from './components/PDFGenerator';

function App() {
  
  // Tour Overview State
  const [tourOverview, setTourOverview] = useState({
    tripTitle: '',
    destination: '',
    duration: '',
    travelers: '',
    departureDate: '',
    arrivalDate: '',
    departureCity: '',
    arrivalCity: '',
    tourType: '',
    description: ''
  });

  // Itinerary State
  const [itinerary, setItinerary] = useState([
    {
      id: 1,
      day: 1,
      title: '',
      morning: '',
      afternoon: '',
      evening: '',
      meals: '',
      flights: '',
      transfers: ''
    }
  ]);

  // Hotel Details State
  const [hotels, setHotels] = useState([
    {
      id: 1,
      name: '',
      city: '',
      checkIn: '',
      checkOut: '',
      nights: '',
      roomType: ''
    }
  ]);

  // Payment Plan State
  const [paymentPlan, setPaymentPlan] = useState({
    totalAmount: '',
    currency: 'USD',
    installments: [
      {
        id: 1,
        amount: '',
        dueDate: '',
        description: ''
      }
    ]
  });

  // Inclusions & Exclusions State
  const [inclusions, setInclusions] = useState(['']);
  const [exclusions, setExclusions] = useState(['']);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div>
                <h1 className="text-4xl font-bold">
                  <span className="text-gray-800">vigo</span>
                  <span className="text-primary">via</span>
                </h1>
                <p className="text-xs text-gray-600 uppercase tracking-wider">PLAN.PACK.GO!</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - All Sections in Single Page */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Tour Overview Section */}
        <section id="tour-overview">
          <TourOverview data={tourOverview} setData={setTourOverview} />
        </section>

        {/* Divider */}
        <div className="border-t-2 border-purple-200"></div>
        
        {/* Itinerary Section */}
        <section id="itinerary">
          <ItineraryBuilder itinerary={itinerary} setItinerary={setItinerary} />
        </section>

        {/* Divider */}
        <div className="border-t-2 border-purple-200"></div>
        
        {/* Hotels Section */}
        <section id="hotels">
          <HotelDetails hotels={hotels} setHotels={setHotels} />
        </section>

        {/* Divider */}
        <div className="border-t-2 border-purple-200"></div>
        
        {/* Payment Plan Section */}
        <section id="payment">
          <PaymentPlan paymentPlan={paymentPlan} setPaymentPlan={setPaymentPlan} />
        </section>

        {/* Divider */}
        <div className="border-t-2 border-purple-200"></div>
        
        {/* Inclusions/Exclusions Section */}
        <section id="inclusions">
          <InclusionsExclusions
            inclusions={inclusions}
            setInclusions={setInclusions}
            exclusions={exclusions}
            setExclusions={setExclusions}
          />
        </section>

        {/* Divider */}
        <div className="border-t-2 border-purple-200"></div>
        
        {/* PDF Preview Section */}
        <section id="pdf-preview">
          <PDFGenerator
            tourOverview={tourOverview}
            itinerary={itinerary}
            hotels={hotels}
            paymentPlan={paymentPlan}
            inclusions={inclusions}
            exclusions={exclusions}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            © 2024 Itinerary Builder. Professional Tour Planning System.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
