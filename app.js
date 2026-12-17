// Pruvr.ai — Accessible Theme & Logo Switcher, Proof Inspector, Solutions Tabs, Billing Switch & Native Dialog

const THEME_PALETTES = {
  crimson:    { bg: '#11131A', fg: '#FFFBFB', accent: '#FB7185', accent2: '#E11D48', line: '#949AB0', themeColor: '#BE123C' },
  burgundy:   { bg: '#140C10', fg: '#FCFBFB', accent: '#F47292', accent2: '#9F1239', line: '#9E8590', themeColor: '#881337' },
  obsidian:   { bg: '#0D0F14', fg: '#FAFAFB', accent: '#E2E8F0', accent2: '#94A3B8', line: '#7E8799', themeColor: '#111318' },
  nordic:     { bg: '#0F141B', fg: '#F8FAFC', accent: '#94B8D7', accent2: '#64748B', line: '#7A8DA3', themeColor: '#334155' },
  steel:      { bg: '#0C141E', fg: '#F6F8FA', accent: '#7CB2DC', accent2: '#C47A2C', line: '#7093B0', themeColor: '#2C5980' },
  navy:       { bg: '#0F2D52', fg: '#F7F9FC', accent: '#84B2DF', accent2: '#4A7FA7', line: '#7A9FC4', themeColor: '#0F2D52' },
  cobalt:     { bg: '#0B111B', fg: '#F8FAFC', accent: '#75B2FF', accent2: '#2563EB', line: '#7888A0', themeColor: '#1D4ED8' },
  azure:      { bg: '#071929', fg: '#F5FAFF', accent: '#38BDF8', accent2: '#0EA5E9', line: '#63A9D1', themeColor: '#0369A1' },
  terracotta: { bg: '#141210', fg: '#FCFBF9', accent: '#F08A68', accent2: '#D95D39', line: '#9E8C80', themeColor: '#B54424' },
  flame:      { bg: '#121318', fg: '#FFFDF9', accent: '#FF8547', accent2: '#EA580C', line: '#9096A6', themeColor: '#C2410C' },
  bronze:     { bg: '#131210', fg: '#FAF9F6', accent: '#E2B47D', accent2: '#B68044', line: '#9B8E7E', themeColor: '#855320' },
  gold:       { bg: '#0B162C', fg: '#FFFCF5', accent: '#FBBF24', accent2: '#D97706', line: '#8294B2', themeColor: '#9A5B04' }
};

