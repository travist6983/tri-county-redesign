import { esc, shell, pageHeader } from './partials.mjs';
import { features, pad, drone, surveyFrame, cardArt } from './art.mjs';
import { scenes, siteTiles, seal, cam } from './scenes.mjs';

const featureFor = ['lily', 'aerator', 'fountain', 'mower', 'reeds', null, 'panel', 'utv'];

// HOME: full hero journey -----------------------------------------------------------
export function home(c) {
  const p = c.pages.home, r = p.reused;
  const svc = r.services.items;
  // Stage sides alternate. "left" means the copy sits left and the waterway/stop sits right.
  let side = 'right';
  const flip = () => (side = side === 'left' ? 'right' : 'left');

  const stage = (inner, { feature = null, id, extraClass = '' } = {}) => {
    const s = flip();
    return `
  <section class="stage stage--copy-${s} ${extraClass}" ${id ? `id="${id}"` : ''} data-stage>
    <div class="stage__copy" data-reveal>${inner}</div>
    <div class="stop" data-stop="${feature || 'cruise'}" data-side="${s === 'left' ? 'right' : 'left'}">
      ${feature ? `<div class="feature feature--${feature}">${features[feature]()}</div>` : ''}
    </div>
  </section>`;
  };

  const photo = (ph) => `<picture class="stage__photo"><source type="image/webp" srcset="${ph.src.replace(/\.png$/, '.webp')}"><img src="${ph.src.replace(/\.png$/, '.jpg')}" alt="${esc(ph.alt)}" width="${ph.width}" height="${ph.height}" loading="lazy" decoding="async"></picture>`;
  const svcBlock = (s, i) => `
      <h3><a href="${esc(s.href)}">${esc(s.heading)}</a></h3>
      <p>${esc(s.blurb)}</p>${i === 2 ? cam(photo(p.photos[0]), 'cam--photo') : ''}${i === 3 ? cam(photo(p.photos[1]), 'cam--photo') : ''}${scenes[featureFor[i]] && i !== 2 && i !== 3 ? cam(scenes[featureFor[i]]()) : ''}`;

  const stages = [];
  stages.push(stage(`<p class="lede">${esc(r.aboutIntro.text)}</p>${siteTiles()}`));
  stages.push(stage(`<div class="license-card license-card--seal">${seal()}<p>${esc(r.license.text)}</p></div>`, { extraClass: 'stage--license' }));
  stages.push(stage(`<h2 class="services-heading">${esc(r.servicesHeading.text)}</h2>`, { extraClass: 'stage--short' }));
  svc.forEach((s, i) => {
    if (featureFor[i] === null) {
      // Aerial Surveys & Mapping: the pinned, scrubbed signature stop.
      const sd = flip();
      stages.push(`
  <div class="pin-wrap" data-pin>
  <section class="stage stage--copy-${sd} stage--mapping" id="aerial-surveys" data-stage data-mapping>
    <div class="stage__copy" data-reveal>${svcBlock(s, i)}</div>
    <div class="stop" data-stop="mapping" data-side="${sd === 'left' ? 'right' : 'left'}">
      <div class="survey">${surveyFrame()}</div>
    </div>
  </section>
  </div>`);
    } else {
      stages.push(stage(svcBlock(s, i), { feature: featureFor[i] }));
    }
  });

  const orgs = `
  <section class="orgs" data-orgs>
    <p data-reveal>${esc(p.organizations.text)}</p>
    <div class="orgs__card" data-reveal>
      <picture><source type="image/webp" srcset="/assets/Organizations-1400.webp 1400w" sizes="(min-width: 1200px) 1080px, 92vw"><img src="/assets/Organizations-1400.jpg" srcset="/assets/Organizations-1400.jpg 1400w, /assets/Organizations.jpg 2700w" sizes="(min-width: 1200px) 1080px, 92vw" alt="${esc(p.organizations.image.alt)}" width="1400" height="144" loading="lazy" decoding="async"></picture>
    </div>
  </section>`;

  const body = `
<div class="journey" data-journey>
  <svg class="journey__water" data-water aria-hidden="true" focusable="false"></svg>
  <div class="journey__patches" data-patches aria-hidden="true"></div>
  <section class="hero" data-stage>
    <div class="hero__copy">
      <h1>${esc(p.h1)}</h1>
      <div class="hero__ctas">
        <a class="btn btn--ghost" href="${esc(p.secondaryCta.href)}">${esc(p.secondaryCta.label)}</a>
        <a class="btn btn--primary" href="${esc(c.cta.href)}">${esc(c.cta.label)}</a>
      </div>
    </div>
    <div class="hero__art" aria-hidden="true">
      <div class="hero__pondbox" data-pond></div>
      <div class="stop stop--launch" data-stop="launch" data-side="right">${pad('launch')}</div>
    </div>
  </section>
${stages.join('\n')}
${orgs}
  <div class="journey__drone" data-drone aria-hidden="true">
    <div class="drone__wash"></div><div class="drone__wash drone__wash--2"></div>
    <div class="drone__ring"></div>
    <div class="drone__shadow"></div>
    <div class="drone__body">${drone()}</div>
  </div>
</div>`;
  return shell(c, p, '/', body, { entry: '/js/home.js', landing: true }).replace('<main id="main" tabindex="-1">', '<main id="main" tabindex="-1" class="home">');
}

