/* Pensiona — Complete Beginner-Friendly Pension Knowledge Base */
window.PensionaData = (function () {
  const categories = [
    {
      id: 'government',
      name: 'Government Pension',
      shortName: 'Government',
      icon: 'landmark',
      accent: '#0F2A4A',
      softBg: '#EBF2F9',
      tagline: 'Regular retirement income for public-sector and eligible government employees.',
      overview: 'A Government Pension is a retirement benefit provided to employees who work in public departments, schools, railways, defense, local bodies, or other eligible government agencies. Depending on the country and joining date, it may follow a fixed formula based on salary and years of service, or a contributory account managed under public rules.',
      whoFor: 'Civil servants, teachers, healthcare workers in public hospitals, police, defense staff, and municipal employees.',
      howItWorks: [
        'You complete eligible years of public service (called qualifying service).',
        'Contributions may be deducted from salary or funded by the government depending on the scheme.',
        'At retirement age, you receive a regular monthly pension—and in some schemes, an optional partial lump sum.',
        'Many public pensions include periodic adjustments to help keep up with rising living costs.'
      ],
      benefits: [
        'Predictable income stream in retirement',
        'Often includes survivor/family pension protection',
        'Regulated by government rules and official pension offices',
        'Helps protect against outliving your savings'
      ],
      watchOut: 'Exact pension formulas, joining-date cutoffs (old vs. new scheme), and inflation adjustments vary widely by country and department.',
      example: {
        person: 'Ravi (Public School Teacher)',
        story: 'Ravi taught in a government school for 28 years and retired at age 60. Because his service met the scheme rules, his pension office verified his records and started a steady monthly pension deposit to his bank account.',
        metrics: [
          { label: 'Service Years', value: '28 yrs' },
          { label: 'Retirement Age', value: '60 yrs' },
          { label: 'Income Style', value: 'Monthly Payout' }
        ],
        lesson: 'Long, well-documented public service is the foundation of a Government Pension—keep your service records updated early.'
      }
    },
    {
      id: 'private',
      name: 'Private Pension',
      shortName: 'Private',
      icon: 'briefcase',
      accent: '#1E4B7D',
      softBg: '#EEF5FB',
      tagline: 'Employer-sponsored and personal pension accounts for private-sector workers.',
      overview: 'A Private Pension helps employees in private companies, startups, and self-employed workers save for retirement. Instead of promising a fixed salary-based payout, most private plans grow an invested balance from your contributions, employer matching contributions, and long-term returns.',
      whoFor: 'Private-company employees, freelancers, business owners, and anyone building extra retirement savings beyond public benefits.',
      howItWorks: [
        'You contribute a percentage of your monthly pay into your pension or provident account.',
        'Many employers add a matching contribution (extra money on top of your salary).',
        'Your savings stay invested across low-cost funds over decades to benefit from compounding.',
        'At retirement, you can usually take part as a lump sum and convert the rest into regular payouts or an annuity.'
      ],
      benefits: [
        'Portable across job changes when transferred properly',
        'Employer matching boosts your savings faster',
        'Flexible contribution top-ups in many plans',
        'Potential tax benefits depending on local tax laws'
      ],
      watchOut: 'Because final payouts depend on contributions, fees, and market returns, check your statements and fund fees once a year.',
      example: {
        person: 'Maya (Software Analyst)',
        story: 'Maya joined a private company at age 25 and put 6% of her salary into the company retirement plan while her employer matched 6%. By contributing steadily, she grew a much larger nest egg than she could have built alone.',
        metrics: [
          { label: 'Her Contribution', value: '6% pay' },
          { label: 'Employer Match', value: '+6% pay' },
          { label: 'Key Driver', value: 'Compounding' }
        ],
        lesson: 'Never leave free employer matching money on the table—start early even with a modest percentage.'
      }
    },
    {
      id: 'retirement',
      name: 'Retirement Planning',
      shortName: 'Planning',
      icon: 'trendingUp',
      accent: '#15803D',
      softBg: '#E8FBF1',
      tagline: 'Simple habits to estimate needs, beat inflation, and retire with peace of mind.',
      overview: 'Retirement Planning is the step-by-step process of preparing financially for the years after you stop working full time. It combines your expected expenses, savings rate, inflation, healthcare needs, and all pension sources so you know whether you are on track.',
      whoFor: 'Everyone—students taking their first job, mid-career earners, parents, and workers within 10 years of retirement.',
      howItWorks: [
        'Estimate the monthly amount you would need to cover essentials like food, housing, utilities, and healthcare.',
        'Account for inflation—prices rise over time, so future expenses are usually higher than today.',
        'List all expected income sources (government pension, private savings, NPS, rental or family support).',
        'Use small, consistent monthly savings and review your plan every year.'
      ],
      benefits: [
        'Turns a big life goal into small monthly steps',
        'Reduces financial stress as retirement approaches',
        'Protects purchasing power from inflation',
        'Gives you more freedom to choose when to stop working'
      ],
      watchOut: 'Planning only for today’s living costs can underestimate future expenses—especially healthcare and inflation over a 20+ year retirement.',
      example: {
        person: 'Sam (Starting Early vs. Late)',
        story: 'Sam starts saving ₹3,000/month at age 25, while his cousin starts saving ₹6,000/month at age 40. Both retire at 60 with the same assumed 8% annual return. Even though Sam put in less total cash, time helped his savings grow dramatically larger.',
        metrics: [
          { label: 'Age 25 Start', value: '35 yrs' },
          { label: 'Age 40 Start', value: '20 yrs' },
          { label: 'Secret Weapon', value: 'Time' }
        ],
        lesson: 'Starting 10–15 years earlier often beats contributing double the amount later.'
      }
    },
    {
      id: 'family',
      name: 'Family Pension',
      shortName: 'Family',
      icon: 'users',
      accent: '#0F766E',
      softBg: '#E6F7F5',
      tagline: 'Financial support for a spouse, children, or eligible dependents after a loss.',
      overview: 'A Family Pension (also called a survivor pension) protects the loved ones of a worker or pensioner who passes away. Instead of stopping all support suddenly, eligible family members—typically a spouse, dependent children, or dependent parents under scheme rules—may receive a continuing monthly payment.',
      whoFor: 'Spouses, minor or dependent children, and dependent parents of covered workers or retirees.',
      howItWorks: [
        'The employee or pensioner registers accurate nominee and family details while active.',
        'If the covered person passes away, the eligible family member submits a claim with required certificates.',
        'The pension office verifies identity, relationship, and bank details.',
        'Monthly family pension payouts begin according to scheme percentages and conditions.'
      ],
      benefits: [
        'Maintains household stability during a difficult time',
        'Helps cover daily bills, education, and medical costs',
        'Often payable for life to an eligible spouse',
        'Clear nomination speeds up verification'
      ],
      watchOut: 'Outdated nominee records or mismatched names on identity and bank documents are the most common reasons claims get delayed.',
      example: {
        person: 'Anita (Spouse & Nominee)',
        story: 'Anita’s husband worked for 22 years and kept Anita listed as his official nominee with matching ID and bank details. When he passed away unexpectedly, Anita submitted the claim packet and received family pension support smoothly.',
        metrics: [
          { label: 'Nominee Status', value: 'Updated' },
          { label: 'Claim Type', value: 'Survivor Benefit' },
          { label: 'Support', value: 'Monthly' }
        ],
        lesson: 'Always update your nominee and family details after major life events like marriage, birth of a child, or moving.'
      }
    },
    {
      id: 'disability',
      name: 'Disability Pension',
      shortName: 'Disability',
      icon: 'heartPulse',
      accent: '#166534',
      softBg: '#EBF8EE',
      tagline: 'Income protection if illness or injury permanently stops you from working.',
      overview: 'A Disability Pension (also known as an invalidity pension) provides ongoing financial support when a covered worker suffers a serious illness, accident, or permanent disability that prevents them from continuing regular work before normal retirement age.',
      whoFor: 'Workers covered under government, social security, or employer pension schemes who can no longer work due to certified medical disability.',
      howItWorks: [
        'A doctor or approved medical board evaluates the condition and issues a formal disability certificate.',
        'The worker or family submits the medical evidence along with employment and identity records.',
        'The pension authority checks minimum coverage/contribution rules (some schemes waive age minimums).',
        'Once approved, regular monthly payouts help replace lost earning power.'
      ],
      benefits: [
        'Replaces part of lost income before retirement age',
        'Supports ongoing medical and daily care expenses',
        'Protects workers and dependents from sudden hardship',
        'Often does not require waiting until age 60'
      ],
      watchOut: 'Medical board certification standards and periodic review rules differ by scheme—always keep official medical reports organized.',
      example: {
        person: 'Daniel (Factory Technician)',
        story: 'At age 42, Daniel experienced a serious injury that prevented him from safely returning to his technical job. After an approved medical board assessment confirmed permanent work disability, his scheme approved a monthly disability pension.',
        metrics: [
          { label: 'Age at Claim', value: '42 yrs' },
          { label: 'Key Proof', value: 'Medical Cert.' },
          { label: 'Outcome', value: 'Income Support' }
        ],
        lesson: 'Pension systems protect more than old age—many also offer an essential safety net if work ends early due to health.'
      }
    },
    {
      id: 'nps',
      name: 'National Pension Scheme',
      shortName: 'NPS Scheme',
      icon: 'globe',
      accent: '#1A3E6B',
      softBg: '#EAF1F8',
      tagline: 'Voluntary, low-cost national contributory system built for long-term retirement.',
      overview: 'A National Pension Scheme (NPS) is a government-regulated, market-linked retirement account open to eligible citizens and workers across both public and private sectors. Members contribute regularly during their working life, choose regulated fund managers and asset mixes, and receive a blend of lump sum and annuity income at retirement.',
      whoFor: 'Salaried workers, self-employed professionals, gig workers, and young adults seeking a structured, portable retirement account.',
      howItWorks: [
        'You open a personal permanent retirement account (one portable account follows you across jobs).',
        'Regular contributions go into a retirement tier locked until retirement age (with limited rules for partial early withdrawal).',
        'Professional pension fund managers invest your balance across equities, government bonds, and corporate debt.',
        'At exit/retirement, part can be withdrawn as a lump sum and a portion buys an annuity for regular monthly payouts.'
      ],
      benefits: [
        'Low management fees compared to many retail products',
        'Stays with you even if you change employers or cities',
        'Regulated transparency—track balance online anytime',
        'Flexible choice between active and auto-balanced investing'
      ],
      watchOut: 'Market-linked returns are NOT guaranteed and can rise or fall in the short term. Check exact lock-in, exit, and tax rules for your country.',
      example: {
        person: 'Priya (Freelance Designer)',
        story: 'Without an employer pension, Priya opened an NPS account at age 27 and automated ₹4,000 every month. Because it is portable and regulated, her retirement savings keep growing steadily regardless of which clients she works with.',
        metrics: [
          { label: 'Monthly Auto-Save', value: '₹4,000' },
          { label: 'Account Type', value: 'Portable' },
          { label: 'Exit Blend', value: 'Lump + Annuity' }
        ],
        lesson: 'Even without a traditional employer, a National Pension Scheme gives freelancers a disciplined retirement path.'
      }
    }
  ];

  const topics = [
    // Government Pension (3)
    {
      id: 'gov-1',
      categoryId: 'government',
      title: 'How Government Pensions Work',
      readTime: '3 min',
      popular: true,
      summary: 'Learn how public-sector service years and official rules create dependable monthly income.',
      explanation: 'Government pension systems reward years of public service with structured retirement income. Some older systems guarantee a fixed percentage of final salary (Defined Benefit), while newer public systems credit monthly contributions into an individual retirement account (Defined Contribution). Either way, accurate service records and verified dates are essential.',
      keyPoints: [
        'Your official appointment letter and service book prove qualifying service.',
        'Normal retirement age is set by department rules (commonly between 58 and 65).',
        'Pensions are paid directly to a verified bank account every month.',
        'Annual life certificates or verification steps may be required to keep payouts active.'
      ],
      example: {
        title: 'Example: Checking Service Years Early',
        story: 'Meena works in a municipal office. Two years before retiring, she checked her service book and noticed a 6-month transfer gap was missing. Fixing it early saved her months of delay and ensured her full qualifying service counted.',
        metrics: [
          { label: 'Action Taken', value: 'Audit @ 58' },
          { label: 'Issue Caught', value: '6-mo gap' },
          { label: 'Result', value: 'On-time Pay' }
        ],
        takeaway: 'Review your service history 1–2 years before retirement instead of the last month.'
      }
    },
    {
      id: 'gov-2',
      categoryId: 'government',
      title: 'Old vs. New Public Pension Models',
      readTime: '4 min',
      popular: false,
      summary: 'Understand the basic difference between formula-based and contribution-based schemes.',
      explanation: 'Many countries transitioned from traditional formula-based pensions to contributory schemes to keep public finances sustainable. In a formula model, your monthly payout is tied to salary and service years. In a contributory model, both you and the government put money in each month, and the final fund depends on investment growth.',
      keyPoints: [
        'Formula model (DB): Lower market risk for the employee; predictable monthly calculation.',
        'Contributory model (DC): Portable personal balance; final income depends on market performance.',
        'Your joining date usually determines which model applies to you.',
        'Both models aim to provide steady income after stopping work.'
      ],
      example: {
        title: 'Example: Two Colleagues in the Same Office',
        story: 'Arjun joined a public agency in 2002 under the formula model, while Sara joined in 2018 under the contributory model. Arjun tracks his final salary and service years; Sara tracks her monthly deposits, government match, and fund allocation.',
        metrics: [
          { label: 'Arjun', value: 'Formula (DB)' },
          { label: 'Sara', value: 'Account (DC)' },
          { label: 'Shared Goal', value: 'Secure Income' }
        ],
        takeaway: 'Know which pension model applies to you so you can track the right numbers.'
      }
    },
    {
      id: 'gov-3',
      categoryId: 'government',
      title: 'Lump Sum (Commutation) & Monthly Payout',
      readTime: '3 min',
      popular: false,
      summary: 'See what happens when you take part of your pension upfront versus all monthly.',
      explanation: 'Some government pensions allow you to exchange a small portion of your future monthly pension for a one-time upfront payment at retirement (often called commutation). While a lump sum helps pay off loans or medical reserves, it temporarily reduces your monthly check.',
      keyPoints: [
        'Keeping more monthly income gives stronger lifelong stability.',
        'Taking a lump sum can help clear high-interest debt or create an emergency fund.',
        'In many schemes, the commuted monthly portion is restored after a set period (e.g., 15 years).',
        'Never withdraw more upfront than you have a clear, safe plan for.'
      ],
      example: {
        title: 'Example: Clearing a Home Loan at Retirement',
        story: 'Mr. Rao opted to commute a modest portion of his pension to clear his remaining home repair balance. His monthly pension dipped slightly at first, but having zero monthly loan bills actually gave him more spare cash.',
        metrics: [
          { label: 'Upfront Use', value: 'Debt Payoff' },
          { label: 'Loan Interest', value: 'Saved' },
          { label: 'Monthly Stress', value: 'Lower' }
        ],
        takeaway: 'Balance today’s cash need with tomorrow’s steady monthly comfort.'
      }
    },

    // Private Pension (3)
    {
      id: 'priv-1',
      categoryId: 'private',
      title: 'Employer Matching & Vesting',
      readTime: '3 min',
      popular: true,
      summary: 'Learn how employer matches grow your account and when that money becomes fully yours.',
      explanation: 'When you join a private-sector retirement plan, your employer may match a portion of what you contribute—for example, adding ₹1 for every ₹1 you save up to a limit. Vesting simply means how long you must stay employed before the employer’s matching contributions permanently belong to you.',
      keyPoints: [
        'Your own contributions are always 100% yours immediately.',
        'Employer matching is effectively a bonus raise dedicated to retirement.',
        'Check your vesting schedule before switching jobs so you know what moves with you.',
        'Always contribute at least enough to unlock the full employer match.'
      ],
      example: {
        title: 'Example: Unlocking the Full Match',
        story: 'David’s company matches 5% of his salary. He was only putting in 2%, missing 3% in free money every month. When he raised his contribution to 5%, his total monthly retirement deposit more than doubled.',
        metrics: [
          { label: 'Before', value: '2% + 2% = 4%' },
          { label: 'After', value: '5% + 5% = 10%' },
          { label: 'Extra Boost', value: '+3% free' }
        ],
        takeaway: 'Capturing the full employer match is one of the smartest beginner moves.'
      }
    },
    {
      id: 'priv-2',
      categoryId: 'private',
      title: 'Job Changes & Account Transfers',
      readTime: '3 min',
      popular: false,
      summary: 'Why transferring your old pension account beats cashing it out early.',
      explanation: 'Modern workers often change jobs 4–7 times. When you leave a company, avoid cashing out your private pension savings for short-term spending. Instead, transfer or roll it over to your new employer’s plan or keep it growing in your personal retirement account.',
      keyPoints: [
        'Cashing out early breaks decades of compounding growth.',
        'Early withdrawals can trigger taxes or penalties in many systems.',
        'Keeping one combined account makes tracking beneficiaries and fees far easier.',
        'Save your account number, member ID, and exit letter whenever you leave a job.'
      ],
      example: {
        title: 'Example: Cash Out vs. Transfer',
        story: 'Lina switched jobs at age 30 with ₹1,00,000 in her retirement account. Instead of spending it, she transferred it to her new employer plan. At an illustrative 8% return, that untouched deposit grows to about ₹10,00,000 by age 60.',
        metrics: [
          { label: 'At Age 30', value: '₹1,00,000' },
          { label: 'Growth Years', value: '30 yrs' },
          { label: 'Illustrative @60', value: '~₹10,06,000' }
        ],
        takeaway: 'Protect old pension accounts—transfer them instead of cashing them out.'
      }
    },
    {
      id: 'priv-3',
      categoryId: 'private',
      title: 'Understanding Fees & Fund Choices',
      readTime: '3 min',
      popular: false,
      summary: 'See how small annual fee differences quietly shape your retirement balance.',
      explanation: 'Private pension funds charge a small yearly percentage (expense ratio) to manage investments. Over 30 years, even a 1% extra fee can shrink a final retirement fund significantly. Choosing simple, diversified, low-cost funds matching your time horizon helps keep more growth for you.',
      keyPoints: [
        'Compare annual fee percentages—lower fees leave more returns compounding.',
        'Younger savers typically have more time to ride out stock market ups and downs.',
        'Within 5–10 years of retirement, shifting gradually toward safer bonds protects gains.',
        'Revisit your fund mix once a year; avoid panic-selling during temporary dips.'
      ],
      example: {
        title: 'Example: The Silent Impact of a 1% Fee',
        story: 'Two friends save ₹5,000/month for 30 years at the same 8% market return before fees. One pays 0.2% in fees and the other pays 1.2%. That tiny 1% gap costs the second friend lakhs in final savings.',
        metrics: [
          { label: 'Low Fee Fund', value: '0.2% / yr' },
          { label: 'High Fee Fund', value: '1.2% / yr' },
          { label: 'Smart Habit', value: 'Check Yearly' }
        ],
        takeaway: 'Lower fees mean more of your money actually stays working for you.'
      }
    },

    // Retirement Planning (3)
    {
      id: 'ret-1',
      categoryId: 'retirement',
      title: 'The Power of Starting Early (Compounding)',
      readTime: '3 min',
      popular: true,
      summary: 'Discover why small early contributions often grow bigger than large late ones.',
      explanation: 'Compounding happens when your investment returns earn their own returns over time. In the first few years growth looks slow, like a small snowball. After 15, 20, or 30 years, the growth portion can become larger than everything you ever deposited out of pocket.',
      keyPoints: [
        'Time in the system matters even more than picking the "perfect" moment.',
        'Automate monthly savings right after payday so saving happens effortlessly.',
        'Increase your monthly amount slightly whenever you receive a salary raise.',
        'Use the Pensiona Calculator to test how extra years change the curve.'
      ],
      example: {
        title: 'Example: Snowball Growth Over 30 Years',
        story: 'If you contribute ₹5,000/month for 30 years at an illustrative 8% annual return, you deposit ₹18,00,000 of your own money—yet compounding adds roughly ₹56,50,000+ in estimated growth.',
        metrics: [
          { label: 'Own Deposits', value: '₹18.0L' },
          { label: 'Est. Growth', value: '~₹56.5L' },
          { label: 'Total Illustr.', value: '~₹74.5L' }
        ],
        takeaway: 'Consistent small deposits plus time turn into extraordinary retirement wealth.'
      }
    },
    {
      id: 'ret-2',
      categoryId: 'retirement',
      title: 'Beating Inflation & Planning Expenses',
      readTime: '3 min',
      popular: false,
      summary: 'Plan for tomorrow’s prices—not just today’s grocery and healthcare bills.',
      explanation: 'Inflation means everyday prices slowly rise each year. Money sitting idle in cash loses buying power over decades. Good retirement planning separates essential fixed costs (food, housing, medicine) from flexible lifestyle costs (travel, hobbies) and adjusts targets for rising costs.',
      keyPoints: [
        'At 5% yearly inflation, prices roughly double every 14–15 years.',
        'Healthcare costs often grow faster than general inflation in later years.',
        'A mix of guaranteed income and growth assets helps stay ahead of inflation.',
        'Build a separate emergency cash buffer so you never dip into retirement funds early.'
      ],
      example: {
        title: 'Example: Future Monthly Budget',
        story: 'A household spending ₹25,000/month today might need roughly ₹50,000/month in 15 years at 5% inflation just to buy the exact same items and comfort level.',
        metrics: [
          { label: 'Today', value: '₹25,000/mo' },
          { label: 'Inflation Rate', value: '5% / yr' },
          { label: 'In ~15 Years', value: '~₹52,000/mo' }
        ],
        takeaway: 'Always factor inflation into long-term retirement goals.'
      }
    },
    {
      id: 'ret-3',
      categoryId: 'retirement',
      title: 'Diversifying Retirement Income Streams',
      readTime: '3 min',
      popular: false,
      summary: 'Why combining 2–3 income sources makes retirement safer and steadier.',
      explanation: 'Just like a sturdy chair needs multiple legs, a secure retirement rarely relies on a single source. Combining a government or employer pension, personal retirement savings (like NPS or mutual funds), and an emergency reserve keeps you resilient if one source changes.',
      keyPoints: [
        'Layer 1 — Safety Base: Government pension or annuity covering basic bills.',
        'Layer 2 — Growth Layer: Private pension, NPS, or long-term invested savings.',
        'Layer 3 — Liquid Reserve: Short-term savings for unexpected medical or home costs.',
        'Aim to enter retirement with minimal high-interest debt.'
      ],
      example: {
        title: 'Example: The Three-Bucket Plan',
        story: 'Aisha expects a modest employer pension covering 45% of her bills, NPS annuity covering 30%, and a liquid savings bucket covering 25% plus emergencies. She feels calm even when markets dip.',
        metrics: [
          { label: 'Employer Base', value: '45%' },
          { label: 'NPS Annuity', value: '30%' },
          { label: 'Liquid Reserve', value: '25%' }
        ],
        takeaway: 'Multiple small income streams are safer than relying on just one.'
      }
    },

    // Family Pension (3)
    {
      id: 'fam-1',
      categoryId: 'family',
      title: 'Who Qualifies for Family Pension',
      readTime: '3 min',
      popular: true,
      summary: 'Understand common priority order for spouses, children, and dependent parents.',
      explanation: 'Family pension rules define which relatives qualify for ongoing monthly income after an employee or retiree passes away. While exact order varies by scheme, the legally married spouse usually holds first priority, followed by eligible minor/unmarried/dependent children, and in certain plans dependent parents.',
      keyPoints: [
        'Eligibility depends strictly on scheme rules and official family declarations.',
        'Children typically qualify up to a set age limit unless living with a qualifying disability.',
        'Updated marriage, birth, and ID certificates make verification straightforward.',
        'Always verify whether your plan pays a lifelong spouse pension or a one-time balance payout.'
      ],
      example: {
        title: 'Example: Keeping Family Records Together',
        story: 'Suresh keeps one clearly labeled folder at home with copies of his pension ID, marriage certificate, children’s birth certificates, and nominee form. His spouse knows exactly where it is and who to contact.',
        metrics: [
          { label: '1st Priority', value: 'Spouse' },
          { label: 'Next Eligible', value: 'Dependents' },
          { label: 'Best Habit', value: '1 Folder' }
        ],
        takeaway: 'A simple organized folder saves your family enormous stress during an emotional time.'
      }
    },
    {
      id: 'fam-2',
      categoryId: 'family',
      title: 'Nominee vs. Beneficiary Explained',
      readTime: '3 min',
      popular: false,
      summary: 'Learn the difference between who collects the payout and who legally owns it.',
      explanation: 'A nominee is the person you officially name on your pension form so the institution knows whom to contact and pay smoothly. A beneficiary is the person legally entitled to receive the final financial benefit under the plan rules or inheritance law. In many cases they are the same person—such as your spouse.',
      keyPoints: [
        'Always double-check spelling of names and dates of birth on nomination forms.',
        'You can typically update nominees anytime without waiting for retirement.',
        'Some schemes let you split percentages across more than one nominee.',
        'Keep a signed copy or digital acknowledgment of every nomination update.'
      ],
      example: {
        title: 'Example: Updating After Marriage',
        story: 'When Rahul started his job at 23, he listed his mother as nominee. After getting married at 29, he updated his form to reflect his current family wishes so there would be zero confusion later.',
        metrics: [
          { label: 'Initial Age', value: '23 yrs' },
          { label: 'Life Event', value: 'Marriage' },
          { label: 'Action', value: 'Update Form' }
        ],
        takeaway: 'Review your nominee every 2–3 years and after every major family milestone.'
      }
    },
    {
      id: 'fam-3',
      categoryId: 'family',
      title: 'How a Family Pension Claim Works',
      readTime: '3 min',
      popular: false,
      summary: 'A compassionate step-by-step overview of documents and timelines for families.',
      explanation: 'When a family needs to claim survivor benefits, the process starts by notifying the employer’s HR department or the pension office. They provide a claim form listing required proofs such as the death certificate, relationship proof, claimant identity, and bank account details.',
      keyPoints: [
        'Request multiple certified copies of the death certificate right away.',
        'Ensure the claimant’s bank account matches the exact name on identity documents.',
        'Submit documents with an acknowledgment receipt or online tracking number.',
        'Follow up calmly if verification exceeds the stated processing period.'
      ],
      example: {
        title: 'Example: Matching Names Prevent Delay',
        story: 'Fatima’s claim paused for three weeks because her bank passbook used a nickname while her ID showed her full legal name. Once she updated her bank record to match, payouts began promptly.',
        metrics: [
          { label: 'Common Delay', value: 'Name Mismatch' },
          { label: 'Fix Time', value: '3 weeks' },
          { label: 'Prevention', value: 'Match Docs' }
        ],
        takeaway: 'Consistent spelling across ID, nomination, and bank records makes claims much faster.'
      }
    },

    // Disability Pension (3)
    {
      id: 'dis-1',
      categoryId: 'disability',
      title: 'What Disability Pension Covers',
      readTime: '3 min',
      popular: true,
      summary: 'Learn how invalidity benefits step in if serious illness or injury stops work.',
      explanation: 'Disability (or invalidity) pension protects workers whose earning ability is permanently or severely reduced before regular retirement age. It applies to qualifying physical or mental health conditions verified by authorized medical professionals under the rules of the scheme.',
      keyPoints: [
        'Helps cover living essentials and medical bills when regular salary stops.',
        'Coverage can stem from government social security, employer plans, or private policies.',
        'Total vs. partial disability rules determine payout percentage.',
        'Some schemes continue family pension rights afterward.'
      ],
      example: {
        title: 'Example: Early Exit Due to Illness',
        story: 'Kiran developed a severe vision condition at age 45 that made his regular job impossible. His pension scheme reviewed his medical board certificate and approved monthly invalidity support.',
        metrics: [
          { label: 'Normal Ret.', value: '60 yrs' },
          { label: 'Claim Age', value: '45 yrs' },
          { label: 'Support', value: 'Monthly Aid' }
        ],
        takeaway: 'Disability pension bridges the gap when health prevents reaching normal retirement age.'
      }
    },
    {
      id: 'dis-2',
      categoryId: 'disability',
      title: 'Medical Certification & Review Rules',
      readTime: '3 min',
      popular: false,
      summary: 'What medical proof is typically requested and how authorities evaluate claims.',
      explanation: 'Because disability benefits may pay out for decades, pension schemes require objective proof from a designated doctor or official medical board—not just an informal note. The certificate usually states the nature of the condition, percentage of disability, and whether it is temporary or permanent.',
      keyPoints: [
        'Keep hospital discharge summaries, diagnostic reports, and prescriptions neatly filed.',
        'Only medical boards approved by the scheme can certify final eligibility.',
        'Some schemes schedule periodic re-checks for temporary conditions.',
        'Ask HR or the pension office for the exact official medical form before your visit.'
      ],
      example: {
        title: 'Example: Using the Right Medical Form',
        story: 'Thomas first brought a standard clinic note, which wasn’t enough. When he returned with his completed official board form and hospital scan summaries, his application moved straight into review.',
        metrics: [
          { label: 'Needed', value: 'Official Board' },
          { label: 'Records', value: 'Full History' },
          { label: 'Tip', value: 'Ask HR First' }
        ],
        takeaway: 'Submitting the exact official medical form on day one avoids repeat trips.'
      }
    },
    {
      id: 'dis-3',
      categoryId: 'disability',
      title: 'Combining Work Rights & Disability Support',
      readTime: '3 min',
      popular: false,
      summary: 'Key questions to ask about light duty, rehabilitation, and benefit continuity.',
      explanation: 'Depending on the scheme, workers with partial disability may be offered workplace adjustments, vocational retraining, or reduced hours before retiring completely. Knowing your options ensures you receive fair support without accidentally violating scheme terms.',
      keyPoints: [
        'Ask whether light-duty reassignment is available if you wish to keep working.',
        'Check if earning part-time income affects your disability pension payout.',
        'Confirm whether health insurance coverage continues after medical retirement.',
        'Keep written confirmation of every official HR and scheme decision.'
      ],
      example: {
        title: 'Example: Asking Before Resigning',
        story: 'Before resigning due to a back injury, Omar spoke with HR about medical retirement rules. He learned that resigning voluntarily would forfeit benefits, whereas applying through medical retirement preserved his monthly support.',
        metrics: [
          { label: 'Wrong Move', value: 'Quit Early' },
          { label: 'Right Move', value: 'Medical Exit' },
          { label: 'Outcome', value: 'Benefits Kept' }
        ],
        takeaway: 'Never resign voluntarily due to health before checking official disability pension rules.'
      }
    },

    // National Pension Scheme (3)
    {
      id: 'nps-1',
      categoryId: 'nps',
      title: 'How the National Pension Scheme Works',
      readTime: '4 min',
      popular: true,
      summary: 'Inside the portable, low-cost retirement account structure used by millions.',
      explanation: 'A National Pension Scheme (NPS) gives every subscriber one unique, lifelong pension account number. You contribute regularly into a long-term retirement tier (commonly called Tier I), choose a mix of equity and bond funds managed by licensed managers, and grow your corpus until retirement age.',
      keyPoints: [
        'Open once, keep for life—even across multiple jobs and cities.',
        'Low fund management fees keep more investment returns in your pocket.',
        'Strict lock-in encourages disciplined long-term saving instead of impulse spending.',
        'Some NPS versions also offer an optional flexible withdrawal tier (Tier II).'
      ],
      example: {
        title: 'Example: One Account Across Three Jobs',
        story: 'Neha opened her NPS account during her first job at age 24. Over 10 years she worked at three different companies across two cities, yet her single retirement account kept compounding smoothly without any breakup.',
        metrics: [
          { label: 'Jobs Held', value: '3 Companies' },
          { label: 'Accounts Needed', value: 'Just 1' },
          { label: 'Portability', value: '100%' }
        ],
        takeaway: 'Portability makes NPS ideal for modern careers with frequent job moves.'
      }
    },
    {
      id: 'nps-2',
      categoryId: 'nps',
      title: 'Choosing Asset Mix (Active vs. Auto)',
      readTime: '3 min',
      popular: false,
      summary: 'How young and older savers balance growth stocks with safer bonds.',
      explanation: 'NPS lets you pick how your money is divided between higher-growth equities and steadier corporate/government bonds. "Active Choice" lets you set percentages yourself (within regulator caps). "Auto Choice" automatically reduces equity exposure gently as you grow older.',
      keyPoints: [
        'Auto Choice is ideal for beginners who want a hands-off, age-balanced mix.',
        'Younger savers can hold more growth equity because retirement is decades away.',
        'Approaching retirement, higher bond share protects your accumulated balance.',
        'Equity values fluctuate short-term—judge performance over 10+ year periods.'
      ],
      example: {
        title: 'Example: Age-Based Auto Rebalancing',
        story: 'At age 26, Kabir uses Auto Choice so most of his contributions aim for long-term growth. By age 55, the system has automatically shifted him mostly into steadier bonds to protect his savings.',
        metrics: [
          { label: 'Age 26 Mix', value: 'Growth Focus' },
          { label: 'Age 55 Mix', value: 'Safety Focus' },
          { label: 'Effort Needed', value: 'Hands-off' }
        ],
        takeaway: 'Auto Choice takes the guesswork out of investing for beginners.'
      }
    },
    {
      id: 'nps-3',
      categoryId: 'nps',
      title: 'Exit Rules, Lump Sum & Annuity Purchase',
      readTime: '3 min',
      popular: false,
      summary: 'What happens to your NPS balance when you reach retirement age.',
      explanation: 'When you reach the normal exit age in an NPS-style scheme, you generally do not have to take everything as cash or everything as monthly pay. Most rules allow a meaningful tax-advantaged lump sum withdrawal while using the remaining share to purchase an annuity—turning savings into steady lifelong income.',
      keyPoints: [
        'An annuity converts a one-time amount into predictable monthly or yearly payouts.',
        'Compare multiple approved annuity providers for payout rates and spouse-return options.',
        'Early exit before retirement age usually requires a larger share to go into an annuity.',
        'Note: Exact percentages, tax rules, and age limits are updated periodically by regulators.'
      ],
      example: {
        title: 'Example: Splitting Corpus at Age 60',
        story: 'When Mr. Sen exited his NPS at age 60, he took the permitted lump sum for his emergency reserve and used the annuity share to guarantee a monthly deposit for himself and his wife.',
        metrics: [
          { label: 'Lump Sum', value: 'Cash Reserve' },
          { label: 'Annuity', value: 'Monthly Pay' },
          { label: 'Peace of Mind', value: 'High' }
        ],
        takeaway: 'Combining a lump sum buffer with an annuity gives both flexibility and steady lifelong income.'
      }
    }
  ];

  const eligibility = {
    disclaimer: 'Important: Exact pension eligibility requirements, ages, and payout formulas vary by country, employer, joining date, and specific scheme rules. Always confirm with your official pension office or HR department.',
    sections: [
      {
        title: 'Age Criteria',
        icon: 'clock',
        points: [
          { label: 'Minimum Entry Age', desc: 'Many contributory and national pension schemes allow joining from age 18.' },
          { label: 'Normal Retirement Age', desc: 'Commonly between 58 and 67 years, depending on the country and job category.' },
          { label: 'Early Retirement', desc: 'Allowed in some schemes (often from age 50–55), usually with a reduced monthly payout.' },
          { label: 'Deferral Option', desc: 'Certain plans let you postpone claiming for a few years to earn a higher monthly benefit.' }
        ]
      },
      {
        title: 'Service & Contribution Requirements',
        icon: 'briefcase',
        points: [
          { label: 'Qualifying Service Years', desc: 'Government and defined-benefit plans often require a minimum period (e.g., 10–20 years) to earn a full pension.' },
          { label: 'Vesting Period', desc: 'Private employer plans may require staying 1–5 years before employer matching becomes permanently yours.' },
          { label: 'Active Contributions', desc: 'Contributory plans require regular monthly or yearly deposits to keep accounts active and growing.' },
          { label: 'Minimum Deposit Rule', desc: 'National schemes often ask for a small annual minimum contribution to avoid account freezing.' }
        ]
      },
      {
        title: 'Important Conditions to Keep in Mind',
        icon: 'shield',
        points: [
          { label: 'Residency & Citizenship', desc: 'National schemes may specify citizenship or lawful residency criteria for enrollment.' },
          { label: 'KYC Verification', desc: 'Verified identity, address, date of birth, and active bank account are required before payouts begin.' },
          { label: 'Nomination Details', desc: 'Family pension claims rely heavily on accurately recorded spouse and dependent details.' },
          { label: 'Medical Certification', desc: 'Disability pensions require approval from an authorized medical board—age limits may be waived.' }
        ]
      }
    ],
    matrix: [
      { scheme: 'Government Pension', age: '58–65 yrs*', service: '10–20+ yrs*', note: 'Varies by dept. & joining date' },
      { scheme: 'Private Pension', age: '55–65 yrs*', service: 'Vesting 1–5 yrs*', note: 'Account balance drives payout' },
      { scheme: 'Family Pension', age: 'Any age (event)', service: 'Covered member', note: 'For eligible spouse/dependents' },
      { scheme: 'Disability Pension', age: 'Below ret. age', service: 'Min. rule varies', note: 'Requires medical board proof' },
      { scheme: 'National Pension Scheme', age: 'Entry 18–70*', service: 'Annual min. deposit', note: 'Exit usually at 60 yrs*' }
    ]
  };

  const documents = [
    {
      id: 'identity',
      group: 'Identity Proof',
      why: 'Confirms you are the genuine account holder or claimant and prevents fraud.',
      items: [
        { id: 'doc-id-1', label: 'National ID Card (e.g., Aadhaar, SSN card, or ID)', tip: 'Ensure name matches your pension records exactly.' },
        { id: 'doc-id-2', label: 'Passport or Voter ID / Driving License', tip: 'Useful secondary government-issued photo ID.' },
        { id: 'doc-id-3', label: 'Recent Passport-Size Photographs', tip: 'Keep both printed copies and a clear digital scan.' }
      ]
    },
    {
      id: 'age',
      group: 'Age & Birth Proof',
      why: 'Determines eligibility dates, retirement timing, and annuity calculation rates.',
      items: [
        { id: 'doc-age-1', label: 'Birth Certificate', tip: 'Accepted universally across public and private schemes.' },
        { id: 'doc-age-2', label: 'School Leaving Certificate / Matriculation Record', tip: 'Commonly used if an original birth certificate is unavailable.' },
        { id: 'doc-age-3', label: 'Tax / PAN Card showing Date of Birth', tip: 'Often needed for tax compliance during payout setup.' }
      ]
    },
    {
      id: 'bank',
      group: 'Bank Account Details',
      why: 'Ensures monthly pensions or lump sums are deposited accurately into your account.',
      items: [
        { id: 'doc-bank-1', label: 'Cancelled Cheque (with printed name & account no.)', tip: 'Best proof to avoid typing mistakes in account numbers.' },
        { id: 'doc-bank-2', label: 'Bank Passbook Front Page or Signed Statement', tip: 'Must clearly display account number, bank branch & IFSC/routing code.' },
        { id: 'doc-bank-3', label: 'Address Proof (Utility bill / Rental agreement)', tip: 'Confirms your current residential communication address.' }
      ]
    },
    {
      id: 'employment',
      group: 'Employment & Service Records',
      why: 'Verifies total qualifying years of work, contributions, and salary history.',
      items: [
        { id: 'doc-emp-1', label: 'Appointment Letter & Employee ID', tip: 'Proves official joining date and scheme eligibility.' },
        { id: 'doc-emp-2', label: 'Service Book / Employment Experience Certificates', tip: 'Critical for Government Pension calculation.' },
        { id: 'doc-emp-3', label: 'Last 3–6 Salary Slips & Annual Pension Statements', tip: 'Shows recent contributions and final average pay.' }
      ]
    },
    {
      id: 'application',
      group: 'Application, Nomination & Special Forms',
      why: 'Completes the official pension authorization and protects your family.',
      items: [
        { id: 'doc-app-1', label: 'Completed Official Pension Application Form', tip: 'Double-check signatures and dates before submitting.' },
        { id: 'doc-app-2', label: 'Nomination / Family Details Form', tip: 'Include accurate spelling and birth dates of spouse/dependents.' },
        { id: 'doc-app-3', label: 'Marriage / Dependent Relationship Proof', tip: 'Needed for joint annuity or future family pension claims.' }
      ]
    },
    {
      id: 'special',
      group: 'Special Claim Documents (If Applicable)',
      why: 'Required only for Family Pension or Disability Pension applications.',
      items: [
        { id: 'doc-spec-1', label: 'Certified Death Certificate (Family Pension)', tip: 'Keep at least 3–5 official copies for bank and office records.' },
        { id: 'doc-spec-2', label: 'Authorized Medical Board Certificate (Disability)', tip: 'Must be issued by the scheme-approved medical authority.' },
        { id: 'doc-spec-3', label: 'Hospital Summary & Diagnostic Reports (Disability)', tip: 'Supports the official medical board assessment.' }
      ]
    }
  ];

  const applicationSteps = [
    {
      step: 1,
      title: 'Check Your Eligibility',
      where: 'Employee Handbook / Official Scheme Website',
      summary: 'Confirm your age, qualifying service years, vesting status, or medical/family eligibility before applying.',
      infoNeeded: ['Joining date', 'Scheme type (Govt / Private / NPS)', 'Expected exit date']
    },
    {
      step: 2,
      title: 'Verify Service & Contribution Records',
      where: 'HR Portal / Pension Member Account',
      summary: 'Review past statements to catch any missing months, transfer gaps, or spelling errors early.',
      infoNeeded: ['Member / PRAN / Account number', 'Annual statements', 'Previous employer transfer proofs']
    },
    {
      step: 3,
      title: 'Collect Required Documents',
      where: 'Personal Folder / Bank / Local Authorities',
      summary: 'Gather identity proof, age proof, bank details, photographs, and nomination records in one neat folder (digital + paper).',
      infoNeeded: ['ID & DOB proof', 'Cancelled cheque / passbook', 'Nominee details & family proof']
    },
    {
      step: 4,
      title: 'Choose Your Payout & Nomination Options',
      where: 'Scheme Form / Annuity Option Sheet',
      summary: 'Decide between monthly annuity vs. permitted lump sum, and select spouse/family protection options if offered.',
      infoNeeded: ['Monthly income need estimate', 'Chosen annuity provider (if NPS)', 'Verified nominee names']
    },
    {
      step: 5,
      title: 'Fill Out the Official Application Form',
      where: 'Employer HR Desk, Pension Office, or Official Portal',
      summary: 'Enter personal, employment, bank, and nominee details carefully. Make sure every name matches your ID exactly.',
      infoNeeded: ['Official form code', 'Bank routing / IFSC code', 'Tax ID & contact number']
    },
    {
      step: 6,
      title: 'Submit & Collect Acknowledgment',
      where: 'Online Portal, Nodal Office, Bank Branch, or HR',
      summary: 'Submit your packet 3–6 months before retirement (when possible) and ALWAYS save the reference/acknowledgment number.',
      infoNeeded: ['Signed packet / PDF scans', 'Submission receipt or ticket ID']
    },
    {
      step: 7,
      title: 'Verification & Status Tracking',
      where: 'Official Pension Tracking Portal / Helpdesk',
      summary: 'The pension authority verifies records and bank KYC. Respond promptly if they ask for any clarification.',
      infoNeeded: ['Application reference ID', 'Registered mobile/email for alerts']
    },
    {
      step: 8,
      title: 'Receive Approval & First Payout',
      where: 'Your Verified Bank Account',
      summary: 'Save your official Pension Payment Order (PPO) or exit statement. Note any yearly verification reminders (like life certificates).',
      infoNeeded: ['PPO / Pension ID copy', 'First bank credit confirmation', 'Annual renewal reminder']
    }
  ];

  const glossary = [
    { term: 'Pension', def: 'A regular income arrangement designed to support you financially after you stop working or reach retirement age.' },
    { term: 'Retirement', def: 'The stage of life when you permanently leave full-time work and rely on pensions, savings, and other planned income.' },
    { term: 'Contribution', def: 'Money regularly placed into a pension account by you, your employer, and/or the government.' },
    { term: 'Beneficiary', def: 'The person legally entitled to receive financial benefits from a pension or retirement plan if the member passes away.' },
    { term: 'Nominee', def: 'The person officially named on your pension form to receive or claim the benefit smoothly when needed.' },
    { term: 'Annuity', def: 'A financial contract that turns a lump sum of savings into predictable monthly, quarterly, or yearly payouts.' },
    { term: 'Monthly Payout', def: 'The recurring pension deposit sent to your bank account each month to help cover everyday living expenses.' },
    { term: 'Vesting', def: 'The minimum time you must work for an employer before their matching contributions permanently belong to you.' },
    { term: 'Corpus', def: 'The total accumulated value of your retirement savings (your deposits + employer money + investment growth) at exit.' },
    { term: 'Compounding', def: 'Earning returns not only on your original deposits, but also on all past returns—creating snowball growth over time.' },
    { term: 'Defined Benefit (DB)', def: 'A pension plan promising a specific monthly amount calculated using salary, years of service, and a formula.' },
    { term: 'Defined Contribution (DC)', def: 'A pension account where contributions are fixed, but the final payout depends on investment growth and fees.' },
    { term: 'Lump Sum', def: 'A single one-time cash withdrawal taken from a pension fund at retirement instead of spreading it over monthly checks.' },
    { term: 'Commutation', def: 'Exchanging a portion of your future monthly pension for an upfront lump sum payment under scheme rules.' },
    { term: 'Inflation', def: 'The gradual rise in prices over time, which reduces what the same amount of money can buy.' },
    { term: 'Qualifying Service', def: 'The official number of years (or months) of eligible employment that count toward your pension calculation.' },
    { term: 'Survivor Benefit', def: 'Ongoing financial support paid to an eligible spouse or dependent after a worker or retiree passes away (Family Pension).' },
    { term: 'Invalidity Pension', def: 'Another name for Disability Pension—income paid when a certified illness or injury prevents continuing work.' },
    { term: 'Tier I / Tier II', def: 'Account structure used in National Pension Schemes: Tier I is locked for retirement; Tier II is optional and flexible.' },
    { term: 'KYC', def: 'Know Your Customer—official verification of your identity, address, and bank details to keep your pension account secure.' },
    { term: 'Early Retirement', def: 'Stopping work and claiming pension benefits before normal retirement age, often resulting in a lower monthly amount.' },
    { term: 'PPO (Pension Payment Order)', def: 'An official reference document issued to pensioners confirming their monthly pension details and identification number.' }
  ];

  const faqs = [
    { group: 'Basics', q: 'What is the simplest way to understand a pension?', a: 'Think of a pension as paying your future self a small amount while you work so you still receive regular income after you stop working.' },
    { group: 'Basics', q: 'Is a pension only for government employees?', a: 'No! Private-sector employees, freelancers, and self-employed workers can build retirement income through Private Pensions, employer plans, and National Pension Schemes.' },
    { group: 'Basics', q: 'When should I start learning or saving for retirement?', a: 'As early as you begin earning—even small monthly amounts in your 20s have decades to grow through compounding.' },
    { group: 'Eligibility', q: 'Are pension eligibility rules the same everywhere?', a: 'No. Age limits, service years, contribution minimums, and payout formulas vary by country, employer, joining date, and scheme.' },
    { group: 'Eligibility', q: 'Can I still get a pension if I change jobs often?', a: 'Yes! With contributory plans and National Pension Schemes, you can transfer your balance to your new employer or keep one portable account.' },
    { group: 'Eligibility', q: 'What happens if I cannot work due to a serious disability?', a: 'Many public and employer schemes offer a Disability (Invalidity) Pension after verification by an approved medical board.' },
    { group: 'Payouts', q: 'What is the difference between a lump sum and an annuity?', a: 'A lump sum pays a large amount once at retirement. An annuity turns savings into steady, predictable monthly payouts.' },
    { group: 'Payouts', q: 'Is the Pensiona Calculator payout guaranteed?', a: 'No. It is strictly an illustrative educational estimate using sample return rates to help beginners understand growth—actual benefits depend on scheme rules and real returns.' },
    { group: 'Payouts', q: 'Why do monthly payouts sometimes feel smaller years later?', a: 'Because of inflation—rising prices reduce buying power unless your pension includes cost-of-living adjustments or growth investments.' },
    { group: 'Family & Safety', q: 'What happens to my pension if I pass away?', a: 'Depending on the scheme, eligible spouses or dependents may receive a continuing Family Pension or the accumulated account balance.' },
    { group: 'Family & Safety', q: 'Why is naming a nominee so important?', a: 'A clear, updated nominee prevents legal confusion and helps your family receive eligible support smoothly and quickly.' },
    { group: 'Documents', q: 'What is the most common reason pension claims get delayed?', a: 'Mismatched names or birth dates across identity cards, bank passbooks, employment records, and nomination forms.' },
    { group: 'Planning', q: 'How often should I check my pension account?', a: 'Checking once every 6 to 12 months is enough for most people to verify deposits, nominee info, and annual fees.' },
    { group: 'App & Privacy', q: 'Does Pensiona store my personal data on any server?', a: 'No. Pensiona works 100% offline. Bookmarks, quiz scores, profile preferences, and calculator inputs stay only on your own device.' }
  ];

  const quizQuestions = [
    {
      id: 'q1',
      category: 'Foundations',
      question: 'What is the main purpose of a pension?',
      options: [
        'To pay for short-term weekend vacations',
        'To provide regular income support after you stop working',
        'To replace a checking account for daily shopping',
        'To lend money to friends and family'
      ],
      answerIndex: 1,
      explanation: 'A pension is designed to replace part of your paycheck and give you steady financial support during retirement.'
    },
    {
      id: 'q2',
      category: 'Government Pension',
      question: 'In a traditional formula-based (Defined Benefit) Government Pension, payouts usually depend on:',
      options: [
        'Only how many social media followers you have',
        'Your favorite bank branch',
        'Salary and qualifying years of service',
        'Random monthly lottery draws'
      ],
      answerIndex: 2,
      explanation: 'Defined Benefit pensions calculate monthly payouts using official formulas based on salary history and qualifying years of public service.'
    },
    {
      id: 'q3',
      category: 'Private Pension',
      question: 'What does "employer matching" mean in a Private Pension plan?',
      options: [
        'Your employer wears the same uniform',
        'Your employer adds extra money into your retirement account alongside your contribution',
        'Your employer pays your electricity bill',
        'Your employer takes away part of your savings'
      ],
      answerIndex: 1,
      explanation: 'Employer matching contributes additional retirement money based on what you put in—often described as free extra compensation.'
    },
    {
      id: 'q4',
      category: 'Private Pension',
      question: 'What is "vesting" in an employer pension plan?',
      options: [
        'The time you must stay employed before employer contributions permanently belong to you',
        'Buying a formal jacket for retirement day',
        'Closing your bank account',
        'Paying higher annual fees'
      ],
      answerIndex: 0,
      explanation: 'Your own contributions are always yours, while vesting defines when employer matching contributions fully transfer to your ownership.'
    },
    {
      id: 'q5',
      category: 'Retirement Planning',
      question: 'Why does starting pension savings in your 20s make such a big difference?',
      options: [
        'Banks ban people over 40 from saving',
        'Compounding has more decades to grow returns on top of past returns',
        'Prices always fall every decade',
        'Young workers pay zero living costs'
      ],
      answerIndex: 1,
      explanation: 'Compounding snowballs over time—starting earlier gives your savings many more years to multiply.'
    },
    {
      id: 'q6',
      category: 'Retirement Planning',
      question: 'What does inflation do to money sitting uninvested in cash over many years?',
      options: [
        'Increases its buying power',
        'Keeps prices frozen forever',
        'Gradually reduces what that money can buy',
        'Doubles the cash automatically'
      ],
      answerIndex: 2,
      explanation: 'As everyday prices rise over time, the same cash amount buys fewer goods and services—so planning must factor in inflation.'
    },
    {
      id: 'q7',
      category: 'Family Pension',
      question: 'Who is a "nominee" on a pension form?',
      options: [
        'The bank manager who prints your card',
        'The person you officially name to receive/claim benefits if something happens to you',
        'A tax collector',
        'A colleague who started on the same day'
      ],
      answerIndex: 1,
      explanation: 'A nominee is registered on your pension records so institutions can process survivor benefits quickly and smoothly.'
    },
    {
      id: 'q8',
      category: 'Family Pension',
      question: 'Which habit best prevents delays in a Family Pension claim?',
      options: [
        'Never telling your family about your pension',
        'Keeping nominee records updated and ensuring names match across ID and bank documents',
        'Using different nicknames on every form',
        'Throwing away old employment letters'
      ],
      answerIndex: 1,
      explanation: 'Updated nominee records and consistent legal names across ID, service, and bank records prevent the most common claim delays.'
    },
    {
      id: 'q9',
      category: 'Disability Pension',
      question: 'What proof is typically required to qualify for a Disability (Invalidity) Pension?',
      options: [
        'A handwritten note from a neighbor',
        'A certification from an authorized doctor or official medical board',
        'A movie ticket',
        'A gym membership card'
      ],
      answerIndex: 1,
      explanation: 'Schemes require objective confirmation from an approved medical board stating the condition prevents continuing regular work.'
    },
    {
      id: 'q10',
      category: 'National Pension Scheme',
      question: 'Which feature makes a National Pension Scheme (NPS) useful for people who switch jobs?',
      options: [
        'It closes every time you move cities',
        'One portable account stays with you across employers and careers',
        'It only accepts cash coins in person',
        'It guarantees 50% returns every year'
      ],
      answerIndex: 1,
      explanation: 'NPS uses a single lifelong portable retirement account, making it ideal for modern careers and self-employed workers.'
    },
    {
      id: 'q11',
      category: 'Glossary',
      question: 'What is an "annuity"?',
      options: [
        'A one-time fine for late forms',
        'A contract that converts a lump sum into regular, predictable payouts',
        'A credit card reward point',
        'A tax penalty for saving early'
      ],
      answerIndex: 1,
      explanation: 'An annuity turns accumulated retirement savings into regular monthly or periodic income payments.'
    },
    {
      id: 'q12',
      category: 'Documents',
      question: 'Why do pension offices ask for a cancelled cheque or bank passbook copy?',
      options: [
        'To check your favorite color',
        'To verify your exact account number and routing/IFSC code for safe deposits',
        'To sell your phone number',
        'To charge an admission fee'
      ],
      answerIndex: 1,
      explanation: 'Bank proof prevents typos so your monthly pension deposits arrive safely in the right account.'
    },
    {
      id: 'q13',
      category: 'Eligibility',
      question: 'Which statement about pension eligibility rules is TRUE?',
      options: [
        'Every country and company uses the exact same rules',
        'Eligibility requirements such as age and service years vary by scheme',
        'You never need identity verification',
        'Only people aged 75+ can apply for any scheme'
      ],
      answerIndex: 1,
      explanation: 'Pension ages, minimum service years, and deposit rules always depend on the specific country, employer, and scheme.'
    },
    {
      id: 'q14',
      category: 'Application',
      question: 'After submitting a pension application, what should you ALWAYS save?',
      options: [
        'Nothing—just wait quietly',
        'Your acknowledgment receipt or tracking reference number',
        'Only the envelope stamp',
        'A photo of the office door'
      ],
      answerIndex: 1,
      explanation: 'A reference or acknowledgment number lets you track application status and prove timely submission.'
    },
    {
      id: 'q15',
      category: 'Calculator & Planning',
      question: 'How should you interpret results from an educational pension estimation calculator?',
      options: [
        'As a legally guaranteed paycheck',
        'As an illustrative estimate to understand how savings may grow—not a guaranteed benefit',
        'As an official government contract',
        'As a reason to stop saving'
      ],
      answerIndex: 1,
      explanation: 'Estimation calculators use assumed return rates for learning only; real benefits depend on scheme rules, fees, and actual returns.'
    }
  ];

  function getCategory(id) {
    return categories.find(c => c.id === id) || null;
  }

  function getTopic(id) {
    return topics.find(t => t.id === id) || null;
  }

  function getTopicsByCategory(catId) {
    return topics.filter(t => t.categoryId === catId);
  }

  function getPopularTopics() {
    return topics.filter(t => t.popular);
  }

  function getTotalDocCount() {
    return documents.reduce((sum, g) => sum + g.items.length, 0);
  }

  return {
    categories,
    topics,
    eligibility,
    documents,
    applicationSteps,
    glossary,
    faqs,
    quizQuestions,
    getCategory,
    getTopic,
    getTopicsByCategory,
    getPopularTopics,
    getTotalDocCount
  };
})();
