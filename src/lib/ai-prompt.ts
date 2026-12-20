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

import type { WeatherKey } from '@/lib/weather-codes';

/**
 * @fileOverview Generador de prompts contextuales en inglés para generación de paisajes IA.
 * Tipado estrictamente contra las 55 claves oficiales de OWM (`WeatherKey`) para
 * garantizar cobertura total en tiempo de compilación.
 */
const visualDescriptors: Record<WeatherKey, string> = {
  // Grupo 2xx: Tormenta
  thunderstorm_light_rain: 'approaching dark storm clouds, distant lightning glow, light rainfall glistening on streets, dramatic moody sky',
  thunderstorm_rain: 'dramatic thunderstorm, dark menacing storm clouds, glowing lightning bolt on the horizon, steady rainfall and wet reflections',
  thunderstorm_heavy_rain: 'intense violent thunderstorm, towering black cumulonimbus clouds, dramatic lightning piercing the sky, torrential rain and splashing puddles',
  light_thunderstorm: 'brooding dark clouds gathering over the horizon, subtle distant electric glow, tense pre-storm atmosphere',
  thunderstorm: 'powerful thunderstorm, dark dramatic storm clouds, bright lightning flash illuminating the skyline, charged atmospheric lighting',
  heavy_thunderstorm: 'severe thunderstorm, ominous pitch-dark storm front, dramatic forked lightning bolts across the sky, fierce wind-swept atmosphere',
  ragged_thunderstorm: 'chaotic ragged storm clouds tearing across the sky, flashes of lightning, turbulent wind and moody high-contrast light',
  thunderstorm_light_drizzle: 'dark stormy overcast sky, distant lightning flash, fine misty drizzle softening the horizon, wet reflective surfaces',
  thunderstorm_drizzle: 'brooding thunderclouds, misty rain drizzle, hazy wet streets glowing under moody storm lighting',
  thunderstorm_heavy_drizzle: 'heavy misty storm drizzle, dense dark thunderclouds, obscured misty skyline, dramatic electric atmosphere',

  // Grupo 3xx: Llovizna
  drizzle_light_intensity: 'delicate light drizzle, glistening damp pavement, soft cool overcast light, subtle mist in the distance',
  drizzle: 'steady misty drizzle, soft diffused grey light, wet reflective streets, calm atmospheric dampness',
  drizzle_heavy_intensity: 'dense misty drizzle, blurred damp horizon, rich wet reflections on buildings and roads, moody overcast sky',
  drizzle_light_rain: 'light misty rain and drizzle, fresh wet streets, overcast grey clouds, gentle ripples in small puddles',
  drizzle_rain: 'continuous drizzle turning to rain, slick glossy surfaces, soft cool tones, misty urban atmosphere',
  drizzle_heavy_rain: 'heavy misty rain, thick grey cloud cover, saturated wet textures, low hazy visibility',
  drizzle_shower_rain: 'passing drizzle shower, dynamic grey clouds with soft breaks of light, glistening wet surfaces',
  drizzle_heavy_shower_rain: 'intense rain and drizzle shower, moody dark clouds, rain-streaked air, drenched reflective ground',
  drizzle_shower: 'brief misty drizzle shower, shifting cool clouds, soft damp haze over the landscape',

  // Grupo 5xx: Lluvia
  rain_light_intensity: 'gentle light rain, fresh damp atmosphere, subtle raindrops and small puddles, soft overcast sky',
  rain_moderate_intensity: 'refreshing moderate rain, visible rain streaks, vibrant wet reflections on streets, cinematic moody sky',
  rain_heavy_intensity: 'intense heavy rain, dramatic splashing on wet surfaces, dark stormy overcast sky, rich water reflections',
  rain_very_heavy_intensity: 'downpour of very heavy rain, dense sheets of falling water, dark dramatic storm clouds, flooded glistening streets',
  rain_extreme_intensity: 'extreme torrential rainstorm, chaotic sheets of rain, deep dark storm clouds, dramatic misty urban deluge',
  rain_freezing: 'freezing rain, thin crystalline glaze of ice coating trees and streets, cold steel-grey winter sky, crisp icy reflections',
  rain_shower_light_intensity: 'passing light rain shower, dynamic moving clouds with hints of sunlight breaking through, wet-dry contrast',
  rain_shower_moderate_intensity: 'active passing rain showers, dramatic drifting rain clouds, bright wet reflections, lively changing sky',
  rain_shower_heavy_intensity: 'heavy sweeping rain showers, dark rain curtains falling from thick clouds, dramatic moody lighting',
  rain_shower_ragged: 'wind-driven ragged rain showers, turbulent broken storm clouds, dramatic shifting light over wet streets',

  // Grupo 6xx: Nieve
  snow_light: 'gentle light snowfall, delicate snowflakes drifting through crisp winter air, light dusting of fresh snow, peaceful mood',
  snow: 'steady winter snowfall, crisp white snow blanketing rooftops and trees, soft diffused cold light, serene wintry atmosphere',
  snow_heavy: 'heavy winter snowstorm, thick white snow accumulation everywhere, dense swirling snowflakes, dramatic cold winter light',
  snow_sleet: 'wintry sleet falling from cold grey skies, slushy wet reflective streets, crisp chilly overcast atmosphere',
  snow_shower_sleet_light: 'light passing sleet shower, cold damp surfaces, wintry grey clouds breaking softly on the horizon',
  snow_shower_sleet: 'active sleet showers, icy wet reflections, brooding cold winter clouds, brisk wintry atmosphere',
  snow_light_rain_and: 'cold light rain mixed with melting snowflakes, damp wintry streets, muted silver-grey overcast sky',
  snow_rain_and: 'chilly rain and snow mix, slushy wet ground, heavy wintry clouds, misty cold horizon',
  snow_shower_light: 'brief light snow flurries drifting through crisp air, dynamic winter sky with soft pale light',
  snow_shower: 'passing snow showers, swirling white snow squalls, dramatic cold winter clouds, fresh white dusting',
  snow_shower_heavy: 'intense blowing snow showers, dense whiteout flurries, strong wintry winds, powerful cold atmosphere',

  // Grupo 7xx: Atmósfera
  mist: 'soft ethereal morning mist, veiled distant skyline, gentle diffused glow, tranquil damp atmospheric depth',
  smoke: 'hazy smoke-tinted sky, warm muted amber-grey light filtering through atmospheric haze, softened distant silhouettes',
  haze: 'warm sunlit atmospheric haze, softly diffused golden-grey horizon, dreamy layered depth across the landscape',
  sand_dust_whirls: 'wind-swept dusty air, warm ochre-tinted hazy sky, swirling sunlit dust haze across the landscape',
  fog: 'dense mysterious fog enveloping the landscape, very low visibility, ethereal muted tones, soft atmospheric glow',
  sand: 'sand-laden wind and warm golden-ochre haze, low misty visibility, muted desert-tinted sunlight',
  dust: 'dusty amber haze suspended in the air, softened distant architecture, warm desaturated atmospheric lighting',
  volcanic_ash: 'ash-grey overcast sky, dramatic muted moody lighting, hazy particulate atmosphere over the horizon',
  squalls: 'fierce sudden wind squalls, fast-moving dark turbulent clouds, bending trees and dramatic windswept sky',
  tornado: 'ominous dramatic supercell storm sky, swirling dark green-grey storm clouds, high-contrast severe weather lighting',

  // Grupo 800: Despejado
  clear_sky: 'vibrant natural sunlight, crystal clear deep blue sky, crisp sharp details, vivid cinematic outdoor lighting',

  // Grupo 80x: Nublado
  clouds_few: 'bright clear blue sky with a few light fluffy white cumulus clouds, warm inviting sunlight, crisp clarity',
  clouds_scattered: 'expansive blue sky with scattered sculpted white clouds, dynamic play of sunlight and soft shadows, cinematic depth',
  clouds_broken: 'dramatic broken cloud deck with sunbeams piercing through gaps, rich moody light and shadow contrast',
  clouds_overcast: 'thick moody overcast sky, soft diffused cool light, muted refined tones, calm atmospheric depth',
};

