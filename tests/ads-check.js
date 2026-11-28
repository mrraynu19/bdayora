const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const pub = path.join(root, 'public');
const home = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const configSource = fs.readFileSync(path.join(pub, 'assets/js/ads-config.js'), 'utf8');
const headers = fs.readFileSync(path.join(pub, '_headers'), 'utf8');

const gateMatch = home.match(/<script id="bdayora-ads-gate">([\s\S]*?)<\/script>/);
if (!gateMatch) throw new Error('Missing synchronous ad-mode preflight');
const gate = gateMatch[1];
if (home.indexOf(gateMatch[0]) > home.indexOf('<script src="/assets/js/app.js"')) throw new Error('Ad gate must run before app scripts');
const hash = crypto.createHash('sha256').update(gate).digest('base64');
if (!headers.includes(`'sha256-${hash}'`)) throw new Error('CSP does not authorize only the exact ad preflight');

function runGate(search) {
  const appended = [];
  const document = {
    head: { append(node) { appended.push(node); } },
    createElement(tag) { return { tag, id: '', src: '', async: false }; }
  };
  const window = {};
  vm.runInNewContext(gate, { window, document, location: { search }, URLSearchParams });
  return { window, appended };
}
const homepage = runGate('');
if (homepage.appended.length !== 1 || homepage.appended[0].src !== '/assets/js/ads-config.js') throw new Error('Generator homepage must load the local configuration exactly once');
homepage.window.BDAYORA_LOAD_GENERATOR_ADS();
if (homepage.appended.length !== 1) throw new Error('Repeated initialization duplicated the configuration request');
for (const key of ['name', 'theme', 'msg', 'lang', 'v']) {
  const result = runGate(`?${key}=test`);
  if (result.appended.length !== 0) throw new Error(`Greeting parameter ${key} must suppress the ad module`);
  result.window.BDAYORA_LOAD_GENERATOR_ADS();
  if (result.appended.length !== 0) throw new Error(`Greeting parameter ${key} must suppress later ad loading too`);
}
const malformedGreeting = runGate('?name=');
if (malformedGreeting.appended.length !== 0) throw new Error('Malformed greeting intent must fail closed');
const trackingQuery = runGate('?utm_source=example');
if (trackingQuery.appended.length !== 1) throw new Error('Non-greeting query parameters should not suppress generator ads');

const exact = [
  'https://bicea.org/14/bd0945746a2dc8bb09e6fa41052b622f',
  'https://bicea.org/21/ea2bd906f0da842ca4051e927a7df025',
  'https://arwf.org/4/392d6e7417fafb405c335a0997e16d2b',
  'https://afders.org/1/5a11095fbf2086a461b3a3a33b30121d'
];
for (const url of exact) {
  if (!configSource.includes(url)) throw new Error(`Missing exact supplied endpoint: ${url}`);
  if (configSource.split(url).length !== 2) throw new Error(`Unexpected duplicate endpoint entry: ${url}`);
}
for (const key of ['nativeBannerEnabled', 'socialBarEnabled', 'smartlinkEnabled', 'popunderEnabled']) {
  if (!new RegExp(`${key}: (true|false)`).test(configSource)) throw new Error(`Missing configuration switch ${key}`);
}
if (!/nativeBannerEnabled: true/.test(configSource) || !/smartlinkEnabled: true/.test(configSource)) throw new Error('Native Banner and Smartlink must be enabled by default');
if (!/socialBarEnabled: false/.test(configSource) || !/popunderEnabled: false/.test(configSource)) throw new Error('Social Bar and Popunder must remain opt-in by default');
if (!configSource.includes("setAttribute('data-cfasync', 'false')") || !configSource.includes("setAttribute('fetchpriority', options.fetchPriority)")) throw new Error('Required publisher script attributes are missing');
if (!configSource.includes("link.rel = 'sponsored noopener noreferrer'") || !configSource.includes("link.target = '_blank'")) throw new Error('Smartlink safety and new-tab attributes are missing');
if (configSource.includes('innerHTML')) throw new Error('Ad markup must use safe DOM creation, not innerHTML');
if (!configSource.includes("builder.insertAdjacentElement('afterend', slot)")) throw new Error('Native Banner must be located below the generator form/result');
if (!configSource.includes("themes.insertAdjacentElement('afterend', section)")) throw new Error('Smartlink must be placed after the theme showcase');

const vendorHosts = ['bicea.org', 'afders.org', 'arwf.org', 'cloudvideosa.com'];
for (const file of fs.readdirSync(path.join(pub))) {
  const routeFile = path.join(pub, file, 'index.html');
  if (!fs.existsSync(routeFile)) continue;
  const text = fs.readFileSync(routeFile, 'utf8');
  if (vendorHosts.some(host => text.includes(host))) throw new Error(`Support page must contain no ad vendor resources: ${file}`);
}
console.log('PASS: greeting-mode ad gate, CSP hash, exact ad endpoints, switches, placements, and ad-free support pages.');
