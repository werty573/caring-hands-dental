// Static site builder for the Caring Hands Dental Centre concept. Run: node _build/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const U = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
const IMG = {
  hero: '1609207825181-52d3214556dd', clinic: '1629909615184-74f495363b67', clinic2: '1445527815219-ecbfec67492e',
  general: '1606811971618-4486d14f3f99', brush: '1607613009820-a29f7bb81c04', cosmetic: '1468493858157-0da44aaf1d13',
  ortho: '1609840114035-3c981b782dfe', implant: '1593022356769-11f762e25ed9', kids: '1503454537195-1dcabb73ffb9',
  family: '1609220136736-443140cffec6', explain: '1606811841689-23dfddce3e95', chair: '1598256989800-fe5f95da9787',
  xray: '1588776814546-1ffcf47267a5',
};
const TEL = 'tel:+18682222273', TEL2 = 'tel:+18683892273', MAIL = 'mailto:chdentalcentre@gmail.com';
const ADDR = 'Corner Eastern Main Road and Lower Railway Road, Arouca';
const MAP = 'https://www.google.com/maps?q=10.6354174,-61.3436235&z=17&output=embed';
const DIR = 'https://www.google.com/maps/dir/?api=1&destination=10.6354174,-61.3436235';

const SERVICES = [
  { slug: 'general-cleanings', title: 'Check-ups and cleanings', nav: 'Check-ups & cleanings', icon: 'tooth', img: IMG.general,
    short: 'Routine exams, scaling and polishing, fillings and the everyday care that keeps small problems small.',
    h1: 'Check-ups and cleanings that keep things simple',
    lead: 'A regular visit is the easiest way to protect your teeth. We look, we clean, we explain what we see, and we only suggest treatment you actually need.',
    involves: [['Talk first', 'We ask about any pain, sensitivity or worries, and update your medical history.'], ['Full examination', 'Teeth, gums, bite and soft tissues are checked, with X-rays only when they are useful.'], ['Scale and polish', 'Hardened plaque is removed and teeth are polished smooth.'], ['Plan together', 'You leave knowing what is healthy, what to watch, and when to come back.']],
    good: ['Adults and teens due for a routine visit', 'Bleeding or tender gums', 'Fillings for cavities and worn teeth', 'Anyone who has not seen a dentist in a while'],
    faq: [['How often should I come in?', 'Most people do well with a check-up and cleaning every six months. If your gums need extra care we may suggest coming more often.'], ['Does a cleaning hurt?', 'It should not. If your teeth are sensitive, tell us and we will go gently and take breaks.'], ['It has been years since my last visit. Is that a problem?', 'Not at all. There is no judgement here. We start from where you are today.']] },
  { slug: 'cosmetic-whitening', title: 'Cosmetic and whitening', nav: 'Cosmetic & whitening', icon: 'sparkle', img: IMG.cosmetic,
    short: 'Professional teeth whitening and cosmetic work for a brighter, more even smile.',
    h1: 'A brighter smile, done properly',
    lead: 'Cosmetic dentistry and teeth whitening are part of what we do every week. We start by checking that your teeth and gums are healthy, then plan the result you want.',
    involves: [['Smile consult', 'Tell us what bothers you: colour, chips, gaps or uneven edges.'], ['Health check first', 'Cavities and gum problems are treated before any whitening.'], ['Your treatment', 'Whitening, tooth-coloured bonding or other cosmetic options, matched to your goals.'], ['Aftercare', 'Simple advice to keep the result looking fresh for longer.']],
    good: ['Stains from coffee, tea or smoking', 'Chipped or uneven front teeth', 'Before a wedding or big event', 'Old fillings that no longer match'],
    faq: [['Is whitening safe for my teeth?', 'Professional whitening under a dentist\'s care is considered safe for healthy teeth. Some people feel short-term sensitivity, which settles.'], ['Will whitening change my crowns or fillings?', 'No. Whitening only lightens natural enamel, so we plan around any existing work.'], ['How long does whitening last?', 'It varies with diet and habits. Many people simply top up from time to time.']] },
  { slug: 'orthodontics', title: 'Orthodontics', nav: 'Orthodontics', icon: 'smiley', img: IMG.ortho,
    short: 'Assessment for crooked or crowded teeth, with options such as braces and clear aligners.',
    h1: 'Straighter teeth, with a plan you understand',
    lead: 'Crowded, crooked or gapped teeth can be harder to clean as well as harder to love. We assess your bite and talk you through the options that suit your age and lifestyle.',
    involves: [['Assessment', 'An exam of your bite, with photos and X-rays where needed.'], ['Options explained', 'Fixed braces, clear aligners or retainers, with honest pros and cons.'], ['Treatment', 'Regular, short review visits while your teeth move.'], ['Keep the result', 'A retainer plan so your teeth stay where they belong.']],
    good: ['Crowded or overlapping teeth', 'Gaps between teeth', 'Overbite or underbite concerns', 'Teens and adults'],
    note: 'Which orthodontic treatments are offered in-house, and which are referred to a specialist, will be confirmed by the practice.',
    faq: [['Am I too old for braces?', 'No. Adults straighten their teeth all the time, and clear aligners are a popular discreet option.'], ['How long does treatment take?', 'It depends on the case. Your assessment gives you a realistic timeline before you commit.']] },
  { slug: 'implants-extractions', title: 'Extractions and implants', nav: 'Extractions & implants', icon: 'bandaids', img: IMG.implant,
    short: 'Gentle extractions, including wisdom teeth, and options to replace missing teeth.',
    h1: 'Extractions and tooth replacement, handled gently',
    lead: 'Sometimes a tooth cannot be saved, and wisdom teeth often cause trouble. We take the time to numb properly, explain each step, and plan what comes next.',
    involves: [['Examination', 'We check the tooth and take an X-ray so there are no surprises.'], ['Comfort first', 'Local anaesthetic, and we confirm you are numb before starting.'], ['The extraction', 'Done carefully, with clear aftercare instructions to take home.'], ['Replacing the gap', 'Options such as implants, bridges or dentures, discussed when you are ready.']],
    good: ['Painful or impacted wisdom teeth', 'Broken or badly decayed teeth', 'Missing teeth you want replaced', 'Loose dentures'],
    note: 'Implant treatment availability and any specialist referrals will be confirmed by the practice.',
    faq: [['Does a wisdom tooth extraction hurt?', 'You should feel pressure but not pain during the procedure. Some soreness afterwards is normal and settles within days.'], ['What should I do after an extraction?', 'Rest, avoid rinsing hard or smoking for the first day, and follow the aftercare sheet. Call us if bleeding or pain gets worse.']] },
  { slug: 'childrens-dentistry', title: 'Children\'s dentistry', nav: 'Children\'s dentistry', icon: 'baby', img: IMG.kids,
    short: 'Friendly first visits, check-ups and prevention to help children grow up unafraid of the dentist.',
    h1: 'Good habits, and no fear of the dentist',
    lead: 'A child\'s first visits shape how they feel about dentists for life. We keep them short, kind and positive, and we show parents how to protect little teeth at home.',
    involves: [['Meet and explore', 'Your child sits in the chair, meets the team and sees the tools.'], ['Gentle check', 'A quick look at teeth and gums, counting teeth together.'], ['Prevention', 'Cleaning and advice on brushing, snacks and drinks.'], ['Parent chat', 'What to watch for as new teeth come through.']],
    good: ['First visit around the first birthday', 'Toddlers and school-age children', 'Children who are nervous', 'Teething and brushing questions'],
    faq: [['When should my child first see a dentist?', 'Around the time the first tooth appears, or by their first birthday.'], ['Can I stay with my child?', 'Yes. Parents are welcome in the room, and young children usually feel safer that way.']] },
];

