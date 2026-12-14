const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => nav?.classList.remove('open'));
});
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const course = document.querySelector('#course').value;
    const message = document.querySelector('#message').value.trim();
    if (!name || !email || !message) {
      alert('Please complete your name, email and message.');
      return;
    }
    const subject = encodeURIComponent(`Training enquiry: ${course || 'General enquiry'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCourse: ${course}\n\n${message}`);
    // Static website: opens the visitor's email app; no data is stored.
    window.location.href = `mailto:hello@mechanicalshop.example?subject=${subject}&body=${body}`;
    document.querySelector('#form-status').textContent =
      'Your email app should open with the enquiry prepared. No information is stored on this website.';
  });
}
