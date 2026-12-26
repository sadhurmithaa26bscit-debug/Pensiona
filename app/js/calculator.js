/* Pensiona — Educational Pension Estimation Calculator (Illustrative Only) */
window.PensionaCalculator = (function () {
  function clamp(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function calculate(inputs) {
    const currentAge = clamp(inputs.currentAge, 18, 70, 28);
    const retirementAge = Math.max(currentAge + 1, clamp(inputs.retirementAge, 25, 80, 60));
    const monthlyContribution = clamp(inputs.monthlyContribution, 0, 1000000, 5000);
    const currentSavings = clamp(inputs.currentSavings, 0, 100000000, 25000);
    const annualReturnPct = clamp(inputs.annualReturnPct, 0, 20, 8);
    const payoutYears = clamp(inputs.payoutYears, 5, 40, 20);

    const years = retirementAge - currentAge;
    const months = years * 12;
    const r = annualReturnPct / 100 / 12;

    const yearlyPoints = [];
    let balance = currentSavings;
    let totalContributed = currentSavings;

    yearlyPoints.push({
      year: 0,
      age: currentAge,
      contributed: Math.round(totalContributed),
      balance: Math.round(balance)
    });

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + r) + monthlyContribution;
        totalContributed += monthlyContribution;
      }
      yearlyPoints.push({
        year: y,
        age: currentAge + y,
        contributed: Math.round(totalContributed),
        balance: Math.round(balance)
      });
    }

    const futureCorpus = Math.round(balance);
    const totalOwnContributions = Math.round(totalContributed);
    const estimatedGrowth = Math.max(0, futureCorpus - totalOwnContributions);

    // Simple illustrative monthly payout assuming a conservative 5% annual post-retirement rate
    const postRateMonthly = 0.05 / 12;
    const payoutMonths = payoutYears * 12;
    let monthlyPayout = 0;
    if (futureCorpus > 0) {
      if (postRateMonthly > 0) {
        monthlyPayout = Math.round(
          (futureCorpus * postRateMonthly) / (1 - Math.pow(1 + postRateMonthly, -payoutMonths))
        );
      } else {
        monthlyPayout = Math.round(futureCorpus / payoutMonths);
      }
    }

    return {
      currentAge,
      retirementAge,
      years,
      months,
      monthlyContribution,
      currentSavings,
      annualReturnPct,
      payoutYears,
      futureCorpus,
      totalOwnContributions,
      estimatedGrowth,
      monthlyPayout,
      yearlyPoints
    };
  }

  function formatMoney(amount, symbol) {
    const cur = symbol || '₹';
    const num = Math.round(Number(amount) || 0);
    if (cur === '₹') {
      return cur + num.toLocaleString('en-IN');
    }
    return cur + num.toLocaleString('en-US');
  }

  function formatCompact(amount, symbol) {
    const cur = symbol || '₹';
    const n = Number(amount) || 0;
    if (cur === '₹') {
      if (n >= 10000000) return `${cur}${(n / 10000000).toFixed(2)}Cr`;
      if (n >= 100000) return `${cur}${(n / 100000).toFixed(1)}L`;
      if (n >= 1000) return `${cur}${(n / 1000).toFixed(0)}k`;
      return `${cur}${Math.round(n)}`;
    }
    if (n >= 1000000) return `${cur}${(n / 1000000).toFixed(2)}M`;
    if (n >= 1000) return `${cur}${(n / 1000).toFixed(0)}k`;
    return `${cur}${Math.round(n)}`;
  }

  function buildGrowthSvg(result, currency) {
    const pts = result.yearlyPoints;
    if (!pts || pts.length < 2) return '';
    const W = 340;
    const H = 175;
    const padL = 46;
    const padR = 14;
    const padT = 16;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(100, pts[pts.length - 1].balance * 1.08);
    const maxYear = pts[pts.length - 1].year || 1;

    const xOf = y => padL + (y / maxYear) * plotW;
    const yOf = v => padT + plotH - (v / maxVal) * plotH;

    const balLine = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.year).toFixed(1)},${yOf(p.balance).toFixed(1)}`).join(' ');
    const balArea = `${balLine} L${xOf(maxYear).toFixed(1)},${(padT + plotH).toFixed(1)} L${padL},${(padT + plotH).toFixed(1)} Z`;
    const conLine = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.year).toFixed(1)},${yOf(p.contributed).toFixed(1)}`).join(' ');

    const midVal = maxVal / 2;
    const last = pts[pts.length - 1];

    return `<svg viewBox="0 0 ${W} ${H}" class="calc-chart-svg" role="img" aria-label="Illustrative retirement savings growth chart">
      <defs>
        <linearGradient id="pGradGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22C55E" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#22C55E" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <!-- Grid lines -->
      <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="#E2EBF2" stroke-dasharray="3 3"/>
      <line x1="${padL}" y1="${yOf(midVal).toFixed(1)}" x2="${W - padR}" y2="${yOf(midVal).toFixed(1)}" stroke="#E2EBF2" stroke-dasharray="3 3"/>
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#CBD5E1"/>
      <!-- Y Labels -->
      <text x="${padL - 6}" y="${padT + 4}" text-anchor="end" font-size="9" fill="#64748B">${formatCompact(maxVal, currency)}</text>
      <text x="${padL - 6}" y="${(yOf(midVal) + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="#64748B">${formatCompact(midVal, currency)}</text>
      <text x="${padL - 6}" y="${padT + plotH + 3}" text-anchor="end" font-size="9" fill="#64748B">0</text>
      <!-- Area & Lines -->
      <path d="${balArea}" fill="url(#pGradGreen)"/>
      <path d="${balLine}" fill="none" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${conLine}" fill="none" stroke="#0F2A4A" stroke-width="2" stroke-dasharray="5 3" stroke-linecap="round"/>
      <!-- End markers -->
      <circle cx="${xOf(last.year).toFixed(1)}" cy="${yOf(last.balance).toFixed(1)}" r="4" fill="#16A34A" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="${xOf(last.year).toFixed(1)}" cy="${yOf(last.contributed).toFixed(1)}" r="3.5" fill="#0F2A4A" stroke="#FFFFFF" stroke-width="1.5"/>
      <!-- X Labels -->
      <text x="${padL}" y="${H - 8}" text-anchor="start" font-size="9.5" fill="#64748B">Age ${result.currentAge}</text>
      <text x="${xOf(maxYear / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="#64748B">Age ${Math.round(result.currentAge + result.years / 2)}</text>
      <text x="${W - padR}" y="${H - 8}" text-anchor="end" font-size="9.5" fill="#0F2A4A" font-weight="700">Age ${result.retirementAge}</text>
    </svg>`;
  }

  return { calculate, formatMoney, formatCompact, buildGrowthSvg };
})();
