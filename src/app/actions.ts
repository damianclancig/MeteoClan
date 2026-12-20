/*
 * Copyright 2026 Clancig FullstackWeb
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

'use server';

import type { WeatherData, NormalizedLocation, CitySuggestion } from '@/lib/types';
import {
  getCitySuggestions as fetchCitySuggestions,
  getLocationFromCoords,
  getLocationFromQuery,
} from '@/services/geocoding';
import { getWeatherData as fetchWeatherData } from '@/services/owm';

export interface WeatherActionState {
  message: string;
  weatherData?: WeatherData;
  normalizedLocation?: NormalizedLocation;
  success: boolean;
  errorDetail?: string | null;
}

const CITY_KEY_REGEX = /^[a-z0-9-]{1,100}$/;
const MAX_LOCATION_QUERY_LENGTH = 120;

function parseValidCoords(latStr: string | null, lonStr: string | null): { lat: number; lon: number } | null {
  if (!latStr || !lonStr) return null;
  const lat = Number(latStr);
  const lon = Number(lonStr);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
  return { lat, lon };
}

// ============================================================
// Acción principal: obtiene el clima orquestando geocoding + OWM
// ============================================================

/**
 * Server Action principal que gestiona el flujo completo:
 * 1. Validar parámetros de entrada (coordenadas, cityKey, texto).
 * 2. Resolver/normalizar la ubicación a través de OWM Geocoding si corresponde.
 * 3. Obtener el clima desde OWM One Call API 3.0 con caché seguro.
 */
export async function getWeather(
  prevState: WeatherActionState,
  formData: FormData
): Promise<WeatherActionState> {
  const rawLocationQuery = formData.get('location');
  const rawLatStr = formData.get('latitude');
  const rawLonStr = formData.get('longitude');
  const rawCityKey = formData.get('cityKey');

  const locationQuery =
    typeof rawLocationQuery === 'string'
      ? rawLocationQuery.trim().slice(0, MAX_LOCATION_QUERY_LENGTH)
      : '';
  const latStr = typeof rawLatStr === 'string' ? rawLatStr.trim() : null;
  const lonStr = typeof rawLonStr === 'string' ? rawLonStr.trim() : null;
  const cityKeyFromForm = typeof rawCityKey === 'string' ? rawCityKey.trim() : '';

  try {
    let normalizedLocation: NormalizedLocation | null = null;
    const validCoords = parseValidCoords(latStr, lonStr);

    // Si el cliente envió lat/lon pero son inválidos, rechazar explícitamente
    if ((latStr || lonStr) && !validCoords) {
      return {
        ...prevState,
        success: false,
        message: 'fetchError',
        errorDetail: 'Coordenadas de ubicación inválidas.',
      };
    }

    // Caso A: El formulario trae coordenadas válidas + cityKey válido + nombre de ciudad
    if (validCoords && cityKeyFromForm && CITY_KEY_REGEX.test(cityKeyFromForm) && locationQuery) {
      normalizedLocation = {
        cityKey: cityKeyFromForm,
        displayName: locationQuery,
        lat: validCoords.lat,
        lon: validCoords.lon,
      };
    }
    // Caso B: Coordenadas GPS crudas → normalizar con OWM Reverse Geocoding
    else if (validCoords && !locationQuery) {
      // Redondear a 4 decimales (~11m) para estabilizar el caché de geocoding
      const stableLat = Math.round(validCoords.lat * 10000) / 10000;
      const stableLon = Math.round(validCoords.lon * 10000) / 10000;

      normalizedLocation = await getLocationFromCoords(stableLat, stableLon);

      if (!normalizedLocation) {
        normalizedLocation = {
          cityKey: `location-${Math.round(stableLat)}-${Math.round(stableLon)}`,
          displayName: 'Mi ubicación',
          lat: stableLat,
          lon: stableLon,
        };
      }
    }
    // Caso C: Solo texto de búsqueda (o cityKey inválido con texto) → normalizar con OWM Direct Geocoding
    else if (locationQuery) {
      normalizedLocation = await getLocationFromQuery(locationQuery);

      if (!normalizedLocation) {
        const errorDetail = `No se encontró la ciudad: ${locationQuery}`;
        return { ...prevState, success: false, message: 'fetchError', errorDetail };
      }
    }
    // Caso D: Datos insuficientes
    else {
      const errorDetail = 'No se proporcionó información de ubicación.';
      return { ...prevState, success: false, message: 'fetchError', errorDetail };
    }

    const weatherData: WeatherData = await fetchWeatherData(normalizedLocation);

    return {
      ...prevState,
      success: true,
      weatherData,
      normalizedLocation,
      message: '',
      errorDetail: null,
    };
  } catch (error: unknown) {
    const errorDetail = error instanceof Error ? error.message : 'Ocurrió un error desconocido.';
    console.error(`[getWeather] Error:`, errorDetail);
    console.error(`[getWeather] Raw error:`, error);
    return { ...prevState, success: false, message: 'fetchError', errorDetail };
  }
}

// ============================================================
// Acción de geocoding: exponer sugerencias de ciudades al cliente
// ============================================================

/**
 * Expone el servicio de sugerencias de ciudades como Server Action.
 * Llamado por el componente SearchControls con debounce.
 */
export async function getCitySuggestions(
  query: string,
  language: string,
  count: number = 5,
  userLat?: number,
  userLon?: number
): Promise<CitySuggestion[]> {
  const sanitizedQuery = typeof query === 'string' ? query.trim().slice(0, MAX_LOCATION_QUERY_LENGTH) : '';
  if (sanitizedQuery.length < 3) return [];

  const safeCount = Number.isFinite(count) ? Math.min(Math.max(Math.floor(count), 1), 15) : 5;
  const hasValidUserCoords =
    typeof userLat === 'number' &&
    typeof userLon === 'number' &&
    Number.isFinite(userLat) &&
    Number.isFinite(userLon) &&
    userLat >= -90 &&
    userLat <= 90 &&
    userLon >= -180 &&
    userLon <= 180;

  return fetchCitySuggestions(
    sanitizedQuery,
    language,
    safeCount,
    hasValidUserCoords ? userLat : undefined,
    hasValidUserCoords ? userLon : undefined
  );
}
