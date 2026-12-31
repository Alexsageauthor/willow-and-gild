/* Approved launch order. Keep checkout links disabled in the review build. 
   Release only after each associated delivery is tested and Kelly approves.
   Existing public product records are not modified by this configuration. */
const WG_LAUNCH = Object.freeze({
  founding: ['EnglishRose','Kyoto','MidCentury','OliveGold','BlueWillow'],
  // Set these independently only after their verified publisher/receipt tests.
  completeReady: false,
  chaptersReady: false,
  premiumSignsReady: false,
  premiumSignsUrl: 'https://willowandgild.gumroad.com/l/tllttb',
  premiumPrice: 29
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
