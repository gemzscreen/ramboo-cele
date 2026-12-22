// The greeting and clock above the setup screen, from the device's own time.
const REFRESH_MS = 15000;

export const greetingFor = (hour) => (hour < 5 ? 'Good evening' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening');

export function mountGreeting(el, win) {
  const paint = () => {
    const now = new win.Date();
    const day = now.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric' });
    const time = now.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' });
    el.textContent = `${greetingFor(now.getHours())}. ${day}, ${time}`;
  };
  paint();
  const timer = win.setInterval(paint, REFRESH_MS);
  return { paint, stop: () => win.clearInterval(timer) };
}
