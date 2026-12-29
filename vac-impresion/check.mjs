import assert from 'node:assert/strict';
import {readFileSync, statSync, readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const dir = fileURLToPath(new URL('./dist/',import.meta.url));
const read = file => readFileSync(path.join(dir, file), 'utf8');
const routes = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
assert(routes.length >= 9 && routes.length===new Set(routes.map(url=>url.href)).size);
const {origin} = routes[0];
assert(read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'));
const incoming = new Set();
const titles = new Set();
for (const route of routes) {
  const html = read(route.pathname+'index.html');
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(html.includes('rel="canonical" href="'+route.href+'"'));
  assert(html.includes('id="contacto"') && html.includes('tel:+526474040838'));
  assert(html.includes('name="description"') && html.includes('name="robots" content="index,follow'));
  const title = html.match(/<title>(.+)<\/title>/)[1];
  assert(title.includes('VAC Lonas') && !titles.has(title));
  titles.add(title);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1])['@graph'];
  assert(graph.some(e=>e['@type']==='LocalBusiness' && e.telephone==='+526474040838'));
  for (const [_,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(ref,route);
    if(url.origin!==origin) continue;
    const file = url.pathname.endsWith('/') ? url.pathname+'index.html' : url.pathname;
    const stats = statSync(path.join(dir,file));
    if (/\.(jpg|webp|png)$/.test(file)) assert(stats.size < 200*1024,file);
    if(url.hash) assert(read(file).includes('id="'+url.hash.slice(1)+'"'),ref);
    if(url.pathname!==route.pathname) incoming.add(url.pathname);
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert(/alt="[^"]+"/.test(img));
}
for(const route of routes) assert(incoming.has(route.pathname),route.pathname);
assert.equal(readdirSync(dir,{recursive:true}).filter(f=>f.endsWith('index.html')).length, routes.length);
console.log('OK · '+routes.length+' páginas, enlaces, metadatos, fotos, mapa del sitio y datos del negocio.');
