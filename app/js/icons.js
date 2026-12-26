/* Pensiona — Crisp Offline SVG Icon Set & Custom Illustrations */
window.PensionaIcons = (function () {
  const paths = {
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 001 1h4.5v-6h3v6H18a1 1 0 001-1V9.5"/>',
    guide: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M9 7h7M9 11h5"/>',
    categories: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 015 .8c0 1.8-2.5 2.3-2.5 3.8"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>',
    reference: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6M8 9h2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.01a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.01a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    bookmark: '<path d="M6 4a2 2 0 012-2h8a2 2 0 012 2v17l-6-4-6 4V4z"/>',
    bookmarkFill: '<path d="M6 4a2 2 0 012-2h8a2 2 0 012 2v17l-6-4-6 4V4z" fill="currentColor"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    chevronRight: '<path d="M9 18l6-6-6-6"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.3 2.3L15.8 9.5"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>',
    landmark: '<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M2 18h20M12 3l10 5H2l10-5z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M3 12h18"/>',
    trendingUp: '<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    users: '<path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>',
    shield: '<path d="M12 3l8 3.5v5.5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6.5L12 3z"/><path d="M9 12.5l2 2 4-4.5"/>',
    heartPulse: '<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z"/><path d="M7 12h2l1.5-2.5 2 5L14 12h3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
    calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><rect x="7" y="5" width="10" height="4" rx="1"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>',
    fileCheck: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 15l2 2 4-4"/>',
    listSteps: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.5" fill="currentColor"/><circle cx="4.5" cy="12" r="1.5" fill="currentColor"/><circle cx="4.5" cy="18" r="1.5" fill="currentColor"/>',
    clipboardCheck: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3a1 1 0 011-1h4a1 1 0 011 1v1"/><path d="M9 13l2 2 4-4"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0012 3z"/>',
    award: '<circle cx="12" cy="8.5" r="5.5"/><path d="M8.5 13.2L7 21l5-2.8L17 21l-1.5-7.8"/>',
    bell: '<path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.73 21a2 2 0 01-3.46 0"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    warning: '<path d="M12 3L2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>',
    refresh: '<path d="M21 12a9 9 0 11-2.64-6.36"/><path d="M21 3v6h-6"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14a2 2 0 002 2h6a2 2 0 002-2l1-14"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    bookOpen: '<path d="M2 5.5A2.5 2.5 0 014.5 3H12v17H4.5A2.5 2.5 0 002 22V5.5z"/><path d="M22 5.5A2.5 2.5 0 0019.5 3H12v17h7.5a2.5 2.5 0 012.5 2V5.5z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 0c0 1.5-2.5 2-2.5 3.5"/><circle cx="12" cy="16.8" r="0.6" fill="currentColor"/>',
    star: '<path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 16.9 6.1 20l1.2-6.5L2.5 8.9 9.1 8 12 2z"/>',
    flame: '<path d="M12 2c.5 3.5 4 5.5 4 9.5a4 4 0 11-8 0c0-1.5.5-2.8 1.4-4C8.4 10 10 11 11 11c.5-2.5-.5-5 1-9z"/>',
    download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/>',
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };

  function icon(name, size) {
    const s = size || 20;
    const p = paths[name] || paths.info;
    return `<svg class="svg-icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  function logo(size) {
    const s = size || 40;
    return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0F2A4A"/>
      <path d="M32 10L15 17v15c0 12 7.5 21 17 24.5C41.5 53 49 44 49 32V17L32 10z" fill="#FFFFFF" opacity="0.96"/>
      <path d="M32 14.5l-13 5.4V32c0 9.4 5.5 16.9 13 19.8 7.5-2.9 13-10.4 13-19.8V19.9L32 14.5z" fill="#E8FBF1"/>
      <rect x="23" y="34" width="4" height="8" rx="1.5" fill="#0F2A4A"/>
      <rect x="30" y="29" width="4" height="13" rx="1.5" fill="#1E4B7D"/>
      <rect x="37" y="24" width="4" height="18" rx="1.5" fill="#22C55E"/>
      <path d="M23 30l7-5 5 3 6-7" stroke="#15803D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M37.5 21H41v3.5" stroke="#15803D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  function welcomeIllustration() {
    return `<svg viewBox="0 0 360 250" class="welcome-svg" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pension growth and retirement security illustration">
      <rect x="12" y="14" width="336" height="222" rx="28" fill="#E8FBF1"/>
      <circle cx="290" cy="64" r="34" fill="#A7F3D0" opacity="0.7"/>
      <circle cx="72" cy="186" r="46" fill="#DBEAFE" opacity="0.55"/>
      <!-- Rolling horizon -->
      <path d="M12 192c68-28 128-10 184-26 52-15 102-30 152-8v50a28 28 0 01-28 28H40a28 28 0 01-28-28v-16z" fill="#0F2A4A" opacity="0.08"/>
      <!-- Main Dashboard Card inside illustration -->
      <rect x="54" y="42" width="212" height="148" rx="18" fill="#FFFFFF" stroke="#D5E3EE" stroke-width="2"/>
      <rect x="74" y="60" width="66" height="10" rx="5" fill="#0F2A4A"/>
      <rect x="74" y="76" width="44" height="7" rx="3.5" fill="#94A3B8"/>
      <rect x="208" y="58" width="40" height="18" rx="9" fill="#DCFCE7"/>
      <circle cx="218" cy="67" r="4" fill="#16A34A"/>
      <rect x="226" y="64" width="15" height="6" rx="3" fill="#16A34A"/>
      <!-- Bar Chart -->
      <rect x="76" y="136" width="22" height="36" rx="5" fill="#CBD5E1"/>
      <rect x="108" y="122" width="22" height="50" rx="5" fill="#1E4B7D" opacity="0.72"/>
      <rect x="140" y="106" width="22" height="66" rx="5" fill="#0F2A4A"/>
      <rect x="172" y="92" width="22" height="80" rx="5" fill="#34D399"/>
      <rect x="204" y="78" width="22" height="94" rx="5" fill="#22C55E"/>
      <!-- Growth curve -->
      <path d="M84 126l34-18 32-16 32-14 34-18" stroke="#15803D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="216" cy="60" r="5" fill="#15803D" stroke="#FFFFFF" stroke-width="2"/>
      <!-- Shield badge floating right -->
      <g transform="translate(232,102)">
        <circle cx="48" cy="48" r="42" fill="#0F2A4A"/>
        <path d="M48 20L27 29v19c0 15 9 26.5 21 31 12-4.5 21-16 21-31V29L48 20z" fill="#34D399"/>
        <path d="M38 48.5l7 7 14-15" stroke="#0F2A4A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <!-- Coin stack floating left -->
      <g transform="translate(30,136)">
        <ellipse cx="26" cy="54" rx="22" ry="8" fill="#15803D"/>
        <rect x="4" y="42" width="44" height="12" fill="#22C55E"/>
        <ellipse cx="26" cy="42" rx="22" ry="8" fill="#6EE7B7"/>
        <rect x="4" y="30" width="44" height="12" fill="#22C55E"/>
        <ellipse cx="26" cy="30" rx="22" ry="8" fill="#6EE7B7"/>
        <rect x="4" y="18" width="44" height="12" fill="#22C55E"/>
        <ellipse cx="26" cy="18" rx="22" ry="8" fill="#A7F3D0"/>
      </g>
      <!-- Sparkle stars -->
      <path d="M46 62l2.5 5.5 5.5 2.5-5.5 2.5L46 78l-2.5-5.5L38 70l5.5-2.5L46 62z" fill="#22C55E"/>
      <path d="M312 88l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2 2-4.5z" fill="#0F2A4A" opacity="0.65"/>
    </svg>`;
  }

  return { icon, logo, welcomeIllustration };
})();
