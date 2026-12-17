// The website's pages. `npm run build:site` writes them to site/.
// One layout, so the header, footer and meta tags stay the same everywhere.
const URL_BASE = 'https://hyniqe-growth.vercel.app';
const EMAIL = 'hello@hyniqe.com';

interface Page { path: string; title: string; description: string; nav?: string; scripts?: string[]; jsonld?: object; noindex?: boolean; body: string }

const NAV: [string, string][] = [['/websites/', 'Websites'], ['/how-it-works/', 'How it works'], ['/check/', 'Check your site'], ['/#prices', 'Prices']];

const LOGO = '<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="rgba(159,240,196,.14)"/><path d="M7 23 L13 15 L18 20 L25 10" fill="none" stroke="#9ff0c4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.5 10 H25 V15.5" fill="none" stroke="#9ff0c4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const ctaBand = (text: string) => `
<section class="band tight cta-band"><div class="wrap"><h2>${text}</h2><a class="btn" href="/contact/">Get a free website check</a></div></section>`;

const faq = (items: [string, string][]) => `<div class="faq">${items.map(([q, a]) => `
    <details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </div>`;
const strip = (s: string) => s.replace(/<[^>]+>/g, '');

const HOME_FAQ: [string, string][] = [
  ['Is the work done by AI?', 'Yes, most of it. AI agents write, design and watch the numbers. A person checks the work, and you decide what needs your approval before it goes out.'],
  ['Can you promise me more customers?', 'No, and be careful with anyone who does. We agree what to measure before we start, such as calls, bookings or form enquiries, and show you that number every month.'],
  ['I already have a website. Do I need a new one?', 'Often not. We check yours first. If fixing it is enough, we tell you, and the monthly work can start on the site you have.'],
  ['Who owns the website?', 'You do. The domain, the words, the pictures and the pages are yours, and you can take them with you if you leave.'],
  ['What do you need from me?', 'Your logo and photos if you have them, what you sell, and who you want to reach. After that, a few minutes a week to approve things.'],
];

const swap = `
    <div>
      <div class="swap">
        <div class="browser new"><div class="bar"><b>After</b><span class="score good">{{AFTER}} / 100</span></div><a href="/samples/chai-and-crumb/"><img src="/assets/sample-after.jpg" width="1200" height="850" alt="The new café website, with a clear headline, an order button and an illustration of a glass of chai"></a></div>
        <div class="browser old"><div class="bar"><b>Before</b><span class="score bad">{{BEFORE}} / 100</span></div><img src="/assets/sample-before.jpg" width="800" height="560" alt="The old café website, plain text with a long form"></div>
      </div>
      <p class="caption">A sample for a made-up café, scored by our own website check. <a href="/samples/chai-and-crumb/">Open the new site</a></p>
    </div>`;

const pages: Page[] = [
  {
    path: 'index.html',
    title: 'Hyniqe Growth | Websites and monthly marketing',
    description: 'We build your website, then AI agents keep improving it every month with search, ads, social posts, email and fast replies. You approve what matters.',
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'ProfessionalService', name: 'Hyniqe Growth', url: URL_BASE, email: EMAIL, address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' }, areaServed: 'Worldwide', description: 'Websites and monthly marketing, run by AI agents with human approval.' },
      { '@type': 'FAQPage', mainEntity: HOME_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
    ] },
    body: `
<section class="hero split"><div class="wrap">
    <div>
      <h1>Your website should bring you customers.</h1>
      <p class="lede">We build one made for that. Then AI agents keep working on it every month, across search, ads, social and email. You approve what matters.</p>
      <div class="btns"><a class="btn" href="/contact/">Get a free website check</a><a class="btn ghost" href="/websites/">See what you get</a></div>
    </div>${swap}
</div></section>

<section class="band light"><div class="wrap lists">
  <div class="stick"><h2>A website, and the work that makes it pay.</h2><p class="lede" style="margin-top:18px">Most sites are built once and left alone. Ours come with a team that keeps going.</p></div>
  <ul class="rows">
    <li><h3>A site made for enquiries</h3><p>One clear message, one obvious button and a short form, on a page that loads fast on a phone.</p></li>
    <li><h3>Found on Google and in AI answers</h3><p>Pages and articles that answer what your customers search for, written so Google and assistants like ChatGPT can read them.</p></li>
    <li><h3>Ads, within your budget</h3><p>We set up and adjust campaigns on Google, Meta or LinkedIn. You pay the platforms directly and no spend starts without your yes.</p></li>
    <li><h3>Social posts and email</h3><p>Regular posts in your own voice, and follow-up emails for people who weren't ready the first time.</p></li>
    <li><h3>Replies while people still care</h3><p>Each enquiry is sorted by how serious it looks and gets a reply drafted straight away.</p></li>
    <li><h3>One plain report a month</h3><p>How many enquiries came in, where they came from, and what we'll change next.</p></li>
  </ul>
</div></section>

<section class="band" id="who"><div class="wrap">
  <h2>Who it's for</h2>
  <div class="grid pair" style="margin-top:36px">
    <div class="card"><h3>Local businesses</h3><p>Cafés, clinics, salons and studios that want more bookings, visits and good reviews.</p></div>
    <div class="card"><h3>Online shops</h3><p>Small brands that need product pages, ads and emails working together.</p></div>
    <div class="card"><h3>Software and startups</h3><p>Young companies that need demo requests before they can afford a marketing hire.</p></div>
    <div class="card"><h3>Professional firms</h3><p>Consultants, agencies and finance firms that need careful wording and steady leads.</p></div>
  </div>
</div></section>

<section class="band light"><div class="wrap">
  <h2>How it starts</h2>
  <ol class="ol">
    <li><h3>Free check</h3><p>Send us your web address. We score the site and tell you what's losing you customers.</p></li>
    <li><h3>Fixed quote</h3><p>You get one price for the site, one for the monthly work, and a date.</p></li>
    <li><h3>Private preview</h3><p>You see the site before anyone else does, and ask for changes.</p></li>
    <li><h3>Live, then better</h3><p>It goes live when you say so. Then the monthly work begins.</p></li>
  </ol>
</div></section>

<section class="band" id="prices"><div class="wrap">
  <h2>Two prices, agreed first</h2>
  <p class="lede" style="margin-top:18px">Every business is a different size, so we quote after the free check. The quote costs nothing and you can say no.</p>
  <div class="plans">
    <div class="card"><p class="when">Paid once</p><h3>Your website</h3><ul><li>Design, writing and build</li><li>Mobile, speed and form checks</li><li>Changes during the private preview</li><li>Set up on your own domain</li></ul></div>
    <div class="card"><p class="when">Paid monthly</p><h3>The growth work</h3><ul><li>Search, social, email and ads, as agreed</li><li>Updates and fixes to the site</li><li>Enquiries sorted, with replies drafted</li><li>A monthly report with the numbers we agreed to watch</li></ul></div>
  </div>
  <p class="caption">Ad spend is separate. You pay Google, Meta or LinkedIn directly.</p>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap">
  <h2 class="center">Questions people ask</h2>
  ${faq(HOME_FAQ)}
</div></section>
${ctaBand('Find out what your website is losing.')}`,
  },
  {
    path: 'websites/index.html',
    nav: '/websites/',
    title: 'Websites built to bring enquiries | Hyniqe Growth',
    description: 'Design, writing, build and launch for small businesses and startups. See a sample site that went from 24 to a healthy score on our website check.',
    body: `
<section class="page-top"><div class="wrap"><h1 class="mid">A website that asks for the sale.</h1><p class="lede">Good looks matter. So does a visitor knowing, within a few seconds, what you do and what to do next.</p></div></section>

<section class="band" style="padding-top:0"><div class="wrap">
  <div class="plans" style="margin-top:0">
    <div><div class="browser"><div class="bar"><b>Before</b><span class="score bad">{{BEFORE}} / 100</span></div><img src="/assets/sample-before.jpg" width="800" height="560" alt="The old café website: two headings, two lines of text and an eight-field form"></div>
      <ul style="color:var(--muted);padding-left:20px"><li>No button that asks for an order</li><li>A form with eight things to fill in</li><li>Nothing for Google or a phone to work with</li></ul></div>
    <div><div class="browser"><div class="bar"><b>After</b><span class="score good">{{AFTER}} / 100</span></div><a href="/samples/chai-and-crumb/"><img src="/assets/sample-after-wide.jpg" width="800" height="560" alt="The new café website with one headline and one order button"></a></div>
      <ul style="color:var(--muted);padding-left:20px"><li>One offer, with a price, on one button</li><li>Three questions in the form</li><li>Opening hours and answers Google can read</li></ul></div>
  </div>
  <p class="caption">Both sites are samples for a made-up café. The new one still loses points because it has no customer reviews, no visitor statistics, no blog and no social links. Those need a real business behind them. <a href="/samples/chai-and-crumb/">Open the new site</a></p>
</div></section>

<section class="band light"><div class="wrap lists">
  <div class="stick"><h2>What's included</h2></div>
  <ul class="rows">
    <li><h3>Design that looks like you</h3><p>Your colours, logo and photos. You won't get someone else's page with the name changed.</p></li>
    <li><h3>The words</h3><p>We write them, because the words do most of the selling. You correct anything that doesn't sound like you.</p></li>
    <li><h3>The pages you need</h3><p>Usually a home page, what you sell, about, contact and privacy. More when there's a reason.</p></li>
    <li><h3>Checked before you see it</h3><p>Phone layout, speed, broken links, working forms, and the same {{RULES}} checks you can run on any site yourself.</p></li>
    <li><h3>Launch on your domain</h3><p>We connect the site to your web address and to Google, and show you how to ask for changes.</p></li>
  </ul>
</div></section>

<section class="band"><div class="wrap"><h2>Already have a site?</h2><p class="lede" style="margin-top:18px">Check it yourself in a minute. It's free and you don't need to give us an email address.</p><div class="btns left"><a class="btn" href="/check/">Check my site</a></div></div></section>
${ctaBand("Send us your site. We'll tell you what to fix.")}`,
  },
  {
    path: 'how-it-works/index.html',
    nav: '/how-it-works/',
    title: 'How the AI marketing team works | Hyniqe Growth',
    description: 'Eleven AI agents plan, write, check and report every week, with a person approving the risky parts. Click through a sample week for two demo companies.',
    scripts: ['/assets/how.js'],
    body: `
<section class="page-top"><div class="wrap"><h1 class="mid">Eleven agents and one weekly plan.</h1><p class="lede">After your site is live, this is what works on it. Each agent has one job. Anything risky waits for a person.</p></div></section>

<section class="band" id="dashboard" style="padding-top:0"><div class="wrap">
  <div class="head-row"><h2>Look through a sample week</h2><p class="muted small" style="max-width:34em;margin:0">This is week 1 from the product, run for two made-up companies. Every plan, draft, approval and report is here to open.</p></div>
  <div class="dash-controls"><div class="seg" role="tablist" aria-label="Company" id="co-switch"></div><span class="small" id="co-mode"></span></div>
  <div class="app" id="dash"></div>
  <p class="preview-note">A read-only preview with sample data. <a data-samples href="#">Read every draft in full</a></p>
</div></section>

<section class="band light"><div class="wrap">
  <h2>The week</h2>
  <ol class="ol">
    <li><h3>Plan</h3><p>On Monday, the lead agent sets one goal from your targets and last week's results.</p></li>
    <li><h3>Make</h3><p>The others write posts, pages, ads, emails and replies in your voice.</p></li>
    <li><h3>Check</h3><p>Every draft is scanned for claims you can't prove, missing unsubscribe links and spend over budget.</p></li>
    <li><h3>Learn</h3><p>On Friday you get the numbers. What worked, and what you rejected, shapes the next plan.</p></li>
  </ol>
</div></section>

<section class="band"><div class="wrap">
  <h2>You decide how much you see</h2>
  <div class="grid" style="margin-top:36px">
    <div class="card"><h3>Cautious</h3><p>Anything that leaves the building needs your yes.</p></div>
    <div class="card"><h3>Balanced</h3><p>Ordinary posts go out on their own. Anything flagged comes to you.</p></div>
    <div class="card"><h3>Hands-off</h3><p>You only hear about spending, personal outreach and flagged work.</p></div>
  </div>
  <p class="caption">Spending money and messaging people one to one always need a person's yes, whichever you choose.</p>
  <div class="guard" style="margin-top:64px;align-items:center">
    <div><h2 style="font-size:clamp(30px,3.6vw,44px)">It catches what you'd regret posting</h2><p class="muted" style="margin-top:16px">In the sample week, an agent wrote a claim the café couldn't prove. The check stopped it, the agent rewrote it, and only the new version went through.</p></div>
    <div class="compare">
      <div class="post before"><div class="lab"><span>First draft</span><span>Stopped</span></div>Weekend plans sorted. Our regulars <mark>voted us the best in town</mark>, come and see why.</div>
      <div class="post after"><div class="lab"><span>Second draft</span><span>Passed</span></div>Weekend plans sorted. Our regulars keep coming back, come and see why.</div>
    </div>
  </div>
</div></section>

<section class="band" id="team" style="padding-top:0"><div class="wrap">
  <h2>Meet the agents</h2>
  <div class="team" id="agents"></div>
</div></section>

<section class="band light"><div class="wrap oss">
  <div><h2>Have developers? Run it yourself.</h2><p class="lede" style="margin:18px 0 24px">The agent software is open source under AGPL-3.0. It's a working early version: publishing is simulated unless you connect your own n8n, Make or Zapier flow.</p><a class="btn" data-repo href="#">Open it on GitHub</a></div>
  <pre class="term" style="background:var(--ink)" aria-label="Commands to run Hyniqe Growth"><span class="p">$</span> git clone -b hyniqe-growth \\
    https://github.com/HiteshChakravarti/Hyniqe.git
<span class="p">$</span> cd Hyniqe/growth
<span class="p">$</span> npm start</pre>
</div></section>
${ctaBand('Start with your website.')}`,
  },
  {
    path: 'check/index.html',
    nav: '/check/',
    title: 'Free website check: score your site | Hyniqe Growth',
    description: 'Score your website out of 100 and see what to fix first. The check is free, runs in your browser and needs no email address.',
    scripts: ['/assets/check.js'],
    body: `
<section class="page-top"><div class="wrap"><h1 class="mid">Is your website losing customers?</h1><p class="lede">Get a score out of 100 and a list of fixes, most urgent first. Nothing you paste leaves your browser.</p></div></section>
<section class="band light" style="padding-top:clamp(40px,5vw,64px)"><div class="wrap">
  <div class="check-grid" style="margin-top:0">
    <div class="card">
      <label class="l" for="html">Paste your page's code</label>
      <textarea id="html" spellcheck="false" placeholder="On a computer, open your website and press Ctrl+U (Cmd+Option+U on a Mac). Select everything, copy it and paste it here."></textarea>
      <div class="check-row"><button class="btn small" id="run" type="button">Check my page</button></div>
      <div class="err" id="err" role="alert"></div>
      <div class="check-row" style="margin-top:4px"><span class="or">Or see an example:</span><button class="btn small ghost" data-demo="cafe" type="button">A weak site</button><button class="btn small ghost" data-demo="saas" type="button">A strong site</button></div>
    </div>
    <div class="card result empty" id="result" aria-live="polite"><p>Your score and fixes will appear here.</p></div>
  </div>
</div></section>
<section class="band"><div class="wrap"><h2>On a phone, or don't want to touch code?</h2><p class="lede" style="margin-top:18px">Send us the address. We'll run the check, look at the site ourselves and write back with what to fix first.</p><div class="btns left"><a class="btn" href="/contact/">Ask us to check it</a></div></div></section>`,
  },
  {
    path: 'contact/index.html',
    nav: '/contact/',
    title: 'Get a free website check | Hyniqe Growth',
    description: 'Send us your web address and what you want more of. We reply with a score, what to fix first and a quote if you want one. No charge and no obligation.',
    body: `
<section class="page-top"><div class="wrap contact">
  <div><h1 class="mid">Send us your website.</h1><p class="lede">We'll write back with its score and the first things to fix. If you want help, we'll quote. If you don't, keep the list.</p>
    <p class="muted" style="margin-top:36px">Prefer plain email?<br><a href="mailto:${EMAIL}" style="font-size:22px;font-weight:600">${EMAIL}</a></p>
    <p class="small dim">Hyniqe is based in Pune, India, and can work with businesses anywhere.</p></div>
  <form class="form" id="contact-form" action="mailto:${EMAIL}" method="post" enctype="text/plain">
    <label>Your name<input name="name" autocomplete="name" required></label>
    <label>Website address <span>Leave empty if you don't have one yet</span><input name="website" inputmode="url" autocomplete="url" placeholder="yourbusiness.com"></label>
    <label>What do you want more of?<textarea name="message" required placeholder="Bookings, orders, demo requests, calls..."></textarea></label>
    <button class="btn" type="submit">Write the email</button>
    <p class="small">This opens your email app with everything filled in. You press send.</p>
    <div class="done" id="contact-done" hidden tabindex="-1" role="status"><p>Your email app should be open. If nothing happened, copy the message and send it to ${EMAIL}.</p><button class="linkbtn" id="copy" type="button">Copy the message</button><pre id="plain"></pre></div>
  </form>
</div></section>`,
  },
  {
    path: 'privacy/index.html',
    title: 'Privacy | Hyniqe Growth',
    description: 'What this website collects, which is very little, what happens when you email us, and how to ask us to delete what we have.',
    body: `
<section class="page-top"><div class="wrap prose"><h1 class="mid">Privacy</h1>
  <p class="lede">This site doesn't use cookies, adverts or visitor tracking.</p>
  <h2>When you visit</h2><p>The site is hosted by Vercel, which may keep short technical logs, such as your IP address and the page you opened, to run the service and keep it safe.</p>
  <h2>When you use the website check</h2><p>The check runs in your browser. The code you paste isn't sent to us or stored.</p>
  <h2>When you contact us</h2><p>The form writes an email on your own device, and nothing reaches us until you send it. We use what you send to reply, check your site and quote. We don't sell it or add you to a mailing list.</p>
  <h2>Your choices</h2><p>Ask us what we hold about you, or ask us to correct or delete it, at <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
  <p class="small dim" style="margin-top:44px">Last updated 17 December 2026. Hyniqe, Pune, India.</p>
</div></section>`,
  },
  {
    path: '404.html', noindex: true,
    title: 'Page not found | Hyniqe Growth', description: 'This page does not exist.',
    body: `
<section class="page-top"><div class="wrap"><h1 class="mid">That page isn't here.</h1><p class="lede">The link may be old or mistyped.</p><div class="btns left"><a class="btn" href="/">Go to the home page</a></div></div></section>`,
  },
];

const layout = (p: Page) => {
  const url = `${URL_BASE}/${p.path.replace(/index\.html$/, '')}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.description}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:type" content="website">
<meta property="og:image" content="${URL_BASE}/assets/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#03141a">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">${p.jsonld ? `\n<script type="application/ld+json">${JSON.stringify(p.jsonld)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head"><div class="wrap">
  <a class="brand" href="/">${LOGO}Hyniqe Growth</a>
  <nav class="tabs" aria-label="Main">${NAV.map(([h, l]) => `<a href="${h}"${h === p.nav ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  <a class="pill" href="/contact/">Contact us</a>
</div></header>
<main id="main">${p.body}
</main>
<footer class="site-foot"><div class="wrap">
  <span>Hyniqe Growth, part of <a href="https://hyniqe.com">Hyniqe</a>. Pune, India. <a href="mailto:${EMAIL}">${EMAIL}</a></span>
  <nav aria-label="Footer"><a href="/websites/">Websites</a><a href="/how-it-works/">How it works</a><a href="/check/">Check your site</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a></nav>
</div></footer>
<script type="module" src="/assets/site.js"></script>${(p.scripts ?? []).map((s) => `\n<script type="module" src="${s}"></script>`).join('')}
</body>
</html>
`;
};

export function sitePages(scores: { before: number; after: number; rules: number }): Record<string, string> {
  const fill = (s: string) => s.replaceAll('{{BEFORE}}', String(scores.before)).replaceAll('{{AFTER}}', String(scores.after)).replaceAll('{{RULES}}', String(scores.rules));
  const listed = pages.filter((p) => !p.noindex).map((p) => `${URL_BASE}/${p.path.replace(/index\.html$/, '')}`);
  return {
    ...Object.fromEntries(pages.map((p) => [`site/${p.path}`, fill(layout(p))])),
    'site/sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
    'site/robots.txt': `User-agent: *\nAllow: /\nSitemap: ${URL_BASE}/sitemap.xml\n`,
    'site/llms.txt': `# Hyniqe Growth\n\n> Websites and monthly marketing for small businesses and startups. AI agents do most of the work and a person approves the risky parts. Based in Pune, India; can work with businesses worldwide.\n\n- Website: design, writing, build and launch, paid once.\n- Growth work: search, ads, social, email, enquiry replies and a monthly report, paid monthly.\n- Prices: quoted after a free website check.\n- Contact: ${EMAIL}\n\n## Questions\n\n${HOME_FAQ.map(([q, a]) => `### ${q}\n${strip(a)}`).join('\n\n')}\n`,
  };
}
