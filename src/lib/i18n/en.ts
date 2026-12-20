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

import type { Dictionary } from './es';

const en = {
  appName: "MeteoClan",
  appTitle: "MeteoClan - AI Weather Forecast",
  appDescription: "Accurate forecasts and dynamic AI-generated landscapes that reflect real-time weather.",
  seoTitle: "MeteoClan: Accurate AI Weather Forecasts & Real-Time Dynamic Landscapes",
  seoDescription: "Check the weather with MeteoClan: accurate hourly forecasts, global city search, and dynamic AI-generated backgrounds. Real-time temperature, wind, and moon phases.",
  weatherBackgroundFor: "Weather background for",
  searchPlaceholder: "Search for a city...",
  search: "Search",
  useMyLocationTooltip: "Use my location",
  max: "Max",
  min: "Min",
  feelsLike: "Feels like",
  humidity: "Humidity",
  wind: "Wind",
  pressure: "Pressure",
  visibility: "Visibility",
  clouds: "Clouds",
  uvi: "UV Index",
  precipitation: "Precip.",
  forecastTitle: "8-Day Forecast",
  today: "Today",
  tomorrow: "Tomorrow",
  yesterday: "Yesterday",
  other: "Upcoming",
  sunrise: "Sunrise",
  sunset: "Sunset",
  sunCycle: "Sun Cycle",
  lastUpdated: "Updated: {time}",
  errorTitle: "Error",
  fetchError: "Could not fetch weather data. Please try again.",
  geolocationError: "Could not get your location. Please enable location services or use the search bar.",
  noLocationProvided: "No location was provided.",
  loading: "Getting weather data...",
  technicalDetails: "View technical details",
  moonCalendarTitle: "Moon Phases",
  illumination: "{percent}% illuminated",
  moonrise: "Moonrise",
  moonset: "Moonset",
  moonCycle: "Moon Cycle",
  weather: {
    // Group 2xx: Thunderstorm
    thunderstorm_light_rain: "Thunderstorm with light rain",
    thunderstorm_rain: "Thunderstorm with rain",
    thunderstorm_heavy_rain: "Thunderstorm with heavy rain",
    light_thunderstorm: "Light thunderstorm",
    thunderstorm: "Thunderstorm",
    heavy_thunderstorm: "Heavy thunderstorm",
    ragged_thunderstorm: "Ragged thunderstorm",
    thunderstorm_light_drizzle: "Thunderstorm with light drizzle",
    thunderstorm_drizzle: "Thunderstorm with drizzle",
    thunderstorm_heavy_drizzle: "Thunderstorm with heavy drizzle",

    // Group 3xx: Drizzle
    drizzle_light_intensity: "Light intensity drizzle",
    drizzle: "Drizzle",
    drizzle_heavy_intensity: "Heavy intensity drizzle",
    drizzle_light_rain: "Light intensity drizzle rain",
    drizzle_rain: "Drizzle rain",
    drizzle_heavy_rain: "Heavy intensity drizzle rain",
    drizzle_shower_rain: "Shower rain and drizzle",
    drizzle_heavy_shower_rain: "Heavy shower rain and drizzle",
    drizzle_shower: "Shower drizzle",

    // Group 5xx: Rain
    rain_light_intensity: "Light rain",
    rain_moderate_intensity: "Moderate rain",
    rain_heavy_intensity: "Heavy intensity rain",
    rain_very_heavy_intensity: "Very heavy rain",
    rain_extreme_intensity: "Extreme rain",
    rain_freezing: "Freezing rain",
    rain_shower_light_intensity: "Light intensity shower rain",
    rain_shower_moderate_intensity: "Shower rain",
    rain_shower_heavy_intensity: "Heavy intensity shower rain",
    rain_shower_ragged: "Ragged shower rain",

    // Group 6xx: Snow
    snow_light: "Light snow",
    snow: "Snow",
    snow_heavy: "Heavy snow",
    snow_sleet: "Sleet",
    snow_shower_sleet_light: "Light shower sleet",
    snow_shower_sleet: "Shower sleet",
    snow_light_rain_and: "Light rain and snow",
    snow_rain_and: "Rain and snow",
    snow_shower_light: "Light shower snow",
    snow_shower: "Shower snow",
    snow_shower_heavy: "Heavy shower snow",

    // Group 7xx: Atmosphere
    mist: "Mist",
    smoke: "Smoke",
    haze: "Haze",
    sand_dust_whirls: "Sand/dust whirls",
    fog: "Fog",
    sand: "Sand",
    dust: "Dust",
    volcanic_ash: "Volcanic ash",
    squalls: "Squalls",
    tornado: "Tornado",

    // Group 800: Clear
    clear_sky: "Clear sky",

    // Group 80x: Clouds
    clouds_few: "Few clouds",
    clouds_scattered: "Scattered clouds",
    clouds_broken: "Broken clouds",
    clouds_overcast: "Overcast clouds",

    // Others (Compatibility)
    mainly_clear: "Mainly clear",
    partly_cloudy: "Partly cloudy",
    overcast: "Overcast",
    depositing_rime_fog: "Depositing rime fog",
    freezing_drizzle_light: "Freezing drizzle: Light",
    freezing_drizzle_dense: "Freezing drizzle: Dense",
    rain_light: "Light rain",
    rain_moderate: "Moderate rain",
    rain_heavy: "Heavy rain",
    rain_slight: "Rain: Slight",
    freezing_rain_light: "Freezing rain: Light",
    freezing_rain_heavy: "Freezing rain: Heavy",
    snow_fall_slight: "Snow fall: Slight",
    snow_fall_moderate: "Snow fall: Moderate",
    snow_fall_heavy: "Snow fall: Heavy",
    snow_grains: "Snow grains",
    rain_showers_slight: "Rain showers: Slight",
    rain_showers_moderate: "Rain showers: Moderate",
    rain_showers_violent: "Rain showers: Violent",
    snow_showers_slight: "Snow showers: Slight",
    snow_showers_heavy: "Snow showers: Heavy",
    thunderstorm_slight_or_moderate: "Thunderstorm",
    thunderstorm_with_slight_hail: "Thunderstorm with slight hail",
    thunderstorm_with_heavy_hail: "Thunderstorm with heavy hail",
  },
  moon: {
    new_moon: "New Moon",
    waxing_crescent: "Waxing Crescent",
    first_quarter: "First Quarter",
    waxing_gibbous: "Waxing Gibbous",
    full_moon: "Full Moon",
    waning_gibbous: "Waning Gibbous",
    third_quarter: "Third Quarter",
    waning_crescent: "Waning Crescent",
  },
  attribution: {
    weather: "Weather data provided by",
    geocoding: "Geocoding by",
    images: "Background images generated by",
    moon: "Lunar data provided by OpenWeatherMap. Upcoming phases calculated locally."
  },
  footer: {
    rights: "Clancig FullstackWeb. Distributed under Apache License 2.0.",
    designedBy: "Design and development by"
  },
  support: {
    title: "Support the Project",
    message1: "Thank you for using MeteoClan! This is a free and open-source project maintained with passion.",
    message2: "If you find it useful, please consider sharing it.",
    message3: "If you wish to collaborate, you can do so from these links.",
    copied: "Copied!",
    copy_link: "Copy App Link",
    button_donate: "Buy me a 'Cafecito'",
    button_mercadopago: "Donate with Mercado Pago",
    button_paypal: "Support with PayPal",
    button_portfolio: "Visit my Portfolio",
    button_github: "See on GitHub",
  },
  pwa: {
    installTitle: "MeteoClan",
    installDesc: "Install our App for quick access and a better experience.",
    installButton: "Install",
    iosInstructions: "To install on iOS, tap the share icon and then 'Add to Home Screen'.",
    dismiss: "Later",
    updateTitle: "New version available!",
    updateDesc: "Improvements are available. Update to apply changes.",
    updateButton: "Update",
  },
  notFound: {
    title: "404 - Page Not Found",
    message: "Oops! It seems you've got lost in the clouds. The page you're looking for doesn't exist or has been moved.",
    button: "Back to Home",
  },
  legal: {
    dialog_title: "Legal Information",
    tab_terms: "Terms & Conditions",
    tab_privacy: "Privacy Policy",
    last_updated: "Last updated: July 2026",
    link_terms: "Terms & Conditions",
    link_privacy: "Privacy Policy",
    terms: {
      s1_title: "1. Acceptance of Terms",
      s1_content: "By accessing or using MeteoClan (hereinafter, \"the App\"), you agree to these Terms and Conditions in their entirety. If you disagree with any part of these terms, please do not use the App.",
      s2_title: "2. Description of Service",
      s2_content: "MeteoClan is a free web-based weather forecast application that provides real-time weather data, AI-generated images, and other related features. The service is provided \"as is\" and may be modified, suspended, or discontinued at any time without prior notice.",
      s3_title: "3. Use of Location Services (GPS)",
      s3_content: "The App may request access to your geographic location (GPS) solely for the purpose of displaying the weather forecast for your current area. Use of this feature is entirely voluntary. If you do not authorize location access, you can still use the App by entering a city manually. The App does not store, transmit to third parties, or use your location for any purpose other than weather forecasting.",
      s4_title: "4. Intellectual Property",
      s4_content: "MeteoClan's source code is publicly distributed under the Apache License 2.0. Background images are generated in real time by the Google Gemini API and are subject to that service's terms of use. Weather data is provided by OpenWeatherMap and governed by their own terms. The \"MeteoClan\" brand and visual identity are the property of Clancig FullstackWeb, while user data or associated trademarks maintain their respective privacy policies.",
      s5_title: "5. Limitation of Liability",
      s5_content: "Weather forecasts are informational and based on third-party data. MeteoClan does not guarantee the accuracy, completeness, or timeliness of the information provided. The developer shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use the App, including decisions made based on the weather data displayed.",
      s6_title: "6. Modifications",
      s6_content: "We reserve the right to modify these Terms and Conditions at any time. Changes take effect upon publication within the App. Continued use of the App after changes are published constitutes acceptance of the new terms.",
    },
    privacy: {
      s1_title: "1. Information We Collect",
      s1_content: "MeteoClan collects only the minimum information necessary for its operation:\n• Geographic location: only when the user explicitly grants permission, and solely to obtain the local weather forecast.\n• Configuration preferences: language and temperature units, stored locally on your device (localStorage).\n• We do not collect your name, email address, phone number, or any other personally identifiable information.",
      s2_title: "2. Use of Location Data (GPS)",
      s2_content: "When you grant location permission, your geographic coordinates are sent directly to the OpenWeatherMap API to obtain the weather forecast. This information is not stored on our servers, is not recorded in any proprietary database, and is not shared with any third party beyond the weather data provider required for the App to function.",
      s3_title: "3. Third-Party Services",
      s3_content: "The App uses the following external services, each with its own privacy policy:\n• OpenWeatherMap (weather data and geocoding): openweathermap.org/privacy-policy\n• Google Gemini AI (background image generation): ai.google.dev\n• Vercel (hosting and backend functions): vercel.com/legal/privacy-policy\nWe encourage you to review the privacy policies of these services.",
      s4_title: "4. Data Retention",
      s4_content: "MeteoClan does not own or operate any user databases. Language and temperature preferences are stored exclusively in your browser or device's local storage (localStorage/sessionStorage) and remain under your control. You can delete them at any time by clearing the site data in your browser settings.",
      s5_title: "5. Your Rights",
      s5_content: "Since we do not store personal data on our servers, it is not necessary to exercise rights of access, rectification, or deletion with us. If you have questions about data managed by third-party services, please contact them directly. For any questions related to this policy, you can reach us through the project's GitHub repository.",
      s6_title: "6. Security and Minors",
      s6_content: "The App is not directed at children under 13 years of age, and we do not intentionally collect information from minors. Location data is transmitted over secure connections (HTTPS). While we implement reasonable security measures, no Internet transmission system is 100% secure.",
    },
  },
  ui: {
    close: "Close",
    previous: "Previous",
    next: "Next",
    toggle_sidebar: "Toggle Sidebar",
    mercadopago_logo: "Mercado Pago Logo",
  },
} satisfies Dictionary;

export default en;
