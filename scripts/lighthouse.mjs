import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { writeFile, mkdir } from 'node:fs/promises';
await mkdir('artifacts', { recursive: true });
const chrome = await launch({ chromePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', chromeFlags: ['--headless', '--no-sandbox'] });
try {
  const result = await lighthouse('http://127.0.0.1:4173/', { port: chrome.port, output: ['html','json'], logLevel: 'error' });
  await writeFile('artifacts/lighthouse-mobile.html', result.report[0]);
  await writeFile('artifacts/lighthouse-mobile.json', result.report[1]);
  console.log(JSON.stringify({ scores: Object.fromEntries(Object.entries(result.lhr.categories).map(([k,v]) => [k, Math.round(v.score*100)])), metrics: Object.fromEntries(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time'].map(k=>[k,result.lhr.audits[k].displayValue])), issues: Object.entries(result.lhr.audits).filter(([,v])=> v.score !== null && v.score < 1).map(([k,v])=>({id:k,score:v.score,description:v.displayValue})) }, null, 2));
} finally { await chrome.kill(); }
