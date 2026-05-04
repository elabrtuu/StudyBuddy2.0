import { spots } from "./data/spots"

export const fallbackWorkQuotes = [
    { text: "Start with one focused minute; momentum will meet you there.", author: "StudySpot" },
    { text: "Good work gets easier once you give it your full attention.", author: "StudySpot" },
    { text: "Stay with the page, the problem, and the next small step.", author: "StudySpot" },
    { text: "The work does not need to be perfect to begin; it only needs your first honest try.", author: "StudySpot" },
    { text: "Focus now, and your future self gets to breathe a little easier.", author: "StudySpot" }
];

export function isDaytime() {
    const hour = new Date().getHours();
    return hour >= 7 && hour < 20;
}

export function getCurrentTimeValue() {
    const now = new Date();
    return now.getHours() + now.getMinutes() / 60;
}

export function getWeatherEmoji(weatherType) {
    if (weatherType.includes("CLEAR")) return "☀️";
    if (weatherType.includes("PARTLY")) return "⛅";
    if (weatherType.includes("CLOUD")) return "☁️";
    if (weatherType.includes("RAIN") || weatherType.includes("DRIZZLE")) return "🌧️";
    if (weatherType.includes("SNOW") || weatherType.includes("ICE")) return "❄️";
    if (weatherType.includes("STORM") || weatherType.includes("THUNDER")) return "⛈️";
    return "🌤️";
}

export function getWeatherDescription(description, temp) {
    return `${temp}°F · ${description}`;
}

export function isGoodOutdoorWeather(weatherType, temp) {
    const badOutdoorWeather =
      weatherType.includes("RAIN") ||
      weatherType.includes("DRIZZLE") ||
      weatherType.includes("SNOW") ||
      weatherType.includes("ICE") ||
      weatherType.includes("STORM") ||
      weatherType.includes("THUNDER");
    const comfortableTemp = temp >= 50 && temp <= 85;
    return !badOutdoorWeather && comfortableTemp && isDaytime();
}

export function filterSpots(preferences, outdoorOk, currentTime) {
    return spots.filter(spot => {
      if (!isSpotOpenNow(spot, currentTime)) return false;
      if (!outdoorOk && spot.outdoor) return false;
      if (spot.noise !== preferences.noise) return false;
      if (preferences.outlets && !spot.outlets) return false;
      if (preferences.group && !spot.group) return false;
      return true;
    });
}

export function isSpotOpenNow(spot, currentTime) {
    return currentTime >= spot.openHour && currentTime < spot.closeHour;
}

export function getDistanceMiles(startLat, startLng, endLat, endLng) {
    const earthRadiusMiles = 3958.8;
    const latDistance = toRadians(endLat - startLat);
    const lngDistance = toRadians(endLng - startLng);
    const a =
      Math.sin(latDistance / 2) ** 2 +
      Math.cos(toRadians(startLat)) *
      Math.cos(toRadians(endLat)) *
      Math.sin(lngDistance / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return earthRadiusMiles * c;
}

export function getTravelEstimate(startLat, startLng, spotLocation) {
    if (!spotLocation) {
      return {
        distance: "unavailable",
        walkingTime: "unavailable"
      };
    }

    const distanceMiles = getDistanceMiles(startLat, startLng, spotLocation.lat, spotLocation.lng);
    const walkingSpeedMph = 3;
    const routeBuffer = 1.25;
    const minutes = Math.max(1, Math.round((distanceMiles / walkingSpeedMph) * 60 * routeBuffer));
    return {
      distance: `about ${distanceMiles.toFixed(1)} mi away`,
      walkingTime: `${minutes} min walk`
    };
}

export function pickRandom(items) {
    return items[Math.floor(Math.random() * items.length)];
}

export function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

export function toRadians(degrees) {
    return degrees * Math.PI / 180;
}

export function getPrimaryAddressName(address) {
    return address.split(",")[0].toLowerCase();
}

export function getBestGeocodeResult(results, spot) {
    const addressName = getPrimaryAddressName(spot.address);
    return results.find(result => {
      const formattedAddress = result.formatted_address.toLowerCase();
      const componentNames = result.address_components.map(component => component.long_name.toLowerCase());
      return formattedAddress.includes(addressName) || componentNames.includes(addressName);
    }) || results[0];
}

// local storage funcs:
export function getStudySpotVisits() {
    return JSON.parse(localStorage.getItem("studySpotVisits")) || {};
}

export function saveStudySpotVisits(visits) {
    localStorage.setItem("studySpotVisits", JSON.stringify(visits));
}

export function recordStudySpotVisit(spot) {
    const visits = getStudySpotVisits();
    visits[spot.name] = (visits[spot.name] || 0) + 1;
    saveStudySpotVisits(visits);
    return visits[spot.name];
}
