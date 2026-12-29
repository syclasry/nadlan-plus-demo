/* Independent customer, developer and admin entry points for the shared demo. */
const KH_PORTAL = document.body.dataset.portal || 'customer';
const KH_SITE_ROOT = new URL('.',document.currentScript.src);
const KH_DEMO_MODE = new URL(location.href || KH_SITE_ROOT.href).searchParams.get('demo')==='1';
const KH_ROUTE_DEFAULT = KH_PORTAL==='admin'?'admin':KH_PORTAL==='developer'?'developer':'home';
function khPortalURL(portal,english=KH_EN,hash=''){
  const lang=english?'en/':'';
  const folder=portal==='admin'?'admin/':portal==='developer'?'developers/':portal==='hub'?'demo/':'';
  const u=new URL(lang+folder,KH_SITE_ROOT);
  if(KH_DEMO_MODE && portal!=='hub')u.searchParams.set('demo','1');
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

/* One shareable presentation link with a persistent cross-portal switcher. */
if(KH_DEMO_MODE){
  const english=document.documentElement.lang==='en';
  const root=document.createElement('div');root.className='kh-demo-switcher';
  const navItems=[['customer',english?'Customer site':'אתר רוכשים'],['developer',english?'Developer portal':'פורטל יזמים'],['admin',english?'Management':'דשבורד ניהול']];
  root.innerHTML='<div class="kh-demo-switcher-inner"><a class="kh-demo-hub" href="'+khPortalURL('hub',english)+'">'+(english?'← Demo home':'מרכז ההדגמה')+'</a><div class="kh-demo-switcher-links">'+navItems.map(([role,label])=>'<a class="'+(KH_PORTAL===role?'current':'')+'" '+(KH_PORTAL===role?'aria-current="page"':'')+' href="'+khPortalURL(role,english)+'">'+label+'</a>').join('')+'</div></div>';
  document.body.prepend(root);
  // Preserve presentation context when using normal links in the portal headers and footers.
  const portalPaths=new Set(['','developers/','admin/','en/','en/developers/','en/admin/'].map(path=>new URL(path,KH_SITE_ROOT).pathname));
  document.querySelectorAll('header a[href],footer a[href]').forEach(a=>{
    const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))return;
    const u=new URL(raw,location.href);
    if(u.origin===KH_SITE_ROOT.origin&&portalPaths.has(u.pathname)){u.searchParams.set('demo','1');a.href=u.href;}
  });
}
