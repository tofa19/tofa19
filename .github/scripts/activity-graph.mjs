// Draws an animated contribution-activity graph (light + dark) from the GitHub GraphQL API.
// Env: GITHUB_TOKEN, USERNAME. Optional: DAYS (default 31), OUT_DIR (default "generated"), SAMPLE=1 for fake data.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DAYS = Number(process.env.DAYS || 31);
const OUT = process.env.OUT_DIR || 'generated';
const USER = process.env.USERNAME;

async function fetchDays() {
  if (process.env.SAMPLE) {
    const today = new Date();
    return Array.from({ length: DAYS }, (_, i) => {
      const d = new Date(today); d.setDate(today.getDate() - (DAYS - 1 - i));
      return { date: d.toISOString().slice(0, 10), count: Math.max(0, Math.round(6 + 5 * Math.sin(i / 3) + (i * 7919 % 9) - 4)) };
    });
  }
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: USER } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`GitHub API error: ${JSON.stringify(json.errors || json)}`);
  const days = json.data.user.contributionsCollection.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays)
    .map((d) => ({ date: d.date, count: d.contributionCount }));
  return days.slice(-DAYS);
}

const THEMES = {
  dark: { bg: '#0a0e1a', grid: '#1e293b', text: '#e5e7eb', muted: '#94a3b8', head: '#ffffff', a: '#22d3ee', b: '#8b5cf6', c: '#f472b6', dot: '#ffffff', area: 0.35 },
  light: { bg: '#ffffff', grid: '#e2e8f0', text: '#1e293b', muted: '#64748b', head: '#0f172a', a: '#0891b2', b: '#7c3aed', c: '#db2777', dot: '#0f172a', area: 0.22 },
};
const SANS = `'Segoe UI', Inter, system-ui, -apple-system, Helvetica, Arial, sans-serif`;
const MONO = `'JetBrains Mono', Consolas, Menlo, 'Courier New', monospace`;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const label = (iso) => { const [, m, d] = iso.split('-'); return `${MONTHS[+m - 1]} ${+d}`; };