// SERVICES -------------------------------------------------------------------------
export function services(c) {
  const p = c.pages.services;
  const cards = p.portfolio.map((it) => {
    const media = it.image
      ? `<picture><source type="image/webp" srcset="${it.image.src.replace(/\.jpg$/, '.webp')}"><img src="${it.image.src}" alt="${esc(it.image.alt)}" width="${it.image.width}" height="${it.image.height}" loading="lazy" decoding="async"></picture>`
      : cardArt[it.illustration]();
    return `
    <li class="svc-card" data-reveal>
      <a href="${esc(it.href)}">
        <div class="svc-card__media">${media}</div>
        <h2 class="svc-card__title">${esc(it.title)}</h2>
      </a>
    </li>`;
  }).join('');
  return shell(c, p, '/services/', `${pageHeader(p.h1)}
<section class="section section--mist">
  <ul class="svc-grid">${cards}
  </ul>
</section>`);
}

// ABOUT US -------------------------------------------------------------------------
export function about(c) {
  const p = c.pages['about-us'];
  const list = p.services.map((s) => `
      <li class="svc-item" data-reveal>
        <h3><a href="${esc(s.href)}">${esc(s.heading)}</a></h3>
        <p>${esc(s.blurb)}</p>
      </li>`).join('');
  return shell(c, p, '/about-us/', `${pageHeader(p.h1)}
<section class="section section--mist">
  <div class="about-intro">
    <div class="about-intro__text">
      <p data-reveal>${esc(p.intro)}</p>
      <div class="license-card" data-reveal><p>${esc(p.license)}</p></div>
    </div>
    <figure class="about-intro__media" data-reveal>
      <picture><source type="image/webp" srcset="/assets/about-720.webp"><img src="${p.image.src}" alt="${esc(p.image.alt)}" width="${p.image.width}" height="${p.image.height}" decoding="async"></picture>
    </figure>
  </div>
  <h2 class="services-heading services-heading--center" data-reveal>${esc(p.servicesHeading)}</h2>
  <ul class="svc-list">${list}
  </ul>
</section>`);
}

// CONTACT US -----------------------------------------------------------------------
export function contact(c) {
  const p = c.pages['contact-us'];
  const f = p.form;
  const field = (fl) => {
    const label = `<label class="sr-only" for="${esc(fl.id)}">${esc(fl.label)}</label>`;
    if (fl.tag === 'textarea') return `<div class="field field--full">${label}<textarea id="${esc(fl.id)}" name="${esc(fl.name)}" placeholder="${esc(fl.placeholder)}" rows="6"></textarea></div>`;
    if (fl.tag === 'select') return `<div class="field field--full">${label}<select id="${esc(fl.id)}" name="${esc(fl.name)}">${fl.options.map((o) => `<option value="${esc(o.value)}">${esc(o.text)}</option>`).join('')}</select></div>`;
    return `<div class="field">${label}<input id="${esc(fl.id)}" name="${esc(fl.name)}" type="${fl.name.includes('email') ? 'email' : 'text'}" placeholder="${esc(fl.placeholder)}" autocomplete="${fl.name.includes('email') ? 'email' : 'name'}"></div>`;
  };
  return shell(c, p, '/contact-us/', `${pageHeader(p.h1)}
<section class="section section--mist">
  <div class="contact">
    <div class="contact__info" data-reveal>
      <h2 class="contact__company">${esc(p.company)}</h2>
      ${p.lines.map((l) => `<p>${esc(l)}</p>`).join('\n      ')}
      <p><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></p>
      <p class="contact__note">${esc(p.mailingList)}</p>
    </div>
    <!-- ${esc(f.todo)} -->
    <form class="contact__form" data-reveal data-todo-endpoint novalidate>
      ${f.fields.map(field).join('\n      ')}
      <div class="field field--submit"><button class="btn btn--primary" type="submit">${esc(f.submit)}</button></div>
    </form>
  </div>
</section>`);
}

// DIY PRODUCTS ---------------------------------------------------------------------
export function diy(c) {
  const p = c.pages['diy-products'];
  const [stop, ...addr] = p.store;
  return shell(c, p, '/diy-products/', `${pageHeader(p.h1)}
<section class="section">
  <div class="diy">
    <div class="diy__text">
      <h2 class="diy__lead" data-reveal>${esc(p.lead)}</h2>
      <p class="diy__or" data-reveal><strong>${esc(p.or)}</strong></p>
      <div class="diy__store" data-reveal>
        <h2>${esc(stop)}</h2>
        ${addr.map((a) => `<p>${esc(a).replace(/\u00a0/g, '&nbsp;')}</p>`).join('\n        ')}
      </div>
    </div>
    <div class="diy__shop" data-reveal><a class="btn btn--primary" href="${esc(p.shop.href)}" target="_blank" rel="noopener">${esc(p.shop.label)}</a></div>
  </div>
</section>`);
}
