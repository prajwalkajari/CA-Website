const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
  });
}

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.1 },
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const supabaseUrl = 'https://omekzfxtfzzzmnwbdzqy.supabase.co';
const supabasePublishableKey = 'sb_publishable_QTJy0zMDSBVkMwLri4o-Yw_JShl8H_X';
const form = document.querySelector('#contact-form');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const button = form.querySelector('button');
    const originalLabel = button.innerHTML;
    const selectedService = document.querySelector('#service').value;
    const enquiry = {
      full_name: document.querySelector('#name').value.trim(),
      email: document.querySelector('#email').value.trim(),
      company: document.querySelector('#company').value.trim() || null,
      service: selectedService === 'Choose a service' ? 'General enquiry' : selectedService,
      message: document.querySelector('#message').value.trim() || null,
    };

    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/contact_enquiries`, {
        method: 'POST',
        headers: {
          apikey: supabasePublishableKey,
          Authorization: `Bearer ${supabasePublishableKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(enquiry),
      });

      if (!response.ok) throw new Error('Unable to send enquiry');

      form.reset();
      button.textContent = 'Thank you — we’ll be in touch';
    } catch (error) {
      button.innerHTML = originalLabel;
      button.disabled = false;
      window.alert('We could not send your enquiry. Please try again or email hello@apexco.in.');
    }
  });
}
