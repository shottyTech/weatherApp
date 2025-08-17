const opencage = require('opencage-api-client');

require('dotenv').config();



const getGeometry = (location) => {
  return opencage.geocode({ q: location, key: process.env.OPENCAGE_API_KEY })
    .then((data) => {
      if (data.status.code === 200 && data.results.length > 0) {
        const place = data.results[0];
        return place.geometry;
      } else {
        throw new Error(`Status: ${data.status.message}, Total Results: ${data.total_results}`);
      }
    })
    .catch((error) => {
      throw new Error(`Unable to find location: ${error.message}`);
    });
};


module.exports = getGeometry;