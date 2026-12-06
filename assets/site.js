// heynomnom.in: contact links, the demo enquiry form, conversion events and the mobile menu. Loaded on every page.
(() => {
  // Contact details live here. WhatsApp: country code + number, digits only (e.g. '9198XXXXXXXX').
  // While it is empty, every WhatsApp button stays hidden.
  const CONTACT = { whatsapp: '917999999265', email: 'contact@heynomnom.in' };
  // Demo requests are saved through Supabase (supabase/demo-requests.sql in the qr-menu repo). If saving fails,
  // the form opens an email to CONTACT.email with the same details instead, so no enquiry is lost.
  const DEMO_API = {
    url: 'https://fjdfzjslxxbqeavbbcvb.supabase.co/rest/v1/rpc/request_demo',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqZGZ6anNseHhicWVhdmJiY3ZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ5MDMyMTQsImV4cCI6MjExMDQ3OTIxNH0.NFMUV0gBewjmw2R0Z616nzdiFXIDq9_GgoWdOu1jcrQ',
  };

  // Conversion events, for whichever analytics tool is added in tools/site.mjs (ANALYTICS).
  const track = (name, props = {}) => {
    const data = { page: location.pathname, ...props };
    (window.dataLayer = window.dataLayer || []).push({ event: name, ...data });
    if (typeof window.gtag === 'function') window.gtag('event', name, data);
    if (typeof window.plausible === 'function') window.plausible(name, { props: data });
  };
  window.nomnomTrack = track;

  const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text || 'Hi NomNom, I’d like a demo for my restaurant.')}`;
  document.querySelectorAll('[data-wa]').forEach((a) => {
    if (!CONTACT.whatsapp) { a.hidden = true; return; }
    a.href = waLink(a.dataset.waText);
    a.target = '_blank'; a.rel = 'noopener';
    a.hidden = false;
  });

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (el) track(el.dataset.track, el.dataset.trackLabel ? { label: el.dataset.trackLabel } : {});
    const link = e.target.closest('a[href^="mailto:"]');
    if (link && !link.dataset.track) track('email_click');
  });

  // Close the mobile menu after a link is chosen, or when tapping elsewhere.
  document.addEventListener('click', (e) => {
    document.querySelectorAll('details.site-menu[open]').forEach((d) => { if (!d.contains(e.target) || e.target.closest('a')) d.open = false; });
  });

  // Demo enquiry form
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    const status = form.querySelector('.status');
    const say = (msg, err) => { status.textContent = msg; status.classList.toggle('err', !!err); status.hidden = false; };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      if (f.website) return; // spam bots fill the hidden field
      if (!f.name?.trim() || !f.venue?.trim() || !(f.phone?.trim() || f.email?.trim())) {
        say('Please add your name, your restaurant or café, and a phone number or email.', true);
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      const payload = {
        p_name: f.name.trim(), p_venue: f.venue.trim(), p_city: (f.city || '').trim(), p_phone: (f.phone || '').trim(),
        p_email: (f.email || '').trim(), p_interest: f.interest || 'demo', p_message: (f.message || '').trim(), p_page: location.pathname,
      };
      let saved = false;
      try {
        const res = await fetch(DEMO_API.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: DEMO_API.key, Authorization: `Bearer ${DEMO_API.key}` },
          body: JSON.stringify(payload),
        });
        saved = res.ok;
      } catch { saved = false; }
      btn.disabled = false;
      track('demo_request', { interest: payload.p_interest, saved });
      if (payload.p_interest === 'pilot') track('pilot_signup', { saved });
      if (saved) {
        form.reset();
        say(`Thanks, ${payload.p_name.split(' ')[0]}! We’ll get in touch soon to set up your demo.`);
        return;
      }
      const body = [
        `Name: ${payload.p_name}`, `Restaurant / café: ${payload.p_venue}`, `City: ${payload.p_city}`, `Phone: ${payload.p_phone}`,
        `Email: ${payload.p_email}`, `Interested in: ${payload.p_interest === 'pilot' ? 'Free 30-day pilot' : 'Demo'}`, '', payload.p_message,
      ].join('\n');
      location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`NomNom demo: ${payload.p_venue}`)}&body=${encodeURIComponent(body)}`;
      say(`We’ve opened an email to ${CONTACT.email} with your details. Press send and we’ll reply soon.`);
    });
  });
})();