const NAV = [['', 'Home'], ['about/', 'About'], ['services/', 'Services'], ['new-patients/', 'New patients'], ['faqs/', 'FAQs'], ['contact/', 'Contact']];

const ic = (n, cls = '') => `<i class="ph-light ph-${n}${cls ? ' ' + cls : ''}" aria-hidden="true"></i>`;
const btn = (href, label, kind = 'primary', icon = 'arrow-up-right', extra = '') => `<a class="btn btn-${kind}${extra ? ' ' + extra : ''}" href="${href}">${label}<span class="i">${ic(icon)}</span></a>`;

function layout({ depth, path, title, desc, body, base = '' }) {
  const p = base ? '' : '../'.repeat(depth);
  const cur = (href) => (href === '' ? path === '' : path.startsWith(href)) ? ' aria-current="page"' : '';
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${base ? `<base href="${base}">` : ''}
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#F2F5F7">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${U(IMG.hero, 1200)}">
<script>try{var t=localStorage.getItem('chd-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="preconnect" href="https://api.fontshare.com"><link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700,800&display=swap">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/light/style.css">
<link rel="stylesheet" href="${p}assets/site.css">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%232C5B94'/%3E%3Ctext x='16' y='21.5' font-size='15' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'%3ECH%3C/text%3E%3C/svg%3E">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Dentist","name":"Caring Hands Dental Centre Ltd","telephone":"+1-868-222-2273","email":"chdentalcentre@gmail.com","address":{"@type":"PostalAddress","streetAddress":"Corner Eastern Main Road and Lower Railway Road","addressLocality":"Arouca","addressCountry":"TT"},"geo":{"@type":"GeoCoordinates","latitude":10.6354174,"longitude":-61.3436235},"openingHours":["Mo-Fr 08:00-16:00","Sa 08:00-14:00"],"foundingDate":"2020"}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="grain" aria-hidden="true"></div>
<header class="nav" aria-label="Main">
  <a class="brand" href="${p || './'}"><span class="mark">${ic('hand-heart')}</span><span>Caring Hands<small>Dental Centre, Arouca</small></span></a>
  <ul>${NAV.map(([h, l]) => `<li><a href="${p}${h}"${cur(h)}>${l}</a></li>`).join('')}</ul>
  <button class="icon-btn theme-toggle" type="button" aria-label="Switch light or dark theme">${ic('moon')}${ic('sun')}</button>
  ${btn(p + 'book/', 'Book a visit', 'primary', 'arrow-up-right', 'book-btn')}
  <button class="icon-btn burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
</header>
<div class="mobile-menu" aria-hidden="true">
  ${NAV.map(([h, l]) => `<a class="m-link" href="${p}${h}">${l}</a>${h === 'services/' ? `<div class="m-sub">${SERVICES.map(s => `<a href="${p}services/${s.slug}/">${s.nav}</a>`).join('')}</div>` : ''}`).join('\n  ')}
  <a class="m-link" href="${p}book/">Book a visit</a>
  <div class="m-foot">${btn(TEL, 'Call 868-222-2273', 'ghost', 'phone')}</div>
</div>
<main id="main">
${body(p)}
</main>
<footer class="site">
  <div class="wrap">
    <div class="f-grid">
      <div><a class="brand" href="${p || './'}"><span class="mark">${ic('hand-heart')}</span><span>Caring Hands Dental Centre</span></a>
        <p>Patient-oriented, passion-driven dentistry in a clean, modern and relaxing practice. Caring for Arouca since 2020.</p></div>
      <div><h4>Treatments</h4><ul>${SERVICES.map(s => `<li><a href="${p}services/${s.slug}/">${s.nav}</a></li>`).join('')}</ul></div>
      <div><h4>Practice</h4><ul><li><a href="${p}about/">About us</a></li><li><a href="${p}new-patients/">New patients</a></li><li><a href="${p}faqs/">FAQs</a></li><li><a href="${p}book/">Book a visit</a></li><li><a href="${p}contact/">Contact</a></li></ul></div>
      <div><h4>Visit</h4><ul><li><a href="${TEL}">868-222-2273</a></li><li><a href="${TEL2}">868-389-2273</a></li><li><a href="${MAIL}">chdentalcentre@gmail.com</a></li><li>Mon to Fri, 8 am to 4 pm</li><li>Sat, 8 am to 2 pm</li></ul></div>
    </div>
    <div class="f-base"><span>Caring Hands Dental Centre Ltd, ${ADDR}, Trinidad and Tobago.</span><span>Concept website by Portside Digital. Details from public listings, to be confirmed by the practice.</span></div>
  </div>
</footer>
<nav class="dock" aria-label="Quick actions"><a href="${TEL}">${ic('phone')} Call</a><a class="p" href="${p}book/">${ic('calendar-check')} Book a visit</a></nav>
<script src="${p}assets/site.js"></script>
</body>
</html>`;
}

const pageHead = (crumbs, h1, lead, img) => `<section class="page-head"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb">${crumbs}</nav>
  <h1 class="rv">${h1}</h1>
  ${lead ? `<p class="lead rv">${lead}</p>` : ''}
  ${img ? `<div class="head-media sc"><img src="${U(img)}" alt="" loading="eager"></div>` : ''}
</div></section>`;

const closing = (p, h = 'Ready when you are.') => `<section class="section tight"><div class="wrap"><div class="closing rv">
  <div><h2>${h}</h2><p>Book online in under a minute, or call the front desk and we will find a time that suits you.</p></div>
  <div class="cta-row">${btn(p + 'book/', 'Book a visit', 'light')}${btn(TEL, '868-222-2273', 'light', 'phone', 'btn-alt')}</div>
</div></div></section>`;

const hoursRows = `<div class="hrs"><div><span>Monday to Friday</span><b>8 am to 4 pm</b></div><div><span>Saturday</span><b>8 am to 2 pm</b></div><div><span>Sunday</span><b>Closed</b></div></div>`;

// ---------------- pages ----------------
const pages = [];

pages.push({ path: '', title: 'Caring Hands Dental Centre | Dentist in Arouca, Trinidad', desc: 'Calm, modern dental care in Arouca. Check-ups, whitening, extractions, children\'s dentistry and more. Book online or call 868-222-2273.',
  body: (p) => `
<section class="hero"><div class="wrap">
  <div class="hero-frame">
    <img src="${U(IMG.hero, 2000)}" alt="A bright, modern dental treatment room with large windows" fetchpriority="high">
    <div class="hero-copy">
      <span class="eyebrow rise">Dental centre in Arouca</span>
      <h1 class="rise d1">Gentle dentistry for the whole family.</h1>
      <p class="sub rise d2">A clean, modern practice where you are listened to first and treated with real care.</p>
      <div class="cta-row rise d3">${btn(p + 'book/', 'Book a visit', 'primary')}${btn(TEL, 'Call the practice', 'light', 'phone')}</div>
    </div>
  </div>
  <div class="hours-strip rv">
    <div class="status" data-status><span class="dot"></span><div><span data-msg>Opening hours</span><small>Mon to Fri 8 am to 4 pm, Sat 8 am to 2 pm</small></div></div>
    <div class="week" aria-label="Opening hours">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => `<div><b>${d}</b>${i < 5 ? '8-4' : i === 5 ? '8-2' : 'Closed'}</div>`).join('')}</div>
    <div class="strip-addr">Cor. Eastern Main Rd and Lower Railway Rd<br><a href="${p}contact/">Directions and map</a></div>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <p class="statement" data-reveal>We are patient oriented <span class="pill-img" style="background-image:url(${U(IMG.explain, 400)})" aria-hidden="true"></span> and passion driven, in a clean, modern space <span class="pill-img" style="background-image:url(${U(IMG.clinic, 400)})" aria-hidden="true"></span> built to make a dental visit feel relaxed.</p>
  <div class="statement-foot rv">
    <div><b>Since 2020</b>Serving Arouca and the East-West Corridor from the corner of Eastern Main Road.</div>
    <div><b>Six days</b>Open Monday to Saturday, with early 8 am starts before work or school.</div>
    <div><b>Every age</b>From a toddler's first check-up to replacing missing teeth.</div>
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <h2 class="big rv">Treatments, explained in plain language.</h2>
  <div class="acc-h rv">
    ${SERVICES.map((s, i) => `<a href="${p}services/${s.slug}/"${i === 0 ? ' class="on"' : ''}>
      <img src="${U(s.img, 1100)}" alt="" loading="lazy">
      <span class="acc-ic">${ic(s.icon)}</span>
      <div class="acc-in"><h3>${s.title}</h3><p class="acc-body">${s.short}</p></div>
    </a>`).join('')}
  </div>
  <p style="margin-top:26px" class="rv"><a class="link-arrow" href="${p}services/">See all treatments ${ic('arrow-right')}</a></p>
