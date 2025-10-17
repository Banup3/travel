import React, { useRef, useState } from 'react';
import { Download, FileText, Eye, Calendar, MapPin, Users, Phone, Mail, Check, X } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { format } from 'date-fns';

function PDFGenerator({ tourOverview, itinerary, hotels, paymentPlan, inclusions, exclusions }) {
  const pdfRef = useRef();
  const [isGenerating, setIsGenerating] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const element = pdfRef.current;
      
      // Configure html2canvas for better quality
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      // Handle multi-page PDF
      const pageHeight = imgHeight * ratio;
      let heightLeft = pageHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, pageHeight);
      heightLeft -= pdfHeight;

      while (heightLeft >= 0) {
        position = heightLeft - pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', imgX, position, imgWidth * ratio, pageHeight);
        heightLeft -= pdfHeight;
      }

      const fileName = `${tourOverview.tripTitle || 'Tour_Itinerary'}_${new Date().getTime()}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="section-title">PDF Preview & Download</h2>
          <p className="text-gray-600">Review your itinerary and download as PDF</p>
        </div>
        <button
          onClick={generatePDF}
          disabled={isGenerating}
          className={`btn-primary flex items-center space-x-2 ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Download className="h-5 w-5" />
          <span>{isGenerating ? 'Generating...' : 'Download PDF'}</span>
        </button>
      </div>

      {/* PDF Preview */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div ref={pdfRef} className="bg-white p-8" style={{ width: '210mm', minHeight: '297mm' }}>
          {/* Vigovia Header */}
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold mb-2">
              <span className="text-gray-800">vigo</span>
              <span className="text-primary">via</span>
            </h1>
            <p className="text-sm text-gray-600 uppercase tracking-wider">PLAN.PACK.GO!</p>
          </div>

          {/* Gradient Title Card */}
          <div className="vigovia-gradient rounded-2xl p-8 text-white text-center mb-8 shadow-lg">
            <h1 className="text-3xl font-bold mb-2">Hi, Traveler!</h1>
            <h2 className="text-4xl font-bold mb-2">{tourOverview.tripTitle || 'Your Itinerary'}</h2>
            <p className="text-2xl mb-1">{tourOverview.destination}</p>
            <p className="text-xl">{tourOverview.duration}</p>
          </div>

          {/* Tour Overview Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-gray-300 pb-2">
              Tour Overview
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {tourOverview.travelers && (
                <div className="flex items-start space-x-2">
                  <Users className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Travelers</p>
                    <p className="font-semibold">{tourOverview.travelers}</p>
                  </div>
                </div>
              )}
              {tourOverview.tourType && (
                <div className="flex items-start space-x-2">
                  <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Tour Type</p>
                    <p className="font-semibold">{tourOverview.tourType}</p>
                  </div>
                </div>
              )}
              {tourOverview.departureDate && (
                <div className="flex items-start space-x-2">
                  <Calendar className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Departure</p>
                    <p className="font-semibold">{formatDate(tourOverview.departureDate)}</p>
                  </div>
                </div>
              )}
              {tourOverview.arrivalDate && (
                <div className="flex items-start space-x-2">
                  <Calendar className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Return</p>
                    <p className="font-semibold">{formatDate(tourOverview.arrivalDate)}</p>
                  </div>
                </div>
              )}
            </div>
            {tourOverview.description && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700">{tourOverview.description}</p>
              </div>
            )}
          </div>

          {/* Daily Itinerary */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-primary pb-2">
              Day-by-Day Itinerary
            </h2>
            <div className="space-y-6">
              {itinerary.map((day) => (
                <div key={day.id} className="border-2 border-purple-200 rounded-xl p-4 bg-purple-50">
                  <div className="flex gap-4 mb-3">
                    <div className="bg-purple-900 text-white rounded-full w-16 h-16 flex items-center justify-center flex-col shadow-md flex-shrink-0">
                      <div className="text-xs font-semibold">Day</div>
                      <div className="text-xl font-bold">{day.day}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{day.title}</h3>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    {day.morning && (
                      <div className="flex gap-2">
                        <span className="font-bold text-gray-700 min-w-24">Morning:</span>
                        <p className="text-gray-700">{day.morning}</p>
                      </div>
                    )}
                    {day.afternoon && (
                      <div className="flex gap-2">
                        <span className="font-bold text-gray-700 min-w-24">Afternoon:</span>
                        <p className="text-gray-700">{day.afternoon}</p>
                      </div>
                    )}
                    {day.evening && (
                      <div className="flex gap-2">
                        <span className="font-bold text-gray-700 min-w-24">Evening:</span>
                        <p className="text-gray-700">{day.evening}</p>
                      </div>
                    )}
                    {(day.meals || day.flights || day.transfers) && (
                      <div className="mt-2 p-2 bg-white rounded border border-purple-300 text-xs">
                        {day.meals && <p><strong>Meals:</strong> {day.meals}</p>}
                        {day.flights && <p><strong>Flights:</strong> {day.flights}</p>}
                        {day.transfers && <p><strong>Transfers:</strong> {day.transfers}</p>}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hotel Bookings Table */}
          {hotels.length > 0 && hotels[0].name && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">
                Hotel <span className="text-primary">Bookings</span>
              </h2>
              <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                <div className="grid grid-cols-5 gap-0 bg-purple-900 text-white font-semibold text-sm">
                  <div className="p-3 text-center">City</div>
                  <div className="p-3 text-center">Check In</div>
                  <div className="p-3 text-center">Check Out</div>
                  <div className="p-3 text-center">Nights</div>
                  <div className="p-3 text-center">Hotel Name</div>
                </div>
                {hotels.map((hotel, index) => (
                  hotel.name && (
                    <div key={hotel.id} className="grid grid-cols-5 gap-0 bg-purple-50 border-t border-gray-200 text-sm">
                      <div className="p-3 text-center">{hotel.city}</div>
                      <div className="p-3 text-center">{formatDate(hotel.checkIn)}</div>
                      <div className="p-3 text-center">{formatDate(hotel.checkOut)}</div>
                      <div className="p-3 text-center font-bold">{hotel.nights}</div>
                      <div className="p-3 text-center">{hotel.name}</div>
                    </div>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Inclusions */}
          {inclusions.length > 0 && inclusions[0] && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-gray-300 pb-2">
                Package Inclusions
              </h2>
              <ul className="space-y-2">
                {inclusions.map((item, index) => (
                  item && (
                    <li key={index} className="flex items-start space-x-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  )
                ))}
              </ul>
            </div>
          )}

          {/* Exclusions */}
          {exclusions.length > 0 && exclusions[0] && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-gray-300 pb-2">
                Package Exclusions
              </h2>
              <ul className="space-y-2">
                {exclusions.map((item, index) => (
                  item && (
                    <li key={index} className="flex items-start space-x-2">
                      <X className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  )
                ))}
              </ul>
            </div>
          )}

          {/* Payment Plan */}
          {paymentPlan.totalAmount && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">
                Payment <span className="text-primary">Plan</span>
              </h2>
              <div className="bg-purple-100 p-4 rounded-lg mb-4 border-2 border-purple-300">
                <p className="text-xl font-bold text-gray-900">
                  Total Package Cost: {paymentPlan.currency} {parseFloat(paymentPlan.totalAmount).toLocaleString()}
                </p>
              </div>
              <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                <div className="grid grid-cols-3 gap-0 bg-purple-900 text-white font-semibold text-sm">
                  <div className="p-3 text-center">Installment</div>
                  <div className="p-3 text-center">Amount</div>
                  <div className="p-3 text-center">Due Date</div>
                </div>
                {paymentPlan.installments.map((inst, index) => (
                  inst.amount && (
                    <div key={inst.id} className="grid grid-cols-3 gap-0 bg-purple-50 border-t border-gray-200 text-sm">
                      <div className="p-3 text-center">
                        <p className="font-semibold">{inst.description || `Installment ${index + 1}`}</p>
                      </div>
                      <div className="p-3 text-center font-bold">
                        {paymentPlan.currency} {parseFloat(inst.amount).toFixed(2)}
                      </div>
                      <div className="p-3 text-center">{formatDate(inst.dueDate)}</div>
                    </div>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-12 pt-6 border-t-2 border-primary text-center">
            <div className="mb-4">
              <h2 className="text-3xl font-bold">
                <span className="text-gray-800">vigo</span>
                <span className="text-primary">via</span>
              </h2>
              <p className="text-xs text-gray-600 uppercase tracking-wider">PLAN.PACK.GO!</p>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              This itinerary is subject to change based on weather conditions and availability.
            </p>
            <p className="text-xs text-gray-500">
              Generated on {format(new Date(), 'MMMM dd, yyyy')}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-primary font-medium">
          <strong>Ready to download!</strong> Click the "Download PDF" button to save your itinerary.
        </p>
      </div>
    </div>
  );
}

export default PDFGenerator;
