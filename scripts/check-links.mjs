#!/usr/bin/env node
import { readFileSync } from 'node:fs';

const csv = readFileSync(new URL('../datasets.csv', import.meta.url), 'utf8');
const urls = [...new Set(csv.match(/https?:\/\/[^\s"',)\]]+/g))].map((u) => u.replace(/[.;]+$/, ''));

// Some sites refuse automated clients. That is not proof the page is gone.
const BLOCKED = new Set([401, 403, 429]);

async function status(url) {
  let last = 'no response';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)', accept: '*/*' },
        signal: AbortSignal.timeout(45000),
      });
      await res.body?.cancel();
      if (res.ok || BLOCKED.has(res.status) || res.status === 404 || res.status === 410) return res.status;
      last = res.status;
    } catch (err) {
      last = err.cause?.code ?? err.name;
    }
    await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
  }
  return last;
}

const dead = [];
const blocked = [];
const queue = [...urls];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      const code = await status(url);
      if (BLOCKED.has(code)) blocked.push(`${code} ${url}`);
      else if (!(code >= 200 && code < 300)) dead.push(`${code} ${url}`);
    }
  }),
);

console.log(`${urls.length} links checked`);
if (blocked.length) console.log(`\nRefused the script, check by hand:\n${blocked.join('\n')}`);
if (dead.length) {
  console.log(`\nDead:\n${dead.join('\n')}`);
  process.exit(1);
}
console.log('No dead links.');
