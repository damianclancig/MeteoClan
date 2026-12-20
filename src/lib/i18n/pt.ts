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

const pt = {
  appName: "MeteoClan",
  appTitle: "MeteoClan - Previsão do Tempo com IA",
  appDescription: "Previsões precisas e paisagens dinámicas geradas por IA que refletem o clima real.",
  seoTitle: "MeteoClan: Previsão do Tempo Precisa e Paisagens com IA em Tempo Real",
  seoDescription: "Consulte o clima com MeteoClan: previsões horárias precisas, busca global de cidades e fundos dinâmicos gerados por IA. Dados reais de vento, umidade e fases da lua.",
  weatherBackgroundFor: "Fundo do clima para",
  searchPlaceholder: "Procurar uma cidade...",
  search: "Procurar",
  useMyLocationTooltip: "Usar a minha localização",
  max: "Máx",
  min: "Mín",
  feelsLike: "Sensação",
  humidity: "Umidade",
  wind: "Vento",
  pressure: "Pressão",
  visibility: "Visibilidade",
  clouds: "Nuvens",
  uvi: "Índice UV",
  precipitation: "Precip.",
  forecastTitle: "Previsão 8 dias",
  today: "Hoje",
  tomorrow: "Amanhã",
  yesterday: "Ontem",
  other: "Em breve",
  sunrise: "Nascer do Sol",
  sunset: "Pôr do Sol",
  sunCycle: "Ciclo Solar",
  lastUpdated: "Atualizado: {time}",
  errorTitle: "Erro",
  fetchError: "Não foi possível obter os dados meteorológicos. Por favor, tente novamente.",
  geolocationError: "Não foi possível obter a sua localização. Ative os serviços de localização ou use a barra de pesquisa.",
  noLocationProvided: "Nenhuma localização foi fornecida.",
  loading: "A obter dados meteorológicos...",
  technicalDetails: "Ver detalhes técnicos",
  moonCalendarTitle: "Fases da Lua",
  illumination: "{percent}% iluminada",
  moonrise: "Nascente da Lua",
  moonset: "Pôr da Lua",
  moonCycle: "Ciclo Lunar",
  weather: {
    // Grupo 2xx: Trovoada
    thunderstorm_light_rain: "Trovoada com chuva leve",
    thunderstorm_rain: "Trovoada com chuva",
    thunderstorm_heavy_rain: "Trovoada com chuva forte",
    light_thunderstorm: "Trovoada ligeira",
    thunderstorm: "Trovoada",
    heavy_thunderstorm: "Trovoada forte",
    ragged_thunderstorm: "Trovoada irregular",
    thunderstorm_light_drizzle: "Trovoada com chuvisco leve",
    thunderstorm_drizzle: "Trovoada com chuvisco",
    thunderstorm_heavy_drizzle: "Trovoada com chuvisco forte",

    // Grupo 3xx: Chuvisco
    drizzle_light_intensity: "Chuvisco de baixa intensidade",
    drizzle: "Chuvisco",
    drizzle_heavy_intensity: "Chuvisco intenso",
    drizzle_light_rain: "Chuva/chuvisco leve",
    drizzle_rain: "Chuva/chuvisco",
    drizzle_heavy_rain: "Chuva/chuvisco intensa",
    drizzle_shower_rain: "Aguaceiros e chuvisco",
    drizzle_heavy_shower_rain: "Aguaceiros e chuvisco fortes",
    drizzle_shower: "Aguaceiro de chuvisco",

    // Grupo 5xx: Chuva
    rain_light_intensity: "Chuva leve",
    rain_moderate_intensity: "Chuva moderada",
    rain_heavy_intensity: "Chuva intensa",
    rain_very_heavy_intensity: "Chuva muito forte",
    rain_extreme_intensity: "Chuva extrema",
    rain_freezing: "Chuva congelante",
    rain_shower_light_intensity: "Aguaceiros de chuva leves",
    rain_shower_moderate_intensity: "Aguaceiros de chuva",
    rain_shower_heavy_intensity: "Aguaceiros de chuva intensos",
    rain_shower_ragged: "Aguaceiros irregulares",

    // Grupo 6xx: Neve
    snow_light: "Neve leve",
    snow: "Neve",
    snow_heavy: "Neve intensa",
    snow_sleet: "Granizo miúdo", // Aguanieve in PT is often Sleet or Granizo miúdo
    snow_shower_sleet_light: "Aguaceiro de granizo miúdo leve",
    snow_shower_sleet: "Aguaceiro de granizo miúdo",
    snow_light_rain_and: "Chuva e neve leve",
    snow_rain_and: "Chuva e neve",
    snow_shower_light: "Aguaceiro de neve leve",
    snow_shower: "Aguaceiro de neve",
    snow_shower_heavy: "Aguaceiro de neve intenso",

    // Grupo 7xx: Atmosfera
    mist: "Neblina",
    smoke: "Fumaça",
    haze: "Névoa seca",
    sand_dust_whirls: "Redemoinhos de areia/poeira",
    fog: "Nevoeiro",
    sand: "Areia",
    dust: "Poeira",
    volcanic_ash: "Cinza vulcânica",
    squalls: "Rajadas",
    tornado: "Tornado",

    // Grupo 800: Céu Limpo
    clear_sky: "Céu limpo",

    // Grupo 80x: Nuvens
    clouds_few: "Algumas nuvens",
    clouds_scattered: "Nuvens dispersas",
    clouds_broken: "Nublado parcial",
    clouds_overcast: "Majoritariamente nublado",

    // Otros (Compatibilidade)
    mainly_clear: "Céu maiormente limpo",
    partly_cloudy: "Parcialmente nublado",
    overcast: "Nublado",
    depositing_rime_fog: "Nevoeiro com geada",
    freezing_drizzle_light: "Chuvisco congelante leve",
    freezing_drizzle_dense: "Chuvisco congelante denso",
    rain_light: "Chuva leve",
    rain_moderate: "Chuva moderada",
    rain_heavy: "Chuva forte",
    rain_slight: "Chuva fraca",
    freezing_rain_light: "Chuva congelante leve",
    freezing_rain_heavy: "Chuva congelante forte",
    snow_fall_slight: "Neve fraca",
    snow_fall_moderate: "Neve moderada",
    snow_fall_heavy: "Neve forte",
    snow_grains: "Grãos de neve",
    rain_showers_slight: "Aguaceiros fracos",
    rain_showers_moderate: "Aguaceiros moderados",
    rain_showers_violent: "Aguaceiros violentos",
    snow_showers_slight: "Aguaceiros de neve fracos",
    snow_showers_heavy: "Aguaceiros de neve fortes",
    thunderstorm_slight_or_moderate: "Trovoada",
    thunderstorm_with_slight_hail: "Trovoada com granizo fraco",
    thunderstorm_with_heavy_hail: "Trovoada com granizo forte",
  },
  moon: {
    new_moon: "Lua Nova",
    waxing_crescent: "Lua Crescente",
    first_quarter: "Quarto Crescente",
    waxing_gibbous: "Gibosa Crescente",
    full_moon: "Lua Cheia",
    waning_gibbous: "Gibosa Minguante",
    third_quarter: "Quarto Minguante",
    waning_crescent: "Lua Minguante",
  },
  attribution: {
    weather: "Dados meteorológicos fornecidos por",
    geocoding: "Geocodificação por",
    images: "Imagens de fundo geradas por",
    moon: "Dados lunares fornecidos pela OpenWeatherMap. Próximas fases calculadas localmente."
  },
  footer: {
    rights: "Clancig FullstackWeb. Distribuído sob Licença Apache 2.0.",
    designedBy: "Design e desenvolvimento por"
  },
  support: {
    title: "Apoie o Projeto",
    message1: "Obrigado por usar o MeteoClan! Este é um projeto gratuito e de código aberto, mantido com paixão.",
    message2: "Se for útil para você, considere compartilhá-lo.",
    message3: "Se desejar colaborar, pode fazê-lo a partir destes links.",
    copied: "Copiado!",
    copy_link: "Copiar Link do App",
    button_donate: "Pague-me um 'Cafecito'",
    button_mercadopago: "Doar com Mercado Pago",
    button_paypal: "Apoiar com PayPal",
    button_portfolio: "Visite meu Portfólio",
    button_github: "Ver no GitHub",
  },
  pwa: {
    installTitle: "MeteoClan",
    installDesc: "Instale nosso aplicativo para acesso rápido e uma melhor experiência.",
    installButton: "Instalar",
    iosInstructions: "Para instalar no iOS, toque no ícone de compartilhar e depois em 'Adicionar à Tela de Início'.",
    dismiss: "Mais tarde",
    updateTitle: "Nova versão disponível!",
    updateDesc: "Existem melhorias disponíveis. Atualize para aplicar as alterações.",
    updateButton: "Atualizar",
  },
  notFound: {
    title: "404 - Página não encontrada",
    message: "Ops! Parece que você se perdeu nas nuvens. A página que você está procurando não existe ou foi movida.",
    button: "Voltar ao Início",
  },
  legal: {
    dialog_title: "Informações Legais",
    tab_terms: "Termos e Condições",
    tab_privacy: "Política de Privacidade",
    last_updated: "Última atualização: Julho de 2026",
    link_terms: "Termos e Condições",
    link_privacy: "Política de Privacidade",
    terms: {
      s1_title: "1. Aceitação dos Termos",
      s1_content: "Ao acessar ou utilizar o MeteoClan (doravante, \"o Aplicativo\"), você concorda com estes Termos e Condições em sua totalidade. Se você discordar de qualquer parte destes termos, por favor não utilize o Aplicativo.",
      s2_title: "2. Descrição do Serviço",
      s2_content: "MeteoClan é um aplicativo web gratuito de previsão do tempo que fornece dados meteorológicos em tempo real, imagens geradas por Inteligência Artificial e outros recursos relacionados. O serviço é fornecido \"como está\" e pode ser modificado, suspenso ou descontinuado a qualquer momento sem aviso prévio.",
      s3_title: "3. Uso de Serviços de Localização (GPS)",
      s3_content: "O Aplicativo pode solicitar acesso à sua localização geográfica (GPS) com o único objetivo de exibir a previsão do tempo para sua área atual. O uso deste recurso é completamente voluntário. Se você não autorizar o acesso à sua localização, ainda poderá usar o Aplicativo inserindo uma cidade manualmente. O Aplicativo não armazena, transmite a terceiros nem utiliza sua localização para nenhum fim além da previsão do tempo.",
      s4_title: "4. Propriedade Intelectual",
      s4_content: "O código-fonte do MeteoClan é distribuído publicamente sob a Licença Apache 2.0. As imagens de fundo são geradas em tempo real pela API do Google Gemini e estão sujeitas aos termos de uso desse serviço. Os dados meteorológicos são fornecidos pela OpenWeatherMap e regidos por seus próprios termos. A marca \"MeteoClan\" e sua identidade visual são propriedade da Clancig FullstackWeb, mantendo os dados do usuário ou marcas comerciais associadas suas respectivas políticas de privacidade.",
      s5_title: "5. Limitação de Responsabilidade",
      s5_content: "As previsões meteorológicas são informativas e baseadas em dados de terceiros. O MeteoClan não garante a precisão, integridade ou atualidade das informações fornecidas. O desenvolvedor não será responsável por quaisquer danos diretos, indiretos, incidentais ou consequentes decorrentes do uso ou da impossibilidade de uso do Aplicativo, incluindo decisões tomadas com base nos dados meteorológicos exibidos.",
      s6_title: "6. Modificações",
      s6_content: "Reservamo-nos o direito de modificar estes Termos e Condições a qualquer momento. As alterações entram em vigor após a publicação no Aplicativo. O uso continuado do Aplicativo após a publicação das alterações implica a aceitação dos novos termos.",
    },
    privacy: {
      s1_title: "1. Informações que Coletamos",
      s1_content: "O MeteoClan coleta apenas as informações mínimas necessárias para o seu funcionamento:\n• Localização geográfica: somente quando o usuário concede permissão expressamente, e exclusivamente para obter a previsão do tempo local.\n• Preferências de configuração: idioma e unidades de temperatura, armazenadas localmente no seu dispositivo (localStorage).\n• Não coletamos nome, endereço de e-mail, número de telefone nem qualquer outro dado pessoal identificável.",
      s2_title: "2. Uso de Dados de Localização (GPS)",
      s2_content: "Quando você concede permissão de localização, suas coordenadas geográficas são enviadas diretamente à API da OpenWeatherMap para obter a previsão do tempo. Essas informações não são armazenadas em nossos servidores, não são registradas em bancos de dados próprios e não são compartilhadas com terceiros além do provedor de dados meteorológicos necessário para o funcionamento do Aplicativo.",
      s3_title: "3. Serviços de Terceiros",
      s3_content: "O Aplicativo utiliza os seguintes serviços externos, cada um com sua própria política de privacidade:\n• OpenWeatherMap (dados meteorológicos e geocodificação): openweathermap.org/privacy-policy\n• Google Gemini AI (geração de imagens de fundo): ai.google.dev\n• Vercel (hospedagem e funções de backend): vercel.com/legal/privacy-policy\nRecomendamos que você revise as políticas de privacidade desses serviços.",
      s4_title: "4. Retenção de Dados",
      s4_content: "O MeteoClan não possui nem opera bancos de dados de usuários. As preferências de idioma e temperatura são armazenadas exclusivamente no armazenamento local do seu navegador ou dispositivo (localStorage/sessionStorage) e permanecem sob seu controle. Você pode excluí-las a qualquer momento limpando os dados do site nas configurações do seu navegador.",
      s5_title: "5. Seus Direitos",
      s5_content: "Como não armazenamos dados pessoais em nossos servidores, não é necessário exercer direitos de acesso, retificação ou exclusão perante nós. Se tiver dúvidas sobre os dados gerenciados pelos serviços de terceiros, entre em contato diretamente com eles. Para quaisquer dúvidas relacionadas a esta política, você pode nos contatar através do repositório do projeto no GitHub.",
      s6_title: "6. Segurança e Menores de Idade",
      s6_content: "O Aplicativo não é direcionado a menores de 13 anos e não coletamos intencionalmente informações de menores. A transmissão de dados de localização é realizada por meio de conexões seguras (HTTPS). Embora implementemos medidas razoáveis de segurança, nenhum sistema de transmissão pela Internet é 100% seguro.",
    },
  },
  ui: {
    close: "Fechar",
    previous: "Anterior",
    next: "Próximo",
    toggle_sidebar: "Alternar barra lateral",
    mercadopago_logo: "Logotipo do Mercado Pago",
  },
} satisfies Dictionary;

export default pt;