</div></section>

<section class="section"><div class="wrap visit">
  <div class="visit-media"><div class="bezel sc"><div class="core"><img src="${U(IMG.chair, 1000)}" alt="A dental chair in a quiet treatment room" loading="lazy"></div></div></div>
  <div>
    <h2 class="big rv">Your first visit, step by step.</h2>
    <p class="lead rv">Nervous about the dentist? Most people are. Here is exactly what happens, so nothing comes as a surprise.</p>
    <ol class="steps">
      <li class="rv"><span class="si">${ic('calendar-check')}</span><div><h3>Book a time</h3><p>Online in under a minute, or by phone. Tell us if anything hurts so we can see you sooner.</p></div></li>
      <li class="rv"><span class="si">${ic('chat-circle-text')}</span><div><h3>Talk it through</h3><p>A few minutes to hear your concerns and go over your medical history before anything starts.</p></div></li>
      <li class="rv"><span class="si">${ic('tooth')}</span><div><h3>Check and clean</h3><p>A gentle examination and cleaning. You can raise a hand to pause at any time.</p></div></li>
      <li class="rv"><span class="si">${ic('clipboard-text')}</span><div><h3>Leave with a plan</h3><p>Clear next steps, what each option involves, and no pressure to decide on the spot.</p></div></li>
    </ol>
    <p style="margin-top:28px" class="rv"><a class="link-arrow" href="${p}new-patients/">New patient guide ${ic('arrow-right')}</a></p>
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <h2 class="big rv">Questions we hear a lot.</h2>
  <div class="faq-grid">
    <div class="qa rv"><h3>Do you see children?</h3><p>Yes. We welcome children from their first tooth, and parents can stay in the room.</p></div>
    <div class="qa rv"><h3>Can I come in on a Saturday?</h3><p>Yes, we are open Saturdays from 8 am to 2 pm. Saturday slots go quickly, so book ahead.</p></div>
    <div class="qa rv"><h3>I have a toothache. What should I do?</h3><p>Call 868-222-2273 as early as you can. We will do our best to see you the same day.</p></div>
    <div class="qa rv"><h3>Do you do teeth whitening?</h3><p>Yes. We check your teeth and gums first, then recommend the whitening approach that suits you.</p></div>
  </div>
  <p style="margin-top:26px" class="rv"><a class="link-arrow" href="${p}faqs/">All FAQs ${ic('arrow-right')}</a></p>
