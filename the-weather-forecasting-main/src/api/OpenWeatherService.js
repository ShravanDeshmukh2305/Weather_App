const GEO_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";


export async function fetchCities(input) {
  try {
    const response = await fetch(
      `${GEO_API_URL}?name=${input}&count=5&language=en&format=json`
    );
    const data = await response.json();
    return data.results || []; 
  } catch (error) {
    console.error("Error fetching cities:", error);
    return [];
  }
}


export async function fetchWeatherData(lat, lon) {
  try {
    const url = `${WEATHER_API_URL}?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max&timezone=auto`;

    const response = await fetch(url);
    const data = await response.json();

    return data; 
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
}
