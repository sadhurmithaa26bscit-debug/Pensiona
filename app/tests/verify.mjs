/* Automated verification suite for Pensiona web app */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function loadIntoSandbox(relPath, sandbox) {
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInContext(code, sandbox, { filename: relPath });
}

// Minimal browser mocks for syntax + logic verification
const storageMap = new Map();
const sandbox = vm.createContext({
  console,
  Math,
  Date,
  JSON,
  Number,
  Array,
  Object,
  String,
  Boolean,
  RegExp,
  window: {
    localStorage: {
      getItem: k => storageMap.has(k) ? storageMap.get(k) : null,
      setItem: (k, v) => storageMap.set(k, String(v)),
      removeItem: k => storageMap.delete(k)
    }
  }
});

// 1. Parse all JS files
const jsFiles = [
  'js/icons.js',
  'data/pensionData.js',
  'js/storage.js',
  'js/calculator.js',
  'js/app.js'
];
jsFiles.forEach(f => {
  const code = fs.readFileSync(path.join(ROOT, f), 'utf8');
  new vm.Script(code, { filename: f });
});

// 2. Execute data, icons, storage, calculator
loadIntoSandbox('js/icons.js', sandbox);
loadIntoSandbox('data/pensionData.js', sandbox);
loadIntoSandbox('js/storage.js', sandbox);
loadIntoSandbox('js/calculator.js', sandbox);

const Data = sandbox.window.PensionaData;
const Store = sandbox.window.PensionaStorage;
const Calc = sandbox.window.PensionaCalculator;
const Icons = sandbox.window.PensionaIcons;

// 3. Verify 6 required categories
const expectedCats = [
  'Government Pension',
  'Private Pension',
  'Retirement Planning',
  'Family Pension',
  'Disability Pension',
  'National Pension Scheme'
];
assert.strictEqual(Data.categories.length, 6, 'Expected 6 pension categories');
expectedCats.forEach(name => {
  assert.ok(Data.categories.some(c => c.name === name), `Missing category: ${name}`);
});

// 4. Verify every category has 3 topics with real-life examples
const topicIds = new Set();
Data.categories.forEach(c => {
  assert.ok(c.example && c.example.story, `Category ${c.name} missing real-life example`);
  const topics = Data.getTopicsByCategory(c.id);
  assert.strictEqual(topics.length, 3, `Expected 3 topics for ${c.name}`);
  topics.forEach(t => {
    assert.ok(!topicIds.has(t.id), `Duplicate topic ID: ${t.id}`);
    topicIds.add(t.id);
    assert.ok(t.example && t.example.story, `Topic ${t.id} missing real-life example`);
  });
});

// 5. Verify glossary required terms
const requiredTerms = ['Pension', 'Retirement', 'Contribution', 'Beneficiary', 'Nominee', 'Annuity', 'Monthly Payout'];
requiredTerms.forEach(term => {
  assert.ok(Data.glossary.some(g => g.term.toLowerCase() === term.toLowerCase()), `Missing glossary term: ${term}`);
});

// 6. Verify quiz (15 questions, 4 options each, valid answerIndex)
assert.strictEqual(Data.quizQuestions.length, 15, 'Expected 15 quiz questions');
Data.quizQuestions.forEach(q => {
  assert.strictEqual(q.options.length, 4, `Quiz ${q.id} should have 4 options`);
  assert.ok(q.answerIndex >= 0 && q.answerIndex <= 3, `Quiz ${q.id} invalid answerIndex`);
  assert.ok(q.explanation && q.explanation.length > 10, `Quiz ${q.id} missing explanation`);
});

// 7. Verify documents, eligibility, steps, FAQs
assert.ok(Data.getTotalDocCount() >= 15, 'Expected >= 15 document checklist items');
assert.ok(Data.applicationSteps.length >= 8, 'Expected >= 8 application steps');
assert.ok(Data.faqs.length >= 12, 'Expected >= 12 FAQs');
assert.ok(/vary/i.test(Data.eligibility.disclaimer), 'Eligibility disclaimer must state rules vary by scheme');

// 8. Verify calculator math & SVG output
const calcRes = Calc.calculate({
  currentAge: 28,
  retirementAge: 60,
  monthlyContribution: 5000,
  currentSavings: 25000,
  annualReturnPct: 8,
  payoutYears: 20
});
assert.strictEqual(calcRes.years, 32);
assert.ok(Number.isFinite(calcRes.futureCorpus) && calcRes.futureCorpus > calcRes.totalOwnContributions);
assert.ok(Number.isFinite(calcRes.monthlyPayout) && calcRes.monthlyPayout > 0);
const svg = Calc.buildGrowthSvg(calcRes, '₹');
assert.ok(svg.startsWith('<svg') && svg.includes('</svg>'), 'Calculator SVG invalid');

// Edge case: 0% return
const zeroRes = Calc.calculate({
  currentAge: 30,
  retirementAge: 40,
  monthlyContribution: 1000,
  currentSavings: 0,
  annualReturnPct: 0,
  payoutYears: 10
});
assert.strictEqual(zeroRes.futureCorpus, 120000);
assert.strictEqual(zeroRes.estimatedGrowth, 0);

// 9. Verify localStorage persistence helpers
const s = Store.load();
assert.strictEqual(s.onboardingDone, false);
s.bookmarks.push('gov-1');
s.completedTopics.push('gov-1');
Store.addRecent(s, { id: 'gov-1', type: 'topic', title: 'Test', subtitle: 'Gov' });
assert.ok(Store.save(s));
const reloaded = Store.load();
assert.deepStrictEqual(reloaded.bookmarks, ['gov-1']);
assert.strictEqual(reloaded.recentlyViewed.length, 1);
assert.strictEqual(reloaded.streak.count, 1);

// 10. Verify icons & welcome illustration
assert.ok(Icons.logo(40).includes('<svg'));
assert.ok(Icons.welcomeIllustration().includes('<svg'));

// 11. Verify HTML & CSS exist & contain required assets
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert.ok(html.includes('id="welcome-screen"'));
assert.ok(html.includes('id="bottom-nav"'));
assert.ok(html.includes('id="search-modal"'));
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
assert.ok(css.includes('#0F2A4A') && css.includes('#22C55E'));

console.log('PASS: All Pensiona verification checks succeeded!');
console.log(`- Categories: ${Data.categories.length} | Topics: ${Data.topics.length} (all with real-life examples)`);
console.log(`- Documents: ${Data.getTotalDocCount()} items | Steps: ${Data.applicationSteps.length} | Glossary: ${Data.glossary.length} terms | FAQs: ${Data.faqs.length}`);
console.log(`- Quiz: ${Data.quizQuestions.length} MCQs (4 options + explanations each)`);
console.log(`- Calculator sample corpus: ${Calc.formatMoney(calcRes.futureCorpus, '₹')} | Est. monthly: ${Calc.formatMoney(calcRes.monthlyPayout, '₹')}`);
console.log(`- LocalStorage persistence, 0% return edge case, icons & SVG chart verified`);
console.log(`- All 5 JS scripts parsed cleanly with 0 syntax errors`);