</div></section>

<section class="section tight"><div class="wrap find">
  <div class="find-card rv">
    <h2 class="big" style="font-size:clamp(1.9rem,3vw,2.6rem)">Find us in Arouca.</h2>
    <dl>
      <div><dt>Address</dt><dd>${ADDR}</dd></div>
      <div><dt>Phone</dt><dd><a href="${TEL}">868-222-2273</a> or <a href="${TEL2}">868-389-2273</a></dd></div>
      <div><dt>Email</dt><dd><a href="${MAIL}">chdentalcentre@gmail.com</a></dd></div>
      <div><dt>Hours</dt><dd>Mon to Fri 8 am to 4 pm, Sat 8 am to 2 pm, Sun closed</dd></div>
    </dl>
    <div class="cta-row">${btn(DIR, 'Get directions', 'ghost', 'map-pin')}</div>
  </div>
  <div class="map rv"><iframe title="Map showing Caring Hands Dental Centre in Arouca" src="${MAP}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
</div></section>
${closing(p)}` });

pages.push({ path: 'about/', title: 'About us | Caring Hands Dental Centre, Arouca', desc: 'A patient-oriented dental centre in Arouca, Trinidad, caring for families since 2020.',
  body: (p) => `${pageHead(`<a href="${p}">Home</a><span>/</span><span>About</span>`, 'Dentistry with a gentle, caring hand.', 'Caring Hands Dental Centre opened in Arouca in 2020 with a simple idea: put the patient first, and make every visit feel calm, clean and unhurried.', IMG.clinic)}
