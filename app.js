/* ==========================================================================
   SCHRIFTERIA STANDALONE PROTOTYPE — ALL STATES & FULL LOGIC
   Matches Figma 125:49697 (Cart, 2-step Checkout, Quiz, Info Table, Policy,
   Multi-font ordering, Upgrade nudges, Stripe simulation & Thank You).
   ========================================================================== */

const W8 = [
  ['ExtraLight', 200],
  ['Light', 300],
  ['Regular', 400],
  ['Medium', 500],
  ['DemiBold', 600],
  ['Bold', 700],
  ['ExtraBold', 800],
  ['Black', 900],
];

const SUBS = [
  { id: 'upright',       name: 'Upright',        fs: 'normal', compact: false },
  { id: 'italic',        name: 'Italic',         fs: 'italic', compact: false },
  { id: 'compact',       name: 'Compact',        fs: 'normal', compact: true },
  { id: 'compactItalic', name: 'Compact Italic', fs: 'italic', compact: true },
];

const VARS = [
  { id: 'var-uo', name: 'Variable Oblique', base: 230 },
  { id: 'var-i',  name: 'Variable Italic',  base: 155 },
];

const FAMS = {
  'Schrifted Sans':  { ff: 'var(--font-sans)', specClass: 'spec-sans', tags: ['Sans', 'Compact', 'Variable', 'Cyrillic'], desc: 'A rational Swiss-inspired sans with optical Compact widths and crisp geometry. Built for editorial systems, branding and digital interfaces.', stylesCount: '32 + 2 variable', released: 'November 2024' },
  'Ritam Sans':      { ff: 'var(--font-ritam)', specClass: 'spec-ritam', tags: ['Sans', 'Variable', 'Cyrillic'], desc: 'A neo-grotesque with human details: fluid curves and open shapes. Works for brands, editorial and interfaces.', stylesCount: '32 + 2 variable', released: 'November 2024' },
  'Schrifted Serif': { ff: 'var(--font-serif-d)', specClass: 'spec-serif', tags: ['Serif', 'Text & Display', 'Cyrillic'], desc: 'Sharp-cut contemporary editorial serif with Text, Subhead and Display optical sizes. Pairs naturally with Schrifted Sans.', stylesCount: '32 + 2 variable', released: 'May 2024' },
  'Schrifted Round': { ff: "'Nunito', var(--font-sans)", specClass: 'spec-round', tags: ['Rounded', 'Friendly', 'Cyrillic'], desc: 'Soft terminal geometry built on the Schrifted Sans skeleton for packaging, consumer brands and warm interfaces.', stylesCount: '24 + 2 variable', released: 'September 2024' },
  'Royalbrick':      { ff: "'Big Shoulders Display', var(--font-sans)", specClass: 'spec-royal', tags: ['Display', 'Condensed', 'Poster'], desc: 'High-impact architectural condensed display typeface engineered for posters, headlines and bold identities.', stylesCount: '16 + 1 variable', released: 'March 2024' },
  'Sushka':          { ff: 'var(--font-sushka)', specClass: 'spec-sushka', tags: ['Display', 'Geometric', 'Cyrillic'], desc: 'Playful modular display family with crisp cuts and expressive proportions for campaigns and titles.', stylesCount: '18 + 1 variable', released: 'May 2023' },
};
const ALL_FAMS = Object.keys(FAMS);

const GLYPHS = [
  { ch: '&', style: 'DemiBold Italic', uni: 'Ampersand U+0026', w: 600, fs: 'italic' },
  { ch: 'g', style: 'Regular', uni: 'Latin Small Letter G U+0067', w: 400, fs: 'normal' },
  { ch: 'R', style: 'Bold', uni: 'Latin Capital Letter R U+0052', w: 700, fs: 'normal' },
  { ch: 'Я', style: 'Medium Italic', uni: 'Cyrillic Capital Letter Ya U+042F', w: 500, fs: 'italic' },
  { ch: '7', style: 'ExtraBold', uni: 'Digit Seven U+0037', w: 800, fs: 'normal' },
  { ch: 'Q', style: 'Light Italic', uni: 'Latin Capital Letter Q U+0051', w: 300, fs: 'italic' },
];

const TESTER_PRESETS = {
  editorial: 'Fast food and fine dining represent two ends of the restaurant spectrum',
  packaging: 'BOTANICAL ROASTERY · BATCH 04 · 250G NET WT · BERLIN',
  cyrillic: 'Шрифтерия — независимая словолитня из Берлина и Тбилиси',
};

const TRIAL_COUNTRIES = [
  'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Czechia', 'Denmark', 'Estonia',
  'Finland', 'France', 'Georgia', 'Germany', 'Greece', 'Hungary', 'Iceland', 'India',
  'Ireland', 'Israel', 'Italy', 'Japan', 'Kazakhstan', 'Latvia', 'Lithuania', 'Mexico',
  'Netherlands', 'New Zealand', 'Norway', 'Poland', 'Portugal', 'Romania', 'Russia',
  'Serbia', 'Singapore', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Türkiye',
  'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Other',
];

const TRIAL_USE_OPTS = [
  'Not decided yet', 'Print or desktop design', 'Website', 'Mobile or web app',
  'Logo or brand identity', 'Video or motion', 'Social media or advertising', 'Other',
];

const TRIAL_MATTER_OPTS = [
  'Design quality', 'Language support', 'License flexibility', 'Price',
  'Number of weights or styles', 'Variable font',
];

const TIERS = {
  desktop: [
    ['1 user', 0],
    ['Up to 5 users', 0.5],
    ['Up to 10 users', 1.5],
    ['Up to 25 users', 2.5],
    ['Up to 50 users', 4],
    ['Up to 100 users', 6],
  ],
  web: [
    ['None', 0],
    ['Up to 25k pageviews / month', 2.5],
    ['Up to 100k pageviews / month', 5],
    ['Up to 250k pageviews / month', 9],
    ['Up to 500k pageviews / month', 13],
    ['Up to 1M pageviews / month', 17],
  ],
  app: [
    ['None', 0],
    ['Up to 2,500 MAU', 3],
    ['Up to 10,000 MAU', 4.5],
    ['Up to 50,000 MAU', 7],
    ['Up to 250,000 MAU', 10],
    ['Up to 1,000,000 MAU', 13],
  ],
  logo: [
    ['None', 0],
    ['Company up to 5 people', 2.87],
    ['Up to 25 people', 4.8],
    ['Up to 50 people', 6.8],
    ['Up to 100 people', 9.7],
  ],
};

const LICENSE_DEFS = [
  { id: 'desktop', name: 'Desktop', desc: 'Print, packaging, presentations and static graphics', hasTerm: false },
  { id: 'web',     name: 'Web',     desc: 'Websites and browser-based experiences', hasTerm: true },
  { id: 'app',     name: 'App',     desc: 'Fonts embedded in applications and software', hasTerm: true },
  { id: 'logo',    name: 'Logo',    desc: 'Logos, wordmarks and brand marks', hasTerm: false },
];

const PERP_MULT = 3;
const DESKTOP_YEAR_MULT = 0.4;
const TERM0 = { desktop: 'perp', web: 'year', app: 'year' };
const LIC0 = { desktop: 0, web: 0, app: 0, logo: 0 };

/* ==========================================================================
   STATE
   ========================================================================== */
function createInitialState() {
  return {
    screen: 'buy',
    curFam: 'Schrifted Sans',
    famOrder: ['Schrifted Sans'],
    cart: {},

    // Active typeface state (starts clean; user can click or add)
    sel: [],
    complete: false,
    lic: { ...LIC0 },
    deskOn: false,
    term: { ...TERM0 },
    deskHint: false,

    // Checkout state (2 steps)
    owner: 'company',
    email: '',
    licensee: '',
    webBrand: '',
    appName: '',
    logoName: '',
    news: false,
    consent: false,
    terms: false,
    promoApplied: '',
    promoError: false,
    tried: false,
    payError: false,

    // Post-purchase / upgrade state
    orders: 0,
    upgrade: null,

    // Quiz state
    qStep: 0,
    qUse: { desktop: true, web: false, app: false, logo: false },
    qTeam: 0,
    qWeb: 1,
    qApp: 1,
    qLogo: 1,

    // Font page & Live Tester state
    fontPageFam: 'Schrifted Sans',
    glyphIdx: 0,
    testerPreset: 'editorial',
    testerCase: 'none',
    testerSize: 48,
    testerRows: [
      { styleId: 'upright-Bold', text: TESTER_PRESETS.editorial },
      { styleId: 'italic-Regular', text: 'Fluid proportions engineered for display headlines and dense UI' },
      { styleId: 'compact-DemiBold', text: 'Compact widths save space without losing Swiss clarity' },
    ],

    // 3-step Trial request wizard state
    trial: {
      step: 0,
      tried: false,
      sent: false,
      email: '',
      name: '',
      country: '',
      age: '',
      holder: '',
      company: '',
      gfirst: '',
      glast: '',
      gemail: '',
      role: '',
      school: '',
      team: '',
      project: '',
      use: [],
      stage: '',
      decision: '',
      fonts: ['SFT Schrifted Sans'],
      exper: '',
      matters: [],
      referral: '',
      terms: false,
      auth: false,
      student: false,
      news: false,
    },
  };
}

let state = createInitialState();

/* ==========================================================================
   PRICING ENGINE
   ========================================================================== */
const fmt = (n) => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const idsOf = (g) => g === 'var' ? VARS.map((v) => v.id) : W8.map((w) => `${g}-${w[0]}`);
const sname = (sub, w) => {
  if (sub === 'upright') return w;
  if (sub === 'italic') return w === 'Regular' ? 'Italic' : `${w} Italic`;
  if (sub === 'compact') return `${w} Compact`;
  return w === 'Regular' ? 'Compact Italic' : `${w} Compact Italic`;
};

function styleOf(id) {
  const [sub, w] = id.split('-');
  const su = SUBS.find((x) => x.id === sub);
  const wt = W8.find((x) => x[0] === w);
  return { name: sname(sub, w), w: wt[1], fs: su.fs };
}

function getFamState(f) {
  if (f === state.curFam) {
    return { sel: state.sel, complete: state.complete, lic: state.lic, deskOn: state.deskOn, term: state.term };
  }
  return { sel: [], complete: false, lic: { ...LIC0 }, deskOn: false, term: { ...TERM0 }, ...(state.cart[f] || {}) };
}

function setFamState(f, updater) {
  if (f === state.curFam) {
    Object.assign(state, updater(getFamState(f)));
  } else {
    const prev = getFamState(f);
    state.cart[f] = { ...prev, ...updater(prev) };
  }
}

function switchFam(f) {
  if (f === state.curFam) return;
  state.cart[state.curFam] = {
    sel: [...state.sel],
    complete: state.complete,
    lic: { ...state.lic },
    deskOn: state.deskOn,
    term: { ...state.term },
  };
  const next = state.cart[f] || {
    sel: [],
    complete: false,
    lic: { ...LIC0 },
    deskOn: false,
    term: { ...TERM0 },
  };
  delete state.cart[f];
  if (!state.famOrder.includes(f)) state.famOrder.push(f);
  state.curFam = f;
  state.sel = [...next.sel];
  state.complete = next.complete;
  state.lic = { ...next.lic };
  state.deskOn = next.deskOn;
  state.term = { ...next.term };
  state.deskHint = false;
}

function removeFam(f) {
  if (f === state.curFam) {
    state.sel = [];
    state.complete = false;
    return;
  }
  delete state.cart[f];
  state.famOrder = state.famOrder.filter((x) => x !== f);
}

function summarize(o) {
  const sl = o.sel || [];
  const has = (id) => sl.includes(id);
  const full = (g) => idsOf(g).every(has);
  const ci = !!o.complete;
  const statics = sl.filter((x) => !x.startsWith('var-'));
  const applied = [];
  let rest = statics;

  if (!ci && full('upright') && full('italic')) {
    applied.push('Upright + Italic');
    const inSet = (x) => x.startsWith('upright-') || x.startsWith('italic-');
    rest = statics.filter((x) => !inSet(x));
  }

  const varSel = VARS.filter((v) => has(v.id));
  const units = ci
    ? [290]
    : applied.map(() => 230).concat(rest.map(() => 54), varSel.map((v) => v.base));

  return { ci, applied, rest, varSel, units, statics };
}

