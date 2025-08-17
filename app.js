const getGeometry = require('./geocode');
const getWeather = require('./weather');



getGeometry(process.argv[2])
  .then((geometry) => {
    const { lat, lng } = geometry;
    return getWeather(lat, lng);
  }
  )
  .then((weatherInfo) => {
    console.log(`It is currently ${weatherInfo.temperature}°C: it's ${weatherInfo.description} in ${weatherInfo.location}, ${weatherInfo.country}`);
  })
  .catch((error) => {
    console.error('Error:', error.message);
  });