<section class="section"><div class="wrap">
  <h2 class="big rv">What we stand for.</h2>
  <div class="bento">
    <div class="c c4 tint rv"><div class="big-n">2020</div><h3>Rooted in Arouca</h3><p>A local practice on the corner of Eastern Main Road and Lower Railway Road, easy to reach from Arima, D'Abadie, Tacarigua and beyond.</p></div>
    <div class="c c2 img sc"><img src="${U(IMG.explain, 900)}" alt="A dentist explaining a treatment to a patient" loading="lazy"></div>
    <div class="c c2 ink rv">${ic('hand-heart', '')}<h3 style="margin-top:14px">Patient oriented</h3><p>You are heard before you are treated. Questions are always welcome.</p></div>
    <div class="c c4 rv"><h3>Clean, modern, relaxing</h3><p>A bright practice with up-to-date equipment and strict hygiene, designed to take the edge off a dental visit. If you are anxious, tell us: we slow down, explain every step, and you stay in control.</p></div>
  </div>
</div></section>
<section class="section tight"><div class="wrap">
  <h2 class="big rv">Meet the team.</h2>
  <p class="lead rv">Profiles of our dentists and staff, with their own photos and qualifications, will appear here.</p>
  <div class="team">
    ${[['Principal dentist', 'tooth'], ['Associate dentist', 'tooth'], ['Front desk and patient care', 'users']].map(([r, i]) => `<div class="bezel member rv"><div class="core"><span class="avatar">${ic(i)}</span><span class="tbc">Name to be confirmed</span><h3>${r}</h3><p class="muted">Qualifications, registration and a short welcome note will go here.</p></div></div>`).join('')}
  </div>
</div></section>
${closing(p, 'Come and meet us.')}` });

pages.push({ path: 'services/', title: 'Dental treatments | Caring Hands Dental Centre, Arouca', desc: 'Check-ups and cleanings, cosmetic and whitening, orthodontics, extractions and implants, and children\'s dentistry in Arouca.',
  body: (p) => `${pageHead(`<a href="${p}">Home</a><span>/</span><span>Services</span>`, 'Everything your smile needs, under one roof.', 'From routine cleanings to replacing a missing tooth, every treatment starts with a conversation and a clear plan.', null)}
<section class="section tight" style="padding-top:20px"><div class="wrap">
  <div class="svc-list">
    ${SERVICES.map((s, i) => `<a class="svc${i < 2 ? ' wide' : ''} rv" href="${p}services/${s.slug}/">
      <div class="ph-wrap"><img src="${U(s.img, 1000)}" alt="" loading="lazy"></div>
      <div class="t"><h3>${s.title}</h3><p>${s.short}</p><span class="link-arrow">Learn more ${ic('arrow-right')}</span></div></a>`).join('')}
  </div>
  <div class="also rv"><b>Also ask us about</b>${[['Fillings', 'tooth'], ['Root canal treatment', 'first-aid'], ['Dentures', 'smiley'], ['Gum care', 'drop'], ['Dental X-rays', 'scan'], ['Toothache appointments', 'clock']].map(([l, i]) => `<span class="chip">${ic(i)}${l}</span>`).join('')}</div>
</div></section>
${closing(p)}` });

SERVICES.forEach((s) => pages.push({ path: `services/${s.slug}/`, title: `${s.title} in Arouca | Caring Hands Dental Centre`, desc: s.short,
  body: (p) => `${pageHead(`<a href="${p}">Home</a><span>/</span><a href="${p}services/">Services</a><span>/</span><span>${s.title}</span>`, s.h1, s.lead, s.img)}