function textOf(o) {
  if (o.ci) return 'Complete Family';
  return o.applied
    .map((x) => `${x} (package)`)
    .concat(
      o.rest.length ? [`${o.rest.length} ${o.rest.length === 1 ? 'single style' : 'single styles'}`] : [],
      o.varSel.map((v) => v.name)
    )
    .join(' + ');
}

function calcFam(f) {
  const st = getFamState(f);
  const o = summarize(st);
  const Lf = st.lic || LIC0;
  const TMf = { ...TERM0, ...(st.term || {}) };
  const DFf = TMf.desktop === 'year' ? DESKTOP_YEAR_MULT : 1;
  const dk = st.deskOn === true;
  const anyLic = dk || Lf.web > 0 || Lf.app > 0 || Lf.logo > 0;

  const mm = [
    TIERS.desktop[Lf.desktop][1],
    TIERS.web[Lf.web][1] * (TMf.web === 'perp' ? PERP_MULT : 1),
    TIERS.app[Lf.app][1] * (TMf.app === 'perp' ? PERP_MULT : 1),
    TIERS.logo[Lf.logo][1],
  ];

  const dPart = (b) => Math.round((b + Math.round(b * mm[0])) * DFf);
  const priceOf = (b) =>
    !anyLic
      ? b
      : (dk ? dPart(b) : 0) + mm.slice(1).reduce((a, m) => a + Math.round(b * m), 0);

  const total = o.units.reduce((a, b) => a + priceOf(b), 0);
  const sp = priceOf(54);
  const listTotal = o.ci
    ? 32 * sp
    : o.statics.length * sp + o.varSel.reduce((a, v) => a + priceOf(v.base), 0);

  const lics = LICENSE_DEFS.map((l) => {
    const isD = l.id === 'desktop';
    const v = Lf[l.id];
    const on = isD ? dk : v > 0;
    if (!on) return null;
    const perp = l.hasTerm ? TMf[l.id] === 'perp' : true;
    return {
      id: l.id,
      name: l.name,
      tierLabel: TIERS[l.id][v][0],
      termSfx: perp ? ', perpetual' : ', 1 year',
    };
  }).filter(Boolean);

  const items = o.ci
    ? [{ t: 'Complete Family', sub: '32 styles + 2 variable fonts', rmKey: 'complete' }]
    : o.applied
        .map((x) => ({ t: x, sub: 'Package, 16 styles', rmKey: `pkg:${x}` }))
        .concat(
          o.rest.map((id) => ({ t: styleOf(id).name, sub: 'Single style', rmKey: `st:${id}` })),
          o.varSel.map((v) => ({ t: v.name, sub: 'Variable font', rmKey: `var:${v.id}` }))
        );

  return {
    f,
    o,
    anyLic,
    noLic: !anyLic,
    priceOf,
    sp,
    total,
    listTotal,
    lics,
    items,
    empty: o.units.length === 0,
    licText: lics.length ? lics.map((l) => l.name).join(' + ') : 'no license yet',
  };
}

function getAllCalcs() {
  return state.famOrder.map(calcFam).filter((c) => !c.empty);
}

function computeNudge(curCalc) {
  const { o, priceOf, sp, total } = curCalc;
  const orderBase = o.units.reduce((a, b) => a + b, 0);
  const count = o.units.length;
  if (o.ci || count === 0) return null;

  if (orderBase >= 290) {
    return {
      html: `<strong>Complete Family is cheaper: save ${fmt(total - priceOf(290))}</strong> — all 32 styles and 2 variable fonts for ${fmt(priceOf(290))}`,
      btn: 'Upgrade',
      action: () => { state.complete = true; state.sel = []; renderAll(); },
    };
  }

  if (o.applied.length || o.varSel.length) {
    const diff = priceOf(290) - total;
    if (diff <= 0) return null;
    return {
      html: `<strong>For ${fmt(diff)} more</strong> — upgrade to Complete Family and get all 32 styles and both variable fonts`,
      btn: 'Upgrade',
      action: () => { state.complete = true; state.sel = []; renderAll(); },
    };
  }

  if (o.statics.length >= 1) {
    const n = o.statics.length;
    const own = n * sp;
    const hasCompact = o.statics.some((x) => x.startsWith('compact-') || x.startsWith('compactItalic-'));

    if (hasCompact) {
      const diff = priceOf(290) - own;
      return {
        html: diff > 0
          ? `<strong>${32 - n} more styles for ${fmt(diff)}</strong> — upgrade to Complete Family and get all 32 styles`
          : `<strong>Complete Family is cheaper than your ${n} styles</strong> — get all 32 styles for ${fmt(priceOf(290))}`,
        btn: 'Upgrade',
        action: () => { state.complete = true; state.sel = []; renderAll(); },
      };
    }

    const part = 'italic';
    const nm = 'Upright + Italic';
    const diff = priceOf(230) - own;
    return {
      html: diff > 0
        ? `<strong>${16 - n} more styles for ${fmt(diff)}</strong> — upgrade to the ${nm} package and get all 16 styles`
        : `<strong>The ${nm} package is cheaper</strong> — get all 16 styles for ${fmt(priceOf(230))}`,
      btn: 'Upgrade',
      action: () => {
        idsOf('upright').concat(idsOf(part)).forEach((id) => {
          if (!state.sel.includes(id)) state.sel.push(id);
        });
        renderAll();
      },
    };
  }
  return null;
}

/* ==========================================================================
   NAVIGATION & HASH ROUTING
   ========================================================================== */
const ALL_SCREENS = ['catalog', 'font', 'trial', 'buy', 'checkout', 'stripe', 'done'];

function goScreen(screen, opts = {}) {
  state.screen = screen;
  ALL_SCREENS.forEach((s) => {
    const el = document.getElementById(`screen-${s}`);
    if (el) el.hidden = s !== screen;
  });
  document.querySelectorAll('.site-nav .nav-link').forEach((btn) => {
    const nav = btn.dataset.nav;
    const active =
      (nav === 'catalog' && (screen === 'catalog' || screen === 'font' || screen === 'buy')) ||
      (nav === 'trial' && screen === 'trial');
    btn.classList.toggle('is-current', active);
  });
  if (!opts.skipHash && window.location.hash !== `#${screen}`) {
    history.replaceState(null, '', `#${screen}`);
  }
  renderAll();
  if (!opts.noScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   INITIALIZATION & EVENTS
   ========================================================================== */
function init() {
  document.getElementById('logoHomeBtn').addEventListener('click', () => goScreen('catalog'));
  document.getElementById('buyBackBtn').addEventListener('click', () => {
    state.fontPageFam = state.curFam;
    goScreen('font');
  });
  document.querySelectorAll('[data-nav]').forEach((b) => {
    b.addEventListener('click', () => {
      if (b.dataset.nav === 'trial') {
        state.trial.sent = false;
        state.trial.tried = false;
      }
      goScreen(b.dataset.nav);
    });
  });

  document.getElementById('headerCartBtn').addEventListener('click', () => {
    goScreen('checkout');
  });

  bindCatalogAndFontEvents();
  bindTrialEvents();
  bindFlowSwitcher();

  document.getElementById('clearStylesBtn').addEventListener('click', () => {
    const hasAny = state.complete || state.sel.length > 0;
    if (hasAny) {
      state.complete = false;
      state.sel = [];
    } else {
      state.complete = true;
      state.sel = [];
    }
    renderAll();
  });

  document.getElementById('dockCheckoutBtn').addEventListener('click', () => {
    const calcs = getAllCalcs();
    const needLic = calcs.find((c) => c.noLic);
    if (needLic) {
      if (needLic.f !== state.curFam) switchFam(needLic.f);
      state.deskHint = true;
      renderAll();
      document.getElementById('licensesSection').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    goScreen('checkout');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.sft-dd')) {
      document.querySelectorAll('.sft-dd.is-open').forEach((dd) => {
        dd.classList.remove('is-open');
        dd.querySelector('.sft-dd-btn')?.setAttribute('aria-expanded', 'false');
        const m = dd.querySelector('.sft-dd-menu');
        if (m) m.hidden = true;
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.sft-dd.is-open').forEach((dd) => {
        dd.classList.remove('is-open');
        const btn = dd.querySelector('.sft-dd-btn');
        btn?.setAttribute('aria-expanded', 'false');
        const m = dd.querySelector('.sft-dd-menu');
        if (m) m.hidden = true;
        btn?.focus();
      });
    }
  });

  bindCheckoutEvents();
  bindStripeAndDoneEvents();
  bindModalEvents();

  window.addEventListener('hashchange', () => applyHashRoute());
  if (!applyHashRoute()) {
    goScreen('buy', { skipHash: true, noScroll: true });
  }
}

function bindCheckoutEvents() {
  document.getElementById('backToOrderBtn').addEventListener('click', () => {
    if (state.upgrade) {
      state.upgrade = null;
      goScreen('done');
    } else {
      goScreen('buy');
    }
  });
  document.getElementById('orderEditBtn').addEventListener('click', () => goScreen('buy'));

  const ownerMeta = {
    company: { label: 'Company name', ph: 'North Studio Ltd' },
    client:  { label: "Client's company or full name", ph: 'Client Studio GmbH' },
    self:    { label: 'Your full name', ph: 'First and last name' },
  };

  document.querySelectorAll('[data-owner]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.owner = tab.dataset.owner;
      document.querySelectorAll('[data-owner]').forEach((t) => {
        const active = t.dataset.owner === state.owner;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-checked', String(active));
      });
      document.getElementById('ownerNameLabel').textContent = ownerMeta[state.owner].label;
      document.getElementById('ownerNameInput').placeholder = ownerMeta[state.owner].ph;
    });
  });

  const bindField = (id, key) => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      state[key] = el.value;
      if (state.tried) renderCheckout();
    });
  };
  bindField('emailInput', 'email');
  bindField('ownerNameInput', 'licensee');
  bindField('detailWebInput', 'webBrand');
  bindField('detailAppInput', 'appName');
  bindField('detailLogoInput', 'logoName');

  document.getElementById('optNewsletter').addEventListener('change', (e) => { state.news = e.target.checked; });

  document.getElementById('reqLicensing').addEventListener('change', (e) => {
    if (e.target.checked) {
      e.target.checked = false;
      document.getElementById('policyModal').showModal();
    } else {
      state.consent = false;
      renderCheckout();
    }
  });

  document.getElementById('openPolicyBtn').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('policyModal').showModal();
  });

  document.getElementById('acceptPolicyBtn').addEventListener('click', () => {
    state.consent = true;
    document.getElementById('reqLicensing').checked = true;
    document.getElementById('policyModal').close();
    renderCheckout();
  });

  document.getElementById('reqTerms').addEventListener('change', (e) => {
    state.terms = e.target.checked;
    renderCheckout();
  });

  // Promo code (NY2027 -> -10%, anything else -> error state)
  document.getElementById('promoInput').addEventListener('input', () => {
    if (state.promoError) {
      state.promoError = false;
      renderCheckout();
    }
  });

  document.getElementById('promoInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('promoApplyBtn').click();
    }
  });

  document.getElementById('promoApplyBtn').addEventListener('click', () => {
    const raw = document.getElementById('promoInput').value.trim().toUpperCase();
    if (raw === 'NY2027') {
      state.promoApplied = raw;
      state.promoError = false;
    } else {
      state.promoApplied = '';
      state.promoError = true;
    }
    renderCheckout();
  });

  document.getElementById('promoRemoveBtn').addEventListener('click', () => {
    state.promoApplied = '';
    state.promoError = false;
    document.getElementById('promoInput').value = '';
    renderCheckout();
  });

  // Form submit -> Stripe screen
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.tried = true;
    const errs = getCheckoutErrors();
    const calcs = getAllCalcs();
    const empty = calcs.length === 0 && !state.upgrade;
    const missingLic = calcs.some((c) => c.noLic);

    if (errs.length > 0 || empty || missingLic) {
      renderCheckout();
      if (errs.length > 0) {
        document.getElementById('checkoutErrorBanner').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    state.payError = false;
    goScreen('stripe');
  });
}