function makeLogoSvg(key, themeKey) {
  const c = THEME_PALETTES[themeKey] || THEME_PALETTES.steel;
  if (key === 'a') {
    // Concept A: Bold Geometric Proof Prism P (high legibility at 16px)
    return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="${c.bg}"/>
      <path d="M11 9H22.8C27.9 9 31.2 12.2 31.2 17C31.2 21.8 27.9 25 22.8 25H16.8V31H11V9Z" fill="${c.fg}"/>
      <path d="M16.8 14H22.2C24.5 14 25.8 15.2 25.8 17C25.8 18.8 24.5 20 22.2 20H16.8V14Z" fill="${c.bg}"/>
      <path d="M18.3 17L20.3 18.9L24.4 14.9" stroke="${c.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="25.2" y="25.2" width="5.8" height="5.8" rx="1.2" fill="${c.accent2}"/>
    </svg>`;
  }
  if (key === 'b') {
    // Concept B: Interlocking Citation Brackets + Check (crisp heavy strokes for 16px)
    return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="${c.bg}"/>
      <path d="M16 9.5H10.5C9.4 9.5 8.5 10.4 8.5 11.5V28.5C8.5 29.6 9.4 30.5 10.5 30.5H16" stroke="${c.fg}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 9.5H29.5C30.6 9.5 31.5 10.4 31.5 11.5V28.5C31.5 29.6 30.6 30.5 29.5 30.5H24" stroke="${c.fg}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14.5 20.5L18.4 24.4L26 16" stroke="${c.accent}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }
  // Concept C: Converging Evidence Graph -> Square Seal
  return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="${c.bg}"/>
    <path d="M12.5 13L26 26M12.5 27L26 13M12.5 13V27" stroke="${c.line}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="12.5" cy="13" r="3.6" fill="${c.fg}"/>
    <circle cx="12.5" cy="27" r="3.6" fill="${c.fg}"/>
    <circle cx="26.5" cy="13" r="3.6" fill="${c.fg}"/>
    <rect x="22.4" y="22.4" width="8.2" height="8.2" rx="1.8" fill="${c.accent}"/>
  </svg>`;
}

let activeTheme = 'crimson';
let activeLogo = 'b'; // Default to Signal Crimson + Concept B (Citation Brackets)

try {
  const savedTheme = localStorage.getItem('pruvr_theme');
  const savedLogo = localStorage.getItem('pruvr_logo');
  if (savedTheme && THEME_PALETTES[savedTheme]) activeTheme = savedTheme;
  if (savedLogo && ['a', 'b', 'c'].includes(savedLogo)) activeLogo = savedLogo;
} catch (_) { /* storage unavailable */ }

function renderBrandState() {
  document.documentElement.setAttribute('data-theme', activeTheme);
  const activeSvg = makeLogoSvg(activeLogo, activeTheme);
  document.querySelectorAll('.js-active-logo').forEach(el => { el.innerHTML = activeSvg; });
  document.querySelectorAll('.js-logo-a').forEach(el => { el.innerHTML = makeLogoSvg('a', activeTheme); });
  document.querySelectorAll('.js-logo-b').forEach(el => { el.innerHTML = makeLogoSvg('b', activeTheme); });
  document.querySelectorAll('.js-logo-c').forEach(el => { el.innerHTML = makeLogoSvg('c', activeTheme); });

  // Sync favicon + browser theme-color live
  const fav = document.getElementById('dynamic-favicon');
  if (fav) fav.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(activeSvg));
  const tc = document.querySelector('meta[name="theme-color"]');
  if (tc) tc.setAttribute('content', (THEME_PALETTES[activeTheme] || THEME_PALETTES.steel).themeColor);

  document.querySelectorAll('[data-theme-pick]').forEach(el => {
    const isMatch = el.dataset.themePick === activeTheme;
    el.classList.toggle('active', isMatch);
    el.classList.toggle('selected', isMatch);
    el.setAttribute('aria-pressed', String(isMatch));
  });
  document.querySelectorAll('.pill-btn[data-logo]').forEach(btn => {
    const isMatch = btn.dataset.logo === activeLogo;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });
  document.querySelectorAll('.logo-concept-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.cardLogo === activeLogo);
  });
}

document.querySelectorAll('[data-theme-pick]').forEach(btn => {
  btn.addEventListener('click', () => {
    activeTheme = btn.dataset.themePick;
    try { localStorage.setItem('pruvr_theme', activeTheme); } catch (_) {}
    renderBrandState();
  });
});

document.querySelectorAll('[data-logo]').forEach(btn => {
  btn.addEventListener('click', () => {
    activeLogo = btn.dataset.logo;
    try { localStorage.setItem('pruvr_logo', activeLogo); } catch (_) {}
    renderBrandState();
  });
});

// Dismissible internal review strip
const dismissBtn = document.getElementById('dismiss-brand-bar');
if (dismissBtn) {
  dismissBtn.addEventListener('click', () => {
    document.getElementById('brand-bar')?.classList.add('hidden');
  });
}

