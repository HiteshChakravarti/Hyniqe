// Runs on every page: repository links, the contact form and the scroll reveal.
const REPO = 'https://github.com/HiteshChakravarti/Hyniqe';
// Change to 'main' once the hyniqe-growth branch is merged.
const BRANCH = 'hyniqe-growth';
const LINKS = { repo: `${REPO}/tree/${BRANCH}/growth`, samples: `${REPO}/blob/${BRANCH}/growth/samples/README.md` };
for (const [k, href] of Object.entries(LINKS)) {
  document.querySelectorAll(`[data-${k}]`).forEach((a) => { a.href = href; a.rel = 'noopener'; });
}

// The site has no server, so the form writes the email and the visitor sends it.
const form = document.querySelector('#contact-form');
if (form) {
  const done = document.querySelector('#contact-done');
  const letter = () => {
    const v = (n) => String(new FormData(form).get(n) ?? '').trim();
    const subject = `Free website check: ${v('website') || v('name')}`;
    const body = [`Name: ${v('name')}`, `Website: ${v('website') || 'No website yet'}`, '', v('message')].join('\n');
    return { subject, body };
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { subject, body } = letter();
    location.href = `mailto:hello@hyniqe.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    done.hidden = false;
    done.focus();
  });
  document.querySelector('#copy').addEventListener('click', async (e) => {
    const { subject, body } = letter();
    const text = `To: hello@hyniqe.com\nSubject: ${subject}\n\n${body}`;
    try { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; }
    catch { document.querySelector('#plain').textContent = text; }
  });
}

const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => rv.observe(el));