function bindStripeAndDoneEvents() {
  document.getElementById('stripeBackBtn').addEventListener('click', () => goScreen('checkout'));
  document.getElementById('stripeFailBtn').addEventListener('click', () => {
    state.payError = true;
    goScreen('checkout');
  });
  document.getElementById('stripeOkBtn').addEventListener('click', () => {
    if (state.upgrade) {
      Object.assign(state, state.upgrade.next);
      state.upgrade = null;
      state.orders += 1;
      state.promoApplied = '';
    }
    state.payError = false;
    goScreen('done');
  });
  document.getElementById('restartBtn').addEventListener('click', () => {
    state = createInitialState();
    document.getElementById('emailInput').value = '';
    document.getElementById('ownerNameInput').value = '';
    document.getElementById('detailWebInput').value = '';
    document.getElementById('detailAppInput').value = '';
    document.getElementById('detailLogoInput').value = '';
    document.getElementById('promoInput').value = '';
    document.getElementById('reqLicensing').checked = false;
    document.getElementById('reqTerms').checked = false;
    goScreen('buy');
  });
}

function bindModalEvents() {
  document.querySelectorAll('[data-close-modal]').forEach((b) => {
    b.addEventListener('click', () => document.getElementById(b.dataset.closeModal).close());
  });

  ['quizModal', 'compareModal', 'policyModal'].forEach((id) => {
    const dlg = document.getElementById(id);
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  });

  document.getElementById('compareToPolicyBtn').addEventListener('click', () => {
    document.getElementById('compareModal').close();
    document.getElementById('policyModal').showModal();
  });

  document.getElementById('openQuizBtn').addEventListener('click', () => {
    state.qStep = 0;
    state.qTeam = state.lic.desktop;
    const any = state.deskOn || state.lic.web > 0 || state.lic.app > 0 || state.lic.logo > 0;
    state.qUse = {
      desktop: state.deskOn || !any,
      web: state.lic.web > 0,
      app: state.lic.app > 0,
      logo: state.lic.logo > 0,
    };
    state.qWeb = state.lic.web || 1;
    state.qApp = state.lic.app || 1;
    state.qLogo = state.lic.logo || 1;
    renderQuiz();
    document.getElementById('quizModal').showModal();
  });
}

/* ==========================================================================
   LICENSE QUIZ RENDER (matching 125:50021)
   ========================================================================== */
function renderQuiz() {
  const steps = ['use']
    .concat(
      state.qUse.desktop ? ['team'] : [],
      state.qUse.web ? ['web'] : [],
      state.qUse.app ? ['app'] : [],
      state.qUse.logo ? ['logo'] : [],
      ['result']
    );
  const idx = Math.min(state.qStep, steps.length - 1);
  const cur = steps[idx];

  document.getElementById('quizStepLabel').textContent = `Step ${idx + 1} of ${steps.length}`;
  document.getElementById('quizProgressFill').style.width = `${((idx + 1) / steps.length) * 100}%`;

  const body = document.getElementById('quizBody');
  const foot = document.getElementById('quizFoot');

  if (cur === 'use') {
    body.innerHTML = `
      <h2 class="modal-title" id="quizModalHeading">Where will you use the font?</h2>
      <div class="quiz-opts">
        ${[['desktop', 'Desktop'], ['web', 'Websites'], ['app', 'Apps'], ['logo', 'Logo']]
          .map(([k, lbl]) => `<button type="button" class="quiz-opt ${state.qUse[k] ? 'is-selected' : ''}" data-quse="${k}">${lbl}</button>`)
          .join('')}
      </div>
    `;
    body.querySelectorAll('[data-quse]').forEach((b) => {
      b.addEventListener('click', () => { state.qUse[b.dataset.quse] = !state.qUse[b.dataset.quse]; renderQuiz(); });
    });
  } else if (cur === 'team') {
    body.innerHTML = `
      <h2 class="modal-title" id="quizModalHeading">How many people will use the font on their computers?</h2>
      <p class="modal-subtitle">For the Desktop license. Count everyone who will install it to work in Figma, Adobe apps or Office.</p>
      <div class="quiz-opts">
        ${['Just me', '2–5', '6–10', '11–25', '26–50', '51–100']
          .map((lbl, i) => `<button type="button" class="quiz-opt ${state.qTeam === i ? 'is-selected' : ''}" data-qval="${i}">${lbl}</button>`)
          .join('')}
      </div>
    `;
    body.querySelectorAll('[data-qval]').forEach((b) => {
      b.addEventListener('click', () => { state.qTeam = Number(b.dataset.qval); renderQuiz(); });
    });
  } else if (cur === 'web') {
    body.innerHTML = `
      <h2 class="modal-title" id="quizModalHeading">Website traffic per month</h2>
      <div class="quiz-opts">
        ${['Up to 25k', 'Up to 100k', 'Up to 250k', 'Up to 500k', 'Up to 1M']
          .map((lbl, i) => `<button type="button" class="quiz-opt ${state.qWeb === i + 1 ? 'is-selected' : ''}" data-qval="${i + 1}">${lbl}</button>`)
          .join('')}
      </div>
    `;
    body.querySelectorAll('[data-qval]').forEach((b) => {
      b.addEventListener('click', () => { state.qWeb = Number(b.dataset.qval); renderQuiz(); });
    });
  } else if (cur === 'app') {
    body.innerHTML = `
      <h2 class="modal-title" id="quizModalHeading">App users per month</h2>
      <div class="quiz-opts">
        ${['Up to 2,500', 'Up to 10,000', 'Up to 50,000', 'Up to 250,000', 'Up to 1M']
          .map((lbl, i) => `<button type="button" class="quiz-opt ${state.qApp === i + 1 ? 'is-selected' : ''}" data-qval="${i + 1}">${lbl}</button>`)
          .join('')}
      </div>
    `;
    body.querySelectorAll('[data-qval]').forEach((b) => {
      b.addEventListener('click', () => { state.qApp = Number(b.dataset.qval); renderQuiz(); });
    });
  } else if (cur === 'logo') {
    body.innerHTML = `
      <h2 class="modal-title" id="quizModalHeading">How big is the company?</h2>
      <div class="quiz-opts">
        ${['Up to 5', 'Up to 25', 'Up to 50', 'Up to 100']
          .map((lbl, i) => `<button type="button" class="quiz-opt ${state.qLogo === i + 1 ? 'is-selected' : ''}" data-qval="${i + 1}">${lbl}</button>`)
          .join('')}
      </div>
    `;
    body.querySelectorAll('[data-qval]').forEach((b) => {
      b.addEventListener('click', () => { state.qLogo = Number(b.dataset.qval); renderQuiz(); });
    });
  } else {
    const rows = [];
    if (state.qUse.desktop) rows.push(['Desktop', TIERS.desktop[state.qTeam][0]]);
    if (state.qUse.web) rows.push(['Web', TIERS.web[state.qWeb][0]]);
    if (state.qUse.app) rows.push(['App', TIERS.app[state.qApp][0]]);
    if (state.qUse.logo) rows.push(['Logo', TIERS.logo[state.qLogo][0]]);
    body.innerHTML = `
      <h2 class="modal-title" id="quizModalHeading">You need</h2>
      <div class="quiz-results">
        ${rows.map(([n, t]) => `<div class="quiz-res-row"><strong>${n}</strong><span>${t}</span></div>`).join('')}
      </div>
    `;
  }

  foot.innerHTML = `
    ${cur === 'result' ? '<button type="button" class="underline-btn" id="quizCompareBtn" style="margin-right:auto">Compare all licenses</button>' : ''}
    ${idx > 0 ? '<button type="button" class="quiz-back-btn" id="quizBackBtn">Back</button>' : ''}
    ${cur !== 'result'
      ? '<button type="button" class="btn-neon" id="quizNextBtn">Next</button>'
      : '<button type="button" class="btn-neon" id="quizApplyBtn">Apply to my order</button>'}
  `;

  const backBtn = document.getElementById('quizBackBtn');
  if (backBtn) backBtn.addEventListener('click', () => { state.qStep = Math.max(0, idx - 1); renderQuiz(); });
  const nextBtn = document.getElementById('quizNextBtn');
  if (nextBtn) nextBtn.addEventListener('click', () => { state.qStep = idx + 1; renderQuiz(); });
  const applyBtn = document.getElementById('quizApplyBtn');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      state.deskOn = state.qUse.desktop;
      state.lic = {
        desktop: state.qTeam,
        web: state.qUse.web ? state.qWeb : 0,
        app: state.qUse.app ? state.qApp : 0,
        logo: state.qUse.logo ? state.qLogo : 0,
      };
      state.deskHint = false;
      document.getElementById('quizModal').close();
      renderAll();
    });
  }
  const cmpBtn = document.getElementById('quizCompareBtn');
  if (cmpBtn) {
    cmpBtn.addEventListener('click', () => {
      document.getElementById('quizModal').close();
      document.getElementById('compareModal').showModal();
    });
  }
}

/* ==========================================================================
   RENDER ALL
   ========================================================================== */
function renderAll() {
  const curCalc = calcFam(state.curFam);
  const allCalcs = getAllCalcs();

  const totalUnits = state.screen === 'done' ? 0 : allCalcs.reduce((sum, c) => sum + c.o.units.length, 0);
  document.getElementById('cartCount').textContent = String(totalUnits);

  renderCatalog(allCalcs);
  renderFontPage(curCalc);
  renderTrial();
  renderBuy(curCalc, allCalcs);
  renderCheckout();
  renderStripeAndDone(curCalc, allCalcs);
}

