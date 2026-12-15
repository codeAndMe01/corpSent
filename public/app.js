const $ = s => document.querySelector(s);

const company = {
  name: 'Sentcorp Technology',
  tagline: 'Internet ∞ Sentcorp',
  founded: 2017,
  city: 'Lucknow',
  phones: ['+91 8957717540', '+91 6394633848'],
  email: 'sentcorp.tech@gmail.com',
  offices: [
    {
      label: 'Office 01',
      area: 'Vikas Nagar',
      address: 'Sector-1, Vikas Nagar, Lucknow – 226022'
    },
    {
      label: 'Office 02',
      area: 'Jankipuram',
      address: 'Jankipuram, Lucknow'
    },
    {
      label: 'Office 03',
      area: 'Tehdi Puliya',
      address: 'Near Tehdi Puliya, Behind Ram Dharam Kata, Lucknow'
    }
  ]
};

const cardServices = [
  {
    group: 'software',
    name: 'Software Development',
    summary: 'Custom & Scalable Software Solutions'
  },
  {
    group: 'software',
    name: 'Website & Web-App Development',
    summary: 'Responsive, Secure & Business Websites'
  },
  {
    group: 'software',
    name: 'SaaS Product',
    summary: 'Cloud-Based Software Solutions'
  },
  {
    group: 'software',
    name: 'CRM Software',
    summary: 'Customer Relationship Management'
  },
  {
    group: 'software',
    name: 'Order Management',
    summary: 'End-to-End Order & Inventory Solutions'
  },
  {
    group: 'cloud',
    name: 'E-Commerce Platform',
    summary: 'Online Store & Order Management'
  },
  {
    group: 'marketing',
    name: 'Social Media Management',
    summary: 'Branding, Content & Campaign Management'
  },
  {
    group: 'marketing',
    name: 'Digital Marketing',
    summary: 'SEO, SEM & Online Business Growth'
  },
  {
    group: 'cloud',
    name: 'Cloud Solutions',
    summary: 'Secure, Flexible & Scalable Infrastructure'
  },
  {
    group: 'cloud',
    name: 'IT Support & Maintenance',
    summary: 'Reliable, Ongoing Technical Assistance'
  }
];

const services = {
  software: {
    name: 'Software & Web',
    shortDesc: 'Software, Web-Apps, SaaS & CRM',
    intro: 'Custom software. Scalable web-apps.',
    description: 'From bespoke business software and responsive websites to multi-tenant SaaS products, CRM platforms, and end-to-end order management systems.',
    items: cardServices.filter(s => s.group === 'software'),
    icon: 2
  },
  cloud: {
    name: 'Commerce & Cloud',
    shortDesc: 'E-Commerce, Cloud & IT Support',
    intro: 'Reliable commerce. Resilient infrastructure.',
    description: 'Complete e-commerce storefronts, flexible cloud deployments, and dependable ongoing IT support & maintenance built to keep your business running smoothly.',
    items: cardServices.filter(s => s.group === 'cloud'),
    icon: 1
  },
  marketing: {
    name: 'Marketing & Social',
    shortDesc: 'Social Media, SEO & Digital Growth',
    intro: 'Stronger brands. Measurable online growth.',
    description: 'Strategic social media management, branding, content creation, SEO, and SEM campaigns designed to grow your online reach and drive qualified enquiries.',
    items: cardServices.filter(s => s.group === 'marketing'),
    icon: 3
  }
};

const works = [
  {
    id: 'orbit',
    name: 'Orbit',
    category: 'SaaS',
    color: 'lilac',
    title: 'A clearer view of everyday business.',
    desc: 'A SaaS & CRM dashboard concept for bringing customers, orders, reporting and team activity into one focused workspace.',
    tags: ['SaaS Product', 'CRM Software'],
    type: 'dashboard'
  },
  {
    id: 'bloom',
    name: 'Bloom',
    category: 'Mobile',
    color: 'green',
    title: 'Small habits. A brighter everyday.',
    desc: 'A mobile & web-app experience concept that makes everyday workflows feel approachable and rewarding.',
    tags: ['Web-App', 'UI/UX'],
    type: 'phone'
  },
  {
    id: 'forma',
    name: 'Forma',
    category: 'Websites',
    color: 'blue',
    title: 'An independent perspective on commerce.',
    desc: 'An e-commerce & order management storefront concept with clean merchandising and a frictionless checkout flow.',
    tags: ['E-Commerce', 'Order Management'],
    type: 'editorial'
  },
  {
    id: 'morrow',
    name: 'Morrow',
    category: 'Branding',
    color: 'peach',
    title: 'A fresh identity for digital growth.',
    desc: 'A branding and social campaign concept pairing a memorable identity with cohesive digital marketing touchpoints.',
    tags: ['Social Media', 'Digital Marketing'],
    type: 'brand'
  }
];