<section class="section tight"><div class="wrap detail">
  <div class="prose">
    <h2 class="rv">What to expect</h2>
    <ol class="flow">${s.involves.map(([b, t]) => `<li class="rv"><b>${b}</b><span>${t}</span></li>`).join('')}</ol>
    ${s.note ? `<div class="note rv">${ic('info')}<span>${s.note}</span></div>` : ''}
    <h2 class="rv">Often a good fit for</h2>
    <ul class="ticks">${s.good.map(g => `<li class="rv">${ic('check-circle')}<span>${g}</span></li>`).join('')}</ul>
    <h2 class="rv">Common questions</h2>
    <div class="rv">${s.faq.map(([q, a]) => `<details class="q"><summary>${q}${ic('plus')}</summary><div class="a">${a}</div></details>`).join('')}</div>
  </div>
  <aside class="aside">
    <div class="bezel"><div class="core"><h3>Book this treatment</h3><p class="muted">Pick a day and time online. We confirm by phone.</p>${btn(`${p}book/?service=${s.slug}`, 'Book a visit', 'primary')}${hoursRows}<a class="link-arrow" href="${TEL}">${ic('phone')} 868-222-2273</a></div></div>
    <div class="bezel"><div class="core"><h3>Other treatments</h3><nav>${SERVICES.map(o => `<a href="${p}services/${o.slug}/"${o.slug === s.slug ? ' aria-current="page"' : ''}>${o.nav}${ic('arrow-right')}</a>`).join('')}</nav></div></div>
  </aside>
</div></section>
${closing(p)}` }));

pages.push({ path: 'new-patients/', title: 'New patients | Caring Hands Dental Centre, Arouca', desc: 'What to bring, what happens at your first visit, and how we help nervous patients feel at ease.',
  body: (p) => `${pageHead(`<a href="${p}">Home</a><span>/</span><span>New patients</span>`, 'New here? Welcome.', 'Everything you need to know before your first visit, so you can walk in feeling prepared.', IMG.clinic2)}
<section class="section tight"><div class="wrap">
  <div class="np-grid">
    <div class="np-card rv">${ic('identification-card', 'big')}<h3>What to bring</h3><ul><li>A form of ID</li><li>A list of any medicines you take</li><li>Your health insurance details, if you have cover</li><li>Any recent dental X-rays or records</li></ul></div>
    <div class="np-card rv">${ic('clock', 'big')}<h3>Arriving</h3><ul><li>Come about 10 minutes early to fill in a short form</li><li>Children under 18 need a parent or guardian</li><li>Running late? Call 868-222-2273 and we will adjust</li></ul></div>
  </div>
  <div class="calm">
    <div class="np-card tint rv">${ic('heart', 'big')}<h3>If you feel nervous</h3><p class="muted" style="margin-bottom:12px">Dental anxiety is common, and nothing to be embarrassed about.</p><ul><li>Tell us when you book, so we can allow extra time</li><li>Agree a stop signal, like raising your hand</li><li>We explain each step before we do it</li><li>Bring headphones and your own music if it helps</li></ul></div>
    <div class="img-card sc"><img src="${U(IMG.brush, 1000)}" alt="Bamboo toothbrushes in a glass jar" loading="lazy"></div>
  </div>
</div></section>
<section class="section tight"><div class="wrap" style="max-width:880px">
  <h2 class="big rv">Payment and insurance.</h2>
  <p class="lead rv">Accepted payment methods and the insurance plans the practice works with will be listed here once confirmed. Until then, call the front desk and we will happily answer.</p>
  <div class="note rv">${ic('info')}<span>Treatment costs are always discussed before any work begins, so there are no surprises on the day.</span></div>
</div></section>
${closing(p, 'Book your first visit.')}` });

const FAQS = [
  ['visits', 'How often should I have a check-up?', 'For most people, every six months. If you have gum problems or a history of cavities we may suggest more frequent visits.'],
  ['visits', 'Are you open on weekends?', 'We are open Saturdays from 8:00 am to 2:00 pm. We are closed on Sundays.'],
  ['visits', 'How long does a first appointment take?', 'Allow about 45 minutes to an hour for a first visit, including a short form and a full check-up.'],
  ['visits', 'What if I need to cancel?', 'Please call 868-222-2273 as early as you can so we can offer the time to someone else.'],
  ['treatment', 'I have a toothache. Can you see me today?', 'Call as early in the day as possible. We keep time aside for people in pain and will do our best to fit you in.'],
  ['treatment', 'Do you offer teeth whitening?', 'Yes. Cosmetic dentistry and teeth whitening are among our services. We check your oral health first.'],
  ['treatment', 'Do you remove wisdom teeth?', 'Yes, wisdom tooth problems are something we treat. Complex cases may be referred to an oral surgeon.'],
  ['treatment', 'Can you replace a missing tooth?', 'There are several options, such as bridges, dentures and implants. We explain each one at your consultation.'],
  ['children', 'At what age should my child first visit?', 'Around the first tooth, or by their first birthday at the latest.'],
  ['children', 'Can I stay with my child during the visit?', 'Yes. Parents and guardians are welcome in the treatment room.'],
  ['children', 'How do I stop my child from being scared?', 'Keep it positive, avoid words like "hurt" or "needle", and let us take it slowly. Early, easy visits help a lot.'],
  ['payment', 'How much does a check-up cost?', 'Fees will be listed once confirmed by the practice. Call us and we will give you a clear price before your visit.'],
  ['payment', 'Do you accept health insurance?', 'The insurance plans accepted will be confirmed by the practice. Please bring your card to your appointment.'],
];
const CATS = [['all', 'All'], ['visits', 'Visits'], ['treatment', 'Treatment'], ['children', 'Children'], ['payment', 'Fees and insurance']];
pages.push({ path: 'faqs/', title: 'FAQs | Caring Hands Dental Centre, Arouca', desc: 'Answers to common questions about visits, treatments, children and payment at Caring Hands Dental Centre.',
  body: (p) => `${pageHead(`<a href="${p}">Home</a><span>/</span><span>FAQs</span>`, 'Answers, before you even ask.', null, null)}
