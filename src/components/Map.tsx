import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';

// Define locations data
const locations = [
  {
    name: 'Mount Everest',
    coordinates: { lat: 27.9881, lng: 86.9250 },
    description: 'The world\'s highest peak at 8,848m.',
    altitude: '8,848m',
    bestTime: 'March-May, September-November',
    type: 'Mountain Peak',
    activities: ['Trekking', 'Mountaineering', 'Photography'],
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa'
  },
  {
    name: 'Kathmandu',
    coordinates: { lat: 27.7172, lng: 85.3240 },
    description: 'The capital city of Nepal.',
    altitude: '1,400m',
    bestTime: 'October-November, March-April',
    type: 'City',
    activities: ['Cultural Tours', 'Shopping', 'Temple Visits'],
    imageUrl: 'https://images.unsplash.com/photo-1582650625119-3a31f8fa2699'
  }
  // ... other locations
];

interface Location {
  name: string;
  coordinates: { lat: number; lng: number };
  description: string;
  altitude: string;
  bestTime: string;
  type: string;
  activities: string[];
  imageUrl: string;
}

declare global {
  interface Window {
    initMap: () => void;
    google: any;
  }
}

let scriptLoaded = false;

export default function Map() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [filteredLocations, setFilteredLocations] = useState(locations);
  const [selectedType, setSelectedType] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [mapInitialized, setMapInitialized] = useState(false);

  const mapRef = useRef<google.maps.Map | null>(null);
  const searchBoxRef = useRef<google.maps.places.Autocomplete | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Get unique location types
  const types = ['all', ...Array.from(new Set(locations.map(loc => loc.type)))];

  // Initialize Google Maps
  useEffect(() => {
    if (scriptLoaded || mapInitialized) return;
    scriptLoaded = true;

    // Define the initialization function
    window.initMap = () => {
      if (!mapRef.current && document.getElementById('map') && !mapInitialized) {
        try {
          const map = new window.google.maps.Map(document.getElementById('map')!, {
            center: { lat: 28.3949, lng: 84.1240 }, // Center of Nepal
            zoom: 7,
            styles: [
              {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
              }
            ]
          });
          mapRef.current = map;

          // Initialize markers
          locations.forEach(location => {
            const marker = new window.google.maps.Marker({
              position: location.coordinates,
              map: map,
              title: location.name
            });

            const infoWindow = new window.google.maps.InfoWindow({
              content: `
                <div class="p-4">
                  <h3 class="text-lg font-semibold">${location.name}</h3>
                  <p class="text-sm text-gray-600">${location.description}</p>
                  <div class="mt-2">
                    <p><strong>Type:</strong> ${location.type}</p>
                    <p><strong>Altitude:</strong> ${location.altitude}</p>
                    <p><strong>Best Time:</strong> ${location.bestTime}</p>
                  </div>
                </div>
              `
            });

            marker.addListener('click', () => {
              infoWindow.open(map, marker);
              setSelectedLocation(location);
            });

            markersRef.current.push(marker);
          });

          // Initialize Autocomplete after map is loaded
          if (searchInputRef.current) {
            const autocomplete = new window.google.maps.places.Autocomplete(searchInputRef.current, {
              bounds: new window.google.maps.LatLngBounds(
                new window.google.maps.LatLng(26.3478, 80.0884), // SW corner of Nepal
                new window.google.maps.LatLng(30.4227, 88.1993)  // NE corner of Nepal
              ),
              componentRestrictions: { country: 'np' },
              fields: ['formatted_address', 'geometry', 'name'],
              strictBounds: true
            });

            autocomplete.addListener('place_changed', () => {
              const place = autocomplete.getPlace();
              if (place.geometry?.location) {
                map.setCenter(place.geometry.location);
                map.setZoom(14);
              }
            });

            searchBoxRef.current = autocomplete;
          }

          setIsLoading(false);
          setMapInitialized(true);
        } catch (error) {
          console.error("Error initializing map:", error);
          setIsLoading(false);
        }
      }
    };

    // Load the Google Maps script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&libraries=places&callback=initMap`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      console.error('Failed to load Google Maps script.');
      setIsLoading(false);
    };
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      delete window.initMap;
      scriptLoaded = false;
      setMapInitialized(false);
    };
  }, []);

  // Filter locations based on search query and type
  useEffect(() => {
    const filtered = locations.filter(location => {
      const matchesSearch = location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        location.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || location.type === selectedType;
      return matchesSearch && matchesType;
    });

    setFilteredLocations(filtered);

    // Update markers visibility
    markersRef.current.forEach(marker => {
      const location = locations.find(loc =>
        loc.coordinates.lat === marker.getPosition()?.lat() &&
        loc.coordinates.lng === marker.getPosition()?.lng()
      );

      if (location) {
        marker.setVisible(filtered.includes(location));
      }
    });
  }, [searchQuery, selectedType]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Interactive Map of Nepal</h2>
          <p className="mt-4 text-lg text-gray-600">Explore Nepal's most iconic destinations</p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {types.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Map Container */}
          <div id="map" className="h-[600px] z-0"></div>

          {/* Location List */}
          <div className="p-6 bg-gray-50">
            <h3 className="text-xl font-semibold mb-4">Locations ({filteredLocations.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredLocations.map((location) => (
                <button
                  key={location.name}
                  onClick={() => {
                    setSelectedLocation(location);
                    mapRef.current?.setCenter(location.coordinates);
                    mapRef.current?.setZoom(14);
                  }}
                  className="text-left bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200"
                >
                  <div
                    className="h-32 bg-cover bg-center rounded-lg mb-3"
                    style={{ backgroundImage: `url(${location.imageUrl})` }}
                  />
                  <h4 className="font-semibold text-indigo-600">{location.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{location.description}</p>
                  <div className="mt-2 text-sm">
                    <p><strong>Type:</strong> {location.type}</p>
                    <p><strong>Altitude:</strong> {location.altitude}</p>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {location.activities.slice(0, 2).map((activity, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full"
                      >
                        {activity}
                      </span>
                    ))}
                    {location.activities.length > 2 && (
                      <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">
                        +{location.activities.length - 2} more
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
