// Filibus and Linéad GTFS, 6 and 8 December 2026. Each pair is a departure
// and arrival in seconds after Paris midnight. Final walks in seconds (IGN).
const routes = [
  { // Chartres D2
    walk: 39.719, trips: [
      [47009, 47400], [52409, 52800], [55109, 55500], [57809, 58200],
    ],
  },
  { // Chartres 5
    walk: 39.719, trips: [
      [36004, 36420], [36964, 37380], [38044, 38460], [39124, 39540],
      [40204, 40620], [41284, 41700], [42244, 42660], [43024, 43440],
      [44104, 44520], [50584, 51000], [51784, 52200], [52744, 53160],
      [53884, 54300], [55024, 55440], [56104, 56520], [57064, 57480],
      [58264, 58680],
    ],
  },
  { // Dreux D
    walk: 178.44, trips: [
      [38520, 39000], [46320, 46800], [52320, 52800], [60120, 60600],
    ],
  },
  { // Dreux 3
    walk: 178.44, trips: [
      [36240, 36720], [37440, 37920], [39240, 39720], [41040, 41520],
      [42840, 43320], [47400, 47880], [52440, 52920], [53100, 53580],
      [55440, 55920], [57240, 57720], [58440, 58980],
    ],
  },
];

export function journeyTimes(index) {
  if (!Number.isInteger(index) || index < 0 || index >= 240) return null;
  const minute = (index < 120 ? 600 : 720) + index;
  const start = minute * 60;
  const durations = routes.map(({ walk, trips }) => {
    let finish = Infinity;
    for (const [departure, arrival] of trips) {
      if (departure >= start && arrival < finish) finish = arrival;
    }
    return finish - start + walk;
  });
  return durations.every(Number.isFinite) ? { minute, durations } : null;
}

function duration(seconds) {
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  return (h ? h + ' h ' : '') + Math.floor(total % 3600 / 60) + ' min ' + total % 60 + ' s';
}

function enable(root) {
  const slider = root.querySelector('input[type=range]');
  const clock = root.querySelector('output');
  const times = root.querySelectorAll('[data-journey]');
  if (!slider || !clock || times.length !== routes.length) return;
  function refresh() {
    const data = journeyTimes(slider.valueAsNumber);
    if (!data) {
      root.hidden = true;
      return;
    }
    const label = Math.floor(data.minute / 60) + ':' + String(data.minute % 60).padStart(2, '0');
    clock.textContent = label;
    slider.setAttribute('aria-valuetext', label);
    times.forEach((time, i) => {
      time.textContent = duration(data.durations[i]);
      time.style.color = data.durations[i] < 900 ? 'var(--color-signal)' : 'inherit';
    });
    root.hidden = false;
  }
  slider.addEventListener('input', refresh);
  refresh();
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-cash-journeys]').forEach(enable);
