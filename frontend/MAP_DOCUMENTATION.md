# ShakeTheMap – Map System

## Overview

The map system lets users explore job offers visually or through a list. It supports location-based search, draggable markers, and detailed offer views with layouts optimized for both desktop and mobile.

---

## Structure

```
components/map/
├── InteractiveMap.tsx # Main map (Leaflet)
├── OffersList.tsx # List view
├── OfferDetail.tsx # Job detail
├── MapControls.tsx # Map buttons
├── LocationConfirmModal.tsx # Confirm location
└── FloatingToggleButtons.tsx # View toggle
```

**Main page:** `app/[locale]/(public)/map/page.tsx`

---

## Key Features

- **React Leaflet** map with custom job and user markers
- **Geolocation** auto-detect + manual drag update
- **Search & filters** by job title or location
- **Responsive layout**: mobile toggle or desktop split view
- **Real-time updates** on movement or search

---

## Core State

```typescript
const [offers, setOffers] = useState<Offer[]>([]);
const [selectedJob, setSelectedJob] = useState<string | null>(null);
const [userLocation, setUserLocation] = useState({ lat: 49.6117, lng: 6.1319 });
const [viewMode, setViewMode] = useState<"map" | "list">("list");
const [searchQuery, setSearchQuery] = useState("");
```

## Data Flow

- Fetch offers → set state → render map/list
- Click marker → show job details
- Drag marker → confirm → update location
- Search query → filter offers → refresh view

## APIs

- Offers API for job data
- Browser Geolocation API for user location
- Fallback to Luxembourg if location not available

## Performance

- Lazy load Leaflet
- Cache offers and debounce search
- Render only visible markers
- Smooth and touch-optimized on mobile

## Accessibility

- Keyboard navigation
- Screen reader support
- High contrast and color-blind friendly markers


## Quick Start

### Install

```bash
npm install leaflet react-leaflet
```

### Use

```typescript
<InteractiveMap
  offers={offers}
  userLocation={userLocation}
  onJobSelect={handleJobSelect}
/>
```

Then open `/map` and allow location access.
