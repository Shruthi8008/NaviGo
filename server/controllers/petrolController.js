const axios = require('axios');

/**
 * Get nearby petrol bunks using Overpass API
 * @route GET /api/petrol/nearby
 * @query lat - Latitude
 * @query lng - Longitude
 * @query radius - Search radius in meters (default 5000)
 */
const getNearbyBunks = async (req, res, next) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and Longitude are required',
      });
    }

    // Overpass API Query for amenity=fuel around coordinates
    const query = `
      [out:json];
      node["amenity"="fuel"](around:${radius},${lat},${lng});
      out;
    `;

    const response = await axios.post('https://maps.mail.ru/osm/tools/overpass/api/interpreter', `data=${encodeURIComponent(query)}`, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'SafeRoute-App/1.0',
        'Accept': '*/*'
      },
      timeout: 15000,
    });

    const elements = response.data.elements || [];

    // Map Overpass nodes to a cleaner format
    const bunks = elements.map((el) => ({
      id: el.id,
      lat: el.lat,
      lng: el.lon, // Overpass uses 'lon'
      name: el.tags.name || el.tags.brand || 'Gas Station',
      brand: el.tags.brand || null,
      operator: el.tags.operator || null,
      opening_hours: el.tags.opening_hours || null,
    }));

    res.status(200).json({
      success: true,
      count: bunks.length,
      data: bunks,
    });
  } catch (error) {
    console.error('[PetrolController] Error fetching bunks:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch nearby petrol bunks',
      error: error.message,
    });
  }
};

module.exports = {
  getNearbyBunks,
};