// Mobile Hamburger Menu
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
if (mobileBtn && mobileDrawer) {
  mobileBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Interactive Proof Inspector (Illustrative Examples — clean generic terminology)
const DEMOS = {
  contracts: {
    mode: 'ILLUSTRATIVE · STRICT CITATION',
    question: 'What is the aggregate liability cap in this Master Services Agreement, and what exceptions apply?',
    claims: [
      {
        pill: '✓ SOURCE SPAN',
        kind: 'witness',
        sid: 'Section 11.2 · p.14',
        text: 'Each party\'s aggregate liability is capped at total fees paid or payable during the twelve (12) months preceding the claim.',
        doc: 'Sample_MSA.pdf · Section 11.2 · Page 14',
        status: 'QUALIFIER PRESERVED',
        quote: '"Except for Excluded Claims, each party\'s aggregate cumulative liability arising out of this Agreement shall not exceed the total fees paid or payable by Customer during the twelve (12) months immediately preceding the event giving rise to liability."',
        meta: ['Chars: 18,402–18,645', 'Exception kept: "Except for Excluded Claims"', 'Source: Native PDF text']
      },
      {
        pill: '✓ SOURCE SPAN',
        kind: 'witness',
        sid: 'Section 11.3 · p.14',
        text: 'Excluded Claims are uncapped and explicitly cover confidentiality breaches, gross negligence, willful misconduct, and third-party IP indemnification.',
        doc: 'Sample_MSA.pdf · Section 11.3 · Page 14',
        status: 'EXACT PASSAGE',
        quote: '"Nothing in Section 11.2 limits either party\'s liability for (a) breach of Section 6 (Confidentiality), (b) gross negligence or willful misconduct, or (c) defense and indemnification obligations under Section 10 (IP Indemnity)."',
        meta: ['Chars: 18,810–19,029', 'Source: Native PDF text', 'No dropped clauses']
      },
      {
        pill: '✓ FORMULA CHECK',
        kind: 'math',
        sid: 'Exhibit A · Table 2, Row 4',
        text: 'At the contracted monthly fee of $18,500, the 12-month standard liability cap equals $222,000.',
        doc: 'Sample_Order_Form.pdf · Exhibit A, Table 2 · Page 22',
        status: 'AUDITED ARITHMETIC',
        quote: 'Calculation: $18,500 × 12 months = $222,000  |  Both inputs linked directly to quoted source passages.',
        meta: ['Audited formula engine', 'Inputs quoted verbatim', 'Illustrative sample']
      }
    ]
  },
  finance: {
    mode: 'ILLUSTRATIVE · VERIFIED SYNTHESIS',
    question: 'Compute Example Software Corp\'s FY2025 free cash flow and year-over-year change from FY2024.',
    claims: [
      {
        pill: '✓ TABLE SPAN',
        kind: 'witness',
        sid: 'Cash Flow Statement · p.54',
        text: 'In FY2025, net cash provided by operating activities was $412.6 million and capital expenditures were $68.4 million.',
        doc: 'Sample_FY2025_Annual_Report.pdf · Consolidated Cash Flows · Page 54',
        status: 'TABLE HEADER BOUND',
        quote: '"Net cash provided by operating activities: $412.6M (FY25), $338.0M (FY24) | Purchases of property and equipment: $(68.4)M (FY25), $(59.2)M (FY24)"',
        meta: ['Header + Row bound', 'Scale: $ in millions', 'Source: Native PDF text']
      },
      {
        pill: '✓ FORMULA CHECK',
        kind: 'math',
        sid: 'Cash Flow Statement · p.54',
        text: 'FY2025 free cash flow is $344.2 million, compared to $278.8 million in FY2024.',
        doc: 'Audited Formula Engine · Source-Bound Inputs',
        status: 'AUDITED ARITHMETIC',
        quote: 'FY25: $412.6M − $68.4M = $344.2M  |  FY24: $338.0M − $59.2M = $278.8M',
        meta: ['All inputs cited', 'Precision verified', 'Illustrative sample']
      },
      {
        pill: '✓ FORMULA CHECK',
        kind: 'math',
        sid: 'Cash Flow Statement · p.54',
        text: 'Free cash flow increased by $65.4 million, representing +23.46% year-over-year growth.',
        doc: 'Audited Formula Engine · Source-Bound Inputs',
        status: 'AUDITED ARITHMETIC',
        quote: 'Change: $344.2M − $278.8M = +$65.4M  |  Growth: ($65.4M ÷ $278.8M) × 100 = +23.46%',
        meta: ['Reproducible formula log', 'Context audit passed', 'Illustrative sample']
      }
    ]
  },
  specs: {
    mode: 'ILLUSTRATIVE · STRICT CITATION',
    question: 'What are the maximum rated voltage and operating junction temperature for Example Module M-450?',
    claims: [
      {
        pill: '✓ TABLE SPAN',
        kind: 'witness',
        sid: 'Ratings Table · p.2',
        text: 'Example Module M-450 is rated for a maximum collector-emitter voltage of 1,200 V at 25°C.',
        doc: 'Sample_Module_M450_Datasheet.pdf · Maximum Ratings · Page 2',
        status: 'MODEL-SCOPED MATCH',
        quote: '"Collector-emitter voltage | Symbol: VCES | Condition: Tj = 25°C | Max Rating: 1,200 | Unit: V"',
        meta: ['Scoped to: M-450', 'Table Row 2 + Header', 'Source: Native PDF text']
      },
      {
        pill: '✓ SOURCE SPAN',
        kind: 'witness',
        sid: 'Thermal Specs · p.2',
        text: 'Continuous operating junction temperature must remain between −40°C and +150°C, unless derated per Note 3.',
        doc: 'Sample_Module_M450_Datasheet.pdf · Thermal Characteristics · Page 2',
        status: 'QUALIFIER PRESERVED',
        quote: '"Operating junction temperature (Tjop): −40 to +150 °C (unless thermal derating curve in Note 3 applies for switching above 15 kHz)."',
        meta: ['Exception kept: "unless... Note 3"', 'Units matched: °C / kHz', 'Illustrative sample']
      },
      {
        pill: '✓ FORMULA CHECK',
        kind: 'math',
        sid: 'Thermal Specs · p.2',
        text: 'The +150°C upper operating limit converts to 302.0°F.',
        doc: 'Audited Unit Conversion',
        status: 'AUDITED ARITHMETIC',
        quote: 'Conversion: (150°C × 9 ÷ 5) + 32 = 302.0°F  |  Input 150°C linked directly to Thermal Specs.',
        meta: ['Exact unit conversion', 'Reproducible trace', 'Illustrative sample']
      }
    ]
  }
};

let currentDemo = 'contracts';
let currentClaimIdx = 0;

function updateWitnessBox(active) {
  document.getElementById('witness-doc').textContent = active.doc;
  document.getElementById('witness-status').textContent = active.status;
  document.getElementById('witness-quote').textContent = active.quote;
  const footer = document.getElementById('witness-footer');
  footer.innerHTML = '';
  active.meta.forEach(m => {
    const sp = document.createElement('span');
    sp.textContent = m;
    footer.appendChild(sp);
  });
}

function renderProofDemo(preserveFocus = false) {
  const d = DEMOS[currentDemo];
  document.getElementById('proof-mode-label').textContent = d.mode;
  document.getElementById('proof-question').textContent = d.question;

  const claimsEl = document.getElementById('proof-claims');
  claimsEl.innerHTML = '';
  d.claims.forEach((c, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'claim-item' + (idx === currentClaimIdx ? ' active' : '');
    btn.dataset.claimIdx = String(idx);
    btn.setAttribute('aria-pressed', String(idx === currentClaimIdx));

    const meta = document.createElement('div');
    meta.className = 'claim-meta';
    const pill = document.createElement('span');
    pill.className = 'claim-pill' + (c.kind === 'math' ? ' math' : '');
    pill.textContent = c.pill;
    const sid = document.createElement('span');
    sid.className = 'claim-sid';
    sid.textContent = c.sid;
    meta.append(pill, sid);

    const txt = document.createElement('div');
    txt.textContent = c.text;

    btn.append(meta, txt);
    btn.addEventListener('click', () => {
      currentClaimIdx = idx;
      claimsEl.querySelectorAll('.claim-item').forEach((el, j) => {
        el.classList.toggle('active', j === idx);
        el.setAttribute('aria-pressed', String(j === idx));
      });
      updateWitnessBox(d.claims[idx]);
    });
    claimsEl.appendChild(btn);
  });

  if (preserveFocus) {
    const activeBtn = claimsEl.querySelector('.claim-item.active');
    if (activeBtn) activeBtn.focus();
  }
  updateWitnessBox(d.claims[currentClaimIdx] || d.claims[0]);
}

function wireTablist(selector, onSelect) {
  const tabs = Array.from(document.querySelectorAll(selector));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        const isCur = t === tab;
        t.classList.toggle('active', isCur);
        t.setAttribute('aria-selected', String(isCur));
        t.tabIndex = isCur ? 0 : -1;
      });
      onSelect(tab);
    });
    tab.addEventListener('keydown', e => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      if (nextIdx !== null) {
        e.preventDefault();
        tabs[nextIdx].click();
        tabs[nextIdx].focus();
      }
    });
  });
}