/**
 * Genera un prompt estructurado en inglés para generación de paisajes IA.
 *
 * @param location - Nombre de la ciudad/ubicación.
 * @param weatherKey - Clave interna del clima (ej: 'clear_sky').
 * @param country - Opcional, nombre del país.
 * @returns Un prompt detallado para máxima calidad de IA.
 */
export function generateAIPrompt(location: string, weatherKey: string, country?: string): string {
  const descriptor =
    visualDescriptors[weatherKey as WeatherKey] ||
    'natural outdoor lighting, realistic textures, cinematic composition';
  const place = country ? `${location}, ${country}` : location;

  return `
    [Style: High-end professional landscape photography, 8k resolution, cinematic lighting, photorealistic]
    [Subject: A wide panoramic view of ${place}. Show recognizable local architecture, authentic geography, and TRUE city landmarks.]
    [Weather Condition: Current weather is ${weatherKey.replace(/_/g, ' ')}. ${descriptor}.]
    [Environment: Highly detailed environment, realistic sky, natural reflections on surfaces.]
    [Atmosphere: Evocative and high-quality mood.]
    [IMPORTANT: Absolutely NO text, NO words, NO letters, NO city names, NO watermarks, NO icons on the image.]
  `.trim().replace(/\n\s+/g, ' ');
}
