import './styles.css';

const WHATSAPP_NUMBER = '31637322781';
const WHATSAPP_TEXT = encodeURIComponent('Hi Dokimisu, ik wil graag tiramisu bestellen.');
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;

const ASSET_VERSION = 'website-feedback-2026-05-31';
const heroImage = `/assets/tiramisu-cup.jpg?v=${ASSET_VERSION}`;
const sliceImage = `/assets/cocoa-closeup.jpg?v=${ASSET_VERSION}`;
const packagingImage = `/assets/takeaway-packaging.jpg?v=${ASSET_VERSION}`;

const issues = [
  {
    title: 'Industrial sweetness fatigue',
    copy: 'Your palate has seen too much supermarket theatre. It needs calm cream, proper coffee, and a cleaner chart.',
  },
  {
    title: 'Weekday planning deficiency',
    copy: 'Order during the week so the weekend tray can be layered fresh, chilled properly, and delivered without panic.',
  },
  {
    title: 'Unsupervised spoon behavior',
    copy: 'When tiramisu lacks structure, people panic. Dokimisu provides measured trays and elegant consequences.',
  },
];

const flavors = [
  {
    name: 'Classic Stabilized',
    latin: 'Tiramisum Originale',
    dose: '1 tray / 2 generous patients',
    sides: ['temporary silence', 'espresso flashbacks', 'acute spoon dependency'],
  },
  {
    name: 'Pistachio Protocol',
    latin: 'Pistacia Cremosa',
    dose: '1 tray / shared under supervision',
    sides: ['green-tinted optimism', 'premium denial', 'repeat prescription requests'],
  },
  {
    name: 'Speculoos Recovery',
    latin: 'Biscoffum Weekendii',
    dose: '1 tray / after dinner, no excuses',
    sides: ['cinnamon clarity', 'mild plate guarding', 'family group-chat escalation'],
  },
];

const reviews = [
  'Patient presented with low mood and empty fridge. Administered Classic Stabilized. Symptoms improved within 4 spoons.',
  'Follow-up note: patient claims “just one bite” but container returned clinically empty. Prognosis: recurring weekend visits.',
  'Observation: Pistachio Protocol caused prolonged eye contact with dessert. No intervention required.',
];

const issueCards = issues
  .map(
    (issue) => `
      <article data-reveal>
        <span class="issue-marker issue-marker--plaster" aria-hidden="true"><i></i></span>
        <h3>${issue.title}</h3>
        <p>${issue.copy}</p>
      </article>
    `,
  )
  .join('');

const flavorCards = flavors
  .map(
    (flavor, index) => `
      <article class="rx-card" data-reveal>
        <div class="rx-card__top">
          <span class="rx-mark">R<sub>x</sub></span>
          <span class="micro-label">case ${String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3>${flavor.name}</h3>
        <dl>
          <div><dt>Latin</dt><dd>${flavor.latin}</dd></div>
          <div><dt>Dosage</dt><dd>${flavor.dose}</dd></div>
          <div><dt>Side effects</dt><dd>${flavor.sides.join(' · ')}</dd></div>
        </dl>
      </article>
    `,
  )
  .join('');

const reviewCards = reviews
  .map(
    (review, index) => `
      <figure class="note-card" data-reveal>
        <div class="note-card__meta">
          <span>patient note ${String(index + 1).padStart(2, '0')}</span>
          <span>status: treated</span>
        </div>
        <blockquote>${review}</blockquote>
        <div class="redactions" aria-hidden="true"><span></span><span></span><span></span></div>
      </figure>
    `,
  )
  .join('');

const app = document.querySelector('#app');

const brandLogo = `
  <span class="brand__mark" aria-hidden="true">
    <span class="brand__sieve"></span>
    <span class="brand__dust brand__dust--one"></span>
    <span class="brand__dust brand__dust--two"></span>
    <span class="brand__dust brand__dust--three"></span>
    <span class="brand__dust brand__dust--four"></span>
  </span>
  <span class="brand__word">Dokimisu</span>
`;

