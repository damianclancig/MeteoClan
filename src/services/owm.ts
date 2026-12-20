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

import { unstable_cache } from 'next/cache';
import type { WeatherData, NormalizedLocation, OWMWeatherData } from '@/lib/types';
import { processOWMData } from '@/lib/weather-utils';

/**
 * Función interna para realizar la petición real a OpenWeatherMap.
 * Lee OWM_API_KEY directamente del entorno para evitar que el secreto
 * forme parte de los argumentos serializados en la clave de unstable_cache.
 */
async function fetchRawDataFromOWM(lat: number, lon: number): Promise<OWMWeatherData> {
  const apiKey = process.env.OWM_API_KEY;
  if (!apiKey) {
    throw new Error('[fetchRawDataFromOWM] OWM_API_KEY no está configurada en el entorno del servidor.');
  }

  const owmUrl =
    `https://api.openweathermap.org/data/3.0/onecall` +
    `?lat=${lat}&lon=${lon}` +
    `&exclude=minutely,alerts` +
    `&units=metric` +
    `&lang=es` +
    `&appid=${apiKey}`;

  const res = await fetch(owmUrl, { cache: 'no-store' }); // Forzamos fresh data para que unstable_cache lo guarde

  if (!res.ok) {
    const errorBody = await res.text();
    console.error(`[fetchRawDataFromOWM] Error de OWM (${res.status}): ${errorBody}`);
    throw new Error(`Error del proveedor meteorológico: ${res.status}`);
  }

  return await res.json();
}

/**
 * Obtiene los datos meteorológicos completos.
 * Garantiza persistencia compartida por ciudad y coordenadas redondeadas (~1.1km)
 * usando unstable_cache, evitando cache poisoning por cityKey y nunca serializando API keys.
 *
 * @param location - Ubicación normalizada con cityKey, lat y lon oficiales.
 * @returns WeatherData procesado y listo para la UI.
 */
export async function getWeatherData(location: NormalizedLocation): Promise<WeatherData> {
  const { lat, lon, cityKey, displayName } = location;

  if (!process.env.OWM_API_KEY) {
    throw new Error('[getWeatherData] OWM_API_KEY no está configurada en el entorno del servidor.');
  }

  // Redondear a 2 decimales (~1.1 km) para clave determinística y anti cache-poisoning
  const stableLat = Math.round(lat * 100) / 100;
  const stableLon = Math.round(lon * 100) / 100;
  const coordKey = `${stableLat.toFixed(2)},${stableLon.toFixed(2)}`;

  console.log(`[getWeatherData] Consultando clima compartido para: ${cityKey} (${coordKey})`);

  const getCachedOWMData = unstable_cache(
    async (latNum: number, lonNum: number) => {
      return await fetchRawDataFromOWM(latNum, lonNum);
    },
    ['owm-weather-data', cityKey, coordKey],
    {
      revalidate: 1800, // 30 minutos
      tags: ['weather', `weather-${cityKey}`],
    }
  );

  let rawData = await getCachedOWMData(stableLat, stableLon);

  // Anti-Stale (Bloqueo de Stale-While-Revalidate)
  const nowUnix = Math.floor(Date.now() / 1000);
  const dataAgeSec = nowUnix - rawData.current.dt;

  if (dataAgeSec > 1800) {
    console.log(`[getWeatherData] Cache STALE detectado (${dataAgeSec}s viejo). Bloqueando envío a UI y obteniendo datos frescos directos...`);
    try {
      rawData = await fetchRawDataFromOWM(stableLat, stableLon);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      console.warn(`[getWeatherData] ⚠️ Fetch forzado falló (Timeout/Network). Fallback a datos Stale (${dataAgeSec}s): ${msg}`);
    }
  }

  return processOWMData(rawData, displayName);
}
