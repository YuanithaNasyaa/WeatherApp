export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
  feelsLike: number;
  humidity: number;
  isDay: boolean;
  daily: { date: string; code: number; max: number; min: number; rain: number }[];
}

async function getJson(url: string) {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new Error('Tidak ada koneksi. Periksa internet Anda.');
  }
  if (!res.ok) throw new Error(`Server cuaca bermasalah (${res.status}). Coba lagi.`);
  return res.json();
}

export const fetchWeatherByCity = async (cityName: string): Promise<WeatherData> => {
  // 1. Cari koordinat kota (Open-Meteo Geocoding API)
  const geoData = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName.trim())}&count=1&language=id&format=json`
  );
  const location = geoData.results?.[0];
  if (!location) throw new Error('Kota tidak ditemukan.');

  // 2. Ambil cuaca terkini berdasarkan koordinat
  const weatherData = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`
  );
  const { current, daily } = weatherData;

  return {
    city: location.name,
    country: location.country ?? '',
    temperature: current.temperature_2m,
    windspeed: current.wind_speed_10m,
    weathercode: current.weather_code,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    isDay: current.is_day === 1,
    daily: daily.time.map((date: string, i: number) => ({
      date,
      code: daily.weather_code[i],
      max: daily.temperature_2m_max[i],
      min: daily.temperature_2m_min[i],
      rain: daily.precipitation_probability_max[i] ?? 0,
    })),
  };
};
