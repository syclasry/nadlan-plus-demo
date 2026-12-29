/* Independent customer, developer and admin entry points for the shared demo. */
const KH_PORTAL = document.body.dataset.portal || 'customer';
const KH_SITE_ROOT = new URL('.',document.currentScript.src);
const KH_ROUTE_DEFAULT = KH_PORTAL==='admin'?'admin':KH_PORTAL==='developer'?'developer':'home';
function khPortalURL(portal,english=KH_EN,hash=''){
  const lang=english?'en/':'';
  const folder=portal==='admin'?'admin/':portal==='developer'?'developers/':'';
  const u=new URL(lang+folder,KH_SITE_ROOT);
  if(hash)u.hash=hash;
  return u.href;
}
function khPortalForRoute(route,role){
  return route==='admin'?'admin':route==='developer'||(route==='tender'&&role==='developer')?'developer':'customer';
}
function khRoute(){return location.hash.slice(1)||KH_ROUTE_DEFAULT;}
function khPortalRoute(route,replace=false){
  const portal=khPortalForRoute(route,typeof detailRole==='undefined'?'buyer':detailRole);
  if(portal===KH_PORTAL)return false;
  const defaultRoute=portal==='admin'?'admin':portal==='developer'?'developer':'home';
  const url=khPortalURL(portal,KH_EN,route===defaultRoute?'':route);
  if(replace)location.replace(url);else location.assign(url);
  return true;
}
function khPortalNavSync(){
  document.querySelectorAll('[data-admin-tab]').forEach(b=>{const active=typeof khAdminTab!=='undefined'&&b.dataset.adminTab===khAdminTab;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  document.querySelectorAll('[data-dev-tab]').forEach(b=>{const active=typeof devTab!=='undefined'&&b.dataset.devTab===devTab;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
}
function khDevNav(tab){devTab=tab;if(khRoute()!=='developer')navigate('developer');else render();document.querySelector('#nav')?.classList.remove('open')}
function khAdminNav(tab){khSetAdminTab(tab);document.querySelector('#nav')?.classList.remove('open')}
