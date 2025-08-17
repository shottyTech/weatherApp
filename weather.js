const request = require('postman-request');
require('dotenv').config();

const getWeather = (lat, lng) => {
  const weatherStackApiKey = process.env.WEATHERSTACK_API_KEY;
  if (!weatherStackApiKey) {
    throw new Error('WEATHERSTACK_API_KEY is not set in the environment variables.');
  }
    const url = `https://api.weatherstack.com/current?access_key=${weatherStackApiKey}&query=${lat},${lng}`;
    return new Promise((resolve, reject) => {
        request({ url: url, json: true }, (error, res) => {
            if (error) {
                reject(new Error('Unable to connect to weather service!'));
            }
            else if (res.body.error) {
                reject(new Error('Unable to find location'));
            }
            else {
                const weatherInfo = {
                    temperature: res.body.current.temperature,
                    description: res.body.current.weather_descriptions[0],
                    location: res.body.location.name,
                    country: res.body.location.country
                };
                resolve(weatherInfo);
            }
        });
    });
}
module.exports = getWeather;