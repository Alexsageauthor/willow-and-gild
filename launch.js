/* Approved launch order. Enable only verified buyer downloads. 
   Release only after each associated delivery is tested and Kelly approves.
   Existing public product records are not modified by this configuration. */
const WG_LAUNCH = Object.freeze({
  founding: ['EnglishRose','Kyoto','MidCentury','OliveGold','BlueWillow'],
  // Set these independently only after their verified publisher/receipt tests.
  completeReady: true,
  chaptersReady: false,
  etsyReady: false,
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
