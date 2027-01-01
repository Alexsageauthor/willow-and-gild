/* Approved launch order. Enable only verified buyer downloads. 
   Release only after each associated delivery is tested and Kelly approves.
   Existing public product records are not modified by this configuration. */
const WG_LAUNCH = Object.freeze({
  founding: ['EnglishRose','Kyoto','MidCentury','OliveGold','BlueWillow'],
  // Set these independently only after their verified publisher/receipt tests.
  completeReady: true,
  chaptersReady: false,
  etsyReady: true,
  etsyListings: Object.freeze({
    EnglishRose: "https://www.etsy.com/nz/listing/4652482110/english-rose-complete-wedding-stationery",
    Kyoto: "https://www.etsy.com/nz/listing/4652922823/kyoto-complete-wedding-stationery-bundle",
    MidCentury: "https://www.etsy.com/nz/listing/4652917258/mid-century-complete-wedding-stationery",
    OliveGold: "https://www.etsy.com/nz/listing/4652917538/olive-gold-complete-wedding-stationery",
    BlueWillow: "https://www.etsy.com/nz/listing/4652923675/blue-willow-complete-wedding-stationery"
  }),
  premiumSignsReady: true,
  premiumSignsUrl: 'https://willowandgild.gumroad.com/l/tllttb',
  premiumPrice: 29,
  premiumVariants: Object.freeze({
    EnglishRose:'jFBAkaH9NriUCPjN_kT_vg%3D%3D',
    Kyoto:'KGruTt5EFYRaGQ2u0B81Xg%3D%3D',
    MidCentury:'yHJtlpXyiUwDS1ONQYR6fQ%3D%3D',
    OliveGold:'b5wATXQxS_Fq3f-Ud0qqEQ%3D%3D',
    BlueWillow:'ECrnWzGJ4sbqoUbx9ijGZQ%3D%3D'
  })
});
const isFounding = id => WG_LAUNCH.founding.includes(id);
const foundingOrder = items => [...items].sort((a,b) => {
  const i=WG_LAUNCH.founding.indexOf(a.id), j=WG_LAUNCH.founding.indexOf(b.id);
  return (i<0?99:i)-(j<0?99:j);
});
function collectionBuyable(id){return isFounding(id) && WG_LAUNCH.completeReady;}
function bundleBuyable(id,bundleId){
  return isFounding(id) && (bundleId==='VI_The_Complete_Collection'?WG_LAUNCH.completeReady:WG_LAUNCH.chaptersReady);
}

function etsyCollectionUrl(id) {
  return WG_LAUNCH.etsyReady && collectionBuyable(id) ? (WG_LAUNCH.etsyListings[id] || null) : null;
}