function renderBuy(curCalc, allCalcs) {
  document.getElementById('buyPageTitle').textContent =
    state.famOrder.length > 1 ? 'Buy fonts' : `Buy SFT ${state.curFam}`;
  document.getElementById('step1-title').textContent =
    state.famOrder.length > 1 ? `WHERE WILL YOU USE ${state.curFam.toUpperCase()}?` : 'WHERE WILL YOU USE THE FONT?';
  document.getElementById('stylesFamilyName').textContent = `SFT ${state.curFam}`;
  document.getElementById('stylesFamilyName').style.fontFamily = FAMS[state.curFam].ff;

  // Collapsed typeface cards
  const ci = state.famOrder.indexOf(state.curFam);
  renderFamList('famSumBefore', state.famOrder.slice(0, ci));
  renderFamList('famSumAfter', state.famOrder.slice(ci + 1));

  const banner = document.getElementById('activeFamBanner');
  banner.hidden = state.famOrder.length <= 1;
  if (!banner.hidden) {
    document.getElementById('activeFamKicker').textContent = `Typeface ${ci + 1} of ${state.famOrder.length}`;
    document.getElementById('activeFamTitle').textContent = `SFT ${state.curFam}`;
    document.getElementById('activeFamTitle').style.fontFamily = FAMS[state.curFam].ff;
  }

  // 1. Licenses
  const listEl = document.getElementById('licenseList');
  const ddCaretSvg = '<svg class="sft-dd-caret" width="10" height="7" viewBox="0 0 12 9" fill="none" aria-hidden="true"><polygon points="1.5,1.5 10.5,1.5 6,7.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="miter"/></svg>';
  const ddCheckSvg = '<svg class="sft-dd-check" width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7.5L5.5 11L12 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const renderDropdown = ({ cls, kind, licId, ariaLabel, currentLabel, options }) => `
    <div class="sft-dd ${cls}" data-dd-kind="${kind}" data-dd-lic="${licId}">
      <button type="button" class="sft-dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="${ariaLabel}">
        <span>${currentLabel}</span>
        ${ddCaretSvg}
      </button>
      <div class="sft-dd-menu" role="listbox" aria-label="${ariaLabel}" hidden>
        ${options.map((o) => `
          <button type="button" class="sft-dd-opt ${o.selected ? 'is-selected' : ''}" role="option" aria-selected="${o.selected}" data-dd-val="${o.value}">
            <span>${o.label}</span>
            ${o.selected ? ddCheckSvg : ''}
          </button>
        `).join('')}
      </div>
    </div>
  `;

  listEl.innerHTML = LICENSE_DEFS.map((l) => {
    const isD = l.id === 'desktop';
    const tierIdx = state.lic[l.id];
    const on = isD ? state.deskOn : tierIdx > 0;
    const termKey = l.hasTerm ? (state.term[l.id] || (isD ? 'perp' : 'year')) : 'perp';
    const tierOpts = TIERS[l.id].map((t, i) => ({ value: String(i), label: t[0], selected: i === tierIdx })).filter((o) => isD || o.value !== '0');
    const curTierLabel = (tierOpts.find((o) => o.selected) || tierOpts[0]).label;
    const termOpts = [
      { value: 'year', label: '1 year', selected: termKey === 'year' },
      { value: 'perp', label: 'Perpetual', selected: termKey === 'perp' },
    ];
    const curTermLabel = termKey === 'year' ? '1 year' : 'Perpetual';

    return `
      <div class="license-card ${on ? 'is-selected' : 'is-clickable'}" data-lic-card="${l.id}">
        <div class="license-row">
          <div class="license-info">
            <h3 class="license-name">${l.name}</h3>
            <p class="license-desc">${l.desc}</p>
          </div>
          <button type="button" class="btn-lic-select" data-toggle-lic="${l.id}" aria-pressed="${on}">
            ${on
              ? '<svg class="check-svg" width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7.5L5.5 11L12 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Selected</span>'
              : 'Select'}
          </button>
        </div>
        ${on ? `
          <div class="license-config">
            ${renderDropdown({ cls: 'tier-select', kind: 'tier', licId: l.id, ariaLabel: `${l.name} tier`, currentLabel: curTierLabel, options: tierOpts })}
            ${l.hasTerm
              ? renderDropdown({ cls: 'term-select', kind: 'term', licId: l.id, ariaLabel: `${l.name} term`, currentLabel: curTermLabel, options: termOpts })
              : `<span class="term-fixed">Perpetual</span>`}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('[data-lic-card]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (!card.classList.contains('is-clickable')) return;
      if (e.target.closest('button, .sft-dd')) return;
      const id = card.dataset.licCard;
      if (id === 'desktop') state.deskOn = true;
      else state.lic[id] = 1;
      state.deskHint = false;
      renderAll();
    });
  });

  listEl.querySelectorAll('[data-toggle-lic]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.dataset.toggleLic;
      if (id === 'desktop') state.deskOn = !state.deskOn;
      else state.lic[id] = state.lic[id] > 0 ? 0 : 1;
      state.deskHint = false;
      renderAll();
    });
  });

  listEl.querySelectorAll('.sft-dd').forEach((dd) => {
    const btn = dd.querySelector('.sft-dd-btn');
    const menu = dd.querySelector('.sft-dd-menu');
    const closeAll = () => {
      listEl.querySelectorAll('.sft-dd.is-open').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.sft-dd-btn')?.setAttribute('aria-expanded', 'false');
        const m = other.querySelector('.sft-dd-menu');
        if (m) m.hidden = true;
      });
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = dd.classList.contains('is-open');
      closeAll();
      if (!wasOpen) {
        dd.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        menu.hidden = false;
      }
    });

    dd.querySelectorAll('.sft-dd-opt').forEach((opt) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const kind = dd.dataset.ddKind;
        const licId = dd.dataset.ddLic;
        const val = opt.dataset.ddVal;
        if (kind === 'tier') {
          state.lic[licId] = Number(val);
          state.deskHint = false;
        } else {
          state.term[licId] = val;
        }
        renderAll();
      });
    });
  });

  document.getElementById('deskHintError').hidden = !state.deskHint;

  // 2. Styles Matrix (2-column row-by-row grid)
  const matrixEl = document.getElementById('stylesMatrix');
  const famFF = FAMS[state.curFam].ff;
  const compIn = state.complete;

  matrixEl.innerHTML = SUBS.map((su) => {
    const colIds = idsOf(su.id);
    const allOn = compIn || colIds.every((id) => state.sel.includes(id));
    return `
      <div class="style-col">
        <div class="style-col-head">
          <span class="style-col-title">${su.name}</span>
          <button type="button" class="style-col-all" data-col-all="${su.id}">${allOn ? 'Clear all' : 'Select all'}</button>
        </div>
        ${W8.map(([w, wt]) => {
          const id = `${su.id}-${w}`;
          const checked = compIn || state.sel.includes(id);
          return `
            <button type="button" class="style-item ${checked ? 'is-checked' : ''}" data-style-id="${id}" aria-pressed="${checked}">
              <span class="sq-check" aria-hidden="true"></span>
              <span class="style-sample ${su.compact ? 'is-compact' : ''}" style="font-family:${famFF};font-weight:${wt};font-style:${su.fs}">${w}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }).join('');

  const unpackComplete = () => {
    if (!state.complete) return;
    state.complete = false;
    state.sel = SUBS.flatMap((su) => idsOf(su.id));
  };

  matrixEl.querySelectorAll('[data-col-all]').forEach((b) => {
    b.addEventListener('click', () => {
      const colIds = idsOf(b.dataset.colAll);
      if (state.complete) {
        unpackComplete();
        state.sel = state.sel.filter((x) => !colIds.includes(x));
      } else {
        const allOn = colIds.every((id) => state.sel.includes(id));
        if (allOn) state.sel = state.sel.filter((x) => !colIds.includes(x));
        else colIds.forEach((id) => { if (!state.sel.includes(id)) state.sel.push(id); });
      }
      renderAll();
    });
  });

  matrixEl.querySelectorAll('[data-style-id]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.dataset.styleId;
      if (state.complete) {
        unpackComplete();
        state.sel = state.sel.filter((x) => x !== id);
      } else if (state.sel.includes(id)) {
        state.sel = state.sel.filter((x) => x !== id);
      } else {
        state.sel.push(id);
      }
      renderAll();
    });
  });

  const hasAnyStyle = compIn || state.sel.length > 0;
  const clearBtn = document.getElementById('clearStylesBtn');
  clearBtn.hidden = false;
  clearBtn.textContent = hasAnyStyle ? 'Clear all' : 'Select all';

  // 3. Packages & Variable
  const sp = curCalc.sp;
  const pct = (base, n) => `Save ${Math.round((1 - curCalc.priceOf(base) / (n * sp)) * 100)}%`;
  const per = (base, n) => `${fmt(Math.round(curCalc.priceOf(base) / n))} per style`;
  const fullU = idsOf('upright').every((id) => state.sel.includes(id));
  const fullI = idsOf('italic').every((id) => state.sel.includes(id));

  const pkgDefs = [
    { key: 'complete', name: 'Complete Family', desc: '32 styles and both variable fonts', price: fmt(curCalc.priceOf(290)), unit: per(290, 32), save: pct(290, 32), tag: 'Best price', tagClass: 'badge-best', selected: compIn, dim: false },
    { key: 'upright-italic', name: 'Upright + Italic', desc: '16 styles: 8 upright and 8 true italics', price: fmt(curCalc.priceOf(230)), unit: per(230, 16), save: pct(230, 16), tag: '', tagClass: '', selected: !compIn && fullU && fullI, dim: compIn },
  ];

  const pkgStack = document.getElementById('packagesStack');
  pkgStack.innerHTML = pkgDefs.map((p) => `
    <button type="button" class="pkg-card ${p.selected ? 'is-selected' : ''}" data-pkg-key="${p.key}" style="${p.dim ? 'opacity:0.45' : ''}">
      <span class="sq-check" aria-hidden="true"></span>
      <span class="pkg-body">
        <span class="pkg-top">
          <span class="pkg-name">${p.name}</span>
          <span class="pkg-price">${p.price}</span>
        </span>
        <span class="pkg-desc">${p.desc}</span>
        <span class="pkg-badges">
          <span class="pkg-unit">${p.unit}</span>
          <span class="badge-save">${p.save}</span>
          ${p.tag ? `<span class="${p.tagClass}">${p.tag}</span>` : ''}
        </span>
      </span>
    </button>
  `).join('');

  pkgStack.querySelectorAll('[data-pkg-key]').forEach((b) => {
    b.addEventListener('click', () => {
      const k = b.dataset.pkgKey;
      if (k === 'complete') {
        state.complete = !state.complete;
        if (state.complete) state.sel = [];
      } else if (!state.complete && k === 'upright-italic') {
        const pairIds = idsOf('upright').concat(idsOf('italic'));
        if (fullU && fullI) {
          state.sel = state.sel.filter((x) => !pairIds.includes(x));
        } else {
          pairIds.forEach((id) => { if (!state.sel.includes(id)) state.sel.push(id); });
        }
      }
      renderAll();
    });
  });

  const varStack = document.getElementById('variableStack');
  varStack.innerHTML = VARS.map((v) => {
    const on = compIn || state.sel.includes(v.id);
    return `
      <button type="button" class="var-card ${on ? 'is-checked' : ''}" data-var-id="${v.id}" style="${compIn ? 'opacity:0.55' : ''}">
        <span class="sq-check" aria-hidden="true"></span>
        <span class="var-name">${v.name}</span>
        <span class="var-price">${compIn ? 'Included' : '+' + fmt(curCalc.priceOf(v.base))}</span>
      </button>
    `;
  }).join('');

  varStack.querySelectorAll('[data-var-id]').forEach((b) => {
    b.addEventListener('click', () => {
      if (state.complete) return;
      const id = b.dataset.varId;
      if (state.sel.includes(id)) state.sel = state.sel.filter((x) => x !== id);
      else state.sel.push(id);
      renderAll();
    });
  });

  const singlesNote = document.getElementById('singlesNote');
  if (!compIn && curCalc.o.rest.length > 0) {
    singlesNote.hidden = false;
    singlesNote.textContent = `Plus ${curCalc.o.rest.length} ${curCalc.o.rest.length === 1 ? 'single style' : 'single styles'}, ${fmt(curCalc.o.rest.length * sp)}`;
  } else {
    singlesNote.hidden = true;
  }

  // 4. Make a Pair
  const remainingFams = ALL_FAMS.filter((f) => !state.famOrder.includes(f));
  document.getElementById('pairSection').hidden = remainingFams.length === 0;
  const needFirst = !curCalc.empty && curCalc.noLic;

  document.getElementById('pair-title').textContent = state.famOrder.length >= 2 ? 'ADD ONE MORE TYPEFACE' : 'MAKE A PAIR';
  const lockErr = document.getElementById('pairLockError');
  lockErr.hidden = !needFirst;
  lockErr.textContent = `Choose a license for ${state.curFam} first, then add the next font`;

  const pairGrid = document.getElementById('pairGrid');
  pairGrid.innerHTML = remainingFams.map((f) => `
    <article class="pair-card">
      <div class="pair-specimen ${FAMS[f].specClass}">Aa</div>
      <div>
        <h3 class="pair-name" style="font-family:${FAMS[f].ff}">${f}</h3>
        <p class="pair-price">From ${fmt(sp)} per style</p>
      </div>
      <div class="pair-actions">
        <button type="button" class="btn-outline" data-view-fam="${f}">View</button>
        <button type="button" class="btn-solid" data-add-fam="${f}">+ Add</button>
      </div>
    </article>
  `).join('');

  pairGrid.querySelectorAll('[data-view-fam]').forEach((b) => {
    b.addEventListener('click', () => {
      state.fontPageFam = b.dataset.viewFam;
      goScreen('font');
    });
  });

  pairGrid.querySelectorAll('[data-add-fam]').forEach((b) => {
    b.addEventListener('click', () => {
      if (needFirst) {
        state.deskHint = true;
        renderAll();
        document.getElementById('licensesSection').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      switchFam(b.dataset.addFam);
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 5. Sticky Bottom Dock
  const hasItems = allCalcs.length > 0;
  const dock = document.getElementById('stickyDock');
  dock.hidden = !(state.screen === 'buy' && hasItems);
  if (!dock.hidden) {
    const ordTotal = allCalcs.reduce((a, c) => a + c.total, 0);
    const listAll = allCalcs.reduce((a, c) => a + c.listTotal, 0);
    const multi = allCalcs.length > 1 || (allCalcs.length === 1 && allCalcs[0].f !== state.curFam);

    const nudge = computeNudge(curCalc);
    const nudgeEl = document.getElementById('dockNudge');
    nudgeEl.hidden = !nudge;
    if (nudge) {
      document.getElementById('dockNudgeText').innerHTML = nudge.html;
      const uBtn = document.getElementById('dockUpgradeBtn');
      uBtn.textContent = nudge.btn;
      uBtn.onclick = nudge.action;
    }

    document.getElementById('dockSummary').textContent = multi
      ? allCalcs.map((c) => `${c.f}: ${textOf(c.o)}`).join(', ')
      : textOf(curCalc.o);
    document.getElementById('dockTotal').textContent = fmt(ordTotal);
  }
}

function renderFamList(containerId, fams) {
  const el = document.getElementById(containerId);
  el.hidden = fams.length === 0;
  if (fams.length === 0) { el.innerHTML = ''; return; }

  el.innerHTML = fams.map((f) => {
    const c = calcFam(f);
    const ready = !c.empty && !c.noLic;
    return `
      <div class="fam-summary-card">
        <div class="fam-summary-body">
          <div class="fam-summary-top">
            <span class="fam-summary-name" style="font-family:${FAMS[f].ff}">SFT ${f}</span>
            <span class="${ready ? 'fam-status-ready' : 'fam-status-warn'}">${ready ? 'Ready' : 'Not finished'}</span>
          </div>
          <span class="fam-summary-meta">${c.empty ? 'Nothing selected yet' : textOf(c.o)}</span>
          <span class="fam-summary-meta" style="${c.noLic ? 'color:#B42318' : ''}">
            ${c.noLic ? 'No license yet' : 'License: ' + c.lics.map((l) => `${l.name} ${l.tierLabel}${l.termSfx}`).join('; ')}
          </span>
        </div>
        <span class="fam-summary-price">${c.empty ? '' : fmt(c.total)}</span>
        <button type="button" class="btn-outline" style="height:34px;padding:0 14px" data-edit-fam="${f}">Edit</button>
        <button type="button" class="icon-x" data-rm-fam="${f}" aria-label="Remove">×</button>
      </div>
    `;
  }).join('');

  el.querySelectorAll('[data-edit-fam]').forEach((b) => {
    b.addEventListener('click', () => { switchFam(b.dataset.editFam); renderAll(); });
  });
  el.querySelectorAll('[data-rm-fam]').forEach((b) => {
    b.addEventListener('click', () => { removeFam(b.dataset.rmFam); renderAll(); });
  });
}

/* ==========================================================================
   CHECKOUT RENDER (2 STEPS)
   ========================================================================== */
function getCheckoutErrors() {
  const calcs = getAllCalcs();
  const needApp = !state.upgrade && calcs.some((c) => c.lics.some((l) => l.id === 'app'));
  const needLogo = !state.upgrade && calcs.some((c) => c.lics.some((l) => l.id === 'logo'));
  const errs = [];
  if (!/.+@.+\..+/.test(state.email)) errs.push('email');
  if (!state.licensee.trim()) errs.push('license owner');
  if (needApp && !state.appName.trim()) errs.push('app name');
  if (needLogo && !state.logoName.trim()) errs.push('logo name');
  if (!state.consent) errs.push('Licensing Policy');
  if (!state.terms) errs.push('Terms & Conditions');
  return errs;
}

function renderCheckout() {
  const calcs = getAllCalcs();
  const up = state.upgrade;
  const needWeb = !up && calcs.some((c) => c.lics.some((l) => l.id === 'web'));
  const needApp = !up && calcs.some((c) => c.lics.some((l) => l.id === 'app'));
  const needLogo = !up && calcs.some((c) => c.lics.some((l) => l.id === 'logo'));

  document.getElementById('licenseDetailsBox').hidden = !(needWeb || needApp || needLogo);
  document.getElementById('detailWebField').hidden = !needWeb;
  document.getElementById('detailAppField').hidden = !needApp;
  document.getElementById('detailLogoField').hidden = !needLogo;

  document.getElementById('payFailedBanner').hidden = !state.payError;

  const errs = state.tried ? getCheckoutErrors() : [];
  const hasErr = (k) => errs.includes(k);
  const banner = document.getElementById('checkoutErrorBanner');
  banner.hidden = errs.length === 0;
  if (errs.length > 0) {
    document.getElementById('checkoutErrorTitle').textContent =
      errs.length === 1 ? 'One thing is missing' : `${errs.length} things are missing`;
    document.getElementById('checkoutErrorList').textContent = `Fill in: ${errs.join(', ')}`;
  }

  document.getElementById('emailInput').classList.toggle('is-error', hasErr('email'));
  document.getElementById('emailError').hidden = !hasErr('email');
  document.getElementById('ownerNameInput').classList.toggle('is-error', hasErr('license owner'));
  document.getElementById('ownerError').hidden = !hasErr('license owner');
  document.getElementById('ownerHelper').hidden = hasErr('license owner');
  document.getElementById('detailAppInput').classList.toggle('is-error', hasErr('app name'));
  document.getElementById('appError').hidden = !hasErr('app name');
  document.getElementById('detailLogoInput').classList.toggle('is-error', hasErr('logo name'));
  document.getElementById('logoError').hidden = !hasErr('logo name');
  document.getElementById('licensingRow').classList.toggle('is-error', hasErr('Licensing Policy'));
  document.getElementById('termsRow').classList.toggle('is-error', hasErr('Terms & Conditions'));

  // Order Summary
  const itemsEl = document.getElementById('checkoutOrderItems');
  const footerEl = document.getElementById('orderFooter');

  if (up) {
    footerEl.hidden = false;
    itemsEl.innerHTML = `
      <div class="order-item-block">
        <div class="order-item-top">
          <span class="order-item-fam">SFT ${state.curFam}</span>
        </div>
        <div class="order-sub-row">
          <div>
            <div class="order-sub-title">${up.title}</div>
            <div class="order-sub-meta">Upgrade to order #SFT-${10482 + state.orders}</div>
          </div>
        </div>
        <div class="order-lic-box"><strong>You pay the difference</strong></div>
        <div class="order-subtotal-row"><span>Subtotal</span><span>${fmt(up.amount)}</span></div>
      </div>
    `;
  } else if (calcs.length === 0) {
    footerEl.hidden = true;
    itemsEl.innerHTML = `
      <div class="order-empty">
        <strong>Your order is empty</strong>
        <p>Pick a typeface to start</p>
        <button type="button" class="btn-solid" id="emptyGoBuyBtn">Browse typefaces</button>
      </div>
    `;
    document.getElementById('emptyGoBuyBtn').addEventListener('click', () => goScreen('buy'));
  } else {
    footerEl.hidden = false;
    itemsEl.innerHTML = calcs.map((g) => `
      <div class="order-item-block">
        <div class="order-item-top">
          <span class="order-item-fam">SFT ${g.f}</span>
          <button type="button" class="order-item-edit" data-co-edit="${g.f}">Edit</button>
        </div>
        ${g.items.map((it) => `
          <div class="order-sub-row">
            <div>
              <div class="order-sub-title">${it.t}</div>
              <div class="order-sub-meta">${it.sub}</div>
            </div>
            <button type="button" class="icon-x" data-co-rm="${g.f}|${it.rmKey}" aria-label="Remove ${it.t}">×</button>
          </div>
        `).join('')}
        <div class="order-lic-box">
          ${g.noLic
            ? `<span class="field-error">No license yet. Use Edit to add one.</span>`
            : g.lics.map((l) => `<div><strong>${l.name}</strong> ${l.tierLabel}${l.termSfx}</div>`).join('')}
        </div>
        <div class="order-subtotal-row">
          <span>Subtotal</span>
          <span>${fmt(g.total)}</span>
        </div>
      </div>
    `).join('');

    itemsEl.querySelectorAll('[data-co-edit]').forEach((b) => {
      b.addEventListener('click', () => { switchFam(b.dataset.coEdit); goScreen('buy'); });
    });
    itemsEl.querySelectorAll('[data-co-rm]').forEach((b) => {
      b.addEventListener('click', () => {
        const [fam, key] = b.dataset.coRm.split('|');
        setFamState(fam, (prev) => {
          if (key === 'complete') return { complete: false, sel: [] };
          if (key.startsWith('pkg:')) {
            const pkg = key.slice(4);
            const part = pkg === 'Upright + Italic' ? 'italic' : 'oblique';
            const rm = idsOf(part).concat(idsOf('upright'));
            return { sel: prev.sel.filter((x) => !rm.includes(x)) };
          }
          const id = key.slice(key.indexOf(':') + 1);
          return { sel: prev.sel.filter((x) => x !== id) };
        });
        renderAll();
      });
    });
  }

  // Promo, VAT & Totals
  const baseTotal = up ? up.amount : calcs.reduce((a, c) => a + c.total, 0);
  const listAll = up ? up.amount : calcs.reduce((a, c) => a + c.listTotal, 0);
  const promoOn = !!state.promoApplied;
  const promoAmt = promoOn ? Math.round(baseTotal * 0.1) : 0;
  const afterPromo = baseTotal - promoAmt;
  const vatAmt = Math.round(afterPromo * 0.19);
  const grand = afterPromo + vatAmt;

  document.getElementById('promoRow').hidden = promoOn;
  document.getElementById('promoAppliedRow').hidden = !promoOn;
  document.getElementById('promoInput').classList.toggle('is-error', state.promoError);
  document.getElementById('promoError').hidden = !state.promoError;
  if (promoOn) document.getElementById('promoPillText').textContent = state.promoApplied;

  document.getElementById('savingsLine').hidden = up || listAll <= baseTotal;
  document.getElementById('checkoutSavings').textContent = `−${fmt(listAll - baseTotal)}`;
  document.getElementById('promoLine').hidden = !promoOn;
  document.getElementById('checkoutPromoAmt').textContent = `−${fmt(promoAmt)}`;
  document.getElementById('vatLine').hidden = afterPromo <= 0;
  document.getElementById('checkoutVat').textContent = fmt(vatAmt);
  document.getElementById('checkoutTotal').textContent = fmt(grand);
}

function renderStripeAndDone(curCalc, allCalcs) {
  const up = state.upgrade;
  const baseTotal = up ? up.amount : allCalcs.reduce((a, c) => a + c.total, 0);
  const promoAmt = state.promoApplied ? Math.round(baseTotal * 0.1) : 0;
  const afterPromo = baseTotal - promoAmt;
  const vatAmt = Math.round(afterPromo * 0.19);
  const grand = afterPromo + vatAmt;

  document.getElementById('stripeAmount').textContent = fmt(grand);
  document.getElementById('stripeOkBtn').textContent = `Pay ${fmt(grand)}`;

  // Done screen
  document.getElementById('doneOrderNo').textContent = `Order #SFT-${10482 + state.orders}`;
  document.getElementById('doneSub').textContent = `We sent the fonts, the license and the receipt to ${state.email || 'your email'}`;

  document.getElementById('doneFiles').innerHTML = allCalcs.map((c) => {
    const countStr = c.o.ci
      ? '32 styles + 2 variable, ZIP'
      : `${c.o.statics.length + c.o.varSel.length} ${(c.o.statics.length + c.o.varSel.length) === 1 ? 'style' : 'styles'}, ZIP`;
    return `
      <div class="done-file-row">
        <div><strong>SFT ${c.f}</strong><span>${countStr}</span></div>
        <button type="button" class="btn-neon" style="height:36px;padding:0 18px">Download</button>
      </div>
    `;
  }).join('');

  // Post-purchase Upgrade offers
  const offers = [];
  if (!curCalc.o.ci && curCalc.o.units.length > 0) {
    const diff = curCalc.priceOf(290) - curCalc.total;
    if (diff > 0) {
      offers.push({
        title: `Get the Complete Family of ${state.curFam}`,
        sub: 'All 24 styles and both variable fonts. What you paid counts toward it.',
        amount: diff,
        next: { complete: true, sel: [] },
      });
    }
  }
  if (curCalc.o.units.length > 0 && state.lic.web === 0) {
    const addWeb = curCalc.o.units.reduce((a, b) => a + Math.round(b * TIERS.web[1][1]), 0);
    offers.push({
      title: `Add a Web license for ${state.curFam}`,
      sub: 'For websites and web ads, up to 25k pageviews a month.',
      amount: addWeb,
      next: { lic: { ...state.lic, web: 1 } },
    });
  }

  const offersWrap = document.getElementById('doneOffersWrap');
  offersWrap.hidden = offers.length === 0;
  document.getElementById('doneOffersList').innerHTML = offers.slice(0, 2).map((o, i) => `
    <div class="done-offer-row">
      <div><strong>${o.title}</strong><span>${o.sub}</span></div>
      <div style="display:flex;align-items:center;gap:12px">
        <strong>+${fmt(o.amount)}</strong>
        <button type="button" class="btn-solid" style="height:36px;padding:0 16px" data-offer-idx="${i}">Upgrade</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('[data-offer-idx]').forEach((b) => {
    b.addEventListener('click', () => {
      const o = offers[Number(b.dataset.offerIdx)];
      state.upgrade = { title: o.title, amount: o.amount, next: o.next };
      goScreen('checkout');
    });
  });
}

document.addEventListener('DOMContentLoaded', init);

/* ==========================================================================
   SCREEN 0A: CATALOG
   ========================================================================== */
function bindCatalogAndFontEvents() {
  document.getElementById('catalogBackBtn').addEventListener('click', () => goScreen('buy'));
  document.getElementById('catalogToBuyBtn').addEventListener('click', () => goScreen('buy'));
  document.getElementById('catalogToCheckoutBtn').addEventListener('click', () => goScreen('checkout'));

  document.getElementById('fontToCatalogBtn').addEventListener('click', () => goScreen('catalog'));
  document.getElementById('fontBuyBtn').addEventListener('click', () => {
    switchFam(state.fontPageFam);
    goScreen('buy');
  });
  document.getElementById('fontFamilyBuyBtn').addEventListener('click', () => {
    switchFam(state.fontPageFam);
    goScreen('buy');
  });
  document.getElementById('fontTrialBtn').addEventListener('click', () => {
    state.trial.sent = false;
    state.trial.tried = false;
    state.trial.step = 0;
    const fullName = `SFT ${state.fontPageFam}`;
    if (!state.trial.fonts.includes(fullName)) state.trial.fonts = [fullName];
    goScreen('trial');
  });
  document.getElementById('switchGlyphBtn').addEventListener('click', () => {
    state.glyphIdx = (state.glyphIdx + 1) % GLYPHS.length;
    renderFontPage(calcFam(state.curFam));
  });

  document.querySelectorAll('#testerPresets [data-preset]').forEach((b) => {
    b.addEventListener('click', () => {
      state.testerPreset = b.dataset.preset;
      const sample = TESTER_PRESETS[state.testerPreset];
      if (state.testerRows[0]) state.testerRows[0].text = sample;
      renderFontPage(calcFam(state.curFam));
    });
  });

  document.querySelectorAll('#testerCases [data-tcase]').forEach((b) => {
    b.addEventListener('click', () => {
      state.testerCase = b.dataset.tcase;
      renderFontPage(calcFam(state.curFam));
    });
  });

  document.getElementById('testerSizeSlider').addEventListener('input', (e) => {
    state.testerSize = Number(e.target.value);
    document.getElementById('testerSizeVal').textContent = `${state.testerSize}px`;
    document.querySelectorAll('#testerRows .tester-input').forEach((inp) => {
      inp.style.fontSize = `${state.testerSize}px`;
    });
  });

  document.getElementById('testerAddRowBtn').addEventListener('click', () => {
    const allIds = SUBS.flatMap((su) => idsOf(su.id));
    const pick = allIds[(state.testerRows.length * 7 + 3) % allIds.length];
    state.testerRows.push({ styleId: pick, text: TESTER_PRESETS[state.testerPreset] });
    renderFontPage(calcFam(state.curFam));
  });
}

function renderCatalog(allCalcs) {
  const hasCart = allCalcs.length > 0;
  document.getElementById('catalogBackBtn').hidden = !hasCart;
  document.getElementById('catalogCartBanner').hidden = !hasCart;
  if (hasCart) {
    document.getElementById('catalogCartBannerText').textContent =
      `In your cart: ${allCalcs.map((c) => `SFT ${c.f} (${textOf(c.o)})`).join(' · ')}`;
    document.getElementById('catalogSub').textContent =
      'Pick another typeface to add to your order, or return to configure your licenses.';
  } else {
    document.getElementById('catalogSub').textContent = 'Your cart is empty. Pick a typeface to start.';
  }

  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = ALL_FAMS.map((f) => {
    const inOrder = allCalcs.some((c) => c.f === f);
    const meta = FAMS[f];
    return `
      <article class="pair-card ${inOrder ? 'is-in-order' : ''}">
        <div class="pair-specimen ${meta.specClass}">Aa</div>
        <div>
          <h3 class="pair-name" style="font-family:${meta.ff}">SFT ${f}</h3>
          <p class="pair-price">${inOrder ? 'In your order' : 'From $54 per style'}</p>
        </div>
        <div class="pair-actions">
          <button type="button" class="btn-outline" data-cat-view="${f}">View</button>
          <button type="button" class="${inOrder ? 'btn-outline' : 'btn-solid'}" data-cat-add="${f}">${inOrder ? 'Edit' : '+ Add'}</button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-cat-view]').forEach((b) => {
    b.addEventListener('click', () => {
      state.fontPageFam = b.dataset.catView;
      goScreen('font');
    });
  });

  grid.querySelectorAll('[data-cat-add]').forEach((b) => {
    b.addEventListener('click', () => {
      switchFam(b.dataset.catAdd);
      goScreen('buy');
    });
  });
}

/* ==========================================================================
   SCREEN 0B: FONT LANDING PAGE + LIVE TESTER
   ========================================================================== */
function renderFontPage(curCalc) {
  const f = state.fontPageFam || 'Schrifted Sans';
  const meta = FAMS[f];

  // Top strip
  const strip = document.getElementById('fontStrip');
  strip.innerHTML = ALL_FAMS.map((name) => `
    <button type="button" class="font-strip-btn ${name === f ? 'is-active' : ''}" data-strip-fam="${name}">
      <span class="font-strip-aa ${FAMS[name].specClass}">Aa</span>
      <span class="font-strip-name">${name}</span>
    </button>
  `).join('');

  strip.querySelectorAll('[data-strip-fam]').forEach((b) => {
    b.addEventListener('click', () => {
      state.fontPageFam = b.dataset.stripFam;
      renderFontPage(calcFam(state.curFam));
    });
  });

  // Hero
  document.getElementById('fontTags').innerHTML = meta.tags.map((t) => `<span class="font-tag">${t}</span>`).join('');
  const heroTitle = document.getElementById('fontHeroTitle');
  heroTitle.textContent = `SFT ${f}`;
  heroTitle.style.fontFamily = meta.ff;
  document.getElementById('fontHeroDesc').textContent = meta.desc;
  document.getElementById('fontMetaStyles').textContent = meta.stylesCount;
  document.getElementById('fontMetaReleased').textContent = meta.released;

  // Glyph specimen
  const g = GLYPHS[state.glyphIdx % GLYPHS.length];
  document.getElementById('glyphStyle').textContent = g.style;
  document.getElementById('glyphUni').textContent = g.uni;
  const gStage = document.getElementById('glyphChar');
  gStage.textContent = g.ch;
  gStage.style.fontFamily = meta.ff;
  gStage.style.fontWeight = String(g.w);
  gStage.style.fontStyle = g.fs;

  // Tester toolbar active chips
  document.querySelectorAll('#testerPresets [data-preset]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.preset === state.testerPreset);
  });
  document.querySelectorAll('#testerCases [data-tcase]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.tcase === state.testerCase);
  });
  document.getElementById('testerSizeVal').textContent = `${state.testerSize}px`;
  document.getElementById('testerSizeSlider').value = String(state.testerSize);

  // Tester rows
  const allStyleIds = SUBS.flatMap((su) => idsOf(su.id));
  const famSt = getFamState(f);
  const rowsEl = document.getElementById('testerRows');
  rowsEl.innerHTML = state.testerRows.map((row, idx) => {
    const [subId, wtName] = row.styleId.split('-');
    const su = SUBS.find((x) => x.id === subId) || SUBS[0];
    const wt = (W8.find((x) => x[0] === wtName) || W8[2])[1];
    const isIn = famSt.complete || famSt.sel.includes(row.styleId);
    const ffStyle = su.compact ? "'SFT Schrifted Sans Compact', var(--font-sans)" : meta.ff;
    return `
      <div class="tester-row">
        <div class="tester-row-top">
          <div class="tester-row-controls">
            <select class="tester-style-select" data-trow-style="${idx}" aria-label="Style">
              ${allStyleIds.map((id) => `<option value="${id}" ${id === row.styleId ? 'selected' : ''}>${styleOf(id).name}</option>`).join('')}
            </select>
          </div>
          <div class="tester-row-controls">
            <button type="button" class="btn-outline tester-add-style-btn ${isIn ? 'is-in' : ''}" data-trow-add="${row.styleId}">
              ${famSt.complete ? '✓ In Complete Family' : (isIn ? '✓ Added to order' : `+ Add ${styleOf(row.styleId).name} · $54`)}
            </button>
            ${state.testerRows.length > 1 ? `<button type="button" class="icon-x" data-trow-rm="${idx}" aria-label="Remove row">×</button>` : ''}
          </div>
        </div>
        <div
          class="tester-input"
          contenteditable="true"
          spellcheck="false"
          data-trow-text="${idx}"
          style="font-family:${ffStyle};font-weight:${wt};font-style:${su.fs};font-size:${state.testerSize}px;text-transform:${state.testerCase}"
        >${row.text}</div>
      </div>
    `;
  }).join('');

  rowsEl.querySelectorAll('[data-trow-style]').forEach((sel) => {
    sel.addEventListener('change', () => {
      state.testerRows[Number(sel.dataset.trowStyle)].styleId = sel.value;
      renderFontPage(calcFam(state.curFam));
    });
  });

  rowsEl.querySelectorAll('[data-trow-text]').forEach((inp) => {
    inp.addEventListener('input', () => {
      state.testerRows[Number(inp.dataset.trowText)].text = inp.textContent || '';
    });
  });

  rowsEl.querySelectorAll('[data-trow-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.trowAdd;
      setFamState(f, (prev) => {
        if (prev.complete) return {};
        const has = prev.sel.includes(id);
        return { sel: has ? prev.sel.filter((x) => x !== id) : prev.sel.concat([id]) };
      });
      if (!state.famOrder.includes(f)) state.famOrder.push(f);
      renderAll();
    });
  });

  rowsEl.querySelectorAll('[data-trow-rm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.testerRows.splice(Number(btn.dataset.trowRm), 1);
      renderFontPage(calcFam(state.curFam));
    });
  });

  // Family Showcase 2x2
  document.getElementById('fontShowcaseGrid').innerHTML = SUBS.map((su) => `
    <div class="font-showcase-col">
      <div class="font-showcase-col-title">${su.name}</div>
      ${W8.map(([w, wt]) => {
        const ffRow = su.compact ? "'SFT Schrifted Sans Compact', var(--font-sans)" : meta.ff;
        return `
          <div class="font-showcase-row" style="font-family:${ffRow};font-weight:${wt};font-style:${su.fs}">
            <span>${w}</span>
            <span class="font-showcase-row-wt">${wt}</span>
          </div>
        `;
      }).join('')}
    </div>
  `).join('');
}