function art(p) {
  return `<div class="project-art ${p.color}">${
    p.type === 'phone'
      ? '<div class="phone"><small>BLOOM / TODAY</small><h3>A little more<br>you time.</h3><div class="phone-circle">75%</div><p>Your daily rhythm</p></div>'
      : p.type === 'brand'
      ? '<div class="mock"><small>IDEAS FOR A BETTER TOMORROW</small><h3 style="font-size:55px">morrow®</h3><div style="font-size:85px;line-height:1;color:#e36c46">✳ ✳ ✳</div><p>Good things start here.</p></div>'
      : p.type === 'editorial'
      ? '<div class="mock"><div class="mock-top">FORMA <small>STORE / ORDERS</small></div><h3>Space to live.<br>Room to imagine.</h3><div style="height:130px;background:linear-gradient(120deg,#799795,#dce6dd);border-radius:70px 70px 8px 8px;max-width:180px;margin:auto"></div></div>'
      : '<div class="mock"><div class="mock-top"><b>◉ orbit</b><small>SAAS / CRM</small></div><h3>Everything, in focus.</h3><small>YOUR WEEK AT A GLANCE</small><div class="chart">' +
        [40, 67, 53, 85, 70, 100, 86].map(x => `<i style="height:${x}%"></i>`).join('') +
        '</div></div>'
  }</div>`;
}

function card(p) {
  return `<a class="project" href="#/projects/${p.id}" data-category="${p.category}">${art(p)}<h3>${p.name}</h3><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}<span>Concept preview</span></div><p>${p.desc}</p></a>`;
}

function officesSection() {
  return `<section class="wrap">
    <span class="eyebrow">Lucknow presence · Since ${company.founded}</span>
    <h2>Three offices across Lucknow.</h2>
    <div class="office-grid">
      ${company.offices
        .map(
          o => `<article class="office-card">
            <small>${o.label}</small>
            <h3>${o.area}</h3>
            <p>${o.address}</p>
          </article>`
        )
        .join('')}
    </div>
  </section>`;
}

function cta() {
  return `<section class="cta">
    <div class="orb" aria-hidden="true"></div>
    <h2>Ready to build with<br>Sentcorp Technology?</h2>
    <p>Call us on <a href="tel:+918957717540">${company.phones[0]}</a> / <a href="tel:+916394633848">${company.phones[1]}</a> or email <a href="mailto:${company.email}">${company.email}</a>.</p>
    <a class="pill" href="#/contact">Let’s talk about your project</a>
  </section>`;
}

const reasons = [
  ['team', 'Connected expertise', 'Software engineering, cloud infrastructure and digital marketing aligned around one shared business goal.'],
  ['strategy', 'Strategy before execution', 'Start with your business workflow, customers and a clear definition of measurable outcomes.'],
  ['custom', 'Made for your business', 'Custom software, CRM and order management tailored around how your team actually operates.'],
  ['healthcare', 'Clarity through complexity', 'Turn intricate inventory, billing and customer workflows into focused, reliable digital tools.'],
  ['process', 'A collaborative process', 'Make decisions together across clear milestones, regular previews and transparent communication.'],
  ['budget', 'Reliable ongoing support', 'Backed by dedicated IT support, maintenance and scalable cloud infrastructure since 2017.']
];

const milestones = [
  {
    value: '2017',
    label: 'Year Founded',
    detail: 'Serving businesses from Lucknow with custom software, web applications and digital growth.'
  },
  {
    value: '10',
    label: 'Core Capabilities',
    detail: 'Software, Web-Apps, SaaS, CRM, Order Management, E-Commerce, Cloud, Marketing & IT Support.'
  },
  {
    value: '3',
    label: 'Lucknow Offices',
    detail: 'Accessible local teams across Vikas Nagar Sec-1, Jankipuram and Tehdi Puliya.'
  },
  {
    value: '360°',
    label: 'End-to-End Delivery',
    detail: 'One connected team handling discovery, engineering, cloud hosting, marketing and maintenance.'
  }
];

