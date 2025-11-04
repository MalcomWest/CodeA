# Design Guidelines: Personal Climate Compass

## Design Approach

**Selected Approach:** Design System with Travel Reference Hybrid
- **Primary System:** Material Design for data-rich weather displays and forms
- **Travel Reference:** Airbnb-inspired card layouts for hotels and destinations
- **Rationale:** Combines the trustworthy, functional clarity needed for health/weather data with the aspirational, clean aesthetics appropriate for travel planning

## Core Design Elements

### A. Typography
- **Primary Font:** Inter (Google Fonts) - modern, highly legible for data display
- **Secondary Font:** None needed - maintain consistency
- **Hierarchy:**
  - Hero/Page Titles: text-4xl to text-5xl, font-bold
  - Section Headers: text-2xl to text-3xl, font-semibold
  - Subsections: text-xl, font-medium
  - Body Text: text-base, font-normal
  - Data Labels: text-sm, font-medium, uppercase tracking-wide
  - Weather Stats: text-3xl to text-4xl, font-bold (for temperature displays)

### B. Layout System
- **Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 24
  - Component internal spacing: p-4, p-6
  - Section spacing: py-12, py-16, py-24
  - Card gaps: gap-6, gap-8
  - Form field spacing: space-y-6
- **Container Strategy:**
  - Max width: max-w-7xl for main content
  - Form containers: max-w-2xl centered
  - Full-width sections for weather forecast displays

### C. Component Library

**1. User Preference Form Section**
- Prominent form container with clear visual hierarchy
- Temperature range: Dual-handle slider with min/max value displays
- Humidity preference: Single slider with percentage display
- Wind speed: Single slider with mph/kmh display
- Lung disease dropdown: Full-width select with clear labeling, options include Asthma, COPD, Bronchitis, Emphysema, Pulmonary Fibrosis, Allergic Rhinitis, None
- Submit button: Large, prominent CTA (px-8 py-4, text-lg)

**2. Location Search**
- Clean search bar with icon (search icon from Heroicons)
- Autocomplete dropdown for location suggestions
- Recent searches section below input
- Clear visual feedback on selection

**3. Weather Forecast Display**
- Hero-style weather card showing current conditions
- Large temperature display with weather icon
- Grid layout for detailed metrics (4 columns on desktop, 2 on tablet, 1 on mobile)
- Individual metric cards showing:
  - Temperature (high/low)
  - Humidity percentage
  - Wind speed with direction indicator
  - Precipitation probability
  - Air Quality Index with status indicator
  - UV Index
- 7-day forecast: Horizontal scrollable cards or grid

**4. Compatibility Analysis Section**
- Prominent status card with visual indicator (green checkmark, yellow warning, red alert)
- Clear headline: "This location matches your preferences" or warning variations
- Breakdown comparison showing:
  - User preference vs actual forecast side-by-side
  - Visual indicators (icons from Heroicons: check-circle, exclamation-triangle, x-circle)
  - Health advisory specific to lung condition if applicable
- Positioned immediately after weather forecast for logical flow

**5. Hotels Section**
- Grid layout: 3 columns desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Hotel cards with:
  - Image placeholder (16:9 aspect ratio)
  - Hotel name (text-lg, font-semibold)
  - Star rating visualization
  - Distance from selected location
  - Price range indicator
  - Quick view button
- Section header: "Accommodations Near [Location]"

**6. Flights Section**
- Current location input field with geolocation button
- Flight results displayed as list cards showing:
  - Airline name and logo placeholder
  - Departure/arrival times with duration
  - Price and class
  - Direct/stops indicator
  - Book now CTA button
- Sort and filter controls (by price, duration, stops)

**Navigation & Layout Structure**
- Sticky top navigation with logo and user preferences indicator
- Progressive disclosure: Each section reveals after previous completion
- Breadcrumb or progress indicator showing user journey
- Mobile-responsive hamburger menu

### D. Card Design System
- Rounded corners: rounded-xl consistently
- Elevation: shadow-md for standard cards, shadow-lg for interactive/hover states
- Padding: p-6 for card content
- Border: Optional subtle border (border border-gray-200) for definition
- Hover states: Scale transform (hover:scale-105 transition-transform) for interactive cards

### E. Icons
- **Library:** Heroicons (via CDN)
- **Usage:**
  - Weather conditions (sun, cloud, rain, wind)
  - Form inputs (thermometer, droplets, wind icon)
  - Health indicators (heart, shield, alert)
  - Navigation (search, location, plane, building)
  - Status indicators (check, warning, error)
- **Size consistency:** w-6 h-6 for inline icons, w-8 h-8 for section headers

### F. Data Visualization
- Temperature scales: Visual thermometer or gradient bars
- Compatibility meters: Progress bars with threshold indicators
- Weather trends: Simple line graphs for forecast trends (use Chart.js library)
- Status badges: Pill-shaped with icon + text

## Page Flow & Sections

1. **Hero Section** (50vh minimum)
   - Compelling headline: "Find Your Perfect Climate Match"
   - Subheading explaining health-conscious travel planning
   - Immediate CTA to start preference form
   - Subtle gradient or atmospheric background treatment

2. **Preference Collection** (Full form view)
   - All inputs visible without scrolling between fields
   - Clear section breaks between weather preferences and health info
   - Sticky submit button for easy access

3. **Location Search & Results** (Appears after form submission)
   - Search bar prominence
   - Weather forecast as primary content block

4. **Compatibility Analysis** (Immediately following forecast)
   - Eye-catching status card
   - Detailed breakdown below

5. **Hotels Section** (Logical next step for travel planning)
   - Grid of 6-9 hotel cards initially
   - Load more functionality

6. **Flights Section** (Final step in journey)
   - Current location capture
   - Flight results list

7. **Footer**
   - About the project
   - Health disclaimers
   - Data sources attribution
   - Contact/support links

## Images

- **Hero Section:** Large atmospheric image showing diverse climates/landscapes in soft focus, 16:9 aspect ratio, full-width
- **Hotel Cards:** Placeholder images for each hotel, 16:9 aspect ratio, high-quality travel photography style
- **Weather Icons:** Use icon library, not images
- **No decorative images** in data/form sections to maintain focus

## Accessibility & Interaction

- High contrast ratios for all text (WCAG AA minimum)
- Focus states on all interactive elements: ring-2 ring-offset-2
- Keyboard navigation fully supported
- Clear error states for form validation with descriptive messages
- Loading states for API calls: Skeleton screens for weather/hotels/flights
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

## Animations

- **Minimal approach** - use only for:
  - Page transitions: Subtle fade-in on content load
  - Card hover states: Scale transform
  - Form submission: Loading spinner
  - Success states: Brief checkmark animation
- No distracting parallax or scroll-triggered animations
- All animations: transition-all duration-200 ease-in-out