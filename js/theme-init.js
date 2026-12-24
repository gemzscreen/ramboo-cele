// Runs before the page paints, so that the page does not flash the other theme first. Classic script on purpose:
// modules load too late. Day and Night are the choice of the user; Auto is day from sunrise to sunset.
// js/ui/theme.js owns the switch and js/engine/sun.js the sun: keep the storage key and this copy in step (Stage 2 checks).
(function () {
  var theme = null;
  try { theme = window.localStorage.getItem('ramboo-cele.theme'); } catch (e) { /* storage blocked: stay on Auto */ }
  if (theme !== 'day' && theme !== 'night') {
    var R = Math.PI / 180, now = new Date(), zone = '';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* use the clock */ }
    var places = {
      'Asia/Manila': [14.6, 121], 'Asia/Brunei': [4.9, 114.9], 'Asia/Kuching': [1.6, 110.3], 'Asia/Singapore': [1.35, 103.8], 'Asia/Kuala_Lumpur': [3.1, 101.7],
      'Asia/Hong_Kong': [22.3, 114.2], 'Asia/Taipei': [25, 121.5], 'Asia/Tokyo': [35.7, 139.7], 'Asia/Seoul': [37.6, 127], 'Asia/Dubai': [25.2, 55.3],
      'Asia/Qatar': [25.3, 51.5], 'Asia/Riyadh': [24.7, 46.7], 'Asia/Kuwait': [29.4, 48], 'Australia/Sydney': [-33.9, 151.2], 'Australia/Perth': [-31.9, 115.9],
      'Pacific/Auckland': [-36.8, 174.8], 'Europe/London': [51.5, -0.1], 'America/New_York': [40.7, -74], 'America/Toronto': [43.7, -79.4], 'America/Los_Angeles': [34, -118.2],
    };
    var place = places[zone] || [14.6, Math.max(-180, Math.min(180, -now.getTimezoneOffset() / 4))];
    var days = now.getTime() / 86400000 - 10957.5, mean = (357.529 + 0.98560028 * days) * R;
    var along = (280.459 + 0.98564736 * days + 1.915 * Math.sin(mean) + 0.02 * Math.sin(2 * mean)) * R, tilt = 23.439 * R;
    var right = Math.atan2(Math.cos(tilt) * Math.sin(along), Math.cos(along)), dec = Math.asin(Math.sin(tilt) * Math.sin(along));
    var hour = (280.46062 + 360.98564737 * days + place[1]) * R - right, lat = place[0] * R;
    theme = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hour)) / R > -0.833 ? 'day' : 'night';
  }
  document.documentElement.dataset.theme = theme;
})();
