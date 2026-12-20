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

import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
import { generateAIPrompt } from '@/lib/ai-prompt';
import { owmIdToWeatherKey } from '@/lib/weather-codes';

// Declarar explícitamente el runtime de Node.js para usar sharp
export const runtime = 'nodejs';

// Timeout para proveedores externos (ms)
const PROVIDER_TIMEOUT_MS = 20000;

// Límites y listas blancas para prevenir prompt injection y cache poisoning
const MAX_CITY_LENGTH = 80;
const MAX_COUNTRY_LENGTH = 40;
const VALID_CONDITIONS = new Set<string>(Object.values(owmIdToWeatherKey));
const VALID_MAIN_CONDITIONS: Record<string, string> = {
  Clear: 'clear',
  Clouds: 'clouds',
  Rain: 'rain',
  Drizzle: 'rain',
  Thunderstorm: 'thunderstorm',
  Snow: 'snow',
  Fog: 'fog',
  Mist: 'fog',
};

type DeviceType = 'mobile' | 'desktop';

/**
 * Sanitiza texto libre de ubicación eliminando caracteres de control y delimitadores de prompt.
 */
function sanitizeLocationText(raw: string | null, maxLength: number): string {
  if (!raw) return '';
  return raw
    .replace(/[\r\n\t\[\]{}<>"`\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Helper para hacer fetch con timeout configurable.
 */
async function fetchWithTimeout(url: string, options: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

// ──────────────────────────────────────────────
// PROVEEDOR 1: Google Gemini Imagen
// ──────────────────────────────────────────────

async function tryGeminiImagen(
  prompt: string,
  device: DeviceType,
  apiKey: string
): Promise<Buffer | null> {
  const aspectRatio = device === 'mobile' ? '9:16' : '16:9';
  const body = JSON.stringify({
    instances: [{ prompt }],
    parameters: {
      sampleCount: 1,
      aspectRatio,
      outputOptions: { mimeType: 'image/png' },
    },
  });

  const models = ['imagen-3.0-fast-generate-001', 'imagen-4.0-fast-generate-001'];

  for (const modelId of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:predict?key=${apiKey}`;
    try {
      const response = await fetchWithTimeout(
        endpoint,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body },
        PROVIDER_TIMEOUT_MS
      );

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        console.warn(`[Gemini] Falló ${modelId} (${response.status}):`, JSON.stringify(errData));
        if (response.status === 429) return null;
        continue;
      }

      const data = await response.json();
      const rawBase64 = data.predictions?.[0]?.bytesBase64Encoded;
      if (!rawBase64) {
        console.warn(`[Gemini] Respuesta vacía de ${modelId}`);
        continue;
      }

      return Buffer.from(rawBase64, 'base64');
    } catch (err) {
      console.warn(`[Gemini] Error de red con ${modelId}:`, err);
    }
  }

  return null;
}

// ──────────────────────────────────────────────
// PROVEEDOR 2: Hugging Face Inference API (FLUX.1-schnell)
// ──────────────────────────────────────────────

async function tryHuggingFace(
  prompt: string,
  device: DeviceType
): Promise<Buffer | null> {
  const hfToken = process.env.HF_TOKEN;
  const width = device === 'mobile' ? 512 : 1280;
  const height = device === 'mobile' ? 896 : 720;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (hfToken) {
    headers['Authorization'] = `Bearer ${hfToken}`;
  }

  try {
    const response = await fetchWithTimeout(
      'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell',
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          inputs: prompt,
          parameters: { width, height, num_inference_steps: 4 },
        }),
      },
      PROVIDER_TIMEOUT_MS
    );

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      console.warn(`[HuggingFace] Error (${response.status}):`, errText.slice(0, 200));
      return null;
    }

    const arrayBuffer = await response.arrayBuffer();
    if (!arrayBuffer.byteLength) {
      console.warn('[HuggingFace] Respuesta vacía (0 bytes)');
      return null;
    }

    return Buffer.from(arrayBuffer);
  } catch (err) {
    console.warn('[HuggingFace] Error de red:', err);
    return null;
  }
}

// ──────────────────────────────────────────────
// PROVEEDOR 3: Pollinations.ai
// ──────────────────────────────────────────────

async function tryPollinations(
  prompt: string,
  device: DeviceType
): Promise<Buffer | null> {
  const width = device === 'mobile' ? 512 : 1280;
  const height = device === 'mobile' ? 896 : 720;
  const seed = Math.floor(Math.random() * 999999);
  const encodedPrompt = encodeURIComponent(prompt);

  const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&model=flux&seed=${seed}&nologo=true&nofeed=true`;

  try {
    const response = await fetchWithTimeout(url, { method: 'GET' }, PROVIDER_TIMEOUT_MS);

    if (!response.ok) {
      console.warn(`[Pollinations] Error HTTP (${response.status})`);
      return null;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.startsWith('image/')) {
      console.warn(`[Pollinations] Content-Type inesperado: ${contentType}`);
      return null;
    }

    const arrayBuffer = await response.arrayBuffer();
    if (!arrayBuffer.byteLength) {
      console.warn('[Pollinations] Respuesta vacía (0 bytes)');
      return null;
    }

    return Buffer.from(arrayBuffer);
  } catch (err) {
    console.warn('[Pollinations] Error de red:', err);
    return null;
  }
}

// ──────────────────────────────────────────────
// PROCESAMIENTO CON SHARP
// ──────────────────────────────────────────────

async function optimizeWithSharp(buffer: Buffer, device: DeviceType): Promise<Buffer> {
  const instance =
    device === 'mobile'
      ? sharp(buffer).resize(400, 800, { fit: 'cover' })
      : sharp(buffer).resize(1280, 720, { fit: 'cover' });

  return instance.webp({ quality: 78 }).toBuffer();
}

// ──────────────────────────────────────────────
// ROUTE HANDLER PRINCIPAL (Orquestador de Cascada)
// ──────────────────────────────────────────────

/**
 * GET /api/ai-background
 * Genera imágenes de fondo climatológicas en formato WebP binario optimizado
 * y las sirve con caché en Vercel Edge CDN (s-maxage=86400).
 * Cascada: Gemini Imagen → Hugging Face → Pollinations.ai → Fallback estático (307 sin caché)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const city = sanitizeLocationText(searchParams.get('city'), MAX_CITY_LENGTH);
  const condition = (searchParams.get('condition') || '').trim();
  const mainCondition = (searchParams.get('main') || 'default').trim();
  const device: DeviceType = searchParams.get('device') === 'mobile' ? 'mobile' : 'desktop';
  const country = sanitizeLocationText(searchParams.get('country'), MAX_COUNTRY_LENGTH);

  if (!city || !condition || !VALID_CONDITIONS.has(condition)) {
    return NextResponse.json(
      { error: 'Invalid or missing city/condition parameter' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const prompt = generateAIPrompt(city, condition, country);

  const providers: Array<{ name: string; fn: () => Promise<Buffer | null> }> = [
    {
      name: 'gemini',
      fn: () => {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) return Promise.resolve(null);
        return tryGeminiImagen(prompt, device, apiKey);
      },
    },
    {
      name: 'huggingface',
      fn: () => tryHuggingFace(prompt, device),
    },
    {
      name: 'pollinations',
      fn: () => tryPollinations(prompt, device),
    },
  ];

  for (const provider of providers) {
    try {
      const buffer = await provider.fn();
      if (buffer) {
        const optimizedBuffer = await optimizeWithSharp(buffer, device);
        return new NextResponse(new Uint8Array(optimizedBuffer), {
          status: 200,
          headers: {
            'Content-Type': 'image/webp',
            'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
            'X-AI-Provider': provider.name,
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }
    } catch (err) {
      console.error(`[AI-API] Error inesperado en ${provider.name}:`, err);
    }
  }

  // Todos los proveedores fallaron → redirigir a fallback estático sin cachear el fallo en Edge
  console.warn('[AI-API] Todos los proveedores IA fallaron. Redirigiendo a fallback estático.');
  const fallbackId = VALID_MAIN_CONDITIONS[mainCondition] || 'default';
  const fallbackUrl = new URL(`/fallbacks/${fallbackId}.png`, request.url);
  return NextResponse.redirect(fallbackUrl, {
    status: 307,
    headers: {
      'Cache-Control': 'no-store',
      'X-AI-Provider': 'static-fallback',
    },
  });
}
