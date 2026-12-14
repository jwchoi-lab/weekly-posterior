// Compatibility for cached pages with the previous navigation.
window.makeCommunity=()=>({
  searchItems:()=>[],
  people:()=>location.replace('#about'),
  suggestions:()=>location.replace('#about')
});
