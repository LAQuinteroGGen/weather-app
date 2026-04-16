const input = document.getElementById('cityInput');
const button = document.getElementById('searchBtn');
const result = document.getElementById('result');

// 🔍 Validación de la ciudad
function validateCity(city) {
  if (!city) return "Por favor escribe una ciudad";

  const regex = /^[\p{L}\s]+$/u;
  if (!regex.test(city)) return "Por favor ingresa un nombre de ciudad válido";

  return null;
}

// 🌍 Obtener coordenadas
async function getCoordinates(city) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
  );

  if (!response.ok) throw new Error("Error al obtener coordenadas");

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Ciudad no encontrada");
  }

  return data.results[0];
}

// 🌦️ Obtener clima
/**
 * Obtiene los datos del clima actual a partir de coordenadas geográficas.
 *
 * Realiza una petición a la API de Open-Meteo usando latitud y longitud,
 * y retorna la información del clima actual (temperatura, velocidad del viento, etc.).
 *
 * @async
 * @function getWeather
 *
 * @param {number} latitude - Latitud de la ubicación (ej: 4.7110).
 * @param {number} longitude - Longitud de la ubicación (ej: -74.0721).
 *
 * @returns {Promise<Object>} Un objeto con los datos del clima actual.
 * @returns {number} returns.temperature - Temperatura actual en grados Celsius.
 * @returns {number} returns.windspeed - Velocidad del viento en km/h.
 * @returns {number} returns.winddirection - Dirección del viento en grados.
 * @returns {number} returns.weathercode - Código del estado del clima.
 *
 * @throws {Error} Lanza un error si:
 * - La petición a la API falla (response no OK)
 * - No se reciben datos de clima (current_weather undefined)
 *
 * @example
 * // Obtener el clima de Bogotá (coordenadas aproximadas)
 * const weather = await getWeather(4.7110, -74.0721);
 *
 * console.log(weather.temperature); // Ej: 18
 * console.log(weather.windspeed);   // Ej: 10
 */

async function getWeather(latitude, longitude) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
  );

  if (!response.ok) throw new Error("Error al obtener el clima");

  const data = await response.json();

  if (!data.current_weather) {
    throw new Error("Datos de clima no disponibles");
  }

  return data.current_weather;
}

// 🚀 Evento principal
button.addEventListener('click', async () => {
  const city = input.value.trim();

  const error = validateCity(city);
  if (error) {
    result.textContent = error;
    return;
  }

  result.textContent = "Cargando...";
  button.disabled = true;

  try {
    const { latitude, longitude, name, country } = await getCoordinates(city);
    const weather = await getWeather(latitude, longitude);

    result.innerHTML = `
      <h3>${name}, ${country}</h3>
      <p>🌡️ Temperatura: ${weather.temperature}°C</p>
      <p>💨 Viento: ${weather.windspeed} km/h</p>
    `;
  } catch (error) {
    console.error(error);
    result.textContent = error.message || "Error inesperado";
  } finally {
    button.disabled = false;
  }
});