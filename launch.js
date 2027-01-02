/* Independent commercial release gates, theme by theme. Preserve existing live five.
 * Enable new themes only after exact variant receipt and private buyer delivery verification.
 * Separate chapter entitlement not yet verified: no chapter purchase links. */
const WG_LAUNCH = Object.freeze({
  launchOrder: Object.freeze(['EnglishRose','Kyoto','MidCentury','OliveGold','BlueWillow','Conservatory','ArtDeco','Winter','Woodlands']),
  completeReadyIds: Object.freeze(['EnglishRose','Kyoto','MidCentury','OliveGold','BlueWillow','Conservatory','ArtDeco','Winter','Woodlands','Classic']),
  completeUrl: 'https://willowandgild.gumroad.com/l/cumsgm',
  completeVariants: Object.freeze({
    EnglishRose:'-YcL0_iUBeulqpzSQM5ZxA%3D%3D',
    Kyoto:'Kj_msLmv7I6kk7k0WeSP9Q%3D%3D',
    MidCentury:'0QuJ_2YVN3QGIS7h2F2IIg%3D%3D',
    OliveGold:'64gCP-CPXfe-3JH3MVV-rg%3D%3D',
    BlueWillow:'lUR38n7Ervaay3009vs4xw%3D%3D',
    // Receipt-only delivery and option IDs verified for these four additional collections.
    Conservatory:'DxPbXLPALnZdfi08xPWGWQ%3D%3D',
    ArtDeco:'9YUHw6zbPkgi26gddQUa9w%3D%3D',
    Winter:'NA4fs_LJ6l6XmtoKCiLpzw%3D%3D',
    Woodlands:'dTh_yoKxdTgoVLGHAR2ROg%3D%3D',
    Classic:'ZdnN1ltRfTvCh9fgOTWxrg%3D%3D'
  }),
  etsyListings: Object.freeze({
    EnglishRose: "https://www.etsy.com/nz/listing/4652482110/english-rose-complete-wedding-stationery",
    Kyoto: "https://www.etsy.com/nz/listing/4652922823/kyoto-complete-wedding-stationery-bundle",
    MidCentury: "https://www.etsy.com/nz/listing/4652917258/mid-century-complete-wedding-stationery",
    OliveGold: "https://www.etsy.com/nz/listing/4652917538/olive-gold-complete-wedding-stationery",
    BlueWillow: "https://www.etsy.com/nz/listing/4652923675/blue-willow-complete-wedding-stationery",
    Conservatory: "https://www.etsy.com/nz/listing/4653047043/conservatory-complete-wedding-stationery",
    ArtDeco: "https://www.etsy.com/nz/listing/4653041620/art-deco-complete-wedding-stationery",
    Winter: "https://www.etsy.com/nz/listing/4653048803/winter-complete-wedding-stationery",
    Woodlands: "https://www.etsy.com/nz/listing/4653043060/woodlands-complete-wedding-stationery",
    Classic: "https://www.etsy.com/nz/listing/4653627026/classic-complete-wedding-stationery"
  }),
  premiumReadyIds: Object.freeze(["EnglishRose","Kyoto","MidCentury","OliveGold","BlueWillow","Conservatory","ArtDeco","Winter","Woodlands"]),
  premiumSignsUrl: 'https://willowandgild.gumroad.com/l/tllttb',
  premiumPrice: 29,
  premiumVariants: Object.freeze({
    EnglishRose: "jFBAkaH9NriUCPjN_kT_vg%3D%3D",
    Kyoto: "KGruTt5EFYRaGQ2u0B81Xg%3D%3D",
    MidCentury: "yHJtlpXyiUwDS1ONQYR6fQ%3D%3D",
    OliveGold: "b5wATXQxS_Fq3f-Ud0qqEQ%3D%3D",
    BlueWillow: "ECrnWzGJ4sbqoUbx9ijGZQ%3D%3D",
    Conservatory: "IdjDD5Cnb6tptgzlBgKhhA%3D%3D",
    ArtDeco: "64VI-hIX3_0IGyjbAp7QAA%3D%3D",
    Winter: "8HOWQJy1UoC2PsIzudXPtA%3D%3D",
    Woodlands: "mr8Jz_p92hBzD8oxQG3n_Q%3D%3D"
  })
});
const isLaunchCollection = id => WG_LAUNCH.launchOrder.includes(id);
const completeReleaseOrder = [...WG_LAUNCH.launchOrder,...WG_LAUNCH.completeReadyIds.filter(id => !WG_LAUNCH.launchOrder.includes(id))];
const foundingOrder = items => [...items].sort((a,b) => {
 const i=completeReleaseOrder.indexOf(a.id),j=completeReleaseOrder.indexOf(b.id);
 return (i<0?99:i)-(j<0?99:j);
});
const validOption = option => typeof option === 'string' && /^[A-Za-z0-9_-]+(?:%3D){0,2}$/.test(option);
function completeCollectionUrl(id) {
 const option=WG_LAUNCH.completeVariants[id];
 return WG_LAUNCH.completeReadyIds.includes(id) && validOption(option) ? WG_LAUNCH.completeUrl+'?option='+option : null;
}
function collectionBuyable(id){return !!(completeCollectionUrl(id)||etsyCollectionUrl(id));}
function bundleBuyable(id,bundleId){return bundleId==='VI_The_Complete_Collection' && collectionBuyable(id);}
// Etsy readiness is independently verified; it cannot unlock Gumroad.
function etsyCollectionUrl(id){return WG_LAUNCH.etsyListings[id] || null;}
function premiumCollectionUrl(id) {
 const option=WG_LAUNCH.premiumVariants[id];
 return WG_LAUNCH.premiumReadyIds.includes(id) && validOption(option) ? WG_LAUNCH.premiumSignsUrl+'?option='+option : null;
}