app.innerHTML = `
  <header class="site-header" aria-label="Dokimisu header">
    <a class="brand" href="#top" aria-label="Dokimisu home">${brandLogo}</a>
    <nav aria-label="Primary navigation">
      <a href="#diagnosis">Diagnosis</a>
      <a href="#menu">Menu</a>
      <a href="#doctor">Doctor</a>
    </nav>
    <a class="header-cta" href="${whatsappUrl}" target="_blank" rel="noreferrer">WhatsApp intake</a>
  </header>

  <main id="top">
    <section class="hero section-grid" aria-labelledby="hero-title">
      <div class="hero__copy" data-reveal>
        <p class="micro-label">weekend tiramisu clinic</p>
        <h1 id="hero-title">Premium tiramisu. Doctor's wink.</h1>
        <p class="hero__tagline">Order during the week; every tray is made fresh and delivered or picked up on weekends. Calm design, warm layers, and just enough clinic humour.</p>
        <div class="hero__actions">
          <a class="whatsapp-button" href="${whatsappUrl}" target="_blank" rel="noreferrer">Bestel via WhatsApp</a>
          <a class="ghost-button" href="#menu">Bekijk het menu</a>
        </div>
        <ul class="hero__facts" aria-label="Clinic facts">
          <li><span>Order window</span><strong>Weekdays</strong></li>
          <li><span>Made fresh</span><strong>Weekends</strong></li>
          <li><span>Pickup / delivery</span><strong>By intake</strong></li>
        </ul>
      </div>

      <div class="hero__media" data-reveal>
        <figure class="photo-card photo-card--portrait" data-parallax="0.09">
          <img src="${heroImage}" alt="Editorial Dokimisu tiramisu cup with cocoa topping" width="1024" height="1536" fetchpriority="high" decoding="async" />
        </figure>
        <aside class="intake-card" aria-label="Weekend treatment plan" data-reveal>
          <div class="intake-card__head">
            <span>Weekend treatment plan</span>
            <span>dok-01</span>
          </div>
          <div class="intake-card__visual" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <dl>
            <div><dt>Order</dt><dd>During weekdays</dd></div>
            <div><dt>Layered</dt><dd>Fresh in the weekend</dd></div>
            <div><dt>Handover</dt><dd>Pickup or delivery by intake</dd></div>
            <div><dt>Batch</dt><dd>Limited, chilled, generous</dd></div>
          </dl>
          <p>A softer intake card: less paperwork, more cocoa, same tiny medical wink.</p>
        </aside>
      </div>
    </section>

    <section class="ticker" aria-label="Brand phrases">
      <div class="ticker__track">
        <span>fresh made tiramisu</span>
        <span>orders are taken during weekdays and made in weekends!</span>
        <span>weekend only</span>
        <span>cold chain emotionally respected</span>
        <span>fresh made tiramisu</span>
        <span>orders are taken during weekdays and made in weekends!</span>
      </div>
    </section>

    <section class="section-block warmth-section" aria-labelledby="warmth-title">
      <div class="section-heading" data-reveal>
        <p class="micro-label">new warmth, same clinic</p>
        <h2 id="warmth-title">Minimal outside. Ridiculously comforting underneath.</h2>
      </div>
      <div class="warmth-grid">
        <article class="warmth-card" data-reveal>
          <span class="issue-marker" aria-hidden="true"><i></i></span>
          <h3>Warmer brand, cleaner layout</h3>
          <p>The clinic idea stays, but it now has breathing room: softer cards, cocoa details, and no random overlap with the tiramisu photo.</p>
        </article>
        <article class="warmth-card warmth-card--accent" data-reveal>
          <p class="micro-label">ordering rhythm</p>
          <p>First order during the week. Dokimisu makes and delivers the weekend batches fresh, chilled, and intentionally limited.</p>
        </article>
      </div>
    </section>

    <section class="section-block" id="diagnosis" aria-labelledby="diagnosis-title">
      <div class="section-heading" data-reveal>
        <p class="micro-label">diagnosis</p>
        <h2 id="diagnosis-title">Why your taste buds suffer</h2>
      </div>
      <div class="editorial-layout">
        <div class="issues-grid">${issueCards}</div>
        <figure class="photo-card photo-card--landscape" data-reveal data-parallax="0.06">
          <img src="${sliceImage}" alt="Close-up tiramisu slice with cocoa dusting" width="1536" height="1024" loading="lazy" decoding="async" />
          <figcaption>Proper layers. Proper cocoa. Fully board-certified comfort.</figcaption>
        </figure>
      </div>
    </section>

    <section class="section-block prescription" id="menu" aria-labelledby="menu-title">
      <div class="section-heading" data-reveal>
        <p class="micro-label">prescription menu</p>
        <h2 id="menu-title">Prescribed in chilled doses</h2>
      </div>
      <div class="menu-spotlight">
        <div class="menu-copy" data-reveal>
          <p class="menu-copy__lead">Fresh made Tiramisu in limited weekend runs, with enough softness to feel generous and enough structure to survive a car ride without becoming dessert soup.</p>
          <div class="menu-points">
            <div>
              <span>Order</span>
              <strong>During weekdays</strong>
            </div>
            <div>
              <span>Made</span>
              <strong>Fresh in weekends</strong>
            </div>
            <div>
              <span>Clinic policy</span>
              <strong>First come, first spoon</strong>
            </div>
          </div>
        </div>
        <figure class="photo-card photo-card--landscape" data-reveal data-parallax="0.05">
          <img src="${packagingImage}" alt="Dokimisu takeaway packaging and tiramisu tub" width="1536" height="1024" loading="lazy" decoding="async" />
          <figcaption>Takeaway looks calm. The inside is the emotional event.</figcaption>
        </figure>
      </div>
      <div class="rx-grid">${flavorCards}</div>
    </section>

    <section class="section-block doctor-section" id="doctor" aria-labelledby="doctor-title">
      <div class="section-heading" data-reveal>
        <p class="micro-label">attending physician</p>
        <h2 id="doctor-title">One specialist. One weekend clinic.</h2>
      </div>
      <div class="doctor-shell">
        <article class="doctor-card" data-reveal>
          <div>
            <p class="micro-label">sole practitioner</p>
            <h3>Dr. Dokimisu</h3>
            <p>Dessert minimalist with a doctor's wink. Believes mascarpone deserves a treatment plan, not a mood board.</p>
          </div>
          <table>
            <tbody>
              <tr><th scope="row">Specialty</th><td>Tiramisu therapy</td></tr>
              <tr><th scope="row">Rounds</th><td>Friday to Sunday</td></tr>
              <tr><th scope="row">Batch size</th><td>Limited, intentionally</td></tr>
              <tr><th scope="row">Method</th><td>Cold, calm, precise</td></tr>
            </tbody>
          </table>
        </article>
        <aside class="doctor-note" data-reveal>
          <p class="micro-label">bedside manner</p>
          <p>Minimal medical humour, a clean white box, and one red cross doing just enough. Swiss clinic energy, but with mascarpone.</p>
        </aside>
      </div>
    </section>

    <section class="section-block" aria-labelledby="reviews-title">
      <div class="section-heading" data-reveal>
        <p class="micro-label">patient records</p>
        <h2 id="reviews-title">Recovered cases</h2>
      </div>
      <div class="notes-grid">${reviewCards}</div>
    </section>

    <section class="final-cta section-grid" aria-labelledby="cta-title">
      <div class="final-cta__copy" data-reveal>
        <p class="micro-label">intake open</p>
        <h2 id="cta-title">Your weekend condition is treatable.</h2>
        <p>Send your symptoms on WhatsApp during the week and Dokimisu replies with current weekend availability, pickup options, and the most appropriate level of intervention.</p>
        <a class="whatsapp-button" href="${whatsappUrl}" target="_blank" rel="noreferrer">Reserve your tray</a>
      </div>
      <figure class="photo-card photo-card--landscape final-cta__media" data-reveal data-parallax="0.04">
        <img src="${sliceImage}" alt="Close-up tiramisu served with cocoa and spoon" width="1536" height="1024" loading="lazy" decoding="async" />
      </figure>
    </section>
  </main>

  <footer class="site-footer">
    <a class="brand" href="#top" aria-label="Dokimisu home">${brandLogo}</a>
    <nav aria-label="Footer navigation">
      <a href="#diagnosis">Diagnosis</a>
      <a href="#menu">Menu</a>
      <a href="#doctor">Doctor</a>
    </nav>
    <p>© ${new Date().getFullYear()} Dokimisu. Weekend clinic for tiramisu-sensitive patients.</p>
  </footer>
`;

const revealItems = [...document.querySelectorAll('[data-reveal]')];

if (revealItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: '0px 0px -8% 0px',
    },
  );

  revealItems.forEach((item, index) => {
    item.style.setProperty('--delay', `${Math.min(index * 45, 240)}ms`);
    revealObserver.observe(item);
  });
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const parallaxItems = prefersReducedMotion ? [] : [...document.querySelectorAll('[data-parallax]')];

if (parallaxItems.length) {
  let ticking = false;

  const updateParallax = () => {
    const viewportCenter = window.innerHeight / 2;

    parallaxItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const factor = Number(item.dataset.parallax || 0.05);
      const itemCenter = rect.top + rect.height / 2;
      const offset = Math.max(Math.min((viewportCenter - itemCenter) * factor, 22), -22);
      item.style.setProperty('--parallax-offset', `${offset.toFixed(1)}px`);
    });

    ticking = false;
  };

  const requestTick = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateParallax);
  };

  updateParallax();
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);
}
