// Only the live church domain should send events to the existing GA4 stream.
(() => {
  if (!['https://www.lifepoint.org.au', 'https://lifepoint.org.au'].includes(location.origin)) return;
  const id = 'G-MPD7QB7BEE';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(tag);

  // Report only a click and, where known, its campus. No form values or link text.
  const campus = location.pathname.match(/^\/sundays\/(rothwell|caboolture-west)\/?$/);
  const context = campus ? { campus: campus[1] } : {};
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (!a) return;
    let url;
    try { url = new URL(a.href, location.href); } catch { return; }
    const path = url.pathname.replace(/\/$/, '');
    let name;
    if (a.dataset.action === 'visit' || (url.origin === 'https://lifepointchurchrothwell.churchsuite.com' && path === '/-/forms/de3jycdi')) {
      name = 'plan_visit_click';
    } else if (['maps.app.goo.gl', 'maps.apple.com', 'maps.google.com'].includes(url.hostname)) {
      name = 'directions_click';
    } else if (url.protocol === 'mailto:' && path.toLowerCase() === 'alpha@lifepoint.org.au') {
      name = 'alpha_enquiry_click';
    } else if (url.origin === 'https://lifepointchurchrothwell.churchsuite.com') {
      if (path === '/-/forms/8qmfh5ni') name = 'group_enquiry_click';
      if (path.startsWith('/-/groups/')) name = 'group_details_click';
    }
    if (a.dataset.action === 'connect_card') name = 'connect_card_click';
    if (name) gtag('event', name, context);
  }, true);
})();
