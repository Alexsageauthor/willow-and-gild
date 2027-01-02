/* ---------------------------------------------------------------------------
   THE SITE'S OWN ADDRESS. ONE CONSTANT, EDITED ONCE.

   Everything on this site is relative — no page has ever contained an absolute
   URL to itself — so moving from willow-and-gild.vercel.app to a real domain
   breaks nothing and needs no rewrite. That is the good news.

   The bad news is what the site does NOT have, and it only starts to matter
   the moment the shop is live on a domain someone might link to:

     · NO CANONICAL. A Vercel project keeps serving its .vercel.app hostname
       after a custom domain is added. Both stay live, both get crawled, and
       the same shop is indexed twice under two names — which splits whatever
       ranking it earns and is the single most common way a small shop damages
       its own search results in week one. vercel.json redirects the hostname;
       this sets the canonical tag, and they are belt and braces.

     · NO SOCIAL CARD. With no og: tags a link pasted into Pinterest, WhatsApp
       or Instagram renders as a bare grey rectangle. For printable wedding
       stationery, Pinterest IS the channel — a shop that cannot make a card
       is a shop that cannot be pinned.

     · ONE TITLE FOR FIFTEEN COLLECTIONS. collection.html serves every lane off
       ?c=, so all fifteen shared the title "Collection — Willow & Gild", and
       all eight bundles shared "Bundle — Willow & Gild". In a search result
       that is fifteen identical blue links.

   TO GO LIVE: change ORIGIN below to the real domain, and change the same
   host in vercel.json. Those are the only two places it appears.
   --------------------------------------------------------------------------- */

const SITE = {
  /* ▼▼▼ THE ONE LINE TO CHANGE ▼▼▼
     No trailing slash. Include the protocol and the exact host you want
     indexed — pick www or bare and stay with it, they are different sites to
     a crawler. */
  // THE VERCEL HOST, UNTIL THE DOMAIN RESOLVES.
  // This was set to https://willowandgild.com before the domain was wired up,
  // and vercel.json 301'd the working hostname to it — so every visitor was
  // permanently redirected to an address that does not resolve, and the live
  // site went down. A REDIRECT TO A DOMAIN THAT DOES NOT EXIST IS AN OUTAGE,
  // and a 301 is CACHED BY THE BROWSER, so it keeps failing after the fix
  // until the cache clears. Never point this at a domain before it answers.
  //
  // TO GO LIVE: bring willowandgild.com up in Vercel first and confirm it
  // loads. THEN change this line and the two hosts in vercel.json together,
  // and re-run build_site_meta.py.
  ORIGIN: 'https://www.willowandgild.com',

  /* the hostname Vercel gives you, so vercel.json and the canonical agree on
     what is being redirected AWAY from. If ORIGIN is still the vercel.app
     address these are the same and nothing redirects, which is correct. */
  PREVIEW_HOST: 'willow-and-gild.vercel.app',

  NAME: 'Willow & Gild',
  TAGLINE: 'Printable Wedding Stationery Collections',
  /* the card image. Social platforms want an ABSOLUTE url and a landscape
     crop; a square collection tile gets cropped to a letterbox and loses its
     top and bottom. */
  DEFAULT_CARD: '/assets/Kyoto.jpg',

  /* APEX, NOT WWW — and that is a decision, not a default.
     www.willowandgild.com and willowandgild.com are DIFFERENT SITES to a
     crawler. Both will resolve; only one may be canonical, and everything
     else redirects to it. The apex is the shorter thing to say out loud and
     the shorter thing to print on a card, which is what settles it for a
     shop whose customers hand-type the address off a printed insert.
     To flip to www: change ORIGIN above and the destination in vercel.json.
     Change BOTH or the canonical and the redirect will disagree, which is
     worse than either choice. */
};


/* Set the head tags for a page. Call it once the page knows what it is showing.

   title / description / image are all optional; anything omitted falls back to
   the house defaults, so a page that forgets to call this is still valid — it
   is just generic, which is the failure we can afford. */
function applyHead({ title, description, image, path } = {}) {
  const origin = SITE.ORIGIN.replace(/\/+$/, '');
  const originalPath = path || location.pathname + location.search;
  const url = origin + wgSeoCanonical(originalPath);
  const productData = wgSeoData(originalPath);
  const card = productData?.image[0] || origin + (image || SITE.DEFAULT_CARD);
  const desc = description ||
    document.querySelector('meta[name="description"]')?.content || '';

  if (title) document.title = title;

  const set = (sel, attrs) => {
    let el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement(attrs.tag);
      document.head.appendChild(el);
    }
    for (const [k, v] of Object.entries(attrs)) {
      if (k !== 'tag') el.setAttribute(k, v);
    }
    return el;
  };

  set('link[rel="canonical"]', { tag: 'link', rel: 'canonical', href: url });

  const meta = {
    'og:type': 'website',
    'og:site_name': SITE.NAME,
    'og:title': title || document.title,
    'og:description': desc,
    'og:url': url,
    'og:image': card,
    'twitter:card': 'summary_large_image',
    'twitter:title': title || document.title,
    'twitter:description': desc,
    'twitter:image': card,
  };
  for (const [prop, content] of Object.entries(meta)) {
    if (!content) continue;
    const key = prop.startsWith('og:') ? 'property' : 'name';
    set(`meta[${key}="${prop}"]`,
        { tag: 'meta', [key]: prop, content: String(content) });
  }

  wgPaintProductData(originalPath);
  if (description) {
    set('meta[name="description"]',
        { tag: 'meta', name: 'description', content: description });
  }
}

