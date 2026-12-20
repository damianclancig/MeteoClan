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

const es = {
  appName: "MeteoClan",
  appTitle: "MeteoClan - Pronóstico del Tiempo con IA",
  appDescription: "Pronósticos precisos y paisajes dinámicos generados por IA que reflejan el clima real.",
  seoTitle: "MeteoClan: Pronóstico del Tiempo Preciso y Paisajes con IA en Tiempo Real",
  seoDescription: "Descubre el clima con MeteoClan. Pronósticos precisos por hora, búsqueda global de ciudades y fondos dinámicos generados por IA que reflejan el estado del cielo en tiempo real. Datos de viento, humedad y fases lunares.",
  weatherBackgroundFor: "Fondo del clima para",
  searchPlaceholder: "Buscar una ciudad...",
  search: "Buscar",
  useMyLocationTooltip: "Usar mi ubicación",
  max: "Máx",
  min: "Mín",
  feelsLike: "Sensación",
  humidity: "Humedad",
  wind: "Viento",
  pressure: "Presión",
  visibility: "Visibilidad",
  clouds: "Nubosidad",
  uvi: "Índice UV",
  precipitation: "Precip.",
  forecastTitle: "Pronóstico 8 días",
  today: "Hoy",
  tomorrow: "Mañana",
  yesterday: "Ayer",
  other: "Próximamente",
  sunrise: "Amanecer",
  sunset: "Atardecer",
  sunCycle: "Ciclo Solar",
  lastUpdated: "Actualizado: {time}",
  errorTitle: "Error",
  fetchError: "No se pudieron obtener los datos del tiempo. Inténtalo de nuevo.",
  geolocationError: "No se pudo obtener tu ubicación. Activa los servicios de ubicación o usa la barra de búsqueda.",
  noLocationProvided: "No se proporcionó ninguna ubicación.",
  loading: "Obteniendo datos del tiempo...",
  technicalDetails: "Ver detalles técnicos",
  moonCalendarTitle: "Fases de la Luna",
  illumination: "{percent}% iluminada",
  moonrise: "Salida de la Luna",
  moonset: "Puesta de la Luna",
  moonCycle: "Ciclo Lunar",
  weather: {
    // Grupo 2xx: Tormenta
    thunderstorm_light_rain: "Tormenta con lluvia ligera",
    thunderstorm_rain: "Tormenta con lluvia",
    thunderstorm_heavy_rain: "Tormenta con lluvia pesada",
    light_thunderstorm: "Tormenta ligera",
    thunderstorm: "Tormenta",
    heavy_thunderstorm: "Tormenta fuerte",
    ragged_thunderstorm: "Tormenta irregular",
    thunderstorm_light_drizzle: "Tormenta con llovizna ligera",
    thunderstorm_drizzle: "Tormenta con llovizna",
    thunderstorm_heavy_drizzle: "Tormenta con llovizna fuerte",

    // Grupo 3xx: Llovizna
    drizzle_light_intensity: "Llovizna de baja intensidad",
    drizzle: "Llovizna",
    drizzle_heavy_intensity: "Llovizna intensa",
    drizzle_light_rain: "Lluvia/llovizna ligera",
    drizzle_rain: "Lluvia/llovizna",
    drizzle_heavy_rain: "Lluvia/llovizna intensa",
    drizzle_shower_rain: "Chubascos y llovizna",
    drizzle_heavy_shower_rain: "Chubascos y llovizna fuertes",
    drizzle_shower: "Chubasco de llovizna",

    // Grupo 5xx: Lluvia
    rain_light_intensity: "Lluvia ligera",
    rain_moderate_intensity: "Lluvia moderada",
    rain_heavy_intensity: "Lluvia intensa",
    rain_very_heavy_intensity: "Lluvia muy fuerte",
    rain_extreme_intensity: "Lluvia extrema",
    rain_freezing: "Lluvia gélida",
    rain_shower_light_intensity: "Chubascos de lluvia ligeros",
    rain_shower_moderate_intensity: "Chubascos de lluvia",
    rain_shower_heavy_intensity: "Chubascos de lluvia intensos",
    rain_shower_ragged: "Chubascos irregulares",

    // Grupo 6xx: Nieve
    snow_light: "Nieve ligera",
    snow: "Nieve",
    snow_heavy: "Nieve intensa",
    snow_sleet: "Aguanieve",
    snow_shower_sleet_light: "Chubasco de aguanieve ligero",
    snow_shower_sleet: "Chubasco de aguanieve",
    snow_light_rain_and: "Lluvia y nieve ligera",
    snow_rain_and: "Lluvia y nieve",
    snow_shower_light: "Chubasco de nieve ligero",
    snow_shower: "Chubasco de nieve",
    snow_shower_heavy: "Chubasco de nieve intenso",

    // Grupo 7xx: Atmósfera
    mist: "Neblina",
    smoke: "Humo",
    haze: "Bruma",
    sand_dust_whirls: "Torbellinos de arena/polvo",
    fog: "Niebla",
    sand: "Arena",
    dust: "Polvo",
    volcanic_ash: "Ceniza volcánica",
    squalls: "Chubascos borrascosos",
    tornado: "Tornado",

    // Grupo 800: Despejado
    clear_sky: "Cielo despejado",

    // Grupo 80x: Nublado
    clouds_few: "Algo de nubes",
    clouds_scattered: "Nubes dispersas",
    clouds_broken: "Nublado parcial",
    clouds_overcast: "Mayormente nublado",

    // Otros (Compatibilidad)
    mainly_clear: "Mayormente despejado",
    partly_cloudy: "Parcialmente nublado",
    overcast: "Nublado",
    depositing_rime_fog: "Niebla con cencellada",
    freezing_drizzle_light: "Llovizna helada ligera",
    freezing_drizzle_dense: "Llovizna helada densa",
    rain_light: "Lluvia ligera",
    rain_moderate: "Lluvia moderada",
    rain_heavy: "Lluvia fuerte",
    rain_slight: "Lluvia ligera",
    freezing_rain_light: "Lluvia helada ligera",
    freezing_rain_heavy: "Lluvia helada fuerte",
    snow_fall_slight: "Nieve ligera",
    snow_fall_moderate: "Nieve moderada",
    snow_fall_heavy: "Nieve fuerte",
    snow_grains: "Granos de nieve",
    rain_showers_slight: "Chubascos ligeros",
    rain_showers_moderate: "Chubascos moderados",
    rain_showers_violent: "Chubascos violentos",
    snow_showers_slight: "Chubascos de nieve ligeros",
    snow_showers_heavy: "Chubascos de nieve fuertes",
    thunderstorm_slight_or_moderate: "Tormenta",
    thunderstorm_with_slight_hail: "Tormenta con granizo ligero",
    thunderstorm_with_heavy_hail: "Tormenta con granizo fuerte",
  },
  moon: {
    new_moon: "Luna Nueva",
    waxing_crescent: "Luna Creciente",
    first_quarter: "Cuarto Creciente",
    waxing_gibbous: "Gibosa Creciente",
    full_moon: "Luna Llena",
    waning_gibbous: "Gibosa Menguante",
    third_quarter: "Cuarto Menguante",
    waning_crescent: "Luna Menguante",
  },
  attribution: {
    weather: "Datos del tiempo provistos por",
    geocoding: "Geocodificación por",
    images: "Imágenes de fondo generadas por",
    moon: "Datos lunares provistos por OpenWeatherMap. Próximas fases calculadas localmente."
  },
  footer: {
    rights: "Clancig FullstackWeb. Distribuido bajo Licencia Apache 2.0.",
    designedBy: "Diseño y desarrollo por"
  },
  support: {
    title: "Apoyá el Proyecto",
    message1: "¡Gracias por usar MeteoClan! Este es un proyecto gratuito y de código abierto mantenido con pasión.",
    message2: "Si te resulta útil, considera compartirla.",
    message3: "Si deseas colaborar, puedes hacerlo desde estos enlaces.",
    copied: "¡Copiado!",
    copy_link: "Copiar Enlace de la App",
    button_donate: "Invitame un 'Cafecito'",
    button_mercadopago: "Donar con Mercado Pago",
    button_paypal: "Colaborar con PayPal",
    button_portfolio: "Visitar mi Portfolio",
    button_github: "Ver en GitHub",
  },
  pwa: {
    installTitle: "MeteoClan",
    installDesc: "Instala nuestra App para un acceso rápido y mejor experiencia.",
    installButton: "Instalar",
    iosInstructions: "Para instalar en iOS, toca el ícono de compartir y luego 'Añadir a inicio'.",
    dismiss: "Más tarde",
    updateTitle: "¡Nueva versión disponible!",
    updateDesc: "Hay mejoras disponibles. Actualiza para aplicar los cambios.",
    updateButton: "Actualizar",
  },
  notFound: {
    title: "404 - Página no encontrada",
    message: "¡Ups! Parece que te has perdido en las nubes. La página que buscas no existe o ha sido movida.",
    button: "Volver al Inicio",
  },
  legal: {
    dialog_title: "Información Legal",
    tab_terms: "Términos y Condiciones",
    tab_privacy: "Política de Privacidad",
    last_updated: "Última actualización: Julio 2026",
    link_terms: "Términos y Condiciones",
    link_privacy: "Política de Privacidad",
    terms: {
      s1_title: "1. Aceptación de los Términos",
      s1_content: "Al acceder o utilizar MeteoClan (en adelante, \"la Aplicación\"), aceptás estos Términos y Condiciones en su totalidad. Si no estás de acuerdo con alguna parte de estos términos, por favor no utilices la Aplicación.",
      s2_title: "2. Descripción del Servicio",
      s2_content: "MeteoClan es una aplicación web gratuita de pronóstico meteorológico que provee datos del tiempo en tiempo real, imágenes generadas por Inteligencia Artificial y otras funcionalidades relacionadas. El servicio se ofrece \"tal como está\" y puede ser modificado, suspendido o discontinuado en cualquier momento sin previo aviso.",
      s3_title: "3. Uso de Servicios de Ubicación (GPS)",
      s3_content: "La Aplicación puede solicitar acceso a tu ubicación geográfica (GPS) con el único propósito de mostrarte el pronóstico meteorológico de tu zona actual. El uso de esta funcionalidad es completamente voluntario. Si no autorizás el acceso a tu ubicación, podés igualmente usar la Aplicación ingresando una ciudad manualmente. La Aplicación no almacena, transmite a terceros ni utiliza tu ubicación para ningún fin distinto al pronóstico del tiempo.",
      s4_title: "4. Propiedad Intelectual",
      s4_content: "El código fuente de MeteoClan se distribuye de forma pública bajo la Licencia Apache 2.0. Las imágenes de fondo son generadas en tiempo real por la API de Google Gemini y están sujetas a los términos de uso de dicho servicio. Los datos meteorológicos son provistos por OpenWeatherMap y se rigen por sus propios términos. La marca \"MeteoClan\" y su identidad visual son propiedad de Clancig FullstackWeb, manteniendo los datos de usuario o marcas comerciales asociadas sus respectivas políticas de privacidad.",
      s5_title: "5. Limitación de Responsabilidad",
      s5_content: "Los pronósticos meteorológicos son informativos y se basan en datos de terceros. MeteoClan no garantiza la exactitud, completitud o actualidad de la información provista. El desarrollador no será responsable por daños directos, indirectos, incidentales o consecuentes derivados del uso o la imposibilidad de uso de la Aplicación, incluyendo decisiones tomadas en base a los datos meteorológicos mostrados.",
      s6_title: "6. Modificaciones",
      s6_content: "Nos reservamos el derecho de modificar estos Términos y Condiciones en cualquier momento. Los cambios entran en vigencia al ser publicados en la Aplicación. El uso continuado de la Aplicación tras la publicación de cambios implica la aceptación de los nuevos términos.",
    },
    privacy: {
      s1_title: "1. Información que Recopilamos",
      s1_content: "MeteoClan recopila únicamente la información mínima necesaria para su funcionamiento:\n• Ubicación geográfica: solo cuando el usuario la autoriza expresamente, y únicamente para obtener el pronóstico meteorológico local.\n• Preferencias de configuración: idioma y unidades de temperatura, almacenadas localmente en tu dispositivo (localStorage).\n• No recopilamos nombre, correo electrónico, número de teléfono ni ningún otro dato personal identificable.",
      s2_title: "2. Uso de Datos de Ubicación (GPS)",
      s2_content: "Cuando otorgás permiso de ubicación, tus coordenadas geográficas son enviadas directamente a la API de OpenWeatherMap para obtener el pronóstico del tiempo. Esta información no es almacenada en nuestros servidores, no es registrada en bases de datos propias y no es compartida con ningún tercero más allá del proveedor de datos meteorológicos necesario para el funcionamiento de la Aplicación.",
      s3_title: "3. Servicios de Terceros",
      s3_content: "La Aplicación utiliza los siguientes servicios externos, cada uno con su propia política de privacidad:\n• OpenWeatherMap (datos meteorológicos y geocodificación): openweathermap.org/privacy-policy\n• Google Gemini AI (generación de imágenes de fondo): ai.google.dev\n• Vercel (hosting y funciones de backend): vercel.com/legal/privacy-policy\nTe recomendamos revisar las políticas de privacidad de estos servicios.",
      s4_title: "4. Retención de Datos",
      s4_content: "MeteoClan no posee ni opera bases de datos de usuarios. Las preferencias de idioma y temperatura se almacenan exclusivamente en el almacenamiento local de tu navegador o dispositivo (localStorage/sessionStorage) y permanecen bajo tu control. Podés eliminarlas en cualquier momento borrando los datos del sitio desde la configuración de tu navegador.",
      s5_title: "5. Tus Derechos",
      s5_content: "Dado que no almacenamos datos personales en nuestros servidores, no es necesario ejercer derechos de acceso, rectificación o eliminación ante nosotros. Si tenés consultas sobre los datos gestionados por los servicios de terceros, comunicate directamente con ellos. Para cualquier consulta relacionada con esta política, podés contactarnos a través del repositorio del proyecto en GitHub.",
      s6_title: "6. Seguridad y Menores de Edad",
      s6_content: "La Aplicación no está dirigida a menores de 13 años y no recopilamos intencionalmente información de menores. La transmisión de datos de ubicación se realiza a través de conexiones seguras (HTTPS). Aunque implementamos medidas razonables de seguridad, ningún sistema de transmisión por Internet es 100% seguro.",
    },
  },
  ui: {
    close: "Cerrar",
    previous: "Anterior",
    next: "Siguiente",
    toggle_sidebar: "Alternar barra lateral",
    mercadopago_logo: "Logotipo de Mercado Pago",
  },
};

export type Dictionary = typeof es;

export default es;
