# Itinerary Builder - Professional Tour Planning System

A modern, responsive web application for creating professional tour itineraries with PDF generation capabilities.

## Features

### 📋 Tour Overview
- Trip title and destination
- Duration and traveler information
- Departure and arrival details
- Tour type categorization
- Comprehensive tour description

### 📅 Daily Itinerary Builder
- Add/remove multiple days dynamically
- Morning, afternoon, and evening activity planning
- Meal inclusions tracking
- Flight and transfer details
- Flexible itinerary management

### 🏨 Hotel Accommodations
- Multiple hotel support
- Check-in/check-out date management
- Automatic nights calculation
- Room type specification
- City-wise accommodation tracking

### 💳 Payment Plan Management
- Total package cost configuration
- Multiple currency support (USD, EUR, GBP, INR, AED, AUD, CAD)
- Flexible installment planning
- Due date tracking
- Payment summary with real-time calculations

### ✅ Inclusions & Exclusions
- Dynamic addition of included services
- Excluded items specification
- Clear visual distinction
- Easy management interface

### 📄 PDF Generation
- Professional PDF output
- Print-ready layout
- High-quality rendering
- Downloadable format
- Matches professional itinerary standards

## Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **PDF Generation**: jsPDF + html2canvas
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Usage Guide

### Step 1: Tour Overview
1. Navigate to the "Tour Overview" tab
2. Fill in trip title, destination, and duration
3. Add traveler information and dates
4. Optionally add departure/arrival cities and description

### Step 2: Build Itinerary
1. Go to the "Itinerary" tab
2. For each day, add:
   - Day title
   - Morning, afternoon, and evening activities
   - Meals included
   - Flight details (if applicable)
   - Transfer/transport information
3. Click "Add Day" to add more days
4. Remove days using the trash icon

### Step 3: Add Hotel Details
1. Navigate to "Hotels" tab
2. Enter hotel name and city
3. Set check-in and check-out dates
4. Select room type
5. Add multiple hotels using "Add Hotel" button

### Step 4: Configure Payment Plan
1. Go to "Payment Plan" tab
2. Enter total package cost
3. Select currency
4. Add payment installments with:
   - Amount
   - Due date
   - Description
5. Verify the payment summary

### Step 5: Add Inclusions/Exclusions
1. Navigate to "Inclusions/Exclusions" tab
2. Add items included in the package
3. Add items excluded from the package
4. Use "Add Item" buttons for more entries

### Step 6: Generate PDF
1. Go to "Generate PDF" tab
2. Review the itinerary preview
3. Click "Download PDF" button
4. PDF will be saved to your downloads folder

## Project Structure

```
vigovia/
├── src/
│   ├── components/
│   │   ├── TourOverview.jsx
│   │   ├── ItineraryBuilder.jsx
│   │   ├── HotelDetails.jsx
│   │   ├── PaymentPlan.jsx
│   │   ├── InclusionsExclusions.jsx
│   │   └── PDFGenerator.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Key Features Implementation

### Dynamic Form Management
- Add/remove functionality for days, hotels, installments, and list items
- Real-time state updates
- Automatic day renumbering
- Automatic nights calculation for hotels

### Professional PDF Layout
- A4 size format (210mm x 297mm)
- Clean, organized sections
- Professional typography
- Color-coded information
- High-resolution export (2x scale)

### Responsive Design
- Mobile-friendly interface
- Tablet-optimized views
- Desktop full-feature experience
- Sticky navigation tabs

### Data Validation
- Required field indicators
- Date format handling
- Number validation for payments
- Real-time payment calculations

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance Optimizations

- Component-level state management
- Efficient re-rendering
- Optimized PDF generation
- Lazy loading considerations

## Future Enhancements

- [ ] Cloud storage integration
- [ ] Multiple PDF templates
- [ ] Email itinerary functionality
- [ ] Multi-language support
- [ ] Pre-filled tour templates
- [ ] Image upload for destinations
- [ ] Customer information section
- [ ] Terms and conditions editor

## Notes

- This project is part of a hiring task assessment
- Design follows professional tour itinerary standards
- All data is stored in browser state (no backend)
- PDF generation happens client-side

## License

Proprietary - Internal use only

---

**Created with ❤️ for professional tour planning**
