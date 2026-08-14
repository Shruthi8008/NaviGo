const axios = require('axios');
const query = '[out:json];node["amenity"="fuel"](around:5000,13.028090,80.015819);out;';

axios.post('https://maps.mail.ru/osm/tools/overpass/api/interpreter', `data=${encodeURIComponent(query)}`, {
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'User-Agent': 'SafeRoute-App/1.0',
    'Accept': '*/*'
  }
}).then(res => {
  console.log('Success, found elements:', res.data.elements.length);
}).catch(err => {
  console.error('Error:', err.response ? err.response.status : err.message);
});