/* ==========================================================================
   SCREEN 0C: 3-STEP TRIAL REQUEST WIZARD (01b–01m)
   ========================================================================== */
function bindTrialEvents() {
  document.getElementById('trialBackToFontBtn').addEventListener('click', () => goScreen('font'));
  document.getElementById('trialDoneToFontBtn').addEventListener('click', () => {
    state.trial.sent = false;
    goScreen('font');
  });
  document.getElementById('trialDoneToCatalogBtn').addEventListener('click', () => {
    state.trial.sent = false;
    goScreen('catalog');
  });

  document.getElementById('trialForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const errs = getTrialErrors(state.trial);
    if (Object.keys(errs).length > 0) {
      state.trial.tried = true;
      renderTrial();
      return;
    }
    state.trial.tried = false;
    if (state.trial.step < 2) {
      state.trial.step += 1;
      renderTrial();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      state.trial.sent = true;
      history.replaceState(null, '', '#trial-sent');
      renderTrial();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

function getTrialErrors(T) {
  const e = {};
  const adult = T.age === '18 or older';
  const minor = T.age === '13–17 (student request)';
  const company = adult && T.holder === 'My studio or company';

  if (T.step === 0) {
    if (!/.+@.+\..+/.test(T.email.trim())) e.email = 'Enter a valid email address.';
    if (!T.name.trim()) e.name = 'Enter your full name.';
    if (!T.country) e.country = 'Select your country.';
    if (!T.age) e.age = 'Select your age group.';
    if (adult && !T.holder) e.holder = 'Select who will hold the trial license.';
    if (company && !T.company.trim()) e.company = 'Enter your company or studio name.';
    if (minor) {
      if (!T.gfirst.trim()) e.gfirst = 'Enter parent or guardian first name.';
      if (!T.glast.trim()) e.glast = 'Enter parent or guardian last name.';
      if (!/.+@.+\..+/.test(T.gemail.trim())) e.gemail = 'Enter a valid guardian email.';
    }
    if (!T.role) e.role = 'Select what best describes you.';
  } else if (T.step === 1) {
    if (!T.project) e.project = 'Select what you are testing the fonts for.';
    if (T.use.length === 0) e.use = 'Select at least one use case.';
  } else if (T.step === 2) {
    if (T.fonts.length === 0) e.fonts = 'Choose at least one typeface.';
    if (!T.referral) e.referral = 'Select how you found us.';
    if (!T.terms) e.terms = 'Required';
    if (company && !T.auth) e.auth = 'Required';
    if (minor && !T.student) e.student = 'Required';
  }
  return e;
}

function renderTrial() {
  const T = state.trial;
  document.getElementById('trialFormWrap').hidden = !!T.sent;
  document.getElementById('trialDoneWrap').hidden = !T.sent;

  if (T.sent) {
    document.getElementById('trialDoneSub').textContent = T.email
      ? `We’ll email the trial fonts to ${T.email} within one business day`
      : 'We’ll email you the trial fonts within one business day';
    document.getElementById('trialDoneToFontBtn').textContent = `Back to SFT ${state.fontPageFam}`;
    return;
  }

  const errs = T.tried ? getTrialErrors(T) : {};
  const adult = T.age === '18 or older';
  const minor = T.age === '13–17 (student request)';
  const company = adult && T.holder === 'My studio or company';

  // Stepper (circled digits ① ② ③ + vector checkmark on done steps, matching Figma 682:4678)
  const stepNames = ['About you', 'Your project', 'Your typefaces'];
  const circledNums = ['①', '②', '③'];
  const checkSvg = '<svg width="11" height="8" viewBox="0 0 11 8" fill="none" aria-hidden="true"><path d="M1 4L4 7L10 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const stepperEl = document.getElementById('trialStepper');
  stepperEl.innerHTML = stepNames.map((label, i) => `
    <button type="button" class="trial-step-btn ${i === T.step ? 'is-active' : (i < T.step ? 'is-done' : '')}" ${i >= T.step ? 'disabled' : ''} data-tstep="${i}">
      <span class="trial-step-num">${i < T.step ? checkSvg : circledNums[i]}</span>
      <span class="trial-step-label">${label}</span>
    </button>
  `).join('');

  stepperEl.querySelectorAll('[data-tstep]').forEach((b) => {
    b.addEventListener('click', () => {
      const target = Number(b.dataset.tstep);
      if (target < T.step) {
        T.step = target;
        T.tried = false;
        renderTrial();
      }
    });
  });

  const optHtml = (list, cur, ph = 'Select an option') =>
    `<option value="">${ph}</option>` + list.map((v) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${v}</option>`).join('');

  const contentEl = document.getElementById('trialStepContent');

  if (T.step === 0) {
    contentEl.innerHTML = `
      <div class="trial-fields">
        <div class="trial-field">
          <label class="trial-label" for="tfEmail"><span class="trial-req">*</span> Email</label>
          <input id="tfEmail" type="email" class="text-input trial-input ${errs.email ? 'is-error' : ''}" data-tf="email" value="${T.email}" placeholder="you@example.com" />
          ${errs.email ? `<span class="field-error">${errs.email}</span>` : '<span class="trial-help">For a company project, please use your work email</span>'}
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfName"><span class="trial-req">*</span> Full name</label>
          <input id="tfName" type="text" class="text-input trial-input ${errs.name ? 'is-error' : ''}" data-tf="name" value="${T.name}" placeholder="Full name" />
          ${errs.name ? `<span class="field-error">${errs.name}</span>` : ''}
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfCountry"><span class="trial-req">*</span> Country</label>
          <select id="tfCountry" class="trial-select ${errs.country ? 'is-error' : ''}" data-tf="country">${optHtml(TRIAL_COUNTRIES, T.country, 'Select a country')}</select>
          ${errs.country ? `<span class="field-error">${errs.country}</span>` : ''}
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfAge"><span class="trial-req">*</span> Which age group are you in?</label>
          <select id="tfAge" class="trial-select ${errs.age ? 'is-error' : ''}" data-tf="age" data-tf-rerender="1">${optHtml(['18 or older', '13–17 (student request)'], T.age)}</select>
          ${errs.age ? `<span class="field-error">${errs.age}</span>` : '<span class="trial-help">Trial requests are open to people 18 or older and to students aged 13–17 for noncommercial coursework or portfolio projects</span>'}
        </div>

        ${adult ? `
          <div class="trial-field">
            <label class="trial-label" for="tfHolder"><span class="trial-req">*</span> Who will hold the trial license?</label>
            <select id="tfHolder" class="trial-select ${errs.holder ? 'is-error' : ''}" data-tf="holder" data-tf-rerender="1">${optHtml(['Me', 'My studio or company'], T.holder)}</select>
            ${errs.holder ? `<span class="field-error">${errs.holder}</span>` : ''}
          </div>
        ` : ''}

        ${company ? `
          <div class="trial-field">
            <label class="trial-label" for="tfCompany"><span class="trial-req">*</span> Company or studio name</label>
            <input id="tfCompany" type="text" class="text-input trial-input ${errs.company ? 'is-error' : ''}" data-tf="company" value="${T.company}" placeholder="North Studio Ltd" />
            ${errs.company ? `<span class="field-error">${errs.company}</span>` : ''}
          </div>
        ` : ''}

        ${minor ? `
          <div class="trial-field">
            <label class="trial-label" for="tfGfirst"><span class="trial-req">*</span> Parent or legal guardian’s first name</label>
            <input id="tfGfirst" type="text" class="text-input trial-input ${errs.gfirst ? 'is-error' : ''}" data-tf="gfirst" value="${T.gfirst}" />
            ${errs.gfirst ? `<span class="field-error">${errs.gfirst}</span>` : ''}
          </div>
          <div class="trial-field">
            <label class="trial-label" for="tfGlast"><span class="trial-req">*</span> Parent or legal guardian’s last name</label>
            <input id="tfGlast" type="text" class="text-input trial-input ${errs.glast ? 'is-error' : ''}" data-tf="glast" value="${T.glast}" />
            ${errs.glast ? `<span class="field-error">${errs.glast}</span>` : ''}
          </div>
          <div class="trial-field">
            <label class="trial-label" for="tfGemail"><span class="trial-req">*</span> Parent or legal guardian’s email</label>
            <input id="tfGemail" type="email" class="text-input trial-input ${errs.gemail ? 'is-error' : ''}" data-tf="gemail" value="${T.gemail}" placeholder="guardian@example.com" />
            ${errs.gemail ? `<span class="field-error">${errs.gemail}</span>` : '<span class="trial-help">We’ll contact your parent or legal guardian separately for their consent before sending the fonts</span>'}
          </div>
        ` : ''}

        <div class="trial-field">
          <label class="trial-label" for="tfRole"><span class="trial-req">*</span> Which best describes you?</label>
          <select id="tfRole" class="trial-select ${errs.role ? 'is-error' : ''}" data-tf="role" data-tf-rerender="1">${optHtml(['Freelance designer', 'Design or branding agency', 'In-house designer', 'Developer', 'Student', 'Hobby or personal use', 'Other'], T.role)}</select>
          ${errs.role ? `<span class="field-error">${errs.role}</span>` : ''}
        </div>

        ${T.role === 'Student' ? `
          <div class="trial-field">
            <label class="trial-label" for="tfSchool">Educational institution</label>
            <input id="tfSchool" type="text" class="text-input trial-input" data-tf="school" value="${T.school}" placeholder="University or design school" />
          </div>
        ` : ''}
      </div>
    `;
  } else if (T.step === 1) {
    contentEl.innerHTML = `
      <div class="trial-fields">
        <div class="trial-field">
          <label class="trial-label" for="tfTeam">How many people on your team might use the fonts?</label>
          <select id="tfTeam" class="trial-select" data-tf="team">${optHtml(['Just me', '2–5', '6–20', 'More than 20'], T.team)}</select>
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfProject"><span class="trial-req">*</span> What are you testing the fonts for?</label>
          <select id="tfProject" class="trial-select ${errs.project ? 'is-error' : ''}" data-tf="project">${optHtml(['Exploring or building my font library', 'A client project', 'Our own brand or company', 'A personal project', 'A student project'], T.project)}</select>
          ${errs.project ? `<span class="field-error">${errs.project}</span>` : ''}
        </div>

        <div class="trial-field">
          <span class="trial-label"><span class="trial-req">*</span> Where do you plan to use the fonts?</span>
          <span class="trial-help">Select all that apply</span>
          <div class="trial-checks">
            ${TRIAL_USE_OPTS.map((u) => `
              <label class="trial-check-row">
                <input type="checkbox" data-tf-arr="use" value="${u}" ${T.use.includes(u) ? 'checked' : ''} />
                <span class="sq-check" aria-hidden="true"></span>
                <span>${u}</span>
              </label>
            `).join('')}
          </div>
          ${errs.use ? `<span class="field-error">${errs.use}</span>` : ''}
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfStage">What stage is the project at?</label>
          <select id="tfStage" class="trial-select" data-tf="stage">${optHtml(['No specific project yet', 'Already in progress', 'Starting within a month', 'Starting in 1–3 months'], T.stage)}</select>
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfDecision">Who decides on the font purchase?</label>
          <select id="tfDecision" class="trial-select" data-tf="decision">${optHtml(['I do', 'My client', 'My manager or team', 'Procurement'], T.decision)}</select>
        </div>
      </div>
    `;
  } else {
    contentEl.innerHTML = `
      <div class="trial-fields">
        <div class="trial-field">
          <span class="trial-label"><span class="trial-req">*</span> Which typefaces would you like to try?</span>
          <span class="trial-help">Select all the families you’d like us to send</span>
          <div class="trial-fonts-grid">
            ${ALL_FAMS.map((f) => {
              const label = `SFT ${f}`;
              const on = T.fonts.includes(label);
              return `
                <button type="button" class="trial-font-card ${on ? 'is-selected' : ''} ${errs.fonts && !on ? 'is-error' : ''}" data-tf-font="${label}" aria-pressed="${on}">
                  <span class="sq-check" aria-hidden="true"></span>
                  <span class="trial-font-aa ${FAMS[f].specClass}">Aa</span>
                  <span class="trial-font-name" style="font-family:${FAMS[f].ff}">${label}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${errs.fonts ? `<span class="field-error">${errs.fonts}</span>` : ''}
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfExper">Have you bought fonts from independent foundries before?</label>
          <select id="tfExper" class="trial-select" data-tf="exper">${optHtml(['Yes, regularly', 'Once or twice', 'No, I mostly use free fonts', 'No, I use subscriptions such as Adobe Fonts'], T.exper)}</select>
        </div>

        <div class="trial-field">
          <span class="trial-label">What matters most when choosing a font?</span>
          <span class="trial-help">Choose up to two</span>
          <div class="trial-checks">
            ${TRIAL_MATTER_OPTS.map((m) => {
              const on = T.matters.includes(m);
              const disabled = !on && T.matters.length >= 2;
              return `
                <label class="trial-check-row ${disabled ? 'is-dim' : ''}">
                  <input type="checkbox" data-tf-arr="matters" value="${m}" ${on ? 'checked' : ''} ${disabled ? 'disabled' : ''} />
                  <span class="sq-check" aria-hidden="true"></span>
                  <span>${m}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div class="trial-field">
          <label class="trial-label" for="tfRef"><span class="trial-req">*</span> How did you find us?</label>
          <select id="tfRef" class="trial-select ${errs.referral ? 'is-error' : ''}" data-tf="referral">${optHtml(['Behance', 'Instagram', 'Google search', 'Recommendation, collection, or colleague', 'Pinterest', 'Font marketplace', 'ChatGPT or another AI assistant', 'Other'], T.referral)}</select>
          ${errs.referral ? `<span class="field-error">${errs.referral}</span>` : ''}
        </div>

        <h3 class="trial-section-divider">License and email preferences</h3>

        <div class="trial-checks">
          <label class="trial-check-row ${errs.terms ? 'is-error-text' : ''}">
            <input type="checkbox" data-tf-bool="terms" ${T.terms ? 'checked' : ''} />
            <span class="sq-check" aria-hidden="true"></span>
            <span><span class="trial-req">*</span> I accept the <button type="button" class="underline-btn" id="trialOpenPolicyBtn">General Terms and Supplemental Trial License Rules</button> and agree to comply with them. I have read the Privacy Policy and Terms &amp; Conditions.</span>
          </label>
          ${company ? `
            <label class="trial-check-row ${errs.auth ? 'is-error-text' : ''}">
              <input type="checkbox" data-tf-bool="auth" ${T.auth ? 'checked' : ''} />
              <span class="sq-check" aria-hidden="true"></span>
              <span><span class="trial-req">*</span> I am authorized to accept these terms on behalf of ${T.company || 'my company'}</span>
            </label>
          ` : ''}
          ${minor ? `
            <label class="trial-check-row ${errs.student ? 'is-error-text' : ''}">
              <input type="checkbox" data-tf-bool="student" ${T.student ? 'checked' : ''} />
              <span class="sq-check" aria-hidden="true"></span>
              <span><span class="trial-req">*</span> I am requesting the trial for my own noncommercial student work. I understand that my parent or legal guardian must also accept the terms before I receive the fonts.</span>
            </label>
          ` : ''}
          <label class="trial-check-row">
            <input type="checkbox" data-tf-bool="news" ${T.news ? 'checked' : ''} />
            <span class="sq-check" aria-hidden="true"></span>
            <span>I would like to receive newsletters and updates from Schrifteria by email</span>
          </label>
        </div>
      </div>
    `;
  }

  // Bind step inputs
  contentEl.querySelectorAll('[data-tf]').forEach((el) => {
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      T[el.dataset.tf] = el.value;
      if (el.dataset.tfRerender || T.tried) renderTrial();
    });
  });

  contentEl.querySelectorAll('[data-tf-arr]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.tfArr;
      const val = el.value;
      if (el.checked) {
        if (!T[key].includes(val)) T[key].push(val);
      } else {
        T[key] = T[key].filter((x) => x !== val);
      }
      renderTrial();
    });
  });

  contentEl.querySelectorAll('[data-tf-bool]').forEach((el) => {
    el.addEventListener('change', () => {
      T[el.dataset.tfBool] = el.checked;
      if (T.tried) renderTrial();
    });
  });

  contentEl.querySelectorAll('[data-tf-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.tfFont;
      T.fonts = T.fonts.includes(val) ? T.fonts.filter((x) => x !== val) : T.fonts.concat([val]);
      renderTrial();
    });
  });

  const policyBtn = document.getElementById('trialOpenPolicyBtn');
  if (policyBtn) {
    policyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById('policyModal').showModal();
    });
  }

  document.getElementById('trialErrorBanner').hidden = !(T.tried && Object.keys(errs).length > 0);
  document.getElementById('trialFootNote').hidden = T.step !== 2;

  const actionsEl = document.getElementById('trialActions');
  actionsEl.innerHTML = `
    ${T.step > 0 ? '<button type="button" class="btn-outline" id="trialPrevBtn">Back</button>' : ''}
    <button type="submit" class="btn-neon">${T.step < 2 ? 'Next' : 'Request trial fonts'}</button>
  `;
  const prevBtn = document.getElementById('trialPrevBtn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      T.step = Math.max(0, T.step - 1);
      T.tried = false;
      renderTrial();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   FLOW ENTRY POINTS & HASH ROUTER
   ========================================================================== */
function seedSampleOrder(multi = false, withPromo = false) {
  state.curFam = 'Schrifted Sans';
  state.famOrder = multi ? ['Schrifted Sans', 'Ritam Sans'] : ['Schrifted Sans'];
  state.deskOn = false;
  state.lic = { desktop: 0, web: 1, app: 1, logo: 0 };
  state.term = { desktop: 'perp', web: 'year', app: 'year' };
  state.complete = false;
  state.sel = idsOf('upright').concat(idsOf('italic'));
  state.cart = multi
    ? {
        'Ritam Sans': {
          sel: idsOf('upright').concat(idsOf('italic')),
          complete: false,
          lic: { desktop: 0, web: 1, app: 0, logo: 0 },
          deskOn: false,
          term: { desktop: 'perp', web: 'year', app: 'year' },
        },
      }
    : {};
  state.email = 'alex@northstudio.com';
  state.licensee = 'North Studio Ltd';
  state.promoApplied = withPromo ? 'NY2027' : '';
  state.promoError = false;
  document.getElementById('emailInput').value = state.email;
  document.getElementById('ownerNameInput').value = state.licensee;
}

function applyFlowPreset(flow) {
  ['quizModal', 'compareModal', 'policyModal'].forEach((id) => {
    const dlg = document.getElementById(id);
    if (dlg && dlg.open) dlg.close();
  });

  if (flow === 'catalog') {
    state = createInitialState();
    goScreen('catalog', { skipHash: true });
    history.replaceState(null, '', '#catalog');
    return true;
  }
  if (flow === 'catalog-cart') {
    state = createInitialState();
    seedSampleOrder(false, false);
    goScreen('catalog', { skipHash: true });
    history.replaceState(null, '', '#catalog-cart');
    return true;
  }
  if (flow === 'font') {
    state.fontPageFam = 'Schrifted Sans';
    goScreen('font', { skipHash: true });
    history.replaceState(null, '', '#font');
    return true;
  }
  if (flow === 'trial') {
    state.trial = createInitialState().trial;
    goScreen('trial', { skipHash: true });
    history.replaceState(null, '', '#trial');
    return true;
  }
  if (flow === 'trial-company') {
    state.trial = {
      ...createInitialState().trial,
      email: 'alex@northstudio.com',
      name: 'Alex Novak',
      country: 'Germany',
      age: '18 or older',
      holder: 'My studio or company',
      company: 'North Studio Ltd',
      role: 'Design or branding agency',
    };
    goScreen('trial', { skipHash: true });
    history.replaceState(null, '', '#trial-company');
    return true;
  }
  if (flow === 'trial-student') {
    state.trial = {
      ...createInitialState().trial,
      email: 'maya@student.edu',
      name: 'Maya Lind',
      country: 'Germany',
      age: '13–17 (student request)',
      gfirst: 'Elena',
      glast: 'Lind',
      gemail: 'elena.lind@example.com',
      role: 'Student',
      school: 'UdK Berlin',
    };
    goScreen('trial', { skipHash: true });
    history.replaceState(null, '', '#trial-student');
    return true;
  }
  if (flow === 'trial-sent') {
    state.trial = { ...createInitialState().trial, email: 'alex@northstudio.com', sent: true };
    goScreen('trial', { skipHash: true });
    history.replaceState(null, '', '#trial-sent');
    return true;
  }
  if (flow === 'buy') {
    state = createInitialState();
    goScreen('buy', { skipHash: true });
    history.replaceState(null, '', '#buy');
    return true;
  }
  if (flow === 'buy-multi') {
    state = createInitialState();
    seedSampleOrder(true, false);
    switchFam('Ritam Sans');
    goScreen('buy', { skipHash: true });
    history.replaceState(null, '', '#buy-multi');
    return true;
  }
  if (flow === 'quiz') {
    goScreen('buy', { skipHash: true });
    history.replaceState(null, '', '#quiz');
    state.qStep = 0;
    renderQuiz();
    document.getElementById('quizModal').showModal();
    return true;
  }
  if (flow === 'compare') {
    goScreen('buy', { skipHash: true });
    history.replaceState(null, '', '#compare');
    document.getElementById('compareModal').showModal();
    return true;
  }
  if (flow === 'checkout') {
    state = createInitialState();
    seedSampleOrder(false, false);
    goScreen('checkout', { skipHash: true });
    history.replaceState(null, '', '#checkout');
    return true;
  }
  if (flow === 'checkout-multi') {
    state = createInitialState();
    seedSampleOrder(true, true);
    goScreen('checkout', { skipHash: true });
    history.replaceState(null, '', '#checkout-multi');
    return true;
  }
  if (flow === 'policy') {
    if (getAllCalcs().length === 0) seedSampleOrder(false, false);
    goScreen('checkout', { skipHash: true });
    history.replaceState(null, '', '#policy');
    document.getElementById('policyModal').showModal();
    return true;
  }
  if (flow === 'stripe') {
    if (getAllCalcs().length === 0) seedSampleOrder(false, false);
    goScreen('stripe', { skipHash: true });
    history.replaceState(null, '', '#stripe');
    return true;
  }
  if (flow === 'done') {
    if (getAllCalcs().length === 0) seedSampleOrder(true, true);
    goScreen('done', { skipHash: true });
    history.replaceState(null, '', '#done');
    return true;
  }
  return false;
}

function applyHashRoute() {
  const hash = (window.location.hash || '').replace(/^#/, '').trim();
  if (!hash) return false;
  return applyFlowPreset(hash);
}

function bindFlowSwitcher() {
  const pill = document.getElementById('flowPillBtn');
  const menu = document.getElementById('flowMenu');
  const closeBtn = document.getElementById('flowMenuClose');
  if (!pill || !menu || !closeBtn) return;

  const closeMenu = () => {
    menu.hidden = true;
    pill.setAttribute('aria-expanded', 'false');
  };

  pill.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = menu.hidden;
    menu.hidden = !opening;
    pill.setAttribute('aria-expanded', String(opening));
  });

  closeBtn.addEventListener('click', closeMenu);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#flowSwitcher')) closeMenu();
  });

  menu.querySelectorAll('[data-flow]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFlowPreset(btn.dataset.flow);
      closeMenu();
    });
  });
}
