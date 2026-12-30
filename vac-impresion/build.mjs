import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const source = name => readFileSync(path.join(root, 'content', name + '.html'), 'utf8').trim();
const target = file => path.join(root, 'dist', file);
const option = process.argv.indexOf('--origin');
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'vac-lonas.vercel.app';
const origin = new URL((option > -1 && process.argv[option + 1]) || process.env.SITE_ORIGIN || 'https://' + host).origin;
if (!origin.startsWith('https://')) throw Error('El origen público debe usar HTTPS');
const home = source('home');
const map = home.match(/href="(https:\/\/www.google.com\/maps\/place\/[^"]+)"/)[1];
const services = [
  {
    id:'lonas', name:'Lonas', slug:'impresion-de-lonas-en-huatabampo',
    heading:'Impresión de lonas en Huatabampo',
    description:'Impresión de lonas en Huatabampo, Sonora, para eventos y negocios. Calcula los metros cuadrados, elige acabados y cotiza con VAC Lonas por WhatsApp.',
    summary:'Cotiza una lona para tu fachada, promoción o evento. Comparte las medidas y la cantidad de piezas, o envíanos una foto si todavía no sabes el tamaño.',
    photos:[['lonas.jpg','Impresión de lonas en Huatabampo para una fiesta con temática de granja'],['lona-mate.jpg','Impresión de imágenes de frutas en lona mate'],['impresora.jpg','Lona publicitaria en el equipo de impresión de VAC']]
  },
  {
    id:'vinil', name:'Vinil', slug:'impresion-en-vinil-en-huatabampo',
    heading:'Impresión en vinil en Huatabampo',
    description:'Elige vinil impreso, de corte o microperforado para ventanas, calcomanías y escaparates en Huatabampo. Cotiza por WhatsApp con VAC Lonas, Sonora.',
    summary:'Para elegir el vinil, cuéntanos sobre qué superficie va el diseño y si quieres que deje pasar luz. Podemos partir de las medidas o de una foto.',
    photos:[['vinil.jpg','Calcomanías en vinil para vehículos'],['microperforado.webp','Menú en los cristales de una nevería'],['senalizacion.jpg','Señalización de seguridad impresa en el taller']]
  },
  {
    id:'rotulacion', name:'Rotulación', slug:'rotulacion-en-huatabampo',
    heading:'Rotulación en Huatabampo',
    description:'Rotulación en Huatabampo para fachadas, vitrinas y vehículos. Revisa qué medir, prepara las fotos del espacio y solicita una cotización a VAC Lonas.',
    summary:'Si quieres identificar tu local o vehículo, comienza con una foto de frente. Marca el espacio del rótulo e indica desde dónde necesitan leerlo tus clientes.',
    photos:[['rotulacion.jpg','Rótulo de servicios en la fachada de un autolavado'],['microperforado.webp','Rotulación de un escaparate con un menú'],['vinil.jpg','Gráficos de vinil de corte para vehículos']]
  },
  {
    id:'luminosos', file:'anuncios', name:'Anuncios luminosos', slug:'anuncios-luminosos-en-huatabampo',
    heading:'Anuncios luminosos en Huatabampo',
    description:'Cotiza anuncios luminosos en Huatabampo para identificar tu negocio de día y de noche. Consulta ejemplos de fachadas y logotipos iluminados de VAC Lonas.',
    summary:'Para que tus clientes te ubiquen de noche, define qué quieres destacar en tu fachada. Envía una foto de día y otra al anochecer para cotizar el anuncio.',
    photos:[['luminosos.jpg','Identidad iluminada de una clínica dental'],['logos.jpg','Emblema luminoso en rojo y azul'],['fachada.jpg','Anuncio luminoso sobre la entrada del Instituto Lacima']]
  },
  {
    id:'letras', name:'Letras 3D', slug:'letras-3d-en-huatabampo',
    heading:'Letras 3D en Huatabampo',
    description:'Letras 3D en Huatabampo, Sonora, para negocios y casas. Compara acrílico y aluminio, mide el muro y cotiza números, letras y logotipos con VAC Lonas.',
    summary:'Cotiza el nombre de tu local, el número de tu casa o un logotipo en relieve. Indica el texto, el ancho disponible y si prefieres aluminio o acrílico.',
    photos:[['letras.jpg','Número de casa en relieve sobre un muro'],['numeros.jpg','Tres cifras en vertical en una entrada'],['fachada.jpg','Letras con iluminación en una fachada']]
  }
];
const pages = [
 {slug:'',heading:'Impresión de lonas en Huatabampo',title:'VAC Lonas | Impresión de lonas en Huatabampo, Sonora · Vinil, rotulación, anuncios luminosos y letras 3D',description:'Cotiza lonas en Huatabampo, Sonora. En VAC Lonas imprimimos lonas y vinil para negocios y eventos. Elige medidas y solicita tu precio por WhatsApp.'},
 ...services,
 {slug:'nosotros',heading:'Sobre VAC Lonas',description:'Conoce el taller de VAC Impresión y Diseño en Huatabampo, sus proyectos de impresión de lonas, sus datos de contacto y el horario para visitar el local.'},
 {slug:'privacidad',heading:'Aviso de privacidad',description:'Conoce cómo funciona el cotizador de VAC Lonas, qué datos compartes con WhatsApp y cómo contactar al taller en Huatabampo para una consulta de privacidad.'},
 {slug:'terminos',heading:'Términos de uso',description:'Consulta cómo solicitar cotizaciones de impresión a VAC Lonas, revisar tus medidas, compartir archivos y consultar ajustes para tu proyecto en Huatabampo.'}
];
const urlPath = page => page.slug ? '/' + page.slug + '/' : '/';
const business = {
  '@type': 'LocalBusiness', '@id': origin + '/#taller', name:'VAC impresión y diseño',
  alternateName:'VAC Lonas', url:origin + '/', telephone:'+526474040838', email:'vac.impresion@gmail.com',
  image:['taller','lonas','letras'].map(id => origin + '/fotos/' + id + '.jpg'),
  logo:origin + '/assets/vac.webp', hasMap:map, sameAs:['https://www.facebook.com/vacimpresion/', 'https://www.instagram.com/vacimpresion/'],
  geo:{ '@type':'GeoCoordinates', latitude:26.8306077, longitude:-109.6406987 },
  address:{ '@type':'PostalAddress', streetAddress:'16 de Septiembre entre 5 de Mayo y Alfredo Karam, Centro Comercial',
    postalCode:'85900', addressLocality:'Huatabampo', addressRegion:'Sonora', addressCountry:'MX' },
  areaServed:'Huatabampo, Sonora', openingHours:['Mo-Fr 09:00-19:00','Sa 09:00-16:00']
};
const serviceLinks = current => services.filter(s=>s!==current).map(s=>`<a href="${urlPath(s)}">${s.name}</a>`).join(' ');
const icon = id => `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${id}"></use></svg>`;
function article(page) {
  const service = Boolean(page.id);
  const quote = service ? '/?producto=' + page.id + '#cotizador' : '/#cotizador';
  const text = source(page.file || page.id || page.slug)
    .replaceAll('vac.impresion@gmail.com.', '<a href="mailto:vac.impresion@gmail.com">vac.impresion@gmail.com</a>.')
    .replaceAll('+52 647 404 0838', '<a href="tel:+526474040838">+52 647 404 0838</a>');
  const quoteLink = `<a class="btn primary" href="${quote}">${icon('calculator')} Cotizar ${page.name?.toLowerCase() || 'mi proyecto'}</a>`;
  const photo = ([file,alt],hero=false) => `<img src="/fotos/${file}" alt="${alt}" ${hero?'fetchpriority="high"':'loading="lazy"'}>`;
  const banner = service ? `<section class="guide-head"><div class="wrap">
      <div><a class="crumb" href="/#productos">VAC Lonas / Productos</a>
      <h1>${page.heading}</h1><p>${page.summary}</p>${quoteLink}</div>
      ${photo(page.photos[0],true)}
    </div></section>` : '';
  const aside = `<aside class="related"><h2>Otros servicios de VAC</h2>${serviceLinks(page)}${quoteLink}</aside>`;
  return `<main class="guide">
    ${banner}
    <div class="wrap reading">
      <article>
        ${!service?`<a class="crumb" href="/">VAC Lonas / Inicio</a><h1>${page.heading}</h1>`:''}
        ${text}
        ${service ? `<div class="examples">${page.photos.slice(1).map(([file,alt])=>`<figure>${photo([file,alt])}<figcaption>${alt}</figcaption></figure>`).join('')}</div>`:''}
        <p class="credit">VAC Impresión &amp; Diseño · <a href="https://www.facebook.com/vacimpresion/" target="_blank" rel="noopener noreferrer">Ver perfil en Facebook</a></p>
      </article>
      ${aside}
    </div>
  </main>`;
}