<section class="section tight" style="padding-top:0"><div class="wrap">
  <div class="faq-tools rv">
    <label class="search">${ic('magnifying-glass')}<input id="faq-q" type="search" placeholder="Search questions, for example whitening" aria-label="Search FAQs"></label>
    <div class="tabs" role="group" aria-label="Filter by topic">${CATS.map(([k, l], i) => `<button class="tab" type="button" data-cat="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>
  </div>
  <div class="faq-layout">
    <div>${FAQS.map(([c, q, a]) => `<details class="q" data-cat="${c}"><summary>${q}${ic('plus')}</summary><div class="a">${a}</div></details>`).join('')}
      <div class="empty" hidden>No questions match that search. Try another word, or call us on <a href="${TEL}">868-222-2273</a>.</div></div>
    <aside class="aside"><div class="bezel"><div class="core"><h3>Still have a question?</h3><p class="muted">The front desk is happy to help.</p>${btn(TEL, 'Call the practice', 'primary', 'phone')}<a class="link-arrow" href="${MAIL}">${ic('envelope-simple')} Email us</a></div></div></aside>
  </div>
</div></section>
${closing(p)}` });

pages.push({ path: 'book/', title: 'Book a visit | Caring Hands Dental Centre, Arouca', desc: 'Request a dental appointment online in three short steps.',
  body: (p) => `${pageHead(`<a href="${p}">Home</a><span>/</span><span>Book a visit</span>`, 'Book a visit in three steps.', 'Choose a treatment, pick a time, and leave your details. We call to confirm.', null)}
<section class="section tight" style="padding-top:0"><div class="wrap">
  <div class="book" id="booking">
    <div class="panel">
      <div class="progress" aria-hidden="true"><div>Treatment</div><div>Day and time</div><div>Your details</div><div>Done</div></div>
      <div data-step="1">
        <h2 class="step-h">What is the visit for?</h2><p class="muted">Not sure? Choose a check-up and we will take it from there.</p>
        <div class="opts">
          ${[...SERVICES.map(s => [s.slug, s.title, s.icon, s.short.split('.')[0].split(',')[0]]), ['toothache', 'Toothache or urgent problem', 'first-aid', 'Pain, swelling or a broken tooth']].map(([v, l, i, d]) => `<div class="opt"><input type="radio" name="service" id="sv-${v}" value="${v}" data-label="${l}"><label for="sv-${v}">${ic(i)}<span><b>${l}</b><span>${d}</span></span></label></div>`).join('')}
        </div>
      </div>
      <div data-step="2" hidden>
        <h2 class="step-h">Pick a day and time.</h2><p class="muted">Showing the next two weeks. We are closed on Sundays.</p>
        <div class="days" id="days" role="group" aria-label="Choose a day"></div>
        <div class="slots" id="slots" role="group" aria-label="Choose a time"></div>
        <p class="slot-note" id="slot-note">Choose a day to see available times.</p>
      </div>
      <div data-step="3" hidden>
        <h2 class="step-h">Your details.</h2><p class="muted">We only use these to confirm your appointment.</p>
        <div class="fields">
          <div class="field"><label for="f-name">Full name</label><input id="f-name" autocomplete="name"><span class="err">Please enter your name.</span></div>
          <div class="field"><label for="f-phone">Phone number</label><input id="f-phone" type="tel" autocomplete="tel" inputmode="tel"><span class="err">Please enter a phone number we can call.</span></div>
          <div class="field full"><label for="f-email">Email (optional)</label><input id="f-email" type="email" autocomplete="email"><span class="err">That email does not look right.</span></div>
          <div class="field full"><label>Have you visited us before?</label><div class="seg"><label><input type="radio" name="f-new" checked> First visit</label><label><input type="radio" name="f-new"> Returning patient</label></div></div>
          <div class="field full"><label for="f-notes">Anything we should know? (optional)</label><textarea id="f-notes"></textarea></div>
        </div>
      </div>
      <div data-step="4" hidden class="confirm">
        <div class="tick">${ic('check')}</div>
        <h2 class="step-h">Thank you, <span id="c-name"></span>. Your request is in.</h2>
        <p class="muted">We will call you to confirm <b id="c-what"></b> on <b id="c-when"></b>.</p>
        <span class="ref" id="c-ref"></span>
        <div class="cta-row"><a class="btn btn-ghost" id="c-ics" download="caring-hands-visit.ics" href="#">Add to calendar<span class="i">${ic('download-simple')}</span></a>${btn(p, 'Back to home', 'primary', 'house')}</div>
        <p class="demo-flag">This is a demonstration booking form. No request has been sent to the practice.</p>
      </div>
      <div class="step-nav">
        <button class="btn btn-ghost btn-plain" type="button" data-back>${ic('arrow-left')} Back</button>
        <button class="btn btn-primary" type="button" data-next><span class="lbl">Continue</span><span class="i">${ic('arrow-right')}</span></button>
      </div>
    </div>
    <aside class="aside summary"><div class="bezel"><div class="core">
      <h3>Your visit</h3>
      <dl><div><dt>Treatment</dt><dd id="s-service" class="empty-v">Not chosen yet</dd></div><div><dt>When</dt><dd id="s-when" class="empty-v">Not chosen yet</dd></div><div><dt>Name</dt><dd id="s-who" class="empty-v">Not chosen yet</dd></div><div><dt>Where</dt><dd>${ADDR}</dd></div></dl>
      <p class="muted" style="margin-top:18px;font-size:14.5px">In pain right now? Call <a href="${TEL}">868-222-2273</a> instead.</p>
    </div></div></aside>
  </div>
</div></section>` });

