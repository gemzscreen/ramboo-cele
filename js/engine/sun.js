// Is the sun up? From the clock and the time zone of the device alone: no location is asked for and nothing is sent.
// js/theme-init.js holds a copy, because it must run before any module loads; Stage 2 checks that the two agree.
const RAD = Math.PI / 180;

// A place for each time zone where many Filipino engineers live or work: latitude, longitude.
export const PLACES = {
  'Asia/Manila': [14.6, 121], 'Asia/Brunei': [4.9, 114.9], 'Asia/Kuching': [1.6, 110.3], 'Asia/Singapore': [1.35, 103.8], 'Asia/Kuala_Lumpur': [3.1, 101.7],
  'Asia/Hong_Kong': [22.3, 114.2], 'Asia/Taipei': [25, 121.5], 'Asia/Tokyo': [35.7, 139.7], 'Asia/Seoul': [37.6, 127], 'Asia/Dubai': [25.2, 55.3],
  'Asia/Qatar': [25.3, 51.5], 'Asia/Riyadh': [24.7, 46.7], 'Asia/Kuwait': [29.4, 48], 'Australia/Sydney': [-33.9, 151.2], 'Australia/Perth': [-31.9, 115.9],
  'Pacific/Auckland': [-36.8, 174.8], 'Europe/London': [51.5, -0.1], 'America/New_York': [40.7, -74], 'America/Toronto': [43.7, -79.4], 'America/Los_Angeles': [34, -118.2],
};

// Elsewhere: the longitude that the clock suggests, at the latitude of the Philippines.
export function placeOf(zone, offsetMinutes) {
  return PLACES[zone] || [14.6, Math.max(-180, Math.min(180, -offsetMinutes / 4))];
}

// Height of the sun over the horizon, in degrees, within about half a degree.
export function sunHeight(ms, [lat, lon]) {
  const days = ms / 86400000 - 10957.5; // from noon UTC on 1 January 2000
  const mean = (357.529 + 0.98560028 * days) * RAD;
  const along = (280.459 + 0.98564736 * days + 1.915 * Math.sin(mean) + 0.02 * Math.sin(2 * mean)) * RAD;
  const tilt = 23.439 * RAD;
  const right = Math.atan2(Math.cos(tilt) * Math.sin(along), Math.cos(along));
  const dec = Math.asin(Math.sin(tilt) * Math.sin(along));
  const hour = (280.46062 + 360.98564737 * days + lon) * RAD - right;
  return Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(hour)) / RAD;
}
// Sunrise and sunset are counted when the upper edge of the sun is on the horizon.
export const sunIsUp = (ms, place) => sunHeight(ms, place) > -0.833;

// The next sunrise or sunset within a day, to the minute; null near the poles.
export function nextChange(ms, place) {
  const now = sunIsUp(ms, place);
  for (let m = 10; m <= 1440; m += 10) if (sunIsUp(ms + m * 60000, place) !== now) {
    for (let k = m - 9; k <= m; k++) if (sunIsUp(ms + k * 60000, place) !== now) return ms + k * 60000;
  }
  return null;
}
export function placeHere(date = new Date()) {
  let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* use the clock */ }
  return placeOf(zone, date.getTimezoneOffset());
}
