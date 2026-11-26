// Short links with a click count: GET /go/<code> → 302 to the destination in worker/go-links.json.
//
// One code per printed item and placement (a book page, a brochure, a business card), named
// <item>-<edition>-<placement>, for example lcr-en1-author. Add a line to go-links.json to add a code.
// A printed code is never deleted or renamed; only its destination may change. Unknown codes go to the home page.
//
// What is recorded per click, as one empty object in the R2 bucket bound as GATED_FILES, under go-log/:
//   key   go-log/<code>/<YYYY-MM-DD>/<time ms>-<random>
//   meta  c = country (Cloudflare's two-letter guess), d = m (mobile) | d (desktop) | b (bot or link preview)
// No IP address, no cookie, no user agent string, no script on any page.
//
// Report: GET /api/go-report emails a summary to CONTACT_TO (default sales@nextgenergy.ai) and shows nothing but
// "sent" in the browser, so the numbers are visible only in the company mailbox. At most one report every 10 minutes.

import LINKS from './go-links.json';
import { sendMail } from './mail.js';

const CODE_RE = /^\/go\/([a-z0-9][a-z0-9-]{0,39})\/?$/;
const BOT_RE = /bot|crawl|spider|preview|slurp|facebookexternalhit|whatsapp|telegram|slack|discord|curl|wget|python|headless|monitor|scan/i;
const MOBILE_RE = /mobile|iphone|ipad|android|micromessenger/i;
const NO_STORE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' };
const REPORT_GAP_MS = 10 * 60 * 1000;
const MAX_LIST = 50000;

export function isGoPath(pathname) { return pathname === '/go' || pathname.startsWith('/go/'); }

export function go(request, env, ctx) {
  const url = new URL(request.url);
  const m = CODE_RE.exec(url.pathname);
  const link = m && Object.prototype.hasOwnProperty.call(LINKS, m[1]) ? LINKS[m[1]] : null;
  if (!link) return new Response(null, { status: 302, headers: { Location: '/', ...NO_STORE } });
  if (request.method === 'GET' && env.GATED_FILES) {
    const ua = request.headers.get('User-Agent') || '';
    const d = !ua || BOT_RE.test(ua) ? 'b' : MOBILE_RE.test(ua) ? 'm' : 'd';
    const c = /^[A-Z]{2}$/.test((request.cf && request.cf.country) || '') ? request.cf.country : 'XX';
    const now = new Date();
    const key = `go-log/${m[1]}/${now.toISOString().slice(0, 10)}/${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`;
    const write = env.GATED_FILES.put(key, '', { customMetadata: { c, d } }).catch(() => {});
    if (ctx && ctx.waitUntil) ctx.waitUntil(write);
  }
  return new Response(null, { status: 302, headers: { Location: link.to, ...NO_STORE } });
}

async function tally(env) {
  const rows = {}; let cursor; let seen = 0; let truncated = false;
  do {
    const page = await env.GATED_FILES.list({ prefix: 'go-log/', cursor, limit: 1000, include: ['customMetadata'] });
    for (const o of page.objects) {
      const p = o.key.split('/');
      if (p.length !== 4 || p[1].startsWith('_')) continue;
      const [, code, day] = p; const md = o.customMetadata || {};
      const r = rows[code] || (rows[code] = { people: 0, bots: 0, mobile: 0, days: {}, countries: {} });
      if (md.d === 'b') { r.bots += 1; continue; }
      r.people += 1; if (md.d === 'm') r.mobile += 1;
      r.days[day] = (r.days[day] || 0) + 1;
      const c = md.c || 'XX'; r.countries[c] = (r.countries[c] || 0) + 1;
    }
    seen += page.objects.length;
    cursor = page.truncated ? page.cursor : undefined;
    if (seen >= MAX_LIST) { truncated = !!cursor; break; }
  } while (cursor);
  return { rows, truncated };
}

function reportText({ rows, truncated }, now) {
  const out = [`Short-link clicks at nextgenergy.ai/go, as of ${now.toISOString().slice(0, 16).replace('T', ' ')} UTC`, ''];
  const codes = [...new Set([...Object.keys(LINKS), ...Object.keys(rows)])].sort();
  const since = new Date(now.getTime() - 29 * 86400000).toISOString().slice(0, 10);
  for (const code of codes) {
    const r = rows[code] || { people: 0, bots: 0, mobile: 0, days: {}, countries: {} };
    const last30 = Object.entries(r.days).filter(([d]) => d >= since).reduce((s, [, n]) => s + n, 0);
    out.push(`${code}${LINKS[code] ? '' : '  (code no longer in go-links.json)'}`);
    if (LINKS[code]) out.push(`  to: ${LINKS[code].to}`, `  what: ${LINKS[code].note || ''}`);
    out.push(`  clicks: ${r.people} in total, ${last30} in the last 30 days, ${r.mobile} from phones; ${r.bots} more from bots and link previews (not counted)`);
    const top = Object.entries(r.countries).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([c, n]) => `${c} ${n}`).join(', ');
    if (top) out.push(`  countries: ${top}`);
    const days = Object.entries(r.days).sort().slice(-14).map(([d, n]) => `${d.slice(5)}: ${n}`).join('  ');
    if (days) out.push(`  last days with clicks: ${days}`);
    out.push('');
  }
  if (truncated) out.push(`Only the first ${MAX_LIST} records were read; the totals above are incomplete.`);
  return out.join('\n');
}

export async function goReport(request, env) {
  const say = (status, text) => new Response(text + '\n', { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...NO_STORE } });
  if (request.method !== 'GET') return say(405, 'Open this address in a browser.');
  // DEV_SKIP_MAIL exists only in a local .dev.vars (wrangler dev rewrites the host to the route's, so the host cannot tell).
  // With it, the report is printed instead of mailed. Never set it on the deployed Worker.
  const local = env.DEV_SKIP_MAIL === '1';
  if (!env.GATED_FILES || (!local && (!env.GMAIL_USER || !env.GMAIL_APP_PASSWORD))) return say(503, 'Report is not configured.');
  const now = new Date();
  const mark = await env.GATED_FILES.head('go-log/_last-report');
  if (mark && now.getTime() - mark.uploaded.getTime() < REPORT_GAP_MS) return say(429, 'A report was sent a few minutes ago. Check the mailbox, or try again in ten minutes.');
  await env.GATED_FILES.put('go-log/_last-report', '');
  const text = reportText(await tally(env), now);
  if (local) return say(200, text);
  try {
    await sendMail(env, { to: env.CONTACT_TO || 'sales@nextgenergy.ai', subject: `[nextgenergy.ai] Short-link clicks, ${now.toISOString().slice(0, 10)}`, text });
    return say(200, 'Report sent to the company mailbox.');
  } catch { return say(502, 'The report could not be sent. Try again later.'); }
}