pages.push({ path: 'contact/', title: 'Contact and directions | Caring Hands Dental Centre, Arouca', desc: 'Call 868-222-2273, email chdentalcentre@gmail.com, or visit us at the corner of Eastern Main Road and Lower Railway Road, Arouca.',
  body: (p) => `${pageHead(`<a href="${p}">Home</a><span>/</span><span>Contact</span>`, 'We are easy to reach.', 'Call, email or drop in. The practice sits at the corner of Eastern Main Road and Lower Railway Road in Arouca.', null)}
<section class="section tight" style="padding-top:0"><div class="wrap">
  <div class="contact-grid">
    <a class="c-card rv" href="${TEL}">${ic('phone')}<h3>Call</h3><p>868-222-2273<br>868-389-2273</p></a>
    <a class="c-card rv" href="${MAIL}">${ic('envelope-simple')}<h3>Email</h3><p>chdentalcentre@gmail.com</p></a>
    <div class="c-card rv">${ic('clock')}<h3>Hours</h3><p>Mon to Fri, 8 am to 4 pm<br>Saturday, 8 am to 2 pm<br>Sunday, closed</p></div>
  </div>
</div></section>
<section class="section tight" style="padding-top:12px"><div class="wrap find">
  <div class="find-card rv">
    <h2 class="big" style="font-size:clamp(1.9rem,3vw,2.6rem)">Getting here.</h2>
    <dl>
      <div><dt>Address</dt><dd>Caring Hands Dental Centre Ltd<br>${ADDR}<br>Trinidad and Tobago</dd></div>
      <div><dt>By car</dt><dd>On the Eastern Main Road at Lower Railway Road. Parking details to be confirmed.</dd></div>
      <div><dt>By maxi or taxi</dt><dd>Any Arima or Port of Spain route along the Eastern Main Road passes the door.</dd></div>
    </dl>
    <div class="cta-row">${btn(DIR, 'Get directions', 'primary', 'map-pin')}</div>
  </div>
  <div class="map rv"><iframe title="Map showing Caring Hands Dental Centre in Arouca" src="${MAP}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
</div></section>
${closing(p)}` });

// write
for (const pg of pages) {
  const depth = pg.path ? pg.path.split('/').filter(Boolean).length : 0;
  const html = layout({ depth, path: pg.path, title: pg.title, desc: pg.desc, body: pg.body });
  const out = join(ROOT, pg.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}
writeFileSync(join(ROOT, '404.html'), layout({ depth: 0, path: '404', base: '/caring-hands-dental/', title: 'Page not found | Caring Hands Dental Centre', desc: 'Page not found.',
  body: (p) => `${pageHead(`<a href="./">Home</a><span>/</span><span>Not found</span>`, 'That page has moved or never existed.', 'Try the home page, or book a visit directly.', null)}
<section class="section tight" style="padding-top:30px"><div class="wrap"><div class="cta-row">${btn('./', 'Go to home page', 'primary', 'house')}${btn('book/', 'Book a visit', 'ghost')}</div></div></section>` }));
writeFileSync(join(ROOT, '.nojekyll'), '');
console.log('built', pages.length + 1, 'pages');
