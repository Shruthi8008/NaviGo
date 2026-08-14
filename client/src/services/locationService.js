import axios from 'axios';

// Curated high-frequency locations for instant 1-letter matching
const POPULAR_LOCATIONS = [
  { id: 'p_koyambedu', shortName: 'Koyambedu Bus Terminus, Chennai', name: 'Koyambedu, Chennai, Tamil Nadu', lat: 13.0694, lng: 80.1948 },
  { id: 'p_chennai_central', shortName: 'Chennai Central Railway Station', name: 'Puratchi Thalaivar Dr. M.G. Ramachandran Central Railway Station, Chennai', lat: 13.0827, lng: 80.2707 },
  { id: 'p_chennai_airport', shortName: 'Chennai International Airport (MAA)', name: 'Meenambakkam, Chennai, Tamil Nadu', lat: 12.9941, lng: 80.1709 },
  { id: 'p_tnagar', shortName: 'T. Nagar (Thyagaraya Nagar), Chennai', name: 'T. Nagar, Chennai, Tamil Nadu', lat: 13.0418, lng: 80.2341 },
  { id: 'p_annanagar', shortName: 'Anna Nagar Tower Park, Chennai', name: 'Anna Nagar, Chennai, Tamil Nadu', lat: 13.0850, lng: 80.2101 },
  { id: 'p_velachery', shortName: 'Velachery Railway Station, Chennai', name: 'Velachery, Chennai, Tamil Nadu', lat: 12.9750, lng: 80.2206 },
  { id: 'p_guindy', shortName: 'Guindy Industrial Estate, Chennai', name: 'Guindy, Chennai, Tamil Nadu', lat: 13.0067, lng: 80.2020 },
  { id: 'p_tambaram', shortName: 'Tambaram Railway Station, Chennai', name: 'Tambaram, Chennai, Tamil Nadu', lat: 12.9249, lng: 80.1000 },
  { id: 'p_egmore', shortName: 'Chennai Egmore Station', name: 'Egmore, Chennai, Tamil Nadu', lat: 13.0732, lng: 80.2609 },
  { id: 'p_marina', shortName: 'Marina Beach Light House, Chennai', name: 'Marina Beach, Triplicane, Chennai', lat: 13.0499, lng: 80.2824 },
  { id: 'p_mgroad', shortName: 'MG Road Metro Station, Bengaluru', name: 'MG Road, Bengaluru, Karnataka', lat: 12.9716, lng: 77.5946 },
  { id: 'p_koramangala', shortName: 'Koramangala 5th Block, Bengaluru', name: 'Koramangala, Bengaluru, Karnataka', lat: 12.9352, lng: 77.6245 },
  { id: 'p_indiranagar', shortName: 'Indiranagar 100ft Road, Bengaluru', name: 'Indiranagar, Bengaluru, Karnataka', lat: 12.9784, lng: 77.6408 },
  { id: 'p_hsrlayout', shortName: 'HSR Layout Sector 1, Bengaluru', name: 'HSR Layout, Bengaluru, Karnataka', lat: 12.9121, lng: 77.6446 },
  { id: 'p_whitefield', shortName: 'Whitefield ITPL Main Road, Bengaluru', name: 'Whitefield, Bengaluru, Karnataka', lat: 12.9698, lng: 77.7499 },
];

export const locationService = {
  async searchPlaces(query) {
    if (!query || query.trim().length === 0) return POPULAR_LOCATIONS.slice(0, 5);

    const qLower = query.trim().toLowerCase();

    // 1. Instant match from local curated places
    const localMatches = POPULAR_LOCATIONS.filter(
      (p) =>
        p.shortName.toLowerCase().includes(qLower) ||
        p.name.toLowerCase().includes(qLower)
    );

    // 2. Fetch from OpenStreetMap Nominatim for broader results
    let remoteMatches = [];
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=6&addressdetails=1`
      );

      if (response.data && Array.isArray(response.data)) {
        remoteMatches = response.data.map((item) => ({
          id: 'nom_' + item.place_id,
          name: item.display_name,
          shortName: item.display_name.split(',')[0] + (item.display_name.split(',')[1] ? ', ' + item.display_name.split(',')[1].trim() : ''),
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
        }));
      }
    } catch (err) {
      console.warn('[LocationService Nominatim Warning]', err.message);
    }

    // Combine local & remote matches without duplicates
    const combined = [...localMatches];
    remoteMatches.forEach((rm) => {
      if (!combined.some((c) => Math.abs(c.lat - rm.lat) < 0.005 && Math.abs(c.lng - rm.lng) < 0.005)) {
        combined.push(rm);
      }
    });

    return combined.slice(0, 6);
  },

  async reverseGeocode(lat, lng) {
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      if (response.data && response.data.display_name) {
        const parts = response.data.display_name.split(',');
        const shortName = parts[0] + (parts[1] ? ', ' + parts[1].trim() : '');
        return shortName;
      }
    } catch (err) {
      console.warn('[Reverse Geocode Warning]', err.message);
    }
    return 'My Live Location';
  },

  getPopularLocations() {
    return POPULAR_LOCATIONS.slice(0, 6);
  },
};
