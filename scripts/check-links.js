// Checks that event links open. Run: node scripts/check-links.js [base-events.json]
// With a base file, only links that are new or changed since the base are checked (used on pull requests).
const fs = require('fs');
const events = JSON.parse(fs.readFileSync('events.json', 'utf8'));
let old = new Set();
if (process.argv[2] && fs.existsSync(process.argv[2])) {
  try { old = new Set(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).map(e => e.link)); } catch (e) {}
}
const links = [...new Set(events.map(e => e.link).filter(l => l && !old.has(l)))];
if (!links.length) { console.log('No new links to check.'); process.exit(0); }

async function check(url) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(url, { redirect: 'follow', signal: ctrl.signal, headers: { 'user-agent': 'Mozilla/5.0 (link check for neurips26-events)' } });
    return r.status;
  } catch (e) { return 'unreachable (' + (e.cause && e.cause.code || e.name) + ')'; }
  finally { clearTimeout(t); }
}

(async () => {
  const broken = [];
  for (const url of links) {
    const st = await check(url);
    // 404/410 or no response means the page does not exist. Some sites block bots (403/429); those count as OK.
    const bad = typeof st !== 'number' || st === 404 || st === 410;
    console.log(`${bad ? 'BROKEN' : 'ok    '} ${st}  ${url}`);
    if (bad) broken.push(url);
  }
  if (broken.length) { console.error(`\n${broken.length} link(s) do not open. Fix or replace them.`); process.exit(1); }
  console.log(`\nAll ${links.length} link(s) open.`);
})();
