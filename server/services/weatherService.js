/**
 * GigShield AI — Weather Service
 * Integration with OpenWeatherMap API and parametric trigger monitoring
 */

const TRIGGERS = [
  { id: 'disruption_score', type: 'High Disruption Score', threshold: 'Combined Score > 75/100', payoutPercent: 100, dataSource: 'AI Combined Metric' },
  { id: 'heavy_rainfall', type: 'Heavy Rainfall', threshold: '> 64mm/hr or Red Alert', payoutPercent: 80, dataSource: 'OpenWeatherMap + IMD' },
  { id: 'flooding',       type: 'Flooding',       threshold: 'Zone flood alert > 2hrs', payoutPercent: 100, dataSource: 'Flood sensors + crowd reports' },
  { id: 'extreme_heat',   type: 'Extreme Heat',   threshold: '> 45°C for 4+ consecutive hours', payoutPercent: 50, dataSource: 'Weather API' },
  { id: 'severe_aqi',     type: 'Severe AQI',     threshold: 'AQI > 400 for 4+ hours', payoutPercent: 60, dataSource: 'CPCB AQI API' },
];

/**
 * Fetch current weather for a zone (uses OpenWeatherMap if API key available, else mock data)
 */
async function getWeatherForZone(zone) {
  const apiKey = process.env.WEATHER_API_KEY;

  // Zone to city mapping for API calls (using Pincodes)
  const zoneCityMap = {
    '400053': { city: 'Mumbai', lat: 19.1136, lon: 72.8697 }, // Andheri East
    '400050': { city: 'Mumbai', lat: 19.0596, lon: 72.8295 }, // Bandra West
    '110001': { city: 'New Delhi', lat: 28.6315, lon: 77.2167 }, // Connaught Place
    '122001': { city: 'Gurugram', lat: 28.4595, lon: 77.0266 }, // Gurugram
    '560034': { city: 'Bengaluru', lat: 12.9352, lon: 77.6245 }, // Koramangala
    '560102': { city: 'Bengaluru', lat: 12.9116, lon: 77.6475 }, // HSR Layout
    '600017': { city: 'Chennai', lat: 13.0412, lon: 80.2339 }, // T. Nagar
    '411057': { city: 'Pune', lat: 18.5912, lon: 73.7389 }, // Hinjewadi
  };

  const location = zoneCityMap[zone] || { city: 'Mumbai', lat: 19.076, lon: 72.8777 };

  // Try real API first
  if (apiKey && apiKey !== 'your_openweathermap_api_key_here') {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();
      return {
        source: 'OpenWeatherMap (Live)',
        city: location.city,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        description: data.weather[0]?.description,
        windSpeed: data.wind.speed,
        rainfall: data.rain?.['1h'] || 0,
        timestamp: new Date(),
      };
    } catch (err) {
      console.log('⚠️ Weather API unavailable, using mock data');
    }
  }

  // Mock weather data for demo
  return getMockWeather(zone, location.city);
}

/**
 * Generate realistic mock weather data
 */
function getMockWeather(zone, city) {
  const conditions = ['clear', 'cloudy', 'light rain', 'heavy rain', 'thunderstorm'];
  // High risk pincodes for demo purposes
  const isHighRisk = ['400053', '400050', '110001', '122001'].includes(zone.toString());
  const conditionIndex = isHighRisk ? Math.floor(Math.random() * conditions.length) : Math.floor(Math.random() * 3);

  return {
    source: 'Mock Data (Demo)',
    city,
    temp: Math.round(25 + Math.random() * 15),
    humidity: Math.round(40 + Math.random() * 50),
    description: conditions[conditionIndex],
    windSpeed: Math.round(5 + Math.random() * 25),
    rainfall: isHighRisk ? Math.round(Math.random() * 80) : Math.round(Math.random() * 20),
    aqi: ['110001', '122001'].includes(zone.toString()) ? Math.round(200 + Math.random() * 300) : Math.round(50 + Math.random() * 150),
    timestamp: new Date(),
  };
}

/**
 * Get 7-day forecast for a zone
 */
async function getForecast(zone) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const isHighRisk = ['400053', '400050', '110001', '122001'].includes(zone ? zone.toString() : '');

  return days.map((day, i) => ({
    day,
    temp: Math.round(26 + Math.random() * 12),
    rain: isHighRisk ? Math.round(Math.random() * 100) : Math.round(Math.random() * 40),
    aqi: ['110001', '122001'].includes(zone ? zone.toString() : '') ? Math.round(150 + Math.random() * 350) : Math.round(60 + Math.random() * 120),
    status: isHighRisk && Math.random() > 0.6 ? (Math.random() > 0.5 ? 'storm' : 'rain') : (Math.random() > 0.7 ? 'cloudy' : 'clear'),
  }));
}

/**
 * Check if current weather triggers any parametric thresholds
 */
function checkTriggers(weatherData) {
  const firedTriggers = [];

  // 1. Calculate Unified Disruption Score (0-100)
  // Weights: Rain (50%), AQI (30%), Heat (20%)
  const rainScore = Math.min((weatherData.rainfall / 64) * 100, 100) * 0.50;
  const aqiScore = Math.min((weatherData.aqi / 400) * 100, 100) * 0.30;
  const heatScore = (weatherData.temp > 35 ? Math.min(((weatherData.temp - 35) / 10) * 100, 100) : 0) * 0.20;
  
  const disruptionScore = Math.round(rainScore + aqiScore + heatScore);

  // Trigger if combined severe condition is met even if individual thresholds aren't crossed
  if (disruptionScore >= 75) {
    firedTriggers.push({ ...TRIGGERS.find(t => t.id === 'disruption_score'), actualValue: `Score: ${disruptionScore}/100` });
  }

  // Fallback to legacy single-condition triggers if they are extreme
  if (weatherData.rainfall > 64) {
    firedTriggers.push({ ...TRIGGERS.find(t => t.id === 'heavy_rainfall'), actualValue: `${weatherData.rainfall}mm/hr` });
  }

  if (weatherData.temp > 45) {
    firedTriggers.push({ ...TRIGGERS.find(t => t.id === 'extreme_heat'), actualValue: `${weatherData.temp}°C` });
  }

  if (weatherData.aqi > 400) {
    firedTriggers.push({ ...TRIGGERS.find(t => t.id === 'severe_aqi'), actualValue: `AQI ${weatherData.aqi}` });
  }

  return { firedTriggers, disruptionScore };
}

module.exports = { getWeatherForZone, getForecast, checkTriggers, TRIGGERS };