wireTablist('.proof-tab', tab => {
  currentDemo = tab.dataset.demo;
  currentClaimIdx = 0;
  renderProofDemo(false);
});

// Industry Solutions Data (Clean, original illustrative examples)
const SOLUTIONS = {
  legal: {
    title: 'Contract Review & M&A Diligence Without Dropped Exceptions',
    desc: 'Review MSAs, leases, and vendor agreements with deterministic clause checks that keep critical exceptions like "unless", "except", and "subject to" intact.',
    bullets: [
      'Exact sentence-level citations with section and page resolution',
      'Automatic preservation of carve-outs and negations across complex terms',
      'Clean abstention whenever a requested clause is absent from the data room'
    ],
    example: `<div class="ex-label">SAMPLE TRACE · CONTRACT REVIEW</div>
<div>Query: "Can Customer assign without consent in a merger?"</div>
<div class="ex-dim" style="margin:7px 0;">→ Matched Section 14.1, Page 9 verbatim</div>
<div>✓ Answer: Neither party may assign without prior written consent, <strong>except</strong> in connection with a merger, acquisition, or sale of substantially all assets.</div>
<div class="ex-dim" style="margin-top:7px;">Exception preserved · Illustrative sample</div>`
  },
  finance: {
    title: 'Annual Reports, Filings & Reproducible Financial Math',
    desc: 'Extract line items across 10-Ks, 10-Qs, and earnings releases with table-header alignment and audited ratio, margin, and growth calculations.',
    bullets: [
      'Multi-row financial table header binding keeps fiscal periods aligned',
      'Every computed ratio traces directly to quoted source table cells',
      'Strict unit-scale checking prevents silent millions-vs-thousands drift'
    ],
    example: `<div class="ex-label">SAMPLE TRACE · FINANCIAL ANALYSIS</div>
<div>Query: "Calculate FY25 operating margin &amp; YoY change."</div>
<div class="ex-dim" style="margin:7px 0;">→ Income Statement Table, FY24 &amp; FY25 columns bound</div>
<div>✓ Operating Margin: $184.2M ÷ $910.5M = <strong>20.23%</strong></div>
<div>✓ YoY Change: 20.23% − 18.11% = <strong>+2.12 percentage points</strong></div>
<div class="ex-dim" style="margin-top:7px;">Reproducible calculation trace · Illustrative sample</div>`
  },
  clinical: {
    title: 'Clinical Protocols, Guidelines & Reference Grounding',
    desc: 'Surface multi-step diagnostic criteria, contraindications, and dosage references without silently truncating items from a clinical checklist.',
    bullets: [
      'Keeps contiguous symptom, eligibility, and exclusion lists intact',
      'Audited unit conversions and standard reference calculations',
      'Preserves patient-group scope so narrow guidance is never over-generalized'
    ],
    example: `<div class="ex-label">SAMPLE TRACE · CLINICAL REFERENCE</div>
<div>Query: "Summarize adult dosing eligibility &amp; exclusions."</div>
<div class="ex-dim" style="margin:7px 0;">→ Contiguous bullet list (Section 4.2, Page 18) preserved whole</div>
<div>✓ Eligibility: All 4 inclusion conditions quoted verbatim</div>
<div>✓ Exclusions: All 5 contraindications retained without truncation</div>
<div class="ex-dim" style="margin-top:7px;">Scope preserved: Adult cohort only · Illustrative sample</div>`
  },
  engineering: {
    title: 'Datasheets, Field Manuals & Model-Code Precision',
    desc: 'Scope queries to the exact model code or equipment spec sheet — preventing ratings from adjacent part families from bleeding into one answer.',
    bullets: [
      'Exact identifier matching isolates model numbers and part codes',
      'Preserves compact spec tables with min / typ / max columns intact',
      'Reproducible unit conversions (°C/°F, PSI/bar, ft/m) from cited inputs'
    ],
    example: `<div class="ex-label">SAMPLE TRACE · SPEC SHEET ROUTING</div>
<div>Query: "Max rated current &amp; thermal limit for Series B-400?"</div>
<div class="ex-dim" style="margin:7px 0;">→ Scoped to Sample_Series_B400_Rev4.pdf</div>
<div>✓ Spec Table Row 6: Max Current = 400 A, Thermal Limit = +150°C</div>
<div class="ex-dim" style="margin-top:7px;">Model-scoped citation · Illustrative sample</div>`
  }
};

