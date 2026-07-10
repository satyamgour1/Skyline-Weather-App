import { SKY_FAMILY } from "./constants";

/** Format a unix timestamp (seconds) to a locale time string, e.g. "6:42 AM" */
export function formatTime(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

/** Format a unix timestamp to a short weekday, e.g. "Mon" */
export function formatWeekday(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
}

/** Format a unix timestamp to hour label, e.g. "3 PM" */
export function formatHour(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return date
    .toLocaleTimeString("en-US", { hour: "numeric", timeZone: "UTC" })
    .replace(" ", "");
}

/** Full readable date, e.g. "Friday, 10 July" */
export function formatFullDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/** Convert wind degrees to a compass direction, e.g. 272 -> "W" */
export function degToCompass(deg) {
  const directions = [
    "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
    "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW",
  ];
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
}

export function capitalize(str = "") {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/** Whether it's currently daytime at the location, based on sunrise/sunset */
export function isDaytime(currentUnix, sunriseUnix, sunsetUnix) {
  return currentUnix >= sunriseUnix && currentUnix < sunsetUnix;
}

/** Resolve the data-sky key used to drive the background gradient */
export function resolveSkyKey(conditionMain, daytime) {
  const family = SKY_FAMILY[conditionMain] || "clear";
  return `${family}-${daytime ? "day" : "night"}`;
}

/** Sun progress from 0 (sunrise) to 1 (sunset), clamped, for the Day Arc */
export function sunProgress(currentUnix, sunriseUnix, sunsetUnix) {
  if (sunsetUnix <= sunriseUnix) return 0;
  const progress = (currentUnix - sunriseUnix) / (sunsetUnix - sunriseUnix);
  return Math.min(1, Math.max(0, progress));
}

/** Convert m/s wind speed to mph */
export function msToMph(ms) {
  return ms * 2.23694;
}

/** Build a short, plain-language tip from current conditions */
export function getLifestyleTip({ tempC, pop = 0, windSpeedMs, conditionMain }) {
  const tips = [];

  if (pop >= 0.4) {
    tips.push("Bring an umbrella — rain is likely later today.");
  } else if (conditionMain === "Thunderstorm") {
    tips.push("Storms are expected — plan to stay indoors this afternoon.");
  }

  if (tempC <= 5) {
    tips.push("Bundle up, it's cold out there.");
  } else if (tempC >= 34) {
    tips.push("Very hot — stay hydrated and limit midday sun.");
  } else if (tempC >= 18 && tempC <= 27 && pop < 0.2) {
    tips.push("Comfortable conditions — a good day to be outside.");
  }

  if (windSpeedMs >= 10) {
    tips.push("Winds are strong — secure loose outdoor items.");
  }

  if (tips.length === 0) {
    tips.push("Conditions look mild — dress in light layers.");
  }

  return tips[0];
}

export function round(value) {
  return Math.round(value);
}

/**
 * Group the 3-hour interval forecast list into daily buckets: min/max temp,
 * a representative icon/description (closest to midday), and max rain
 * probability for the day. Returns up to 5 days, skipping the partial
 * first bucket when there's a fuller day available.
 */
export function aggregateDaily(list, timezoneOffsetSeconds = 0) {
  const byDate = new Map();

  list.forEach((item) => {
    const localDate = new Date((item.dt + timezoneOffsetSeconds) * 1000);
    const dateKey = localDate.toISOString().slice(0, 10);
    const hour = localDate.getUTCHours();

    if (!byDate.has(dateKey)) {
      byDate.set(dateKey, { items: [], min: Infinity, max: -Infinity, pop: 0 });
    }
    const bucket = byDate.get(dateKey);
    bucket.items.push({ ...item, hour });
    bucket.min = Math.min(bucket.min, item.main.temp_min);
    bucket.max = Math.max(bucket.max, item.main.temp_max);
    bucket.pop = Math.max(bucket.pop, item.pop || 0);
  });

  const days = Array.from(byDate.entries()).map(([date, bucket]) => {
    const representative = bucket.items.reduce((closest, current) =>
      Math.abs(current.hour - 13) < Math.abs(closest.hour - 13) ? current : closest
    );
    return {
      date,
      dt: representative.dt,
      min: bucket.min,
      max: bucket.max,
      pop: bucket.pop,
      weather: representative.weather[0],
    };
  });

  return days.slice(0, 5);
}
