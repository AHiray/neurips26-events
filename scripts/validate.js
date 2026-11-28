// Checks events.json before a pull request is merged. Run: node scripts/validate.js
const fs = require('fs');
const CITIES = ['Sydney', 'Atlanta', 'Paris'];
const TAGS = ['Official', 'Happy Hour', 'Dinner', 'Lunch', 'Breakfast', 'Reception', 'Networking', 'Fireside', 'Workshop', 'Active', 'Booth'];
const SOURCES = ['E', 'G', 'L', 'U', 'C'];
const KEYS = ['city', 'day', 'start', 'end', 'title', 'host', 'venue', 'link', 'tags', 'sources', 'note'];
const time = /^([01]\d|2[0-3]):[0-5]\d$|^24:00$/;

let data;
try { data = JSON.parse(fs.readFileSync('events.json', 'utf8')); }
catch (e) { console.error('events.json is not valid JSON: ' + e.message); process.exit(1); }
if (!Array.isArray(data)) { console.error('events.json must be a list of events'); process.exit(1); }

const errors = [];
const seen = new Set();
data.forEach((e, i) => {
  const at = `Event ${i + 1} (${e && e.title ? e.title : 'no title'})`;
  for (const k of KEYS) if (!(k in e)) errors.push(`${at}: missing "${k}"`);
  for (const k of Object.keys(e)) if (!KEYS.includes(k)) errors.push(`${at}: unknown field "${k}"`);
  if (!CITIES.includes(e.city)) errors.push(`${at}: city must be one of ${CITIES.join(', ')}`);
  if (!(e.day === 'TBD' || /^(0[1-9]|[12]\d|3[01])$/.test(e.day))) errors.push(`${at}: day must be two digits like "08", or "TBD"`);
  if (e.start && !time.test(e.start)) errors.push(`${at}: start must be HH:MM (24-hour) or ""`);
  if (e.end && !time.test(e.end)) errors.push(`${at}: end must be HH:MM (24-hour) or ""`);
  if (e.end && !e.start) errors.push(`${at}: end is set but start is empty`);
  if (!e.title || typeof e.title !== 'string') errors.push(`${at}: title is required`);
  if (e.link && !/^https:\/\//.test(e.link)) errors.push(`${at}: link must start with https://`);
  if (!Array.isArray(e.tags) || !e.tags.length || e.tags.some(t => !TAGS.includes(t))) errors.push(`${at}: tags must be a non-empty list from ${TAGS.join(', ')}`);
  if (!Array.isArray(e.sources) || !e.sources.length || e.sources.some(s => !SOURCES.includes(s))) errors.push(`${at}: sources must be a non-empty list from ${SOURCES.join(', ')}`);
  const key = [e.city, e.day, (e.title || '').toLowerCase().trim()].join('|');
  if (seen.has(key)) errors.push(`${at}: duplicate of another event with the same city, day and title`);
  seen.add(key);
});

if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s) found.`); process.exit(1); }
console.log(`events.json looks good: ${data.length} events.`);
