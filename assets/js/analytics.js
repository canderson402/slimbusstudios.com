// Google Analytics, loaded through Tag Manager. Visitors in Europe are asked first,
// and nothing is sent until they allow it. Anyone can change their choice in the footer.
const { container, measurement } = document.currentScript.dataset;
const banner = document.querySelector('[data-cookie-banner]');
const KEY = 'cookie-choice';

const EUROPE = ['AT', 'BE', 'BG', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GB', 'GR', 'HR', 'HU',
  'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK'];
const EUROPE_TIME = /^Europe\/|^Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)$|^Asia\/(Famagusta|Nicosia)$|^Arctic\/|^Africa\/Ceuta$/;

let choice = null;
try { choice = localStorage.getItem(KEY); } catch {}

const inEurope = EUROPE_TIME.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
const mustAsk = !choice && inEurope;
const allowed = choice === 'yes' || (!choice && !inEurope && !navigator.globalPrivacyControl);
let started = false;

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

function start() {
  if (started) return;
  started = true;
  const ads = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', { ...ads, analytics_storage: 'denied', region: EUROPE });
  gtag('consent', 'default', { ...ads, analytics_storage: 'granted' });
  if (choice === 'yes') gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
  document.head.append(script);
}

function clearCookies() {
  const domain = location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (!name.startsWith('_ga')) continue;
    document.cookie = `${name}=; max-age=0; path=/`;
    document.cookie = `${name}=; max-age=0; path=/; domain=.${domain}`;
  }
}

function choose(answer) {
  choice = answer;
  try { localStorage.setItem(KEY, answer); } catch {}
  banner.hidden = true;
  if (answer === 'yes') {
    start();
  } else if (started) {
    clearCookies();
    location.reload();
  }
}

if (choice === 'no') clearCookies();
if (allowed) start();
if (mustAsk) banner.hidden = false;

document.addEventListener('click', (e) => {
  const answer = e.target.closest('[data-cookie-answer]');
  if (answer) return choose(answer.dataset.cookieAnswer);

  if (e.target.closest('[data-cookie-open]')) {
    banner.hidden = false;
    banner.querySelector('button').focus();
    return;
  }

  // Anything with data-event is counted, with where on the site it was clicked.
  const target = e.target.closest('[data-event]');
  if (target && started) {
    const { event, place, item } = target.dataset;
    gtag('event', event, { send_to: measurement, place, ...(item && { item }) });
  }
});