// Catmull-Rom spline → cubic Bézier path, so the line is smooth.
function smooth(pts, floor) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, Math.min(floor, p1[1] + (p2[1] - p0[1]) / 6)];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, Math.min(floor, p2[1] - (p3[1] - p1[1]) / 6)];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function render(days, T) {
  const W = 1200, H = 360, L = 70, R = 40, TOP = 110, BOT = 300;
  const counts = days.map((d) => d.count);
  const total = counts.reduce((a, b) => a + b, 0);
  const max = Math.max(...counts);
  const best = days[counts.indexOf(max)];
  const yMax = Math.max(4, Math.ceil((max * 1.3) / 4) * 4);
  const x = (i) => L + (i * (W - L - R)) / (days.length - 1);
  const y = (v) => BOT - (v / yMax) * (BOT - TOP);
  const pts = days.map((d, i) => [x(i), y(d.count)]);
  const line = smooth(pts, BOT);
  const area = `${line} L${x(days.length - 1)} ${BOT} L${L} ${BOT} Z`;
  const draw = 2.4;

  const gridLines = [0, 1, 2, 3, 4].map((k) => {
    const v = (yMax / 4) * k, yy = y(v);
    return `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="${T.grid}" stroke-dasharray="${k ? '4 6' : '0'}"/>
      <text x="${L - 14}" y="${yy + 4}" text-anchor="end" class="mono" font-size="11" fill="${T.muted}">${v}</text>`;
  }).join('\n');
  const xLabels = days.map((d, i) => (i % 5 === 0 || i === days.length - 1)
    ? `<text x="${x(i)}" y="${BOT + 26}" text-anchor="middle" class="mono" font-size="11" fill="${T.muted}">${label(d.date)}</text>` : '').join('');
  const dots = pts.map(([px, py], i) => {
    const b = ((i / (pts.length - 1)) * draw + 0.3).toFixed(2);
    const hi = days[i] === best;
    return `<circle cx="${px}" cy="${py}" r="0" fill="${T.bg}" stroke="${hi ? T.c : T.b}" stroke-width="2.5">
      <animate attributeName="r" values="0;${hi ? 7 : 5};${hi ? 6 : 4}" keyTimes="0;.6;1" dur=".45s" begin="${b}s" fill="freeze"/></circle>`;
  }).join('\n');
  const bi = counts.indexOf(max), [bx, by] = pts[bi];
  const tipW = 132, tipX = Math.min(Math.max(bx - tipW / 2, L), W - R - tipW);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">
<defs>
  <linearGradient id="stroke" x1="${L}" x2="${W - R}" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${T.a}"/><stop offset=".6" stop-color="${T.b}"/><stop offset="1" stop-color="${T.c}"/></linearGradient>
  <linearGradient id="fill" x1="0" x2="0" y1="${TOP}" y2="${BOT}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${T.b}" stop-opacity="${T.area}"/><stop offset="1" stop-color="${T.b}" stop-opacity="0"/></linearGradient>
  <linearGradient id="border" x1="0" y1="0" x2="${W}" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${T.a}"/><stop offset=".5" stop-color="${T.b}"/><stop offset="1" stop-color="${T.c}"/></linearGradient>
  <clipPath id="reveal"><rect x="${L}" y="0" height="${H}" width="0"><animate attributeName="width" values="0;${W - L - R + 10}" dur="${draw}s" begin=".3s" fill="freeze" calcMode="spline" keySplines=".4 0 .2 1"/></rect></clipPath>
  <filter id="glow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<style>text{font-family:${SANS}} .mono{font-family:${MONO}}</style>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="21.5" fill="${T.bg}" stroke="url(#border)" stroke-opacity=".7" stroke-width="1.5"/>
<text x="${L - 30}" y="48" font-size="22" font-weight="800" fill="${T.head}">Contribution activity</text>
<text x="${L - 30}" y="72" class="mono" font-size="12" fill="${T.muted}">last ${days.length} days · updated daily</text>
<text x="${W - R}" y="48" text-anchor="end" font-size="26" font-weight="800" fill="${T.a}">${total}</text>
<text x="${W - R}" y="72" text-anchor="end" class="mono" font-size="12" fill="${T.muted}">contributions</text>
${gridLines}
${xLabels}
<g clip-path="url(#reveal)">
  <path d="${area}" fill="url(#fill)"/>
  <path d="${line}" stroke="url(#stroke)" stroke-width="3.5" stroke-linecap="round" filter="url(#glow)"/>
</g>
${dots}
${max > 0 ? `<g opacity="0"><animate attributeName="opacity" values="0;1" dur=".4s" begin="${(draw + 0.5).toFixed(1)}s" fill="freeze"/>
  <rect x="${tipX}" y="${by - 50}" width="${tipW}" height="30" rx="8" fill="${T.c}" fill-opacity=".14" stroke="${T.c}" stroke-opacity=".6"/>
  <text x="${tipX + tipW / 2}" y="${by - 30}" text-anchor="middle" class="mono" font-size="11.5" font-weight="700" fill="${T.c}">best: ${max} · ${label(best.date)}</text>
</g>` : ''}
<circle r="5" fill="${T.dot}" filter="url(#glow)" opacity="0">
  <animate attributeName="opacity" values="0;1" dur=".3s" begin="${(draw + 0.4).toFixed(1)}s" fill="freeze"/>
  <animateMotion path="${line}" dur="6s" begin="${(draw + 0.4).toFixed(1)}s" repeatCount="indefinite"/>
</circle>
</svg>
`;
}

const days = await fetchDays();
mkdirSync(OUT, { recursive: true });
for (const [name, T] of Object.entries(THEMES)) writeFileSync(join(OUT, `activity-${name}.svg`), render(days, T));
console.log(`Wrote activity graph for ${days.length} days to ${OUT}/`);
