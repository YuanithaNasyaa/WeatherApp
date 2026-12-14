import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fetchWeatherByCity, WeatherData } from '@/services/weatherApi';

// Kode cuaca WMO -> label, ikon, dan warna ikon
const getWeatherInfo = (code: number, isDay = true) => {
  if (code === 0)
    return isDay
      ? { label: 'Cerah', icon: 'weather-sunny' as const, color: '#facc15' }
      : { label: 'Cerah', icon: 'weather-night' as const, color: '#fde68a' };
  if (code <= 3)
    return {
      label: 'Berawan',
      icon: isDay ? ('weather-partly-cloudy' as const) : ('weather-night-partly-cloudy' as const),
      color: '#e2e8f0',
    };
  if (code <= 48) return { label: 'Berkabut', icon: 'weather-fog' as const, color: '#cbd5e1' };
  if (code <= 67) return { label: 'Hujan', icon: 'weather-rainy' as const, color: '#60a5fa' };
  if (code <= 77) return { label: 'Salju', icon: 'weather-snowy' as const, color: '#ffffff' };
  if (code <= 82) return { label: 'Hujan Deras', icon: 'weather-pouring' as const, color: '#3b82f6' };
  if (code <= 86) return { label: 'Hujan Salju', icon: 'weather-snowy-heavy' as const, color: '#ffffff' };
  if (code <= 99)
    return { label: 'Hujan Badai', icon: 'weather-lightning-rainy' as const, color: '#facc15' };
  return { label: 'Tidak Diketahui', icon: 'weather-cloudy' as const, color: '#e2e8f0' };
};

const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const dayName = (date: string, index: number) => {
  if (index === 0) return 'Hari ini';
  const [y, m, d] = date.split('-').map(Number);
  return DAYS[new Date(y, m - 1, d).getDay()];
};

export default function WeatherScreen() {
  const [city, setCity] = useState('Bandung');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (searchCity: string) => {
    if (!searchCity.trim() || loading) return;
    Keyboard.dismiss();
    setLoading(true);
    setError(null);
    try {
      setWeather(await fetchWeatherByCity(searchCity));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data cuaca.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Muat cuaca kota awal sekali saja
  useEffect(() => {
    handleSearch(city);
  }, []);

  const info = weather ? getWeatherInfo(weather.weathercode, weather.isDay) : null;

  return (
    <LinearGradient colors={['#1f1b3d', '#4b3670', '#8a4a7d']} style={styles.container}>
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.headerTitle}>Cek Cuaca</Text>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama kota..."
          placeholderTextColor="#cbd5e1"
          value={city}
          onChangeText={setCity}
          returnKeyType="search"
          onSubmitEditing={() => handleSearch(city)}
        />
        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => handleSearch(city)}
          disabled={loading}
          accessibilityLabel="Cari cuaca">
          <Ionicons name="search" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#38bdf8" style={styles.loader} />}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {!loading && weather && info && (
        <View style={styles.card}>
          <Text style={styles.cityText}>
            {[weather.city, weather.country].filter(Boolean).join(', ')}
          </Text>
          <MaterialCommunityIcons name={info.icon} size={96} color={info.color} style={styles.icon} />
          <Text style={styles.tempText}>{Math.round(weather.temperature)}°C</Text>
          <Text style={styles.descText}>{info.label}</Text>
          <View style={styles.detailRow}>
            <Ionicons name="speedometer-outline" size={20} color="#cbd5e1" />
            <Text style={styles.detailText}>Angin: {weather.windspeed} km/j</Text>
          </View>
          <Text style={styles.extraText}>
            Terasa {Math.round(weather.feelsLike)}°C  •  Kelembapan {weather.humidity}%
          </Text>
        </View>
      )}

      {!loading && weather && (
        <View style={styles.forecast}>
          <Text style={styles.forecastTitle}>Ramalan 7 Hari</Text>
          {weather.daily.map((day, i) => (
            <View key={day.date} style={styles.dayRow}>
              <Text style={[styles.dayText, styles.dayName]}>{dayName(day.date, i)}</Text>
              <MaterialCommunityIcons
                name={getWeatherInfo(day.code).icon}
                size={26}
                color={getWeatherInfo(day.code).color}
              />
              <Text style={styles.rainText}>Hujan {day.rain}%</Text>
              <Text style={styles.dayText}>
                {Math.round(day.min)}° / {Math.round(day.max)}°
              </Text>
            </View>
          ))}
        </View>
      )}
      </ScrollView>
    </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { width: '100%', maxWidth: 480, alignSelf: 'center', padding: 20 },
  extraText: { color: '#cbd5e1', fontSize: 14, marginTop: 12 },
  forecast: { backgroundColor: 'rgba(216, 180, 254, 0.14)', borderRadius: 20, padding: 20, marginTop: 16 },
  forecastTitle: { color: '#f8fafc', fontSize: 18, fontWeight: '600', marginBottom: 8 },
  dayRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 },
  dayName: { width: 70 },
  dayText: { color: '#e2e8f0', fontSize: 15 },
  rainText: { color: '#38bdf8', fontSize: 13, width: 80 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#f8fafc', marginBottom: 20, textAlign: 'center' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(216, 180, 254, 0.14)',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  input: { flex: 1, minWidth: 0, color: '#f8fafc', paddingVertical: 12, fontSize: 16 },
  searchButton: { backgroundColor: '#0284c7', padding: 10, borderRadius: 8 },
  loader: { marginTop: 40 },
  errorText: { color: '#f87171', textAlign: 'center', fontSize: 16, marginTop: 20 },
  card: { backgroundColor: 'rgba(216, 180, 254, 0.14)', borderRadius: 20, padding: 28, alignItems: 'center' },
  cityText: { fontSize: 22, fontWeight: '600', color: '#e2e8f0', textAlign: 'center' },
  icon: { marginVertical: 16 },
  tempText: { fontSize: 56, fontWeight: 'bold', color: '#ffffff' },
  descText: { fontSize: 18, color: '#cbd5e1', marginTop: 4, marginBottom: 20 },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(249, 168, 212, 0.22)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  detailText: { color: '#e2e8f0', fontSize: 14 },
});