function renderSolution(key) {
  const s = SOLUTIONS[key] || SOLUTIONS.legal;
  document.getElementById('sol-title').textContent = s.title;
  document.getElementById('sol-desc').textContent = s.desc;
  const ul = document.getElementById('sol-bullets');
  ul.innerHTML = '';
  s.bullets.forEach(b => {
    const li = document.createElement('li');
    li.textContent = b;
    ul.appendChild(li);
  });
  document.getElementById('sol-example').innerHTML = s.example;
}

wireTablist('.sol-tab', tab => renderSolution(tab.dataset.sol));

// Billing Toggle (Accessible role="switch")
const billingToggle = document.getElementById('billing-toggle');
let isAnnual = true;
if (billingToggle) {
  billingToggle.addEventListener('click', () => {
    isAnnual = !isAnnual;
    billingToggle.setAttribute('aria-checked', String(isAnnual));
    document.querySelectorAll('[data-price-monthly]').forEach(el => {
      el.textContent = '$' + (isAnnual ? el.dataset.priceAnnual : el.dataset.priceMonthly);
    });
  });
}

// Accessible Native <dialog> Modal (Focus trap, Escape, Scroll Lock, Honest mailto handoff)
const dialog = document.getElementById('demo-dialog');
const form = document.getElementById('demo-form');
let lastTrigger = null;

document.querySelectorAll('[data-open-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    lastTrigger = btn;
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  });
});
document.getElementById('modal-close')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});
dialog?.addEventListener('close', () => {
  if (lastTrigger) lastTrigger.focus();
});
form?.addEventListener('submit', e => {
  e.preventDefault();
  const name = (document.getElementById('f-name')?.value || '').trim();
  const email = (document.getElementById('f-email')?.value || '').trim();
  const usecase = (document.getElementById('f-usecase')?.value || '').trim();
  const subject = encodeURIComponent(`Pruvr.ai Demo Request — ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nWork Email: ${email}\nPrimary Use Case: ${usecase}\n\n(Sent via pruvr.ai)`);
  window.location.href = `mailto:hello@pruvr.ai?subject=${subject}&body=${body}`;
  dialog?.close();
});

// Init
renderBrandState();
renderProofDemo(false);
renderSolution('legal');
