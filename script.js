(() => {
  // Enter the family's WhatsApp number with country code and no +, spaces or dashes.
  // Example format: 91XXXXXXXXXX. Leave blank to retain the existing WhatsApp chooser.
  const RSVP_WHATSAPP_NUMBER = "";
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = [...document.querySelectorAll('.main-nav a')];

  const closeMenu = () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const observedSections = ['invitation', 'celebrations', 'venue', 'gallery', 'rsvp']
    .map(id => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    observedSections.forEach(section => observer.observe(section));
  }

  // Muhurtham begins at 06:00 India Standard Time on 14 December 2026.
  const weddingInstant = new Date('2026-12-14T06:00:00+05:30').getTime();
  const countdownFields = {
    days: document.getElementById('days'), hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'), seconds: document.getElementById('seconds')
  };
  const pad = value => String(value).padStart(2, '0');
  function updateCountdown() {
    let remaining = weddingInstant - Date.now();
    if (remaining <= 0) {
      Object.values(countdownFields).forEach(field => field.textContent = '00');
      document.querySelector('.countdown-intro').textContent = 'The wedding muhurtham is here. Thank you for celebrating with us!';
      return;
    }
    const days = Math.floor(remaining / 86400000); remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000); remaining %= 60000;
    const seconds = Math.floor(remaining / 1000);
    countdownFields.days.textContent = pad(days);
    countdownFields.hours.textContent = pad(hours);
    countdownFields.minutes.textContent = pad(minutes);
    countdownFields.seconds.textContent = pad(seconds);
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Calendar file: exact event start times supplied by the couple; no unconfirmed end times are added.
  document.getElementById('calendar-download').addEventListener('click', () => {
    const events = [
      ['Engagement — Hemprasad & Swetha', '20261213T183000', 'Engagement celebration', 'Anandha SengamalaThayar Thirumana Mandapam, Thiruvanthipuram, Tamil Nadu, India'],
      ['Reception — Hemprasad & Swetha', '20261213T193000', 'Reception celebration', 'Anandha SengamalaThayar Thirumana Mandapam, Thiruvanthipuram, Tamil Nadu, India'],
      ['Wedding Muhurtham — Hemprasad & Swetha', '20261214T060000', 'Wedding muhurtham', 'Anandha SengamalaThayar Thirumana Mandapam, Thiruvanthipuram, Tamil Nadu, India']
    ];
    const escapeIcs = value => value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const body = events.map(([title, start, description, location], index) => [
      'BEGIN:VEVENT', `UID:hemprasad-swetha-${index + 1}-202612${index === 2 ? '14' : '13'}@wedding-invitation`, `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Kolkata:${start}`, `SUMMARY:${escapeIcs(title)}`, `DESCRIPTION:${escapeIcs(description)}`,
      `LOCATION:${escapeIcs(location)}`, 'END:VEVENT'
    ].join('\r\n')).join('\r\n');
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Hemprasad and Swetha//Wedding Invitation//EN\r\nCALSCALE:GREGORIAN\r\nMETHOD:PUBLISH\r\nBEGIN:VTIMEZONE\r\nTZID:Asia/Kolkata\r\nBEGIN:STANDARD\r\nDTSTART:19700101T000000\r\nTZOFFSETFROM:+0530\r\nTZOFFSETTO:+0530\r\nTZNAME:IST\r\nEND:STANDARD\r\nEND:VTIMEZONE\r\n${body}\r\nEND:VCALENDAR`;
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'Hemprasad-Swetha-Wedding-Events.ics';
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
  });

  const addressText = 'Anandha SengamalaThayar Thirumana Mandapam, Thiruvanthipuram, Tamil Nadu, India';
  document.getElementById('copy-address').addEventListener('click', async () => {
    const status = document.getElementById('address-status');
    try { await navigator.clipboard.writeText(addressText); status.textContent = 'Venue address copied.'; }
    catch { status.textContent = addressText; }
  });

  // Gallery lightbox supports mouse, touch, keyboard and focus return.
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const closeLightboxButton = lightbox.querySelector('.lightbox-close');
  let lastFocused = null;
  function closeLightbox() {
    lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = ''; document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    lastFocused = item; lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector('img').alt;
    lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; closeLightboxButton.focus();
  }));
  closeLightboxButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox(); });

  // RSVP is shared by the guest through WhatsApp; this static site does not store replies on a server.
  const rsvpForm = document.getElementById('rsvp-form');
  const guestOptions = document.getElementById('guest-options');
  const attendanceInputs = [...document.querySelectorAll('input[name="attendance"]')];
  const guestCount = document.getElementById('guest-count');
  const eventInputs = [...document.querySelectorAll('input[name="event"]')];
  const status = document.getElementById('rsvp-status');
  function isAttending() { return attendanceInputs.find(input => input.checked)?.value === 'Joyfully accepting'; }
  function updateAttendanceFields() {
    const attending = isAttending();
    guestOptions.classList.toggle('hidden', !attending);
    guestCount.disabled = !attending;
    eventInputs.forEach(input => input.disabled = !attending);
  }
  attendanceInputs.forEach(input => input.addEventListener('change', updateAttendanceFields));
  updateAttendanceFields();

  function getRsvpMessage() {
    const name = document.getElementById('guest-name').value.trim();
    if (!name) { document.getElementById('guest-name').focus(); throw new Error('Please enter your name first.'); }
    const attending = isAttending();
    const chosenEvents = eventInputs.filter(input => input.checked).map(input => input.value);
    const note = document.getElementById('guest-note').value.trim();
    const lines = [
      'Wedding RSVP — Hemprasad & Swetha',
      `Name: ${name}`,
      `Response: ${attendanceInputs.find(input => input.checked).value}`
    ];
    if (attending) {
      lines.push(`Guests: ${guestCount.value}`, `Events: ${chosenEvents.length ? chosenEvents.join('; ') : 'Not specified'}`);
    }
    if (note) lines.push(`Note: ${note}`);
    lines.push('Wedding venue: ' + addressText);
    return lines.join('\n');
  }
  rsvpForm.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const message = getRsvpMessage();
      status.textContent = 'Opening WhatsApp. Choose the family contact and send your reply.';
      const whatsappNumber = RSVP_WHATSAPP_NUMBER.replace(/\\D/g, '');
      const whatsappUrl = whatsappNumber
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
        : `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch (error) { status.textContent = error.message; }
  });
  document.getElementById('copy-rsvp').addEventListener('click', async () => {
    try {
      const message = getRsvpMessage();
      await navigator.clipboard.writeText(message);
      status.textContent = 'RSVP message copied. Paste it into your WhatsApp chat with the family.';
    } catch (error) { status.textContent = error.message || 'Could not copy automatically. Please select and copy your RSVP.'; }
  });
})();