for (const page of pages) {
  const pageUrl = origin + urlPath(page);
  const title = page.title || page.heading + ' | VAC Lonas';
  const image = origin + '/fotos/' + (page.photos?.[0][0] || 'taller.jpg');
  const graph = [business, {
    '@type': page.slug==='nosotros'?'AboutPage':'WebPage', url:pageUrl, name:title, description:page.description,
    inLanguage:'es-MX', publisher:{'@id':business['@id']}
  }];
  if (page.id) graph.push({'@type':'Service',name:page.heading,url:pageUrl,provider:{'@id':business['@id']},areaServed:business.areaServed,image});
  let html = home;
  if (page.slug) {
    html = html.replace(/<main>[\s\S]+?<\/main>/,()=>article(page))
      .replaceAll('href="#','href="/#').replaceAll('href="assets/','href="/assets/').replaceAll('src="assets/','src="/assets/')
      .replaceAll('src="app.js"','src="/app.js"').replace('href="styles.css"','href="/styles.css"')
      .replace('href="sections.css"','href="/sections.css"').replace(/  <script src="(cotizador|fotos)\.js" defer><\/script>/g,'')
      .replace('class="nav-link active"','class="nav-link"').replace(' aria-current="location"','')
      .replace(/href="\/#productos" data-filter="([^"]+)"/g,'href="/?categoria=$1#productos"')
      .replace('href="/#contacto"', 'href="#contacto"').replace('href="/#inicio">Volver', 'href="#inicio">Volver');
  } else {
    html = html.replace(/<!-- LINK:(\w+) -->/g,(_,id)=>{
      const s=services.find(item=>item.id===id);
      return `<a href="${urlPath(s)}">Guía de ${s.name.toLowerCase()}</a>`;
    });
  }
  html = html.replace('<!-- METADATA -->',`<title>${title}</title>
  <meta name="description" content="${page.description}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_MX">
  <meta property="og:site_name" content="VAC Lonas">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="${image}">
  <meta property="og:description" content="${page.description}">
  <meta name="twitter:card" content="summary_large_image">`)
    .replace('<!-- SCHEMA -->',`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`);
  mkdirSync(target(page.slug), {recursive:true});
  writeFileSync(target(path.join(page.slug,'index.html')), html+'\n');
}

writeFileSync(target('robots.txt'),`User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`);
writeFileSync(target('sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page=>`  <url><loc>${origin}${urlPath(page)}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`${pages.length} páginas de VAC Lonas · ${origin}`);