const sectorList = [
  { name: 'E-Commerce & Retail', desc: 'Online storefronts, inventory sync and end-to-end order management.', href: '#/industries/commerce' },
  { name: 'SaaS & Technology', desc: 'Multi-tenant cloud software, dashboards and scalable APIs.', href: '#/industries/saas' },
  { name: 'CRM & Sales Teams', desc: 'Lead pipelines, customer portals and automated follow-up workflows.', href: '#/industries/services' },
  { name: 'Logistics & Distribution', desc: 'Real-time order tracking, billing and warehouse operations.', href: '#/industries/commerce' },
  { name: 'Healthcare & Clinics', desc: 'Appointment systems, secure patient portals and reliable IT support.', href: '#/industries/services' },
  { name: 'Education & Growing Brands', desc: 'High-converting websites, social media management and SEO/SEM.', href: '#/industries/services' }
];

const techStack = [
  'Custom Software',
  'React & Web-Apps',
  'Node.js & APIs',
  'SaaS Architecture',
  'CRM Platforms',
  'Order & Inventory',
  'E-Commerce',
  'Cloud Infrastructure',
  'SEO & SEM',
  'Social Campaigns',
  'IT Maintenance'
];

const processSteps = [
  {
    step: '01',
    title: 'Discover & Scope',
    desc: 'We map your business goals, workflows and users to define a clear, practical roadmap.'
  },
  {
    step: '02',
    title: 'Design & Architect',
    desc: 'Clean user interfaces paired with secure, scalable database and cloud architecture.'
  },
  {
    step: '03',
    title: 'Build & Integrate',
    desc: 'Iterative development of your software, web-app, CRM or store with regular live previews.'
  },
  {
    step: '04',
    title: 'Launch, Market & Support',
    desc: 'Smooth cloud deployment backed by SEO/digital marketing and ongoing IT maintenance.'
  }
];

const corePillars = [
  {
    num: '01',
    title: 'Build',
    sub: 'Software, Web-Apps & SaaS',
    desc: 'Custom business software, responsive web-apps and scalable cloud SaaS engineered cleanly from the ground up.',
    href: '#/services/software',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
  },
  {
    num: '02',
    title: 'Manage',
    sub: 'CRM & Order Systems',
    desc: 'End-to-end CRM, order tracking and inventory workflows designed around how your team actually operates.',
    href: '#/services/software',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>'
  },
  {
    num: '03',
    title: 'Scale',
    sub: 'E-Commerce & Cloud',
    desc: 'High-converting online stores running on secure, flexible cloud architecture built to handle growth.',
    href: '#/services/cloud',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>'
  },
  {
    num: '04',
    title: 'Grow',
    sub: 'Social, SEO & IT Support',
    desc: 'Targeted social campaigns, search growth and dependable ongoing technical assistance to keep momentum strong.',
    href: '#/services/marketing',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>'
  }
];