/* Stable public SEO URLs. Legacy query URLs keep functioning. Generated HTML is rebuilt from the same data and templates. */
const WG_SEO_CHAPTERS = Object.freeze({
  VI_The_Complete_Collection:'complete', I_The_Announcement:'announcement', Ia_Your_Wedding_Online:'digital-invitations',
  II_The_Planning:'planning', III_The_Invitation:'invitations', IV_The_Ceremony:'ceremony', V_The_Reception:'reception', VI_With_Thanks:'thank-you'
});
function wgThemeSlug(id){ return id.replace(/([a-z0-9])([A-Z])/g,'$1-$2').toLowerCase(); }
function wgSeoPath(file,id,b){
  const s=wgThemeSlug(id);
  if(file==='collection.html') return '/wedding-stationery-'+s+'.html';
  if(file==='bundle.html' && WG_SEO_CHAPTERS[b]) return '/wedding-stationery-'+s+'-'+WG_SEO_CHAPTERS[b]+'.html';
  if(file==='large-format-signage.html') return '/wedding-signage-'+s+'.html';
  return null;
}
function wgSeoCanonical(path){
  const u=new URL(path,SITE.ORIGIN), file=u.pathname.slice(1), id=u.searchParams.get('c'), b=u.searchParams.get('b');
  if(typeof COLLECTIONS==='undefined'||!id||!COLLECTIONS.some(c=>c.id===id)) return path;
  if(file==='large-format-signage.html' && (typeof WG_LAUNCH==='undefined'||!WG_LAUNCH.launchOrder.includes(id))) return path;
  return wgSeoPath(file,id,b)||path;
}
function wgSeoData(path){
  if(typeof COLLECTIONS==='undefined'||typeof WG_LAUNCH==='undefined') return null;
  const u=new URL(path,SITE.ORIGIN), file=u.pathname.slice(1), id=u.searchParams.get('c'), b=u.searchParams.get('b');
  const c=COLLECTIONS.find(x=>x.id===id); if(!c) return null;
  const sign=file==='large-format-signage.html';
  const complete=file==='bundle.html'&&b==='VI_The_Complete_Collection';
  const offerUrl=sign?premiumCollectionUrl(id):complete?completeCollectionUrl(id):null;
  // Only direct offers with an exact verified variant and price, not preview/indicative or Etsy-only products.
  if(!offerUrl) return null;
  const price=sign?WG_LAUNCH.premiumPrice:BUNDLES.find(x=>x.id===b).price;
  const image=sign?WG_PREMIUM_ART[id]?.welcome || 'assets/premium-signage/'+id+'-welcome.webp':
    'assets/'+id.toLowerCase()+'/'+PORTRAITS[id.toLowerCase()][b];
  const canonical=SITE.ORIGIN+wgSeoCanonical(path);
  return {'@context':'https://schema.org','@type':'Product',name:c.name+(sign?' A1 and A2 Wedding Signage Collection':' Complete Printable Wedding Stationery Collection'),
    description:sign?'Digital download: matching printable and editable welcome signs and seating charts in A1 and A2. Printing and props not included.':
      'Digital wedding stationery templates: coordinated invitations, planners, ceremony and reception details, standard signage, and thank-you cards. Nothing physical is shipped. Premium A1/A2 signage is sold separately.',
    image:[new URL(image,SITE.ORIGIN+'/').href],brand:{'@type':'Brand',name:SITE.NAME},url:canonical,
    offers:{'@type':'Offer',url:offerUrl,priceCurrency:'NZD',price,availability:'https://schema.org/InStock'}};
}
function wgSeoLink(file,id,b){return (wgSeoPath(file,id,b)||('/'+file)).slice(1);}
function wgPaintProductData(path){
  const item=wgSeoData(path), old=document.getElementById('wg-seo-product');
  if(!item){if(old)old.remove();return}
  const tag=old||document.createElement('script');tag.id='wg-seo-product';tag.type='application/ld+json';
  tag.textContent=JSON.stringify(item);if(!old)document.head.appendChild(tag);
}
