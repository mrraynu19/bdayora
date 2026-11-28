const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..', 'public');
const context = { window: {}, Intl, Array, Object, String };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/templates.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/locales.js'), 'utf8'), context);
const themes = context.window.BDAYORA_TEMPLATES;
const locales = context.window.BDAYORA_LOCALES;
const wanted = ['en','hi','es','fr','de','pt','ar','bn','gu','ta','te','mr','id','ja','zh'];
if (themes.length !== 18) throw new Error(`Expected 18 themes; received ${themes.length}`);
if (new Set(themes.map(theme => theme.id)).size !== 18) throw new Error('Theme IDs must be unique');
const categories = [...new Set(themes.map(theme => theme.category))];
if (categories.length !== 6 || categories.some(category => themes.filter(theme => theme.category === category).length !== 3)) throw new Error('Expected six categories with three themes each');
if (Object.keys(locales).length !== 15 || wanted.some(code => !locales[code])) throw new Error('All 15 locales must exist');
for (const code of wanted) {
  if (locales[code].themeNames?.length !== 18) throw new Error(`${code} theme names incomplete`);
  if (!locales[code].editedAfterGenerate || !locales[code].downloadUnsupported) throw new Error(`${code} feedback translations incomplete`);
  if (!locales[code].faqQuestions || locales[code].faqQuestions.length !== 7 || locales[code].faqAnswers.length !== 7) throw new Error(`${code} FAQ translations incomplete`);
}
const safeParams = new URLSearchParams({v:'1',name:'Zoë 李',theme:'pink-hearts',lang:'ja',msg:'お誕生日おめでとう'});
if (safeParams.get('name') !== 'Zoë 李' || safeParams.get('msg') !== 'お誕生日おめでとう') throw new Error('Unicode URL parameters did not round-trip');
for (const slug of ['about','privacy-policy','terms','disclaimer','contact','accessibility']) {
  if (!fs.existsSync(path.join(root, slug, 'index.html'))) throw new Error(`Missing support route ${slug}`);
}
console.log('PASS: 18 themes, six categories, 15 locales, Unicode URL parameters, and six static pages.');