function home() {
  const leftServices = cardServices.slice(0, 5);
  const rightServices = cardServices.slice(5, 10);

  return `<section class="hero">
    <div class="hero-inner">
      <div class="hero-copy">
        <span class="eyebrow">Sentcorp Technology · Lucknow · Since ${company.founded}</span>
        <h1>Software, web &amp; digital growth engineered for your business.</h1>
        <p class="hero-lede">Custom software, cloud infrastructure and digital marketing from one connected team, so your business launches faster and grows without juggling vendors.</p>
        <div class="hero-cta">
          <a class="pill solid" href="#/planner">Plan your project</a>
          <a class="pill" href="#/services/software">Explore services</a>
        </div>
      </div>
      <img class="hero-art" src="/assets/home-hero-hand.avif" width="1824" height="930" fetchpriority="high" alt="An illuminated hand holding a glowing sphere">
    </div>
    <div class="teams">
      ${Object.entries(services)
        .map(
          ([k, s]) => `<a class="team" href="#/services/${k}">
            <img src="/assets/hero-link-ico${s.icon}.avif" alt="">
            <div class="team-body">
              <div class="team-title-row">
                <strong>${s.name}</strong>
                <span class="team-launch" aria-hidden="true">
                  <svg class="launch-a" viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13.5L13.5 4.5M6.5 4.5h7v7"/></svg>
                  <svg class="launch-b" viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13.5L13.5 4.5M6.5 4.5h7v7"/></svg>
                </span>
              </div>
              <span>${s.shortDesc}</span>
            </div>
          </a>`
        )
        .join('')}
    </div>
  </section>

  <section class="wrap about-section">
    <div class="about-layout">
      <div class="about-lead">
        <span class="eyebrow">Sentcorp Technology · Lucknow · Est. ${company.founded}</span>
        <h2>One connected partner from <em>first line of code</em> to lasting growth.</h2>
        <p class="about-copy">We bring custom software development, cloud infrastructure and digital marketing together under one roof—helping businesses launch faster, streamline daily operations and grow online without juggling disconnected vendors.</p>
        <div class="about-actions">
          <a class="pill" href="#/studio">About Sentcorp</a>
          <span class="about-sig">Internet <span class="brand-inf" aria-hidden="true">∞</span> Sentcorp</span>
        </div>
      </div>

      <div class="pillar-grid">
        ${corePillars
          .map(
            p => `<a class="pillar-card" href="${p.href}">
              <div class="pillar-head">
                <span class="pillar-icon">${p.icon}</span>
                <span class="pillar-num">${p.num}</span>
              </div>
              <h3>${p.title}</h3>
              <span class="pillar-sub">${p.sub}</span>
              <p>${p.desc}</p>
              <span class="pillar-go" aria-hidden="true">Explore <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12L12 4M6 4h6v6"/></svg></span>
            </a>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="surface">
    <div class="wrap">
      <span class="eyebrow">Our Services</span>
      <h2>Ten focused capabilities.<br>One technology partner.</h2>
      <div class="service-grid">
        <article class="service-card">
          <div class="service-head">
            <h3>Software &amp; Core Systems</h3>
            <img src="/assets/hero-link-ico2.avif" alt="">
          </div>
          ${leftServices
            .map(
              item => `<a class="row" href="#/services/${item.group}">
                <div class="row-copy"><strong>${item.name}</strong><small>${item.summary}</small></div>
                <span>+</span>
              </a>`
            )
            .join('')}
        </article>
        <article class="service-card">
          <div class="service-head">
            <h3>Commerce, Cloud &amp; Growth</h3>
            <img src="/assets/hero-link-ico1.avif" alt="">
          </div>
          ${rightServices
            .map(
              item => `<a class="row" href="#/services/${item.group}">
                <div class="row-copy"><strong>${item.name}</strong><small>${item.summary}</small></div>
                <span>+</span>
              </a>`
            )
            .join('')}
        </article>
      </div>
    </div>
  </section>

  <section class="wrap">
    <div class="work-heading">
      <div>
        <span class="eyebrow">An exploration of possibilities</span>
        <h2>Designed to stand out.</h2>
      </div>
      <a class="pill" href="#/projects">Explore concepts</a>
    </div>
    <p>Illustrative project concepts — ready to be replaced with your commissioned client showcases.</p>
    <div class="projects">${works.map(card).join('')}</div>
  </section>

  <section class="surface">
    <div class="wrap">
      <span class="eyebrow">Our Key Advantages</span>
      <h2>6 reasons businesses<br>partner with Sentcorp.</h2>
      <div class="advantages">
        ${reasons
          .map(
            r => `<article>
              <img loading="lazy" src="/assets/service-${r[0]}-new.avif" alt="">
              <h3>${r[1]}</h3>
              <p>${r[2]}</p>
            </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="wrap">
    <span class="eyebrow">Built to last · Since ${company.founded}</span>
    <h2>Consistent delivery.<br>Built for real growth.</h2>
    <div class="milestone-grid">
      ${milestones
        .map(
          m => `<article class="milestone-card">
            <div class="milestone-value">${m.value}</div>
            <h3>${m.label}</h3>
            <p>${m.detail}</p>
          </article>`
        )
        .join('')}
    </div>
  </section>

  <section class="surface">
    <div class="wrap">
      <div class="work-heading">
        <div>
          <span class="eyebrow">Industries &amp; Process</span>
          <h2>Tailored across industries.<br>Clear from day one.</h2>
        </div>
        <a class="pill solid" href="#/planner">Start project planner</a>
      </div>
      <div class="sector-grid">
        ${sectorList
          .map(
            sec => `<a class="sector-card" href="${sec.href}">
              <div class="sector-top">
                <h3>${sec.name}</h3>
                <span class="sector-arrow" aria-hidden="true">→</span>
              </div>
              <p>${sec.desc}</p>
            </a>`
          )
          .join('')}
      </div>
      <div class="process-grid">
        ${processSteps
          .map(
            ps => `<article class="process-card">
              <small>Step ${ps.step}</small>
              <h3>${ps.title}</h3>
              <p>${ps.desc}</p>
            </article>`
          )
          .join('')}
      </div>
      <div class="tech-strip" aria-label="Core capabilities and stack">
        ${techStack.map(t => `<span>${t}</span>`).join('')}
      </div>
    </div>
  </section>

  <section class="wrap">
    <div class="work-heading">
      <div>
        <span class="eyebrow">Related Insights</span>
        <h2>Ideas &amp; practical guides.</h2>
      </div>
      <a class="pill" href="#/insights">All insights</a>
    </div>
    <div class="articles-grid">
      ${articles
        .map(
          a => `<a class="article-card" href="#/insights/${a[0]}">
            <small>${a[0][0].toUpperCase()+a[0].slice(1)}</small>
            <h3>${a[1]}</h3>
            <p>${a[2]}</p>
            <span class="article-more">Read insight <span aria-hidden="true">→</span></span>
          </a>`
        )
        .join('')}
    </div>
  </section>

  ${faq()}
  ${officesSection()}
  ${cta()}`;
}

function head(label, title, desc = '') {
  return `<section class="page-head reveal"><span class="eyebrow">${label}</span><h1>${title}</h1>${desc ? `<p>${desc}</p>` : ''}</section>`;
}

function service(k) {
  const key = k === 'development' || k === 'design' ? 'software' : k;
  const s = services[key];
  if (!s) return notFound();
  return (
    head('Sentcorp Technology / ' + s.name, s.intro, s.description) +
    `<section class="wrap surface">
      <div class="service-grid">
        ${s.items
          .map(
            item => `<article class="service-card">
              <h3>${item.name}</h3>
              <p>${item.summary}. Built with clean architecture, responsive performance and dependable long-term support.</p>
              <a class="pill" href="#/contact?service=${encodeURIComponent(item.name)}">Enquire now</a>
            </article>`
          )
          .join('')}
      </div>
    </section>
    <section class="wrap">
      <h2>A clear path from idea to launch.</h2>
      <div class="steps">
        <article><small>Discover</small><h3>Understand the real challenge.</h3><p>Align on your audience, business workflows, requirements and priorities.</p></article>
        <article><small>Build</small><h3>Develop, test, refine.</h3><p>Deliver working milestones with regular reviews and practical iteration.</p></article>
        <article><small>Support</small><h3>Launch and maintain with confidence.</h3><p>Deploy on secure cloud infrastructure with ongoing technical assistance.</p></article>
      </div>
    </section>
    ${faq()}
    ${cta()}`
  );
}

function faq() {
  return `<section class="wrap faq">
    <h2>A few things you might be wondering.</h2>
    <details>
      <summary>Where do we start?</summary>
      <p>Call us on ${company.phones[0]} or ${company.phones[1]}, email ${company.email}, or fill out the project planner below to outline your requirements.</p>
    </details>
    <details>
      <summary>Can you work on an existing website, CRM or software system?</summary>
      <p>Yes. We handle brand-new builds as well as redesigns, feature upgrades, cloud migrations and ongoing IT support &amp; maintenance.</p>
    </details>
    <details>
      <summary>Where are your offices located?</summary>
      <p>We operate from three offices in Lucknow: Sector-1 Vikas Nagar (226022), Jankipuram, and Near Tehdi Puliya behind Ram Dharam Kata.</p>
    </details>
  </section>`;
}

function projects() {
  return (
    head(
      'Selected explorations',
      'Different challenges.<br>One thoughtful approach.',
      'Explore illustrative demonstration concepts across SaaS, CRM, e-commerce and digital branding. Ready to be updated with Sentcorp client case studies.'
    ) +
    `<section class="wrap">
      <div class="filters" role="group" aria-label="Filter projects">
        ${['All', 'SaaS', 'Mobile', 'Websites', 'Branding']
          .map((x, i) => `<button data-filter="${x}" class="${i === 0 ? 'active' : ''}" aria-pressed="${i === 0}">${x}</button>`)
          .join('')}
      </div>
      <div class="projects">${works.map(card).join('')}</div>
    </section>
    ${cta()}`
  );
}

function project(id) {
  const p = works.find(x => x.id === id);
  if (!p) return notFound();
  return (
    head('Concept project / ' + p.category, p.title, p.desc) +
    `<section class="wrap" style="padding-top:0">
      ${art(p)}
      <div class="intro" style="margin-top:70px">
        <h3>The idea</h3>
        <p>${
          p.id === 'orbit'
            ? 'Give teams a calm place to manage customers, track orders and make confident operational decisions.'
            : p.id === 'bloom'
            ? 'Make daily digital interaction feel intuitive, responsive and effortlessly clear.'
            : p.id === 'forma'
            ? 'Give online stores room to breathe with streamlined discovery, cart and order management.'
            : 'Create an expressive digital brand language that travels smoothly across social and marketing campaigns.'
        }</p>
      </div>
      <div class="steps" style="margin-top:60px">
        <article><h3>Direction</h3><p>Clear hierarchy, expressive typography and a distinctive colour system.</p></article>
        <article><h3>Experience</h3><p>Focused pathways that make the next action easy to understand.</p></article>
        <article><h3>Scope</h3><p>Illustrative concept preview — placeholder until commissioned case studies are added.</p></article>
      </div>
      <a class="pill" href="#/projects">All concept projects</a>
    </section>
    ${cta()}`
  );
}

function contact(planner = false) {
  const params = new URLSearchParams((location.hash.split('?')[1] || ''));
  const preselected = params.get('service') || '';

  return (
    head(
      planner ? 'Project planner' : 'Contact Sentcorp Technology',
      'Big ideas start with<br>a simple conversation.',
      planner
        ? 'Shape a clear project brief in a few minutes and send it directly to our team in Lucknow.'
        : 'Reach our Lucknow team by phone, email or project brief — we are ready to discuss your software, web, cloud or marketing goals.'
    ) +
    `<section class="wrap" style="padding-top:0">
      <div class="contact-cards">
        <article class="office-card">
          <small>Call us</small>
          <h3>Direct Phone Lines</h3>
          <p><a href="tel:+918957717540">${company.phones[0]}</a><br><a href="tel:+916394633848">${company.phones[1]}</a></p>
        </article>
        <article class="office-card">
          <small>Email us</small>
          <h3>Project Enquiries</h3>
          <p><a href="mailto:${company.email}">${company.email}</a><br><span>${company.tagline}</span></p>
        </article>
        <article class="office-card">
          <small>Lucknow offices, est. ${company.founded}</small>
          <h3>3 Convenient Locations</h3>
          <p>1. Vikas Nagar, Sec-1, 226022<br>2. Jankipuram<br>3. Near Tehdi Puliya, Behind Ram Dharam Kata</p>
        </article>
      </div>

      <form id="brief" style="margin-top:48px">
        <div class="form-grid">
          <label>Your name<input name="name" required autocomplete="name" placeholder="How should we call you?"></label>
          <label>Phone or Email<input name="email" required autocomplete="email" placeholder="you@company.com or +91 ..."></label>
          <label>Service needed
            <select name="service">
              ${cardServices
                .map(s => `<option${preselected === s.name ? ' selected' : ''}>${s.name}</option>`)
                .join('')}
              <option>Multiple services</option>
            </select>
          </label>
          <label>Project stage
            <select name="stage">
              <option>A new project / idea</option>
              <option>Upgrade an existing system</option>
              <option>Ongoing support &amp; marketing</option>
            </select>
          </label>
          <label>Timeline<input name="timeline" placeholder="For example, within 1–3 months"></label>
          <label>Budget range (optional)<input name="budget" placeholder="Your approximate range"></label>
          <label class="full">Tell us about the project<textarea name="description" required minlength="15" placeholder="What are you building? Who is it for? What should it achieve?"></textarea></label>
        </div>
        <div class="form-actions">
          <button type="submit" data-action="email">Send enquiry by email</button>
          <button type="submit" data-action="download" class="secondary-btn">Download brief (.txt)</button>
        </div>
        <p id="form-status" role="status"></p>
      </form>
    </section>`
  );
}

const articles = [
  ['design', 'Why clarity is the strongest design decision', 'A business application earns its place by making everyday operations effortless.'],
  ['product', 'Start focused. Scale with confidence.', 'A clean first release lets your team adopt software quickly before expanding into full automation.'],
  ['brand', 'Consistent digital presence builds trust', 'Aligning your website, social media and search campaigns turns visibility into real enquiries.']
];

function insights(id) {
  if (id) {
    const a = articles.find(x => x[0] === id);
    if (!a) return notFound();
    return (
      head('Sentcorp Technology / Insights', a[1], a[2]) +
      `<article class="wrap article">
        <h2>Start with the user and workflow.</h2>
        <p>Define who the software or website is for and what they need to accomplish. The clearer this is, the easier it becomes to choose what belongs in the product and what creates unnecessary friction.</p>
        <h2>Make the important things obvious.</h2>
        <p>Use clear structure, familiar language and responsive performance. Visitors and team members should immediately know where they are, what they can do and what happens next.</p>
        <h2>Build on a scalable foundation.</h2>
        <p>Review performance across devices, listen to real feedback and evolve as your business grows. Reliable engineering and ongoing support turn a launch into lasting value.</p>
        <a class="pill" href="#/insights">All insights</a>
      </article>`
    );
  }
  return (
    head('Ideas worth exploring', 'A little perspective.<br>A lot of possibility.') +
    `<section class="wrap steps">
      ${articles
        .map(a => `<a class="service-card" href="#/insights/${a[0]}"><small>${a[0][0].toUpperCase()+a[0].slice(1)}</small><h3>${a[1]}</h3><p>${a[2]}</p></a>`)
        .join('')}
    </section>`
  );
}

function notFound() {
  return head('Error 404', 'We couldn’t find that page.', 'The link may be old or mistyped. Head back to the home page, or tell us what you were looking for.') + `<section class="wrap not-found"><div class="hero-cta"><a class="pill solid" href="#/">Back to home</a><a class="pill" href="#/contact">Contact us</a></div></section>`;
}

function render() {
  const path = (location.hash.slice(1) || '/').split('?')[0].split('/').filter(Boolean);
  let content;
  if (!path.length) content = home();
  else if (path[0] === 'services') content = service(path[1]);
  else if (path[0] === 'projects') content = path[1] ? project(path[1]) : projects();
  else if (path[0] === 'contact' || path[0] === 'planner') content = contact(path[0] === 'planner');
  else if (path[0] === 'insights') content = insights(path[1]);
  else if (path[0] === 'studio') {
    content =
      head(
        `About Sentcorp Technology · Est. ${company.founded}`,
        'Engineering &amp; growth.<br>Rooted in Lucknow.',
        'Founded in 2017, Sentcorp Technology brings software development, web applications, SaaS, CRM, e-commerce, cloud solutions and digital marketing together under one roof.'
      ) +
      `<section class="wrap surface">
        <div class="intro">
          <img src="/assets/crystal.avif" alt="Faceted glass crystal" style="width:180px;max-width:100%">
          <p>Operating across <em>three offices in Lucknow</em> since ${company.founded}, we partner with growing businesses to build dependable software, scalable cloud systems and high-impact digital campaigns.</p>
        </div>
      </section>
      ${officesSection()}
      ${faq()}
      ${cta()}`;
  } else if (path[0] === 'industries') {
    content =
      head(
        'Industry perspectives',
        {
          saas: 'Make complexity feel simple.',
          commerce: 'Turn discovery into repeat orders.',
          services: 'Build confidence from the first click.'
        }[path[1]] || 'Technology shaped around your business.',
        'Custom software, cloud infrastructure and digital growth tailored to the demands of your sector.'
      ) +
      `<section class="wrap">
        <div class="service-grid">
          ${cardServices
            .map(
              item => `<a class="service-card" href="#/services/${item.group}"><h3>${item.name}</h3><p>${item.summary}</p></a>`
            )
            .join('')}
        </div>
      </section>
      ${cta()}`;
  } else if (path[0] === 'privacy') {
    content =
      head('Privacy', 'Your brief stays with you.') +
      `<article class="wrap article">
        <p>Sentcorp Technology respects your privacy. Theme preferences are saved locally in your browser, and project brief forms either open your email client addressed to ${company.email} or download a plain-text copy to your device.</p>
        <p>For any questions, reach us at <a href="mailto:${company.email}">${company.email}</a> or call ${company.phones[0]}.</p>
      </article>`;
  } else {
    content = notFound();
  }

  $('#main').innerHTML = content;
  document.querySelectorAll('header details').forEach(d => (d.open = false));
  $('nav').classList.remove('open');
  syncMenuIcon(false);
  document.title =
    (path.length ? path[0][0].toUpperCase() + path[0].slice(1) + ' — ' : '') +
    'Sentcorp Technology — Internet ∞ Sentcorp';
  window.scrollTo(0, 0);

  document.querySelectorAll('[data-filter]').forEach(
    b =>
      (b.onclick = () => {
        document.querySelectorAll('[data-filter]').forEach(x => {
          x.classList.toggle('active', x === b);
          x.setAttribute('aria-pressed', String(x === b));
        });
        document.querySelectorAll('[data-category]').forEach(
          x => (x.hidden = b.dataset.filter !== 'All' && x.dataset.category !== b.dataset.filter)
        );
      })
  );

  $('#brief')?.addEventListener('submit', e => {
    e.preventDefault();
    const submitter = e.submitter;
    const action = submitter?.dataset?.action || 'email';
    const data = new FormData(e.target);
    const txt =
      'SENTCORP TECHNOLOGY — PROJECT BRIEF\n\n' +
      Array.from(data, ([k, v]) => k.toUpperCase() + ': ' + v).join('\n\n');

    if (action === 'email') {
      const subject = encodeURIComponent(
        `Project Enquiry (${data.get('service') || 'General'}) — ${data.get('name') || 'New Lead'}`
      );
      const body = encodeURIComponent(txt);
      location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
      $('#form-status').textContent = `Opening your email client to send this brief to ${company.email}.`;
    } else {
      const url = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sentcorp-technology-brief.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      $('#form-status').textContent = 'Your project brief has been downloaded.';
    }
  });
}

const ICONS = {
  sun: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

function syncMenuIcon(open) {
  document.body.classList.toggle('menu-open', open);
  $('#menu').innerHTML = open ? ICONS.close : ICONS.menu;
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#menu').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function theme(t) {
  document.documentElement.dataset.theme = t;
  $('#theme').innerHTML = t === 'dark' ? ICONS.sun : ICONS.moon;
  $('#theme').setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' theme');
  try {
    localStorage.setItem('sentcorp-theme', t);
  } catch {}
}

try {
  theme(localStorage.getItem('sentcorp-theme') || 'dark');
} catch {
  theme('dark');
}
syncMenuIcon(false);

$('#theme').onclick = () => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

$('#menu').onclick = () => {
  const open = $('nav').classList.toggle('open');
  syncMenuIcon(open);
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('header details').forEach(d => (d.open = false));
    $('nav').classList.remove('open');
    syncMenuIcon(false);
  }
});

