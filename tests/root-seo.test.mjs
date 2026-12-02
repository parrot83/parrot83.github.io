import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8'),base='https://parrot83.github.io/',app='https://parrot83.github.io/eojjeoda-tools/',html=read('index.html');
assert(html.includes('<meta name="naver-site-verification" content="d4da6df4b5b1987cb566241051e031054610700e">'));
assert.equal(read('naver01f7871ad29bd99e41608d8214f925f6.html').trim(),'naver-site-verification: naver01f7871ad29bd99e41608d8214f925f6.html');
assert(html.includes('rel="canonical" href="'+base+'"'));assert(html.includes(app+'assets/js/analytics.mjs?v=1.11'));assert(html.includes(app+'assets/css/common.css?v=1.11'));assert(html.includes('data-analytics-settings'));assert(html.includes('data-analytics-state'));
const links=[...html.matchAll(/href="([^"]+\/calculators\/[^"]+)"/g)].map(x=>x[1]);assert.equal(links.length,9);assert.equal(new Set(links).size,links.length);
const locs=s=>[...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
assert.match(read('sitemap.xml'),/<sitemapindex /);assert.deepEqual(locs(read('sitemap.xml')),[base+'sitemap-root.xml',app+'sitemap.xml']);assert.deepEqual(locs(read('sitemap-root.xml')),[base]);assert(read('robots.txt').includes('Sitemap: '+base+'sitemap.xml'));assert(!/Disallow:\s*\//.test(read('robots.txt')));console.log('Root GA4 wiring, navigation, Naver verification and sitemap index passed');
