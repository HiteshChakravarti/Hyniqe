// The free website check on /check/. It runs the product's own rules in the visitor's browser.
import { checkPage } from './health-core.js';
import { DEMO_SITES, RULES } from './data.js';
import { $, agentName, esc, ring } from './ui.js';

// ---- health check ----
const ORDER = { critical: 0, warning: 1, info: 2 };
const COLOR = { 'Leaking leads': '#b0104a', 'Needs work': '#8a5200', Healthy: '#0b7f5c' };

function show(h) {
  const color = COLOR[h.verdict];
  const failed = h.findings.filter((f) => !f.passed).sort((a, b) => ORDER[a.severity] - ORDER[b.severity]);
  const passed = h.findings.filter((f) => f.passed);
  const el = $('#result');
  el.className = 'card result';
  el.innerHTML = `
    <div class="verdict-row"><div class="ring">${ring(h.score, h.verdict, '#dfeef2').replace(/#6fe0b3|#f7c35f|#ff8fb5/g, color)}</div><div><h3 style="color:${color}">${esc(h.verdict)}</h3><p>${esc(h.summary)}</p></div></div>
    <ul class="findings">
      ${failed.map((f) => `<li><span class="dot ${f.severity}"></span><div><b>${esc(f.title)}</b><div class="ev">${esc(f.evidence)}</div><div class="fix">${esc(f.fix)}</div></div><span class="who">${esc(agentName(f.agent))} fixes</span></li>`).join('')}
    </ul>
    <details class="passed"><summary>${passed.length} checks passed</summary><ul class="findings">${passed.map((f) => `<li><span class="dot pass"></span><div><b>${esc(f.title)}</b><div class="ev">${esc(f.evidence)}</div></div><span></span></li>`).join('')}</ul></details>`;
}

function run(url, html) {
  $('#err').textContent = '';
  if (!html.trim()) {
    $('#err').textContent = 'Paste your page\'s HTML first, or try one of the sample sites.';
    $('#html').focus();
    return;
  }
  if (!/<[a-z!]/i.test(html)) {
    $('#err').textContent = 'That doesn\'t look like HTML. Open your site, press Ctrl+U, and copy the whole page source.';
    return;
  }
  const found = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)/i)?.[1] || html.match(/<meta[^>]+property=["']og:url["'][^>]*content=["']([^"']+)/i)?.[1];
  show(checkPage(RULES, { url: url || found || 'pasted-html', html }));
}

$('#html').addEventListener('input', () => { $('#err').textContent = ''; });
$('#run').addEventListener('click', () => run('', $('#html').value));
document.querySelectorAll('[data-demo]').forEach((b) => b.addEventListener('click', () => {
  const d = DEMO_SITES[b.dataset.demo];
  $('#html').value = d.html;
  run(d.url, d.html);
}));