const navDetails = Array.from(document.querySelectorAll('header details'));
const hoverCapable = matchMedia('(hover: hover) and (pointer: fine)');
const closeTimers = new WeakMap();

function closeAllDropdowns(except = null) {
  navDetails.forEach(d => {
    if (d !== except) {
      clearTimeout(closeTimers.get(d));
      d.open = false;
    }
  });
}

function positionDropdown(d) {
  const panel = d.querySelector('.mega, .dropdown');
  if (!panel) return;
  if (window.innerWidth <= 760) {
    panel.style.left = '';
    return;
  }
  panel.style.left = '-25px';
  const rect = panel.getBoundingClientRect();
  const margin = 20;
  let shift = 0;
  if (rect.right > window.innerWidth - margin) {
    shift = window.innerWidth - margin - rect.right;
  }
  if (rect.left + shift < margin) {
    shift += margin - (rect.left + shift);
  }
  if (shift !== 0) {
    panel.style.left = `${-25 + shift}px`;
  }
}

navDetails.forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) {
      closeAllDropdowns(d);
      positionDropdown(d);
    }
  });

  d.addEventListener('pointerenter', () => {
    if (!hoverCapable.matches || window.innerWidth <= 760) return;
    clearTimeout(closeTimers.get(d));
    closeAllDropdowns(d);
    d.open = true;
    positionDropdown(d);
  });

  d.addEventListener('pointerleave', () => {
    if (!hoverCapable.matches || window.innerWidth <= 760) return;
    clearTimeout(closeTimers.get(d));
    closeTimers.set(
      d,
      setTimeout(() => {
        d.open = false;
      }, 140)
    );
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('header details')) {
    closeAllDropdowns();
  }
});

$('#year').textContent = new Date().getFullYear();

const headerEl = document.querySelector('header');
const quickbar = $('#quickbar');
const onScrollUi = () => {
  headerEl.classList.toggle('scrolled', window.scrollY > 24);
  quickbar.classList.toggle('show', window.scrollY > 480);
};
window.addEventListener('scroll', onScrollUi, { passive: true });
onScrollUi();
window.addEventListener('hashchange', render);
render();
